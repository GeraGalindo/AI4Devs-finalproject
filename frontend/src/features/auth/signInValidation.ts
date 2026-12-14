import { characters, PASSWORD_MAX_LENGTH } from './signUpValidation';

/**
 * Validación local del inicio de sesión (DEV-007), equivalente a `loginBodySchema` del backend
 * (DEV-004). El email usa las mismas reglas que el registro (`emailProblem`). En la contraseña no
 * se aplica el mínimo de 12 caracteres: una contraseña corta simplemente no coincide (`401`). Sí el
 * máximo de 128, que el backend rechaza con `400`.
 */
export type SignInPasswordProblem = 'required' | 'tooLong';

export function signInPasswordProblem(value: string): SignInPasswordProblem | undefined {
  if (value === '') return 'required';
  if (characters(value) > PASSWORD_MAX_LENGTH) return 'tooLong';
  return undefined;
}
