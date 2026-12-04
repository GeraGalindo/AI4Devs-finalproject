import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { isIanaTimeZone } from '../../src/modules/auth/auth.schemas.js';
import { resolveTestDatabaseUrl } from '../support/test-database.js';

/**
 * Zonas horarias: contrato con PostgreSQL y diagnóstico frente a Node (QA-M11-001, QA-03).
 *
 * Decisión del Product Owner (QA-M11-001, decisión 1): **PostgreSQL es la autoridad** para
 * interpretar las zonas IANA en las reglas de negocio (calendario, hoy, registro por fecha, cierre
 * y sesiones evaluables). JavaScript solo valida que la zona exista (`isIanaTimeZone`).
 *
 * - **Contrato (obligatorio, bloquea la CI):** PostgreSQL acepta toda zona que admite el backend y
 *   da el resultado esperado, escrito a mano a partir de las reglas IANA, en medianoches y cambios
 *   de hora de las zonas representativas.
 * - **Diagnóstico (no bloquea):** compara Node (ICU) con PostgreSQL en todas las zonas aceptadas.
 *   Sus bases de datos de zonas pueden tener versiones distintas (en QA-M11-001: ICU 2025b frente
 *   a tzdata 2026f del sistema). Informa de las diferencias conocidas, resueltas y nuevas.
 *
 * Solo lee: no crea tablas ni filas. Todos los instantes son fijos; nada depende del reloj real.
 */

