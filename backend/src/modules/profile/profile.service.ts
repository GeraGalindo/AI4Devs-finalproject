import { AppError } from '../../shared/http/errors.js';
import {
  ProfileTemporarilyUnavailableError,
  type Profile,
  type ProfileRepository,
} from './profile.repository.js';
import type { UpdateProfileInput } from './profile.schemas.js';

/**
 * Servicio de perfil (DEV-005): consultar y actualizar la disponibilidad y la zona horaria.
 * Es lo único que expone el módulo `profile` a los demás (junto con su router).
 *
 * El `userId` llega siempre de la sesión (`authenticatedIdentity`), nunca de la petición.
 * Fuera de alcance: el bloqueo de días con un programa activo (`409 AVAILABILITY_LOCKED`) y la
 * reconciliación previa, que se conectan en DEV-016 (DP-06).
 */
export type { Profile };

export interface ProfileService {
  getProfile(userId: string): Promise<Profile>;
  updateProfile(userId: string, input: UpdateProfileInput): Promise<Profile>;
}

export interface ProfileServiceDeps {
  repository: ProfileRepository;
}

/**
 * `requireAuth` ya comprobó que el usuario existe. Si desaparece entre esa comprobación y la
 * consulta, la sesión ya no es válida: se responde como sin sesión.
 */
function sessionGone(): AppError {
  return new AppError(401, 'UNAUTHENTICATED', 'Authentication required.');
}

export function createProfileService({ repository }: ProfileServiceDeps): ProfileService {
  return {
    async getProfile(userId) {
      const profile = await repository.findProfile(userId);
      if (!profile) throw sessionGone();
      return profile;
    },

    async updateProfile(userId, input) {
      try {
        const profile = await repository.updateProfile(userId, {
          ...(input.timezone !== undefined ? { timezone: input.timezone } : {}),
          ...(input.availableWeekdays !== undefined ? { availableWeekdays: input.availableWeekdays } : {}),
        });
        if (!profile) throw sessionGone();
        return profile;
      } catch (err) {
        if (err instanceof ProfileTemporarilyUnavailableError) {
          // D1-A: sin reintento (el reintento acotado común es de DEV-021).
          throw new AppError(503, 'TEMPORARILY_UNAVAILABLE', 'The profile is temporarily unavailable. Try again.');
        }
        throw err;
      }
    },
  };
}
