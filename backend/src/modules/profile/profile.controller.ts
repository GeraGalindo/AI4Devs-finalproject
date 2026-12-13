import type { RequestHandler } from 'express';
import { authenticatedIdentity } from '../../shared/http/require-auth.js';
import { validatedInput } from '../../shared/http/validate.js';
import type { UpdateProfileInput } from './profile.schemas.js';
import type { ProfileService } from './profile.service.js';

/**
 * Controladores de `/api/profile` (sección 4, "Perfil"). El usuario sale solo de la identidad que
 * dejó `requireAuth` a partir de la cookie de sesión (2.5).
 */
export interface ProfileController {
  get: RequestHandler;
  update: RequestHandler;
}

export function createProfileController(service: ProfileService): ProfileController {
  return {
    async get(_req, res) {
      const { userId } = authenticatedIdentity(res);
      res.status(200).json(await service.getProfile(userId));
    },

    async update(_req, res) {
      const { userId } = authenticatedIdentity(res);
      const { body } = validatedInput<{ body: UpdateProfileInput }>(res);
      res.status(200).json(await service.updateProfile(userId, body));
    },
  };
}
