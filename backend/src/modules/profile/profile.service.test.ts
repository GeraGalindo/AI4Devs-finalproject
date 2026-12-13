import { describe, expect, it, vi } from 'vitest';
import { AppError } from '../../shared/http/errors.js';
import {
  lockFailureCode,
  ProfileRepositoryError,
  ProfileTemporarilyUnavailableError,
  type ProfileRepository,
} from './profile.repository.js';
import { createProfileService } from './profile.service.js';

const profile = { timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };

function repository(overrides: Partial<ProfileRepository> = {}): ProfileRepository {
  return {
    findProfile: vi.fn(async () => profile),
    updateProfile: vi.fn(async () => profile),
    ...overrides,
  };
}

describe('profile service (DEV-005)', () => {
  it('passes only the fields that were sent, so omitted fields are preserved', async () => {
    const repo = repository();
    await createProfileService({ repository: repo }).updateProfile('user-1', { timezone: 'UTC' });
    expect(repo.updateProfile).toHaveBeenCalledWith('user-1', { timezone: 'UTC' });
  });

  it('maps a lock failure to 503 TEMPORARILY_UNAVAILABLE without retrying (D1-A)', async () => {
    const repo = repository({
      updateProfile: vi.fn(async () => {
        throw new ProfileTemporarilyUnavailableError('users.updateProfile lock failure (55P03)');
      }),
    });
    const error = await createProfileService({ repository: repo })
      .updateProfile('user-1', { timezone: 'UTC' })
      .catch((err: unknown) => err);
    expect(error).toBeInstanceOf(AppError);
    expect(error).toMatchObject({ status: 503, code: 'TEMPORARILY_UNAVAILABLE' });
    expect((error as Error).message).not.toMatch(/55P03|users\./);
    expect(repo.updateProfile).toHaveBeenCalledTimes(1);
  });

  it('lets other repository failures reach the central handler (500 without details)', async () => {
    const failure = new ProfileRepositoryError('users.updateProfile failed (Error)');
    const repo = repository({ updateProfile: vi.fn(async () => Promise.reject(failure)) });
    await expect(createProfileService({ repository: repo }).updateProfile('u', { timezone: 'UTC' })).rejects.toBe(failure);
  });

  it('answers as unauthenticated if the user disappeared after requireAuth', async () => {
    const service = createProfileService({
      repository: repository({ findProfile: vi.fn(async () => null), updateProfile: vi.fn(async () => null) }),
    });
    await expect(service.getProfile('gone')).rejects.toMatchObject({ status: 401, code: 'UNAUTHENTICATED' });
    await expect(service.updateProfile('gone', { timezone: 'UTC' })).rejects.toMatchObject({ status: 401 });
  });
});

describe('lockFailureCode', () => {
  it('only recognises lock timeouts and deadlocks, wherever Prisma nests them', () => {
    expect(lockFailureCode({ code: 'P2010', meta: { driverAdapterError: { cause: { originalCode: '55P03' } } } })).toBe('55P03');
    expect(lockFailureCode(new Error('wrapped', { cause: { originalCode: '40P01' } }))).toBe('40P01');
    expect(lockFailureCode({ code: 'P2034', meta: { driverAdapterError: { cause: { originalCode: '40001' } } } })).toBeUndefined();
    expect(lockFailureCode({ code: '23505' })).toBeUndefined();
    expect(lockFailureCode(undefined)).toBeUndefined();
  });

  it('terminates on cyclic error objects', () => {
    const cyclic: Record<string, unknown> = { code: 'P2010' };
    cyclic.self = cyclic;
    expect(lockFailureCode(cyclic)).toBeUndefined();
  });
});
