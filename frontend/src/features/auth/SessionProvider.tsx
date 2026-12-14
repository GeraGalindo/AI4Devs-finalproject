import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ApiError } from '../../shared/api/client';
import { getMe, logout } from './api';
import {
  isSessionExpiry,
  SessionContext,
  SessionExpiryContext,
  SignOutContext,
  type SessionState,
  type SignOutState,
} from './session';
import type { PublicUser } from './types';

const IDLE: SignOutState = { kind: 'idle' };

/** Un resultado de `logout` que no se conoce: red, respuesta no válida o `5xx`. */
const isUnknownOutcome = (err: ApiError) =>
  err.kind === 'network' || err.kind === 'invalid-response' || (err.kind === 'http' && (err.status ?? 0) >= 500);

export type FetchCurrentUser = (signal: AbortSignal) => Promise<PublicUser>;

/**
 * Sesión de la SPA (DEV-006, parcial). La cookie es `HttpOnly`: JavaScript no la lee, y la
 * única fuente de verdad es `GET /api/auth/me`. No se guarda nada en `localStorage`.
 *
 * Cada consulta tiene su `AbortController` y un número de generación: una respuesta de una
 * consulta anterior, o que llega después de `signedIn`/`signedOut`, se descarta. En StrictMode,
 * el primer montaje se aborta al desmontarse y solo cuenta la segunda consulta.
 * Se conecta a las rutas de la app en DEV-007.
 *
 * Caducidad durante el uso (DEV-006): la generación es también la *época* de la sesión.
 * `expired(observed)` solo cierra la sesión si `observed` sigue siendo la generación actual y la
 * sesión se confirmó en ella (`authenticatedAt`); así, una respuesta antigua no invalida una sesión más nueva, varias
 * peticiones con `401` producen una sola transición y nada cambia tras desmontar el proveedor.
 *
 * Cierre de sesión (DEV-007, D-22): el proveedor es el único dueño de toda la operación (estado,
 * guarda síncrona, `POST /api/auth/logout` y su conciliación con `GET /me`), para que la navegación no
 * la reinicie. Cada operación guarda su identidad y su época: si la época cambia (inicio de sesión,
 * cierre, caducidad o restauración), el coordinador vuelve a `idle` y lo que responda la operación
 * antigua ya no cambia nada (ni el estado, ni la guarda, ni la sesión). Estas guardas solo afectan a
 * la SPA: no cancelan lo que el servidor ya haya hecho (por ejemplo, revocar la cookie).
 */
