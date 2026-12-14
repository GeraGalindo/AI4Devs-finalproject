import { createContext, useCallback, useContext } from 'react';
import { ApiError } from '../../shared/api/client';
import type { PublicUser } from './types';

/**
 * Estado de la sesión (DEV-006, parcial; decisión M2):
 * - `unauthenticated` solo con `401 UNAUTHENTICATED`;
 * - `unavailable` con cualquier otro error (red, respuesta no válida, 403, 429, 5xx…), para no
 *   confundir un fallo con "no hay sesión". `restore()` reintenta.
 */
export type SessionState =
  | { status: 'loading' }
  | { status: 'authenticated'; user: PublicUser }
  | { status: 'unauthenticated' }
  | { status: 'unavailable'; error: ApiError };

export interface Session {
  state: SessionState;
  /** Vuelve a consultar `GET /api/auth/me` (por ejemplo, el botón de reintentar). */
  restore(): void;
  /** Tras un registro correcto (DEV-007), con el `user` de la respuesta `201`. */
  signedIn(user: PublicUser): void;
  /** Tras cerrar sesión (DEV-007). */
  signedOut(): void;
}

export const SessionContext = createContext<Session | undefined>(undefined);

/**
 * Caducidad durante el uso (DEV-006; HU-05, criterio 4). Va en un contexto aparte de `Session`:
 * solo lo usa `useAuthenticatedRequest`, y lo monta `SessionProvider`.
 */
export interface SessionExpiry {
  /**
   * Época de la sesión: cambia con cada restauración, `signedIn`, `signedOut`, caducidad o
   * desmontaje. Se lee **al empezar** una petición autenticada.
   */
  epoch(): number;
  /**
   * `401 UNAUTHENTICATED` en una petición empezada en la época `observed`. Si la época ya no es la
   * actual (otra petición ya cerró la sesión, se volvió a iniciar, se está restaurando o el
   * proveedor se desmontó), no hace nada.
   */
  expired(observed: number): void;
}

export const SessionExpiryContext = createContext<SessionExpiry | undefined>(undefined);

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession() must be used inside <SessionProvider>');
  return session;
}

/** Por qué el último *Sign out* no cerró la sesión. Los textos los pone la pantalla. */
export type SignOutFailure =
  /** `logout` falló sin respuesta fiable, pero `GET /me` confirmó que la sesión sigue abierta. */
  | { reason: 'stillSignedIn' }
  /** El servidor rechazó `logout` con un error definitivo (por ejemplo, `403`). */
  | { reason: 'rejected'; code: string | undefined };

/**
 * Estado del cierre de sesión (DEV-007, D-22). Vive en `SessionProvider`, no en la pantalla: sobrevive
 * a la navegación (*Profile* → *Today* → *Profile*) y se reinicia al cambiar la época de la sesión.
 * - `idle`: sin cierre en curso; `failure`, el aviso del último intento.
 * - `pending`: `logout` o su conciliación con `GET /me` en curso. Bloquea *Save* y otro envío.
 * - `uncertain`: no se sabe si la sesión se cerró. Bloquea *Save*; solo admite reintentar a mano.
 */
export type SignOutState = { kind: 'idle'; failure?: SignOutFailure } | { kind: 'pending' } | { kind: 'uncertain' };

export interface SignOut {
  state: SignOutState;
  /** Cierra la sesión. Si ya hay un cierre en curso, no hace nada (guarda síncrona). Nunca se repite sola. */
  signOut(): void;
}

export const SignOutContext = createContext<SignOut | undefined>(undefined);

/** El cierre de sesión compartido (D-22). */
export function useSignOut(): SignOut {
  const signOut = useContext(SignOutContext);
  if (!signOut) throw new Error('useSignOut() must be used inside <SessionProvider>');
  return signOut;
}

/** `true` mientras el cierre impide escribir (*Save*): en curso o sin confirmar. */
export function signOutBlocksWrites(state: SignOutState): boolean {
  return state.kind === 'pending' || state.kind === 'uncertain';
}

/** `401 UNAUTHENTICATED`: la única respuesta que significa "la sesión ya no es válida". */
export function isSessionExpiry(error: unknown): boolean {
  return error instanceof ApiError && error.kind === 'http' && error.status === 401 && error.code === 'UNAUTHENTICATED';
}

/**
 * Envuelve las peticiones **autenticadas** de las pantallas protegidas (DEV-006). Ante un
 * `401 UNAUTHENTICATED`, la sesión pasa a `unauthenticated` y `RequireSession` lleva a la pantalla
 * de acceso. El error se vuelve a lanzar igualmente, sin reintentar ni repetir la petición.
 *
 * No se usa para `GET /api/auth/me` (lo trata `SessionProvider`) ni para `login`, cuyo `401
 * INVALID_CREDENTIALS` no es una caducidad. Cualquier otro error (`403`, `503`, red…) no cierra
 * la sesión.
 */
export function useAuthenticatedRequest(): <T>(request: () => Promise<T>) => Promise<T> {
  const expiry = useContext(SessionExpiryContext);
  if (!expiry) throw new Error('useAuthenticatedRequest() must be used inside <SessionProvider>');
  const { epoch, expired } = expiry;
  return useCallback(
    async <T>(request: () => Promise<T>): Promise<T> => {
      const observed = epoch();
      try {
        return await request();
      } catch (error) {
        if (isSessionExpiry(error)) expired(observed);
        throw error;
      }
    },
    [epoch, expired],
  );
}
