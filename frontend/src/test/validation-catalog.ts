import catalogJson from '../../../test-fixtures/auth-validation-cases.json';

/**
 * Lector del catálogo compartido con el backend (QA-M11-001, QA-05):
 * `test-fixtures/auth-validation-cases.json`. Solo para pruebas.
 */
export interface CatalogCase {
  label: string;
  value?: string;
  parts?: (string | [string, number])[];
  valid: boolean;
  /** Código del frontend para un caso no válido (`required`, `tooShort`, `tooLong`, `invalid`). */
  problem?: string;
  normalized?: string;
}

export type Catalog = Record<'password' | 'email' | 'timezone', CatalogCase[]>;

/** El JSON se importa tal cual (Vite y `resolveJsonModule`); sus tipos se fijan aquí. */
export const validationCatalog = catalogJson as unknown as Catalog;

export function catalogValue(c: CatalogCase): string {
  if (c.value !== undefined) return c.value;
  if (!c.parts) throw new Error(`catalog case "${c.label}" has neither value nor parts`);
  return c.parts.map((part) => (typeof part === 'string' ? part : part[0].repeat(part[1]))).join('');
}

/** Filas para `it.each`: `[etiqueta, caso]`. */
export function catalogTable(field: keyof Catalog): (readonly [string, CatalogCase])[] {
  const cases = validationCatalog[field];
  if (!cases?.length) throw new Error(`the validation catalog has no ${field} cases`);
  return cases.map((c) => [c.label, c] as const);
}