/** Fecha y hora locales de `instant` en `timeZone`, calculadas en JavaScript. */
function jsLocal(instant: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(instant);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '??';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

const PG_LOCAL = `to_char(($1::timestamptz AT TIME ZONE $2), 'YYYY-MM-DD HH24:MI:SS')`;

/**
 * Zonas que el backend acepta además de las canónicas de `Intl.supportedValuesOf`: alias y
 * nombres antiguos que `Intl` resuelve, y la misma zona escrita en minúsculas (se guarda tal cual, D7).
 */
const EXTRA_ACCEPTED_CANDIDATES = [
  'UTC',
  'Etc/UTC',
  'GMT',
  'Etc/GMT+5',
  'Etc/GMT-14',
  'Asia/Calcutta',
  'Europe/Kiev',
  'America/Buenos_Aires',
  'US/Eastern',
  'EST5EDT',
  'europe/madrid',
  'AMERICA/BOGOTA',
];

/**
 * Instantes alrededor de la medianoche local y de los cambios de hora, con el resultado esperado
 * calculado a partir de las reglas IANA (no a partir de JavaScript ni de PostgreSQL).
 */
const SCENARIOS: [zone: string, label: string, instant: string, expectedLocal: string][] = [
  // Europe/Madrid: CET (+1) → CEST (+2) el 2027-03-28 a las 01:00 UTC; vuelta el 2027-10-31 a las 01:00 UTC.
  ['Europe/Madrid', 'last second before local midnight, the night of the spring change', '2027-03-27T22:59:59Z', '2027-03-27 23:59:59'],
  ['Europe/Madrid', 'local midnight of the spring change day', '2027-03-27T23:00:00Z', '2027-03-28 00:00:00'],
  ['Europe/Madrid', 'one second after local midnight', '2027-03-27T23:00:01Z', '2027-03-28 00:00:01'],
  ['Europe/Madrid', 'last second of winter time', '2027-03-28T00:59:59Z', '2027-03-28 01:59:59'],
  ['Europe/Madrid', 'first second of summer time (02:00 does not exist)', '2027-03-28T01:00:00Z', '2027-03-28 03:00:00'],
  ['Europe/Madrid', 'last second of the spring change day, already at +2', '2027-03-28T21:59:59Z', '2027-03-28 23:59:59'],
  ['Europe/Madrid', 'midnight after the spring change, at +2', '2027-03-28T22:00:00Z', '2027-03-29 00:00:00'],
  ['Europe/Madrid', 'last second of summer time (02:59:59, first pass)', '2027-10-31T00:59:59Z', '2027-10-31 02:59:59'],
  ['Europe/Madrid', 'first second of winter time (02:00 repeats)', '2027-10-31T01:00:00Z', '2027-10-31 02:00:00'],
  ['Europe/Madrid', 'midnight after the autumn change, back at +1', '2027-10-31T23:00:00Z', '2027-11-01 00:00:00'],
  // America/Bogota: −5 todo el año, sin horario de verano.
  ['America/Bogota', 'last second before local midnight', '2027-01-15T04:59:59Z', '2027-01-14 23:59:59'],
  ['America/Bogota', 'local midnight', '2027-01-15T05:00:00Z', '2027-01-15 00:00:00'],
  ['America/Bogota', 'one second after local midnight', '2027-01-15T05:00:01Z', '2027-01-15 00:00:01'],
  // Pacific/Kiritimati: +14, la primera zona en empezar el día.
  ['Pacific/Kiritimati', 'last second before local midnight', '2027-01-14T09:59:59Z', '2027-01-14 23:59:59'],
  ['Pacific/Kiritimati', 'local midnight', '2027-01-14T10:00:00Z', '2027-01-15 00:00:00'],
  ['Pacific/Kiritimati', 'new year while it is still 31 December in UTC', '2026-12-31T10:00:00Z', '2027-01-01 00:00:00'],
  ['Pacific/Kiritimati', 'same instant as the Pago Pago check: two calendar days ahead', '2027-01-15T10:30:00Z', '2027-01-16 00:30:00'],
  // Pacific/Pago_Pago: −11, de las últimas en terminar el día.
  ['Pacific/Pago_Pago', 'last second before local midnight', '2027-01-15T10:59:59Z', '2027-01-14 23:59:59'],
  ['Pacific/Pago_Pago', 'local midnight', '2027-01-15T11:00:00Z', '2027-01-15 00:00:00'],
  ['Pacific/Pago_Pago', 'same instant as the Kiritimati check: still the 14th', '2027-01-15T10:30:00Z', '2027-01-14 23:30:00'],
  // Asia/Kolkata: +5:30, desfase de media hora.
  ['Asia/Kolkata', 'last second before local midnight', '2027-01-14T18:29:59Z', '2027-01-14 23:59:59'],
  ['Asia/Kolkata', 'local midnight', '2027-01-14T18:30:00Z', '2027-01-15 00:00:00'],
  ['Asia/Kolkata', 'one second after local midnight', '2027-01-14T18:30:01Z', '2027-01-15 00:00:01'],
  // Australia/Lord_Howe: +11 en verano y +10:30 en invierno; el cambio es de 30 minutos.
  // Fin del verano: primer domingo de abril (2027-04-04) a las 02:00 locales → 01:30.
  // Inicio del verano: primer domingo de octubre (2027-10-03) a las 02:00 locales → 02:30.
  ['Australia/Lord_Howe', 'last second before local midnight, summer time (+11)', '2027-01-14T12:59:59Z', '2027-01-14 23:59:59'],
  ['Australia/Lord_Howe', 'local midnight, summer time (+11)', '2027-01-14T13:00:00Z', '2027-01-15 00:00:00'],
  ['Australia/Lord_Howe', 'last second of summer time', '2027-04-03T14:59:59Z', '2027-04-04 01:59:59'],
  ['Australia/Lord_Howe', 'first second of winter time (01:30 repeats)', '2027-04-03T15:00:00Z', '2027-04-04 01:30:00'],
  ['Australia/Lord_Howe', 'local midnight, winter time (+10:30)', '2027-06-14T13:30:00Z', '2027-06-15 00:00:00'],
  ['Australia/Lord_Howe', 'last second of winter time', '2027-10-02T15:29:59Z', '2027-10-03 01:59:59'],
  ['Australia/Lord_Howe', 'first second of summer time (02:00–02:29 do not exist)', '2027-10-02T15:30:00Z', '2027-10-03 02:30:00'],
];

/** Instantes para comparar todas las zonas aceptadas: inviernos, veranos y cambios de año. */
const GRID_INSTANTS = [
  '2026-01-15T12:00:00Z',
  '2026-07-15T12:00:00Z',
  '2026-12-31T23:30:00Z',
  '2027-03-28T01:30:00Z',
  '2027-10-31T01:30:00Z',
  '2028-02-29T11:59:59Z',
];

/**
 * Zonas en las que Node 24.13.0 (ICU 77.1, tzdata 2025b) y PostgreSQL 17.12 (tzdata 2026f del
 * sistema) daban horas distintas en QA-M11-001 (2026-12-01): cambios de reglas de 2026 que la
 * versión de ICU aún no tiene. No es una condición que deba mantenerse: si una desaparece, se
 * informa como resuelta; si aparece otra, se informa como nueva para revisarla.
 */
const KNOWN_DIVERGENT_ZONES = new Set([
  'Africa/Casablanca',
  'Africa/El_Aaiun',
  'America/Edmonton',
  'America/Havana',
  'America/Inuvik',
  'America/Vancouver',
  'America/Winnipeg',
]);

interface Divergence {
  zone: string;
  instant: string;
  node: string;
  postgres: string;
}

/**
 * Deja el informe en la salida del proceso (Vitest oculta la consola de las pruebas que pasan) y
 * como anotación de la prueba, que los informes de Vitest y GitHub Actions muestran.
 */
async function report(annotate: (message: string, type?: string) => Promise<unknown>, message: string): Promise<void> {
  process.stderr.write(`[timezone-diagnostic] ${message}\n`);
  await annotate(message, 'notice');
}

describe('time zones (QA-M11-001, QA-03)', () => {
  const client = new pg.Client({ connectionString: resolveTestDatabaseUrl(process.env) });
  const accepted = [...new Set([...Intl.supportedValuesOf('timeZone'), ...EXTRA_ACCEPTED_CANDIDATES])].filter(isIanaTimeZone);

  beforeAll(async () => {
    await client.connect();
    // La sesión de PostgreSQL usa otra zona a propósito: el resultado no puede depender de ella.
    await client.query(`SET TIME ZONE 'Pacific/Chatham'`);
  });

  afterAll(async () => {
    await client.end();
  });

  describe('contract: PostgreSQL is the authority (blocking)', () => {
    it('the inputs include the canonical Intl zones and the aliases the backend accepts', () => {
      expect(accepted.length).toBeGreaterThan(400);
      for (const zone of ['UTC', 'Europe/Madrid', 'Asia/Calcutta', 'europe/madrid']) expect(accepted).toContain(zone);
    });

    it('PostgreSQL can use every zone the backend accepts', async () => {
      const unusable: string[] = [];
      for (const zone of accepted) {
        try {
          await client.query(`SELECT ($1::timestamptz AT TIME ZONE $2) AS local`, ['2027-01-15T12:00:00Z', zone]);
        } catch {
          unusable.push(zone);
        }
      }
      expect(unusable).toEqual([]);
    });

    it.each(SCENARIOS)('%s, %s: %s → %s', async (zone, _label, instant, expected) => {
      const { rows } = await client.query<{ local: string; day: string }>(
        `SELECT ${PG_LOCAL} AS local, (($1::timestamptz AT TIME ZONE $2)::date)::text AS day`,
        [instant, zone],
      );
      expect(rows[0]!.local).toBe(expected);
      expect(rows[0]!.day).toBe(expected.slice(0, 10));
    });
  });

  describe('diagnostic: Node (Intl) compared with PostgreSQL (non-blocking)', () => {
    it('reports known, resolved and new differences without failing because of tzdata versions', async ({ annotate }) => {
      const { rows } = await client.query<{ zone: string; instant: Date; local: string }>(
        `SELECT z AS zone, i AS instant, to_char(i AT TIME ZONE z, 'YYYY-MM-DD HH24:MI:SS') AS local
           FROM unnest($1::text[]) AS z CROSS JOIN unnest($2::timestamptz[]) AS i`,
        [accepted, GRID_INSTANTS],
      );
      // La comparación tiene que haberse hecho completa: esto sí es un error de la prueba.
      expect(rows).toHaveLength(accepted.length * GRID_INSTANTS.length);

      const divergences: Divergence[] = rows
        .map(({ zone, instant, local }) => ({ zone, instant: instant.toISOString(), node: jsLocal(instant, zone), postgres: local }))
        .filter((d) => d.node !== d.postgres);
      const divergentZones = new Set(divergences.map((d) => d.zone));
      const unexpected = divergences.filter((d) => !KNOWN_DIVERGENT_ZONES.has(d.zone));
      const resolved = [...KNOWN_DIVERGENT_ZONES].filter((zone) => !divergentZones.has(zone));

      const icu = `Node ${process.version} (ICU ${process.versions.icu}, tzdata ${process.versions.tz ?? 'unknown'})`;
      await report(annotate, `${icu}: ${divergences.length} differences in ${divergentZones.size} zones.`);
      if (unexpected.length > 0) {
        await report(annotate, `NEW differences to review: ${JSON.stringify(unexpected)}`);
      }
      if (resolved.length > 0) await report(annotate, `Known differences no longer present: ${resolved.join(', ')}`);

      // Los escenarios del contrato también se comparan con Node, solo para informar.
      const scenarioDiffs = SCENARIOS.filter(([zone, , instant, expected]) => jsLocal(new Date(instant), zone) !== expected);
      if (scenarioDiffs.length > 0) await report(annotate, `Node differs from the expected contract values: ${JSON.stringify(scenarioDiffs)}`);
    });
  });
});
