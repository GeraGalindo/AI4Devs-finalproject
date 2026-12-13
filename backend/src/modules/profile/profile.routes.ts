import { Router, type RequestHandler } from 'express';
import { jsonBody } from '../../shared/http/body.js';
import { validate } from '../../shared/http/validate.js';
import { createProfileController } from './profile.controller.js';
import { updateProfileBodySchema } from './profile.schemas.js';
import type { ProfileService } from './profile.service.js';

export interface ProfileRouterDeps {
  service: ProfileService;
  /** `requireAuth` ya configurado (el mismo que usa `/api/auth`). */
  requireAuth: RequestHandler;
}

/** Las respuestas del perfil contienen datos del usuario: no se guardan en cachés (sección 4). */
const noStore: RequestHandler = (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
};

/**
 * Rutas de `/api/profile` (DEV-005). El CSRF ya se aplicó en `/api`. Después, en el orden de la
 * sección 4: cuerpo (3) → autenticación (5) → Zod (6) → servicio (7). Sin límite de peticiones.
 */
export function profileRouter({ service, requireAuth }: ProfileRouterDeps): Router {
  const controller = createProfileController(service);

  const router = Router();
  router.use(noStore);
  router.get('/', requireAuth, controller.get);
  router.patch('/', jsonBody, requireAuth, validate({ body: updateProfileBodySchema }), controller.update);
  return router;
}