export function SessionProvider({ children, fetchUser = getMe }: { children: ReactNode; fetchUser?: FetchCurrentUser }) {
  const [state, setState] = useState<SessionState>({ status: 'loading' });
  const generation = useRef(0);
  const inFlight = useRef<AbortController | null>(null);
  /** Generación en la que la sesión quedó `authenticated` (por `/me` o por `signedIn`). */
  const authenticatedAt = useRef<number | null>(null);
  const [signOutState, setSignOutState] = useState<SignOutState>(IDLE);
  /** El cierre en curso (guarda síncrona): su identidad y la época en que empezó. */
  const signOutOperation = useRef<{ epoch: number } | null>(null);

  /** Invalida la consulta en curso y devuelve la generación nueva. */
  const supersede = useCallback(() => {
    generation.current += 1;
    inFlight.current?.abort();
    inFlight.current = null;
    // Época nueva: lo que responda el cierre de sesión de la anterior ya no cuenta.
    signOutOperation.current = null;
    return generation.current;
  }, []);

  /** El aviso o la duda del cierre de sesión pertenecen a la época anterior (lo llama cada cambio de época). */
  const resetSignOut = useCallback(() => setSignOutState((previous) => (previous === IDLE ? previous : IDLE)), []);

  /** Lanza `GET /api/auth/me`. Solo cambia el estado cuando llega la respuesta. */
  const fetchSession = useCallback(() => {
    const current = supersede();
    const controller = new AbortController();
    inFlight.current = controller;

    fetchUser(controller.signal).then(
      (user) => {
        if (generation.current !== current) return;
        authenticatedAt.current = current;
        setState({ status: 'authenticated', user });
      },
      (err: unknown) => {
        if (generation.current !== current || controller.signal.aborted) return;
        const error = err instanceof ApiError ? err : new ApiError('invalid-response');
        if (error.kind === 'aborted') return;
        setState(
          error.kind === 'http' && error.status === 401 && error.code === 'UNAUTHENTICATED'
            ? { status: 'unauthenticated' }
            : { status: 'unavailable', error },
        );
      },
    );
  }, [fetchUser, supersede]);

  const restore = useCallback(() => {
    setState({ status: 'loading' });
    resetSignOut();
    fetchSession();
  }, [fetchSession, resetSignOut]);

  const signedIn = useCallback(
    (user: PublicUser) => {
      authenticatedAt.current = supersede();
      resetSignOut();
      setState({ status: 'authenticated', user });
    },
    [supersede, resetSignOut],
  );

  const signedOut = useCallback(() => {
    supersede();
    resetSignOut();
    setState({ status: 'unauthenticated' });
  }, [supersede, resetSignOut]);

  const epoch = useCallback(() => generation.current, []);

  const expired = useCallback(
    (observed: number) => {
      // Solo una sesión confirmada en esta misma época puede caducar: ni una respuesta antigua, ni
      // durante una restauración en curso (no se aborta su `/me`), ni tras desmontar.
      if (observed !== generation.current || authenticatedAt.current !== observed) return;
      supersede();
      resetSignOut();
      setState({ status: 'unauthenticated' });
    },
    [supersede, resetSignOut],
  );

  const signOut = useCallback(() => {
    if (signOutOperation.current) return;
    const observed = generation.current;
    const operation = { epoch: observed };
    signOutOperation.current = operation;
    setSignOutState({ kind: 'pending' });

    /** ¿Sigue siendo esta la operación actual y en la misma época? */
    const current = () => signOutOperation.current === operation && generation.current === observed;
    const settle = (next: SignOutState) => {
      if (!current()) return;
      signOutOperation.current = null;
      setSignOutState(next);
    };
    /** El servidor confirma que no hay sesión: se cierra (con la guarda de época de `expired`). */
    const ended = () => {
      if (!current()) return;
      settle(IDLE);
      expired(observed);
    };

    void (async () => {
      try {
        await logout();
        return ended();
      } catch (err) {
        const error = err instanceof ApiError ? err : new ApiError('invalid-response');
        if (isSessionExpiry(error)) return ended();
        if (!isUnknownOutcome(error)) return settle({ kind: 'idle', failure: { reason: 'rejected', code: error.code } });
      }
      // Resultado desconocido: una sola lectura de `/me`; nunca se repite `logout`.
      if (!current()) return;
      try {
        await getMe();
        settle({ kind: 'idle', failure: { reason: 'stillSignedIn' } });
      } catch (err) {
        if (isSessionExpiry(err)) return ended();
        settle({ kind: 'uncertain' });
      }
    })();
  }, [expired]);

  useEffect(() => {
    // El estado inicial ya es `loading`: el efecto solo lanza la consulta.
    fetchSession();
    return () => {
      supersede();
    };
  }, [fetchSession, supersede]);

  const value = useMemo(() => ({ state, restore, signedIn, signedOut }), [state, restore, signedIn, signedOut]);
  const expiry = useMemo(() => ({ epoch, expired }), [epoch, expired]);
  const signOutValue = useMemo(() => ({ state: signOutState, signOut }), [signOutState, signOut]);
  return (
    <SessionContext.Provider value={value}>
      <SessionExpiryContext.Provider value={expiry}>
        <SignOutContext.Provider value={signOutValue}>{children}</SignOutContext.Provider>
      </SessionExpiryContext.Provider>
    </SessionContext.Provider>
  );
}
