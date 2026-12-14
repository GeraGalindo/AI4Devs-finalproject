import { signInPasswordProblem } from './signInValidation';

describe('signInPasswordProblem (loginBodySchema)', () => {
  it('requires a password', () => {
    expect(signInPasswordProblem('')).toBe('required');
  });

  it('does not apply the sign-up minimum: a short password is sent and simply does not match', () => {
    expect(signInPasswordProblem('a')).toBeUndefined();
    expect(signInPasswordProblem('   ')).toBeUndefined();
  });

  it('counts code points up to 128, like the backend', () => {
    expect(signInPasswordProblem('a'.repeat(128))).toBeUndefined();
    expect(signInPasswordProblem('a'.repeat(129))).toBe('tooLong');
    expect(signInPasswordProblem('😀'.repeat(128))).toBeUndefined();
    expect(signInPasswordProblem('😀'.repeat(129))).toBe('tooLong');
  });
});
