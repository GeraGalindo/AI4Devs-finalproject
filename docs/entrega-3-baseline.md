# Entrega 3: base auditada y preparación

Registro de la auditoría de base de la Entrega 3 (Prompt 31) y de la preparación posterior (Prompts 32–35), documentado en DOC-D3-001 (Prompt 36).

- **Naturaleza:** es una **instantánea fechada** (2026-12-05), no un segundo *backlog*. El estado vivo de cada ticket sigue en `readme.md`, sección 6, y las reglas de producto en 1.2. Este documento no se actualiza con cada ticket; si hace falta, se añade una nota fechada.
- **Alcance:** los hallazgos describen la **base inicial** (`c18642f`). Lo que cambió después, CHORE-D3-001 y esta documentación, se registra explícitamente como resultado posterior.
- **Estado de DOC-D3-001:** en curso. D3-03 queda pendiente del merge de su PR y de la CI de `main`. *Actualización posterior: ver las notas fechadas de §14 y §15.*
- **Etiquetas de estado:** las del Prompt 31. Para los tickets: DONE, PARTIAL y NOT STARTED. Para los requisitos: SATISFIED, PARTIAL, NOT SATISFIED y UNVERIFIED.

## 1. Base inicial y base preparada

| Momento | Commit | CI de `main` | Evidencia |
|---------|--------|--------------|-----------|
| Base inicial de la auditoría (Prompt 31) | `c18642f175e491ce5100c7d762a024b778fc6cbe` (merge de la PR #22) | [#47375037528](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47375037528), `success` | Auditoría de solo lectura |
| Sincronización local (Prompt 32, D3-01) | `main` local de `3e478b6` a `c18642f` por *fast-forward* | La misma | **13/13** condiciones posteriores en PASS, sin commits ni push |
| Base preparada tras CHORE-D3-001 (Prompts 34–35) | `1f964e5127b2edab1ab57b7a8bb632fe7e0bb9be` (merge de la PR #23) | [#47503381434](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47503381434), `success` | §12 |

Ramas de entrega protegidas, sin cambios: `feature/entrega-1-GeraGalindo` (`ac5a392`) y `feature/entrega-2-GeraGalindo` (`3e478b6`). La rama final `final-project-GeraGalindo` no existe todavía (D3-09).

## 2. Decisiones

### 2.1. Decisiones del Product Owner (D3-01 a D3-09)

Aprobadas por el Product Owner el **2026-12-05**. Complementan DP-01 a DP-17 (`readme.md` 1.2) y **no las modifican**. Aprobar una decisión no equivale a haberla ejecutado.

| ID | Decisión aprobada | Estado de ejecución |
|----|-------------------|---------------------|
| D3-01 | Sincronizar la base local del repositorio | **Completada** (Prompt 32) |
| D3-02 | Hacer el mantenimiento mínimo de la CI | **Completada técnicamente** (CHORE-D3-001, PR #23) |
| D3-03 | Cerrar y documentar la auditoría del Prompt 31 | **Cierre documental en curso** (DOC-D3-001), pendiente del merge y de la CI de `main` |
| D3-04 | DEV-005 es el siguiente ticket funcional | Aprobada, pendiente |
| D3-05 | Aplicar el Módulo 12 con alcance limitado: Storybook mínimo, catálogo ejecutable de componentes y un piloto limitado de regresión visual | Aprobada, pendiente (§6) |
| D3-06 | Adelantar la validación inicial del despliegue | Aprobada, pendiente (§8) |
| D3-07 | Aplazar la consolidación de las pruebas existentes y evitar duplicaciones nuevas innecesarias | **Política activa** |
| D3-08 | Definir los tres programas de entrenamiento en paralelo, antes de cerrar DEV-010 | Aprobada, contenido de los programas pendiente |
| D3-09 | Mantener `main` como rama de integración y crear `final-project-GeraGalindo` en la entrega final | **Política activa** |

### 2.2. Decisiones técnicas auxiliares (A1–A10 y B1–B5)

Son decisiones técnicas y de revisión, **no requisitos de producto nuevos**. Las aprobó el Product Owner el 2026-12-05.

| ID | Decisión | Dónde se aplica |
|----|----------|-----------------|
| A1 | Fijar Node 24.22.3 | `.nvmrc` (PR #23) |
| A2 | `actions/checkout@v5`, `actions/setup-node@v5` y `actions/upload-artifact@v6` | `ci.yml` (PR #23) |
| A3 | Mantener `engines.node` en `>=24` | Sin cambios en `package.json` ni en el *lockfile* |
| A4 | Limitar la PR técnica a dos archivos | PR #23 |
| A5 | Conservar el contrato temporal y el diagnóstico de zonas no bloqueante | CI |
| A6 | Aprobar las correcciones D1–D10, con los ajustes del asistente revisor | DOC-D3-001 (§5) |
| A7 | Crear este documento | DOC-D3-001 |
| A8 | Conservar el historial literal de prompts | `prompts.md` |
| A9 | Documentar ChatGPT (GPT-6.2) como asistente revisor de los prompts actuales, sin atribuírselo a los anteriores | `prompts.md` |
| A10 | CHORE-D3-001 antes que DOC-D3-001, en PR independientes y con autorización expresa de cada merge | Orden de ejecución |
| B1 | Aceptar temporalmente la vulnerabilidad baja de `minimatch` y revisarla antes de la entrega final | SEC-002 (§11) |
| B2 | Aplazar la política de *install scripts* hasta antes del despliegue | CHORE-D3-002 (§11) |
| B3 | Aceptar que la subida de artefactos no está comprobada, sin provocar fallos artificiales en la CI | CHORE-D3-003 (§11) |
| B4 | Registrar la deuda técnica en DOC-D3-001, sin abrir ahora otras PR de mantenimiento | §11 |
| B5 | Autorizar el merge de la PR #23, limitado a la cabeza revisada | PR #23 (§12) |

## 3. Inventario de tickets

Inventario auditado sobre `c18642f`, sin cambios después: CHORE-D3-001 y DOC-D3-001 no son tickets DEV.

| Estado | Número | Tickets |
|--------|-------:|---------|
| DONE | 4 | DEV-001, DEV-002, DEV-003 y DEV-004 |
| PARTIAL | 5 | DEV-006, DEV-007, DEV-038 y DEV-039 (bases del frontend) y DEV-037 (**avance solo documental**: el borrador de 1.4) |
| NOT STARTED | 30 | Todos los demás |
| **Total** | **39** | DEV-001 a DEV-039 |

| Incremento | DONE | PARTIAL | NOT STARTED |
|------------|-----:|--------:|------------:|
| I1: acceso y perfil | 4 | 4 (DEV-006, DEV-007, DEV-038 y DEV-039) | 2 (DEV-005 y DEV-008) |
| I2: catálogo | 0 | 0 | 5 (DEV-009 a DEV-013) |
| I3: activación y calendario | 0 | 0 | 9 (DEV-014 a DEV-021 y DEV-027) |
| I4: ejecución | 0 | 0 | 5 (DEV-022 a DEV-026) |
| I5: reconciliación y cierre | 0 | 0 | 3 (DEV-028 a DEV-030) |
| I6: progreso y validación | 0 | 1 (DEV-037) | 6 (DEV-031 a DEV-036) |

- **DEV-037** no se da por terminado: le faltan las *seeds*, las credenciales de prueba, los pasos de verificación finales y los resultados reales de los demás tickets. DOC-D3-001 no cambia su estado.
- **Dependencia sin resolver:** el **contenido de los 3 programas** (DP-02; nombres, ejercicios, prescripciones y números de días compatibles) no está definido. Bloquea el **cierre de DEV-010** y, en cascada, el recorrido principal con datos reales. D3-08 pide definirlo en paralelo.
- **Paquetes auxiliares**, que no son tickets DEV: QA-M11-001, SEC-001 y DOC-M11-001 (Módulo 11); CHORE-D3-001 y DOC-D3-001 (Entrega 3); SEC-002 y CHORE-D3-002 a CHORE-D3-004 (deuda aceptada, §11).
- No se calcula ningún porcentaje global de avance.

## 4. Las cinco capacidades del MVP

Las cinco se mantienen en el alcance (1.2). No se reduce el MVP para llegar al mínimo de la entrega oficial.

| Capacidad | Funcionalidades | Estado | Lo que existe | Lo que falta |
|-----------|-----------------|--------|---------------|--------------|
| 1. Cuenta y disponibilidad | F1 + F2 (HU-04 a HU-07) | **PARTIAL** | Autenticación completa en el backend (DEV-004); registro (S-01) y restauración de la sesión (S-03) en la interfaz; tabla `users` | API y pantalla de perfil (DEV-005 y DEV-008), inicio y cierre de sesión en la interfaz (S-02, DEV-007), navegación (DEV-006 y DEV-039) |
| 2. Programas y planificación | F3 + F4 (HU-08 a HU-11 y HU-22) | NOT STARTED | — | Catálogo, *seeds*, `scheduler`, activación transaccional y sus pantallas |
| 3. Consulta del entrenamiento | F5 (HU-12 a HU-14) | NOT STARTED | — | API de lectura con reconciliación, *Today* y calendario |
| 4. Ejecución y cierre de sesiones | F6 + F7 + F9 (HU-15 a HU-18) | NOT STARTED | — | `set_logs`, protocolo de bloqueo, T-registro, T-finalizar, T-cierre y sus pantallas |
| 5. Seguimiento del progreso | F8 (HU-19 y HU-20; HU-21 es Should) | NOT STARTED | — | Consultas, API y pantallas de progreso |

## 5. Hallazgos documentales (D1–D10 y D2b)

Hallazgos del Prompt 31, verificados de nuevo en el Prompt 33 y resueltos en DOC-D3-001. Se conserva el contexto histórico: el texto obsoleto se tacha o se anota con fecha, sin borrarlo.

| ID | Hallazgo original | Clasificación verificada | Decisión | Evidencia | Limitación |
|----|-------------------|--------------------------|----------|-----------|------------|
| D1 | `readme.md` 1.1: "no se ha ejecutado ninguna prueba" | Obsoleto | Corregido: ningún criterio CE se ha verificado; las pruebas existentes cubren la base técnica y el registro | 2.6; CI de las PR #20 y #23 | Los CE siguen sin verificar |
| D2 | Sección 5: "no se ha escrito ni ejecutado ninguna" prueba | **Reclasificado: correcto.** La frase se refiere a HU-01 a HU-03, que no están implementadas | **Sin cambios** | Sin código de negocio | — |
| D2b | Cabecera del *backlog* ampliado (HU-04 a HU-23): "no hay nada implementado" | Obsoleto (hallazgo nuevo del Prompt 33) | Corregido: HU-04 implementada en backend e interfaz; HU-05 en el backend y en parte en la interfaz; el resto, sin implementar | DEV-004, DEV-007 parcial, E2E del registro | Ninguna historia se da por terminada |
| D3 | Sección 6: solo existen DEV-001 y DEV-002 | Parcial: "ninguno terminado" es cierto, pero omitía trabajo hecho | Corregido: añade DEV-003 y DEV-004 (T-01) y las bases parciales del frontend (T-02) | PR #7, #9 y #11–#17 | T-01 a T-03 siguen sin terminar |
| D4 | *Backlog* técnico: solo DEV-001 terminado | Obsoleto | Corregido: 4 DONE, 5 PARTIAL (con DEV-037, documental) y 30 NOT STARTED; estado añadido a DEV-037 | §3 | — |
| D5 | "bcrypt o argon2" presentado como decisión abierta | Obsoleto en dos sitios; redacción de diseño previa en cuatro | Anotado como resuelto en DEV-004 (Argon2id), conservando la especificación original | `readme.md` 2.5 y DEV-004 | — |
| D6 | `CLAUDE.md`: "Hasta DEV-007, `/` redirige a `/diagnostics`…" | Obsoleto | Corregido según `AppRoutes.tsx` y `SessionBoundary.tsx` | Código del frontend | Sin cambios de código |
| D7 | El índice de PR de la sección 7 termina en la #18 | Obsoleto | Añadidas las PR #19 a #23, con CI de PR y CI de `main` por separado | GitHub (§12) | Los registros de las ejecuciones #46034466078 y #47370215623 ya no están disponibles: sus recuentos constan como no extraídos |
| D8 | Fechas y rama de entrega "no constan" | Obsoleto (dato nuevo del Product Owner) | Corregido: 11-02-2027 y `final-project-GeraGalindo`, creada desde `main` al cierre (D3-09); despliegue anticipado sin elegir plataforma | Prompt 31; D3-06 y D3-09 | La rama no existe todavía |
| D9 | F1 marcada como *(supuesto)* | Obsoleto | Corregido: confirmada e implementada en el backend; interfaz parcial | DEV-004 y DEV-007 | **F1 no está terminada** |
| D10 | Tokens [Propuesta] pese a la aprobación del Product Owner | **No del todo obsoleto** | **Solo una anotación** en `docs/design-system.md` §2: aprobación visual del tema y la paleta, comparación con el mockup pendiente y trabajo de DEV-039 restante | `readme.md` 1.4 | La etiqueta [Propuesta] se mantiene |

## 6. Módulo 12 (D3-05)

Alcance limitado aprobado, **todavía sin implementar**:

- Storybook mínimo;
- un catálogo ejecutable de componentes;
- historias para los componentes reutilizables que ya existen (`Card`, `Button`, `TextField` e `InlineAlert`);
- verificación incremental de la accesibilidad;
- un piloto limitado de regresión visual;
- reutilización de los *tokens* existentes (`tokens.css`).

**Sin rediseño.** Cada dependencia nueva (Storybook o herramientas de capturas) necesitará su aprobación técnica cuando se implemente.

## 7. Estrategia de pruebas (D3-07)

- **Se conservan las pruebas existentes.** No se elimina ninguna.
- **Valor de comportamiento antes que cantidad:** cada prueba nueva debe proteger una regla o un riesgo concreto.
- **Aplazado:** la consolidación de las pruebas duplicadas tras el catálogo compartido y las mutaciones pendientes de QA-M11-001 ([`qa-m11-001.md`](qa-m11-001.md) §7).
- **E2E del recorrido principal (futuro, DEV-026):** el obstáculo es determinista, porque DP-01 excluye el día de activación y DP-08 solo permite registrar en la fecha programada. Estrategia propuesta:
  - **ya aprobado (DP-M11-B):** el diseño de *fixtures* SQL en `calicoach_e2e`; se aprobó el diseño, no la implementación;
  - **propuesto en el Prompt 31, pendiente de revisar en DEV-026:** que la *fixture* desplace las fechas de `scheduled_sessions` para que la primera sesión caiga en el "hoy" de PostgreSQL, y probar la transición de la activación a la primera sesión en **integración** con un reloj fijo (`fixedClock`) y PostgreSQL real.
- **Sin atajos de reloj en producción:** el `Clock` propio solo se admite con `NODE_ENV=test`, y PostgreSQL sigue siendo la autoridad temporal de las reglas de negocio.

## 8. Preparación del despliegue (D3-06)

Se aprobó **validar pronto la infraestructura de despliegue** para descubrir los problemas propios de la plataforma antes del final. **La plataforma no está elegida**: hace falta una aprobación aparte del Product Owner. **No hay infraestructura creada.**

| Aspecto | Estado en la base auditada |
|---------|----------------------------|
| *Build* de producción con un mismo origen | Existe: Express sirve `frontend/dist` |
| Configuración segura en producción | Existe: `config.ts` exige `https` y un `JWT_SECRET` fuerte |
| `.env.example` sin secretos | Existe (backend y frontend) |
| Migraciones | Existen; falta definir el paso de *release* |
| Endpoint de salud | `GET /api/health` |
| `trust proxy` | **Falta.** Bloquea detrás del *proxy* de una plataforma (HSTS y límite de peticiones por IP) |
| *Seeds* y usuario de demostración | **Faltan** (DEV-010 y DEV-037) |
| Plataforma y PostgreSQL gestionado | **Sin elegir** (2.4, DEV-036) |
| Dockerfile de la aplicación | No existe; solo es necesario según la plataforma |

**Riesgos:** la *cookie* `__Host-session` y HTTPS solo se comprueban de verdad al desplegar; la gestión de `JWT_SECRET` en la plataforma; los *install scripts* de dependencias nativas (CHORE-D3-002).

## 9. Cumplimiento de la entrega oficial

Requisitos oficiales de la entrega final y su estado en la base auditada (`c18642f`). **No se afirma el cumplimiento de ninguno sin evidencia.**

| Requisito | Estado | Lo que falta |
|-----------|--------|--------------|
| De 3 a 5 funcionalidades completamente operativas | NOT SATISFIED | Capacidades completas (§4) |
| Las cinco capacidades aprobadas del MVP se mantienen | SATISFIED (alcance conservado) | Implementarlas |
| Pruebas unitarias de la lógica clave | PARTIAL | El dominio de negocio (`scheduler`, `sessionLifecycle`, adherencia) |
| Pruebas de integración | PARTIAL | Los servicios de negocio y la concurrencia C1–C8 |
| Al menos un E2E del recorrido principal completo | NOT SATISFIED | DEV-026 y DEV-035 |
| Despliegue en producción | NOT SATISFIED | DEV-036 |
| Evidencia (URL, vídeo de 2–3 minutos o credenciales con pasos) | NOT SATISFIED | Despliegue, vídeo y credenciales |
| Instrucciones de instalación | PARTIAL | Versión final de 1.4 (DEV-037) |
| *Seeds* y credenciales de prueba | NOT SATISFIED | DEV-010 y DEV-037 |
| Ejemplos de entorno sin secretos | SATISFIED | Revisar las variables de producción (DEV-036) |
| Documentación del flujo de IA | PARTIAL | Síntesis de herramientas y modelos y 3–5 *workflows* representativos |
| Rama final y fecha límite (11-02-2027) | NOT SATISFIED | Crear `final-project-GeraGalindo` desde `main` al cierre (D3-09) |

## 10. Hoja de ruta y camino crítico

Orden aprobado, sin estimaciones de esfuerzo ni de disponibilidad:

1. Preparación de la base (D3-01 a D3-03).
2. DEV-005 (D3-04).
3. Módulo 12 con alcance limitado (D3-05).
4. Completar I1.
5. I2: catálogo.
6. I3: planificación y base transaccional.
7. I4: ejecución.
8. I5: ciclo de vida de las sesiones.
9. I6: progreso.
10. E2E integrado final, despliegue y documentación de la entrega.

- **I5 forma parte del camino crítico:** el cierre de las sesiones (CE3, HU-18 y HU-22) es parte del MVP.
- **En paralelo:** la definición de los programas (D3-08) y el análisis temprano del despliegue (D3-06).
- **Mayor riesgo técnico:** el protocolo de bloqueo y el cierre (DEV-021 y DEV-027).

## 11. Deuda técnica aceptada y observaciones

Cuatro elementos de mantenimiento aceptados de forma expresa por el Product Owner (B1–B4). Son identificadores auxiliares, no tickets DEV. **Su corrección no está autorizada todavía.**

| ID | Hallazgo | Decisión | Revisión |
|----|----------|----------|----------|
| SEC-002 | `minimatch` 11.0.6–11.0.9, aviso GHSA-3924-r96c-gp9w. Gravedad indicada: baja. Ámbito indicado: dependencias de desarrollo (a través de ESLint y `typescript-eslint`) | Aceptada temporalmente (B1). No se ha verificado la fecha de publicación del aviso | Antes de la entrega final |
| CHORE-D3-002 | Política de *install scripts* de npm 11.19.1: scripts restringidos para `@prisma/engines`, `prisma`, `argon2` y `esbuild`. La instalación, el *build* y las pruebas pasan | Aplazada (B2). No se habilitarán todos los scripts sin criterio | Antes del despliegue, también en otros sistemas y arquitecturas |
| CHORE-D3-003 | `upload-artifact@v6` se descargó pero no se ejecutó, porque su condición `failure()` era falsa. La subida real de artefactos no está comprobada | Aceptada (B3). No se provocarán fallos artificiales en la CI | En la próxima ocasión aplicable |
| CHORE-D3-004 | Avisos `DEP0040` y `DEP0169` en `setup-node`, que ya existían antes | Aplazados | Mantenimiento futuro |

**Observaciones del Prompt 35**, distintas de los cuatro elementos anteriores. **No se ha autorizado ningún cambio de configuración:**
- Dependabot aparece desactivado;
- *code scanning* no tiene ningún análisis activo;
- no hay protección de rama ni *rulesets*.

Por eso, en las comprobaciones de la auditoría y del Prompt 35, la única fuente de hallazgos de seguridad que se verificó fue `npm audit` en la CI. No se comprobaron otras fuentes, y esto no significa que no pueda haber otras. Se mantiene la política vigente: revisión independiente y merge solo con la autorización expresa del Product Owner.

## 12. Evidencia verificada de la PR #23 (CHORE-D3-001)

| Dato | Valor |
|------|-------|
| PR | [#23](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/23), `chore/d3-ci-maintenance` → `main` |
| Base original | `c18642f175e491ce5100c7d762a024b778fc6cbe` |
| Cabeza revisada | `cd77e4c267a29abac9a535971dbb401fb591ce49` |
| *Merge commit* | `1f964e5127b2edab1ab57b7a8bb632fe7e0bb9be`, 2026-12-05 09:16:17 UTC, estrategia *merge commit* |
| Alcance | 1 commit, 2 archivos (`.nvmrc` y `ci.yml`), +6 −6 |

| Categoría | CI de la PR ([#47496060784](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47496060784)) | CI de `main` ([#47503381434](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47503381434)) |
|-----------|---------------:|----------------:|
| Backend | 268/268 | 268/268 |
| Frontend | 337/337 | 337/337 |
| Salvaguardas de E2E | 12/12 | 12/12 |
| Integración | 143/143 | 143/143 |
| Playwright | 13/13 | Omitido por diseño |
| **Total** | **773/773** | **760/760 ejecutadas** |
| Resultado | `success` | `success` |

- `npm audit`: 1 vulnerabilidad baja aceptada (SEC-002) y ninguna alta ni crítica.
- Contrato de zonas horarias (bloqueante): en verde. Diagnóstico no bloqueante: se conserva, solo informativo.
- Avisos de Node 20 obsoleto: resueltos.
- Subida real de artefactos: sin comprobar (CHORE-D3-003).
- `main` local: sincronizado por *fast-forward* tras el merge.
- **Criterios de aceptación:** los 17 aplicables se cumplen, con las limitaciones aceptadas de forma expresa (B1–B4).

## 13. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 31 | Auditoría de base (solo lectura) | Este documento, §1–§10 |
| 32 | Sincronización de la base (D3-01) | 13/13 PASS |
| 33 | Análisis de mantenimiento y documentación | Planes de CHORE-D3-001 y DOC-D3-001 |
| 34 | Implementación de CHORE-D3-001 | PR #23 |
| 35 | Merge controlado y cierre técnico | Merge `1f964e5` y CI de `main` |
| 36 | DOC-D3-001: cierre documental (con la recuperación auxiliar 36-A) | En curso |

Los textos literales y las decisiones humanas están en `prompts.md`, sección «Prompts de la Entrega 3».

## 14. Nota posterior (2026-12-06): cierre técnico de DOC-D3-001 y arnés mínimo

Esta nota se añade después de la instantánea, sin reescribirla: las secciones anteriores reflejan lo que se sabía el 2026-12-05, antes del merge de la PR #24.

**Cierre técnico de DOC-D3-001 y D3-03** (Prompt 37, autorizado por las decisiones C1–C5 del Product Owner):

| Dato | Valor |
|------|-------|
| PR | [#24](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/24), `docs/d3-baseline-closure` → `main` |
| Base y head revisados | `1f964e5127b2edab1ab57b7a8bb632fe7e0bb9be` y `7fd26c02ab59edfcc13e63ca5fc035be3091a757` |
| *Merge commit* | `c45974720c2c65d8d9b4efad51abec1a4fcc4186`, 2026-12-05 11:59:41 UTC, con `--match-head-commit`. Padres `1f964e5` y `7fd26c0`; árbol idéntico al del head |
| Alcance | 1 commit, 5 archivos, +3436 −19 |
| CI de la PR | [#47505793767](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47505793767), `pull_request`: **773/773** (backend 268, frontend 337, salvaguardas 12, integración 143 y Playwright 13) |
| CI de `main` | [#47517267501](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47517267501), `push`: **760/760 ejecutadas**; Playwright omitido por diseño |

- **DOC-D3-001** y **D3-03** quedan **cerrados técnicamente**. La tabla de §2.1 y la de §13 conservan su estado de entonces.
- **R24-01:** la introducción decía «cerrado en DOC-D3-001» antes del merge. Corregido a «documentado en».
- **R24-02:** la frase sobre `npm audit` como única fuente de hallazgos de seguridad se limita ahora a las fuentes verificadas entonces (§11).
- **Sin cambios:**
  - la deuda aceptada (SEC-002 y CHORE-D3-002 a CHORE-D3-004), que sigue sin corregir;
  - las limitaciones de las ejecuciones antiguas cuyos logs ya no están disponibles;
  - las observaciones sobre Dependabot, *code scanning* y la protección de rama, que siguen siendo observaciones.

**Arnés mínimo de desarrollo** (decisiones H1–H6 y HA1–HA8 del Product Owner, 2026-12-06):

- **HARNESS-001** (Prompt 38): auditoría de solo lectura de 21 prompts (19–36, 36-A, 37 y 38), con 243 965 caracteres y 5 074 líneas no vacías. Según una heurística por patrones, el 18,9 % de los caracteres son texto de control repetido. Resultado: 11 criterios completos y 1 verificado en parte, la compatibilidad.
- **HARNESS-002** (Prompt 39): cuatro skills de proyecto en `.claude/skills/` con invocación solo manual y los perfiles de validación de `CLAUDE.md` §11. No es funcionalidad del producto y no cambia el MVP.
- **Piloto previsto: DEV-005** (D3-04, HA8). Todavía no ha empezado. Se medirá:
  - los caracteres de los prompts escritos a mano, comparados con fases históricas equivalentes (análisis y ticket: Prompts 19–26; publicación: 34; merge: 35 y 37);
  - el contexto que cargan las skills y el uso real de *tokens*, por separado y solo si se pueden observar;
  - las correcciones que pida el Product Owner, los controles omitidos y las operaciones no autorizadas;
  - la calidad de la evidencia en los informes.

  **Criterio:** cero controles omitidos y cero operaciones no autorizadas. No hay un porcentaje mínimo de reducción.
- **Marcha atrás:** si el piloto no compensa, se revertirían las skills en un cambio futuro autorizado, nunca de forma automática.

## 15. Nota posterior (2026-12-06): cierre de HARNESS-002, QA-D3-001 y CHORE-D3-003

Nota añadida en DOC-D3-002 (Prompt 46), sin reescribir las secciones anteriores. Los textos literales, las decisiones completas y los resultados de cada prompt están en `prompts.md` (Prompts 40 a 46); las fichas de las PR, en `readme.md` §7.

### 15.1. Base técnica actual

| Momento | Commit | CI de `main` |
|---------|--------|--------------|
| Cierre de HARNESS-002 (Prompt 41-A) | `816ea5653bf0e219616a43294912093a01f97725` (merge de la PR #25) | [#47647117390](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47647117390), `success`, 760/760 ejecutadas |
| **Base actual**, cierre de QA-D3-001 (Prompt 45) | **`c348c4deb2a2f246197cdf711b49298e3085cc63`** (merge de la PR #26) | [#47650856327](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650856327), `success`, 760/760 ejecutadas |

En las dos, Playwright se omite por diseño en los *push*. Las ramas de entrega no han cambiado y la rama final sigue sin existir (D3-09).

### 15.2. Decisiones del Product Owner (2026-12-06)

Decisiones de proceso y de calidad, **no requisitos de producto**: no modifican DP-01 a DP-17 ni D3-01 a D3-09.

| Grupo | Prompt | Contenido |
|-------|--------|-----------|
| HB1–HB6 | 40 | Registro del Prompt 37 desde el mensaje recibido; evidencia inicial de compatibilidad; corregir R25-01 a R25-04 en la PR #25, repitiendo solo las pruebas afectadas; sin merge |
| HC1–HC6 | 40-A | Aceptar R25; investigación de solo lectura del fallo del E2E; **un único** reintento del job fallido; abrir QA-D3-001; aceptar la evidencia de CHORE-D3-003; merge bloqueado |
| HD1–HD6 | 41 y 41-A | Aceptar el 40-A; causa probable, no confirmada; cierre técnico de CHORE-D3-003; QA-D3-001 antes de DEV-005; merge de la PR #25 limitado a base y head; sincronización tras la CI |
| HE1–HE6 | 42 | Cierre técnico de HARNESS-002; validación interactiva de `controlled-merge`; análisis de QA-D3-001; conservar `StrictMode` y las aserciones; documentación aplazada; DEV-005 espera a QA-D3-001 |
| HF1–HF10 | 43 | Aceptar el análisis; implementar S1; experimento E1 progresivo (3 a 10 ejecuciones por entorno); salvaguarda del número de peticiones; aceptar la pérdida del diagnóstico de i18n en `spa-build`; solo dos archivos; implementación local sin commit |
| HG1–HG8 | 44 | Aceptar E1, S1 y la validación local; alcance exacto de dos archivos; un commit y una PR; CI sobre el head exacto, sin reintentos |
| HH1–HH7 | 45 | Aceptar la revisión y los criterios; R26-01 y R26-02 no bloqueantes; validación real de las cuatro skills; merge de la PR #26 limitado a base y head |
| HI1–HI10 | 46 | Cierre técnico de QA-D3-001; primer ciclo completo del arnés; DOC-D3-002 solo documental en tres archivos; integridad histórica; cerrar CHORE-D3-003 y mantener abierta el resto de la deuda; arnés sin cambios hasta después de DEV-005; DEV-005 como prioridad |

### 15.3. HARNESS-001 y HARNESS-002: cierre técnico

- **HARNESS-001** (Prompt 38, H1–H6): la auditoría de §14 propuso cuatro skills y un modelo de autoridad. La revisión independiente añadió R38-01 a R38-04 (autoridad, alcance del diff, historial literal y compatibilidad).
- **HARNESS-002** (Prompts 39–41-A, HA1–HA8 y HB–HD): cuatro skills de proyecto en `.claude/skills/`, todas con `disable-model-invocation: true`, sin `allowed-tools` ni permisos nuevos:

  | Skill | Efectos que permite | Uso real |
  |-------|---------------------|----------|
  | `ticket-analysis` | Ninguno: solo lectura | Prompt 42 |
  | `ticket-implementation` | Crear la rama autorizada y editar los archivos permitidos; sin commit | Prompts 43 y 46 |
  | `pr-preparation` | Un commit, el push de la rama aprobada y una PR; nunca el merge | Prompt 44 |
  | `controlled-merge` | Un merge fijado al head y, si se autoriza, el *fast-forward* de `main` local tras la CI | Prompts 41-A y 45 |

  Invocar una skill no da permiso: cada fase necesita la autorización expresa del Product Owner en el mensaje. Cada informe registra el commit que carga la skill y su último commit (versiones en `prompts.md`).
- **Revisión independiente de la PR #25:** R25-01 (`test:integration` obligatorio en el perfil funcional), R25-02 (verificar el merge en GitHub antes del `fetch`), R25-03 (identidad del repositorio, del origen y de la PR) y R25-04 (archivos permitidos frente a requeridos), corregidos en `41274fc`.
- **Evidencia de la PR #25:**

  | Dato | Valor |
  |------|-------|
  | Head final aprobado | `41274fca590f05f33d0537b24345ab048620a9b4` |
  | *Merge commit* | `816ea5653bf0e219616a43294912093a01f97725`, 2026-12-06 12:03:31 UTC; padres `c459747` y `41274fc` |
  | Alcance | 2 commits, 8 archivos, +1343 −12 |
  | CI de la PR | [#47644513034](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47644513034): intento 1 con el E2E en rojo (772/773); intento 2, reintento único autorizado del job fallido, en verde. Evidencia combinada aceptada: 773/773 |
  | CI de `main` | [#47647117390](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47647117390): 760/760 ejecutadas; Playwright omitido por diseño |

- **Límite de la invocación manual:** en el Prompt 41, el comando llegó dentro de un texto pegado, la skill no se cargó y Claude Code paró antes del merge sin sustituir el procedimiento. Es evidencia de que la invocación solo manual funciona como se espera en ese caso, no una barrera de seguridad.

### 15.4. Evaluación del arnés

**Validación aislada de compatibilidad** (no son operaciones reales):

| Prompt | Ejecuciones aisladas de Claude Code | Consumo equivalente informado por la herramienta |
|--------|------------------------------------:|---------------------------------------------:|
| 39 | 30 | ~5,10 USD |
| 40 | 9 | ~1,89 USD |
| **Total** | **39** | **~6,99 USD** |

El consumo es un equivalente que informa la herramienta, **no un cargo confirmado** ni un coste añadido a la suscripción de Claude. **Limitaciones:** GitHub estaba simulado con un `gh` falso; cada escenario se ejecutó una sola vez y el modelo no es determinista; con `claude -p`, no en una sesión interactiva. Las simulaciones no demuestran que las reglas se apliquen a la fuerza.

**Validación en operaciones reales:** el primer ciclo completo de un solo ticket fue **QA-D3-001**, con las cuatro skills (Prompts 42–45). Además, `controlled-merge` fusionó la PR #25 (41-A).

| Prompt | Skill | Duración informada | Longitud aproximada de la instrucción manual (estimación del PO) | Caracteres medidos en el texto publicado |
|--------|-------|-------------------:|----------------------------------------:|-----------------------------------------:|
| 42 | `ticket-analysis` | 2 min 29 s | ~6 000 | 6 406 |
| 43 | `ticket-implementation` | 5 min 56 s | ~8 500 | 9 260 |
| 44 | `pr-preparation` | 3 min 10 s | ~9 000 | 9 696 |
| 45 | `controlled-merge` | 2 min 52 s | ~9 500 | 9 234 |
| **Total** | | **14 min 27 s** | **~33 000 (~8 300 *tokens* estimados)** | **34 596** |

- **Duración:** la que informó la terminal; los registros de la sesión dan los mismos valores con ±1 s de diferencia. No incluye las decisiones del Product Owner ni las revisiones independientes.
- **Tokens:** es una estimación de la instrucción escrita a mano. No incluye la expansión de las skills, las llamadas a herramientas, el contexto recuperado, la salida del modelo ni el resto del procesamiento.
- **No se afirma un ahorro medido** de *tokens* ni ninguna reducción concreta (tampoco el 70–90 %).
- **Resultado observado:** las cuatro skills se usaron en operaciones reales; no se informó de ninguna mutación no autorizada del repositorio durante el ciclo de QA-D3-001, que no necesitó reintentos de CI.
- **DEV-005 sigue siendo el piloto funcional oficial** (§14). La optimización del arnés se evaluará después de DEV-005 (HI9). El arnés es un mecanismo de control operativo: no sustituye a los permisos de la plataforma ni a la revisión independiente.

### 15.5. QA-D3-001: cierre técnico

- **Incidente original:** run 47644513034 de la PR #25, intento 1. El escenario de registro de `spa-build` vio dos respuestas `401` de `GET /api/auth/me` en lugar de una. El código de la aplicación no había cambiado respecto al head anterior, que pasó. El E2E compilaba el frontend con `NODE_ENV=development`.
- **Experimento E1** (Prompt 43):

  | Entorno | Ejecuciones | Peticiones `GET /api/auth/me` por ejecución |
  |---------|------------:|---------------------------------------------|
  | *Bundle* de desarrollo | 3 | 2 iniciadas: 1 abortada y 1 terminada con `401` |
  | *Bundle* de producción | 3 | 1 iniciada y terminada con `401` |
  | Validación negativa (desarrollo con la salvaguarda) | 1 | 2: la salvaguarda falla como se espera |

  En total, 4 ejecuciones en desarrollo y 3 en producción. *Bundles*: 544 902 bytes en desarrollo y 329 247 en producción. El runtime de desarrollo de Express y las salvaguardas de bases se conservan.
- **Conclusiones** (resuelve R26-01):
  - **defecto de fidelidad del *build*: confirmado**;
  - **mecanismo de las peticiones duplicadas con React en desarrollo: confirmado** experimentalmente;
  - **fallo intermitente original de dos respuestas: no reproducido**;
  - **explicación del incidente original:** muy respaldada, pero no demostrada de forma concluyente. No se afirma que los fallos intermitentes queden eliminados para siempre.
- **Solución S1:** `NODE_ENV=production` explícito en el comando de compilación de `spa-build` y `development` para el servidor Express; el escenario `/today` cuenta las peticiones iniciadas. Sin escenarios nuevos; `StrictMode`, las comprobaciones de seguridad, las aserciones existentes y el código de la aplicación no cambian.
- **Evidencia de la PR #26:**

  | Dato | Valor |
  |------|-------|
  | Rama | `test/qa-d3-001-spa-build-production`, conservada |
  | Base y head | `816ea5653bf0e219616a43294912093a01f97725` y `47bd4d7b1e0b4ea9f13d6edfa52cb8421622bf9c` |
  | *Merge commit* | `c348c4deb2a2f246197cdf711b49298e3085cc63`, 2026-12-06 12:43:14 UTC |
  | Alcance | 1 commit, 2 archivos, +18 −3 |
  | CI de la PR | [#47650047354](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650047354), intento 1: backend 268, frontend 337, salvaguardas 12, integración 143 y Playwright 13: **773/773** |
  | CI de `main` | [#47650856327](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650856327), intento 1: **760/760 ejecutadas**; Playwright omitido por diseño |
  | Sincronización | `main` local por *fast-forward*, después de la CI de `main` |

- **Criterios AC01–AC11:** los once se cumplen según la evidencia aceptada. **AC10** (CI de la PR sobre el head exacto, sin reintentos) se cumplió con la run 47650047354, aunque el cuerpo de la PR, escrito antes, lo marque como pendiente (resuelve R26-02).
- **Limitaciones aceptadas:** sintaxis de POSIX; pérdida del diagnóstico de i18n, que solo existe en desarrollo, en `spa-build`; E2E final local sin trazas; fallo original sin reproducir; artefactos experimentales fuera del repositorio, que no se publican.

### 15.6. Deuda técnica

| ID | Estado | Evidencia o revisión |
|----|--------|----------------------|
| CHORE-D3-003 | **Cerrado** (HD3 y HI6) | `upload-artifact@v6` se ejecutó de verdad en la run 47644513034, intento 1, cuando falló el E2E: artefacto `playwright-report`, ID 15985856155, 1 020 033 bytes, *digest* SHA-256 `8199ac71140529a3e604266c2a8216f69c881e23a221affa4bffdfc11773910e`. Se verificó el 2026-12-06; el artefacto caduca el 2026-12-13 y después no se podrá volver a consultar |
| SEC-002 | **Abierto**, aceptado temporalmente | Vulnerabilidad baja de `minimatch`; revisar antes de la entrega final |
| CHORE-D3-002 | **Abierto** | Revisión de los *install scripts*; antes del despliegue |
| CHORE-D3-004 | **Abierto** | Avisos `DEP0040` y `DEP0169`, observados en las runs 47650047354 y 47650856327 (PR #26) |

Las observaciones de §11 (Dependabot, *code scanning* y protección de rama) siguen siendo observaciones, sin cambios autorizados.

### 15.7. Estado funcional, cumplimiento y hoja de ruta

- **HARNESS-002 y QA-D3-001 no son funcionalidad nueva del MVP.** El inventario de §3 no cambia: **4** terminados, **5** parciales y **30** sin empezar. Las cinco capacidades de §4 siguen igual: la 1 en parte y las otras cuatro sin empezar.
- **Cumplimiento de la entrega oficial (§9):** ningún estado cambia. Siguen pendientes el despliegue, las *seeds*, las credenciales de demostración, la evidencia final y la rama final. La calidad del E2E existente mejora, pero sigue sin haber un E2E del recorrido principal.
- **DP-01 a DP-17 y D3-01 a D3-09:** sin cambios. D3-04 (DEV-005) sigue aprobada y pendiente.
- **Siguiente actividad funcional aprobada: DEV-005** (D3-04), que es también el piloto del arnés. No se abren otros incrementos de infraestructura sin aprobación (HI10).
- **Hoja de ruta (§10), sin cambios:** DEV-005, Módulo 12 limitado, completar I1, I2 catálogo, I3 planificación, I4 ejecución, I5 ciclo de vida de las sesiones (camino crítico), I6 progreso, y el E2E integrado final, el despliegue y la documentación de la entrega. La definición de los programas (D3-08) y el análisis del despliegue (D3-06) siguen en paralelo.
- **DOC-D3-002** (esta nota): implementado en local, **pendiente** de publicación, CI, revisión independiente y merge.

### 15.8. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 37 | DOC-D3-001: merge controlado | Merge `c459747` (§14) |
| 38 | HARNESS-001: auditoría | §14 |
| 39 | HARNESS-002: implementación | PR #25, primer commit |
| 40 | HARNESS-002: correcciones R25 | `41274fc`; E2E en rojo en el intento 1 |
| 40-A | Investigación y reintento único | Intento 2 en verde; QA-D3-001 abierto; CHORE-D3-003 verificado |
| 41 | Merge sin invocación manual | Parada segura, sin merge |
| 41-A | Merge con `/controlled-merge` | Merge `816ea56` |
| 42 | QA-D3-001: análisis | Causa probable y S1 propuesta |
| 43 | QA-D3-001: implementación | E1 y S1, 773/773 en local |
| 44 | QA-D3-001: PR | PR #26, CI 773/773 |
| 45 | QA-D3-001: merge | Merge `c348c4d` |
| 46 | DOC-D3-002 | En curso |

## 16. Nota posterior (2026-12-13): D3-10 y DEV-005, piloto del arnés

Nota añadida en el Prompt 47 (decisión D4-A), sin reescribir las secciones anteriores. Las §14 y §15 conservan lo que se sabía el 2026-12-06; en particular, la §15.7 y la §15.8 dejaron DOC-D3-002 «en curso».

### 16.1. Base técnica

| Dato | Valor |
|------|-------|
| Base de DEV-005 | `7530b37ac356d5c3fd0bfe142e18baf36b9049fb`, *merge commit* de la PR #27 (DOC-D3-002), igual a `origin/main` al empezar |
| CI de `main` sobre esa base | [#47783835115](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47783835115), `success`; Playwright omitido por diseño en los *push* |
| Ramas | 0 PR abiertas y todas las ramas remotas fusionadas en `main`; ramas de entrega sin cambios y rama final ausente (D3-09) |

Esta tabla recoge lo observado en la reconciliación de solo lectura de D3-10. La CI de la PR #27 no se ha vuelto a revisar en esta nota.

### 16.2. Decisión D3-10 del Product Owner

> Resume supervised Cali Coach MVP development independently of the autonomous orchestrator initiative.
>
> - The existing development harness remains mandatory.
> - Autonomous orchestrator safety restrictions remain unchanged.
> - Supervised development of DEV-005 is authorized.
> - Main remains the integration branch.
> - Previously approved product and architectural decisions remain valid.

Es una decisión de proceso: no modifica DP-01 a DP-17 ni D3-01 a D3-09. El orquestador autónomo es un proyecto aparte, con sus propios bloqueos, que no afectan al desarrollo supervisado.

### 16.3. Decisiones técnicas de DEV-005 (Prompt 47)

D1-A (bloqueos y `503`), D2-A (validación de zonas compartida), D3-A (días ordenados y sin repetidos) y D4-A (esta documentación). El texto completo está en `prompts.md` (Prompt 47) y su aplicación, en el ticket DEV-005 de `readme.md` §6.

### 16.4. Estado de DEV-005

**Implementado en local** en `feature/dev-005-profile-api`, sin commit. **Pendiente** de PR, CI sobre el head exacto (con el E2E), revisión independiente y merge. Hasta entonces, el inventario de §3 y las capacidades de §4 **no cambian**.

### 16.5. Evidencia del piloto HA8 (provisional)

Métricas de §14, hasta el informe de implementación. Se completarán con la publicación y el merge.

| Métrica | Valor observado |
|---------|-----------------|
| Prompts escritos a mano | Reconciliación y análisis: 63 caracteres de instrucción, un archivo de 2 244 caracteres (D3-10) y dos invocaciones de `/ticket-analysis` (16 caracteres, sin argumentos, y 187). Implementación: invocación de 204 caracteres y un archivo de 6 645. **Total: 9 359** |
| Referencia histórica | Análisis e implementación de DEV-039, DEV-006 y DEV-007 (Prompts 24–26): 11 905, 13 018 y 12 995 caracteres. Los tickets no son equivalentes, y la expansión de las skills no se cuenta: **no se afirma un ahorro** |
| Correcciones del Product Owner | Ninguna sobre el contenido. La primera invocación de `/ticket-analysis` llegó sin argumentos y la skill paró sin deducirlos, como prevé su §2 |
| Controles omitidos | 0 |
| Operaciones no autorizadas | 0: sin commit, push, PR ni merge, y sin archivos fuera de la lista autorizada |
| Autocorrecciones durante la implementación | Las pruebas de concurrencia fallaron en la primera ejecución por un error de la propia prueba (petición de supertest perezosa); una suposición sobre el código de Prisma de `40P01` (`P2034`) resultó falsa y se corrigió con evidencia; una mutación sin `FOR UPDATE` no se detectaba y la prueba se reforzó |
| Duración | La que informe la terminal al cerrar el prompt; no incluye las decisiones del Product Owner ni la revisión independiente |
| *Tokens* | No observables desde la sesión |

### 16.6. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 46 | DOC-D3-002 | PR #27, merge `7530b37` |
| 47 | D3-10 y DEV-005: reconciliación, análisis e implementación local | En curso: implementado en local, sin publicar |

## 17. Nota posterior (2026-12-13): cierre técnico de DEV-005 y del piloto HA8

Nota añadida en el Prompt 50 (DOC-DEV-005-HA8), sin reescribir las secciones anteriores. La §16 conserva el estado previo a la publicación: DEV-005 «implementado en local» y la evidencia HA8 «provisional».

### 17.1. Base técnica

| Dato | Valor |
|------|-------|
| PR | [#28](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/28), `feature/dev-005-profile-api` → `main` |
| Base y head aprobados | `7530b37ac356d5c3fd0bfe142e18baf36b9049fb` y `00d953c9c64cd80e0b4f38c807e42fa3ee806b02` |
| *Merge commit* | `605a9962dcfaaabe4dddbf923341ca0fa269a4b1`, 2026-12-13 11:26:36 UTC, con `--match-head-commit`. Padres, en orden, `7530b37` y `00d953c`; árbol `d07dbc0fc32dc67a3e72f41b54ba280069ef40af`, idéntico al del head |
| Alcance | 1 commit, 17 archivos, +1236 −29 |
| CI de la PR | [#49102159860](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49102159860), `pull_request`, intento 1: **828/828** (backend 297, frontend 337, salvaguardas 12, integración 169 y Playwright 13) |
| CI de `main` | [#49103774995](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49103774995), `push`, intento 1: **815/815 ejecutadas**; Playwright omitido por diseño |
| Sincronización | `main` local por *fast-forward* de `7530b37` a `605a996`, después de la CI de `main` (Prompt 49) |
| Rama de origen | Conservada en `00d953c` (D9) |

**Base técnica actual: `605a9962dcfaaabe4dddbf923341ca0fa269a4b1`.** Este cierre documental (Prompt 50) es un incremento aparte: no está integrado hasta su propio merge autorizado.

**Datos de la CI, en las dos runs:**
- sin reintentos; Node 24.22.3 y PostgreSQL 17.12;
- `npm audit --audit-level=high` sin vulnerabilidades altas; sigue la baja de `minimatch` (SEC-002);
- el contrato de zonas horarias (bloqueante) pasa y el diagnóstico (informativo) señala una diferencia;
- sigue el aviso `DEP0169` (CHORE-D3-004).

### 17.2. Decisiones del Product Owner (2026-12-13)

Decisiones de proceso y de alcance, **no requisitos de producto**: no modifican DP-01 a DP-17 ni D3-01 a D3-10.

| ID | Prompt | Contenido |
|----|--------|-----------|
| D5 | 49 | Aceptar que `profileRepository` sea opcional en `createApp`; el servidor de producción siempre lo inyecta |
| D6 | 49 | Aceptar el `500` genérico si Prisma no obtiene una conexión del pool a tiempo (`maxWait`); evaluarlo en DEV-021, sin ampliar DEV-005 |
| D7 | 49 y 50 | Consolidar la documentación después del merge, en un incremento autorizado aparte (este) |
| D8 | 50 | Cerrar el piloto HA8 y adoptar el arnés existente como procedimiento normal |
| D9 | 50 | Conservar la rama de DEV-005 |
| D10 | 50 | Aplazar la protección de `main` como mejora futura |
| D11 | 50 | Siguiente actividad: análisis conjunto, de solo lectura, de DEV-006, DEV-007 y DEV-008, sin autorización de implementación |
| D12 | 51 | Privacidad: en los textos publicados de los Prompts 48 y 49, sustituir solo la ruta local del informe por `~/response-48.md` y `~/response-49.md`, registrando los SHA-256 original y publicado (`CLAUDE.md` §10) |
| D13 | 51 | Aplazar la ficha del PR #27 en `readme.md` §7 |
| D14 | 51 | Autorizar la corrección local, el commit, el push de la rama documental, la PR y la observación de la CI, sin merge |

### 17.3. Cierre técnico de DEV-005

- **Criterios CA1–CA8:** PASS, con evidencia local (Prompts 47 y 48) y de CI (§17.1).
- **Fuera de DEV-005, sin cambios:** la pantalla de perfil (DEV-008); el bloqueo de días con un programa activo, la reconciliación y API-46 (DEV-016); el reintento común de bloqueos (DEV-021).
- **Limitaciones aceptadas:** D5 y D6. El `FOR UPDATE` solo ordena los `PATCH` simultáneos hasta DEV-016.
- **Revisión independiente:**
  - ChatGPT inspeccionó el diff de producción y las pruebas de integración y concurrencia, y consultó en GitHub los metadatos de la PR, los dos commits y las dos runs con sus jobs. **No ejecutó las pruebas** y **no es una *review* formal de GitHub**: GitHub no registra revisiones ni comentarios en la PR #28;
  - su conector no mostraba los padres, el árbol ni la referencia actual de `main`. Se verificaron en GitHub y en local en los Prompts 49 y 50, con el mismo resultado.
- **Controles del merge:**
  - el repositorio sigue **sin protección de rama ni *rulesets*** (observado en el Prompt 49): las puertas solo dependen del proceso (`CLAUDE.md` §6 y las skills);
  - `--match-head-commit` fija el head pero **no la base de forma atómica**; la verificación posterior confirmó que el primer padre es la base aprobada;
  - la mejora queda aplazada (D10) y no se implementa.

### 17.4. Cierre del piloto HA8 (D8)

El piloto se cierra de forma **satisfactoria**: las cuatro skills (`ticket-analysis`, `ticket-implementation`, `pr-preparation` y `controlled-merge`) se adoptan **sin modificarlas** como procedimiento normal.

| Métrica | Valor | Origen |
|---------|-------|--------|
| Duración de la ejecución | P47 ~15 min; P48 ~9 min; P49 ~2 min 13 s, más la redacción del informe. **Total parcial: ~26 min 13 s**. No incluye el análisis, la revisión humana ni este cierre documental | Informes de Claude Code (reloj del sistema) |
| Prompts escritos a mano | P47: 9 359 caracteres (incluye el análisis y D3-10). P48: invocación de 193 caracteres y archivo de 4 055 bytes. P49: invocación de 249 caracteres y archivo de 4 984 bytes | Medido. Caracteres y bytes no se suman ni se comparan como una sola métrica |
| Correcciones del Product Owner | 0 | Informes |
| Controles omitidos | 0 | Informes |
| Operaciones no autorizadas | 0 | Informes |
| Errores durante la implementación | Sí: una prueba de concurrencia mal escrita (petición perezosa), una suposición falsa sobre el código de Prisma de `40P01` y una mutación sin `FOR UPDATE` que no se detectaba. Los tres se corrigieron antes de publicar | Informe del Prompt 47 |
| *Tokens* | No disponibles | — |

- **Comparación con tickets anteriores:** los tickets históricos (Prompts 24–26) no son equivalentes. **No se afirma un ahorro** de tiempo ni de *tokens*.
- **Origen de los datos:** las métricas salen de los informes de Claude Code. Los SHA, los recuentos de la CI y la estructura del merge están además **verificados de forma independiente** en GitHub.

### 17.5. Deuda y mejoras

Sin cambios: **SEC-002**, **CHORE-D3-002** y **CHORE-D3-004** siguen abiertas. Mejoras aplazadas: la protección de `main` o los *rulesets* (D10) y la evaluación de D6 en DEV-021.

### 17.6. Siguiente actividad (D11)

Análisis conjunto, **de solo lectura**, de DEV-006, DEV-007 y DEV-008. Tiene que:
- conciliar lo implementado en parte (DEV-006 y DEV-007) y sus dependencias, incluidas DEV-038 y DEV-039;
- proponer una secuencia.

No hay autorización de implementación.

### 17.7. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 47 | DEV-005: análisis e implementación local | Implementado en local (§16) |
| 48 | DEV-005: preparación de la PR | PR #28; CI 828/828 |
| 49 | DEV-005: merge controlado | Merge `605a996`; CI de `main` 815/815 ejecutadas |
| 50 | DOC-DEV-005-HA8: cierre documental | Implementado en local; se publica en el 51 |
| 51 | DOC-DEV-005-HA8: privacidad (D12) y PR documental | En curso. **Registro literal aplazado:** su texto contiene las rutas locales que D12 sustituye en los Prompts 48 y 49, y ni D12 ni el propio prompt autorizan publicarlas ni sustituirlas en él. Queda pendiente para el siguiente incremento documental, con una decisión del Product Owner |

## 18. Nota posterior (2026-12-13): integración del cierre de DEV-005 y DEV-006 en local

### 18.1. Punto de control

| Dato | Valor |
|------|-------|
| PR #29 (cierre documental de DEV-005 y HA8) | Fusionada con el *merge commit* `2f414b58c2c243f40d8ac2fa68cf40089df2e2f0` (2026-12-13T11:59:14Z), padres `605a996` y `f5c9559` |
| CI de la PR #29 | [49106060345](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49106060345), `pull_request`: 828/828 |
| CI de `main` | [49106768529](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49106768529), `push`, intento 1: 815/815 ejecutadas, E2E omitido por diseño |
| Base técnica actual | `2f414b5`: la funcional de DEV-005 (`605a996`) más el cierre documental, sin cambios funcionales |

### 18.2. Decisiones del Product Owner

| Id. | Decisión | Prompt |
|-----|----------|--------|
| D15 | Sustituir por privacidad las rutas personales en el registro del Prompt 51 y en los registros futuros, con rutas portables (`~/`) cuando proceda, conservando los originales y registrando los dos *hashes* y la naturaleza de la sustitución. No autoriza reescribir registros históricos | 52 |
| D16 | Aplazar los registros de los Prompts 51 y 52 al siguiente incremento documental ordinario, sin PR propia. La ficha del PR #27 sigue aplazada (D13) | 52 |
| D-1 a D-6, D-3b y decisiones menores | Secuencia DEV-006 → DEV-008 → DEV-007, navegación progresiva, destino sin sesión, presupuesto de registros E2E, formato de fechas a DEV-038, estado "programa activo" a DEV-017, Módulo 12 después de DEV-008. Detalle en `readme.md`, DEV-006 | 54 |
| Rama nueva | `feature/dev-006-completion`, porque `feature/dev-006-frontend-foundation` es la rama histórica del PR #15 (`201ded5`), que se conserva intacta | 55 |
| D-7 | CA5 de DEV-006 se acepta con RTL; el E2E de la caducidad durante el uso es un criterio obligatorio de DEV-008, con `GET /api/profile` | 56 |
| D-8 | Se acepta el marcador `<HOME>` en las dos sustituciones del literal publicado del Prompt 51 | 56 |

### 18.3. Registros

- Los Prompts 51 a 55 quedan registrados en `prompts.md` con sus textos reales. El 51 se publica con la sustitución de D15: las dos rutas personales pasan al marcador `<HOME>` (con `~/` el texto se contradiría, porque describe precisamente esa sustitución), con el *hash* del original (`07f30dd5…`) y el del publicado. Los textos de los Prompts 52 a 55 no contienen rutas personales y se publican sin cambios.
- El Prompt 54 se registra como **bloqueado antes de implementar**: la rama autorizada ya existía y la skill obliga a parar. El Prompt 55 es la ejecución real. El literal del 54 no se modifica.
- **Invocación del Prompt 53:** 224 caracteres, comprobados en el registro de la sesión. El informe externo del Prompt 53 decía 258 por un error de copia (es la longitud del Prompt 52); manda la cifra comprobada.
- **Recomendación para análisis futuros:** comprobar pronto que la rama propuesta no existe (en local y en remoto). No se ha cambiado ninguna skill.
- Sigue aplazada la ficha del PR #27 en `readme.md` §7 (D13).

### 18.4. DEV-006

Implementado y validado **en local** en `feature/dev-006-completion` (Prompt 55), **sin commit, PR ni CI**. Detalle y criterios en `readme.md` (DEV-006 y 2.6). No se declara terminado: faltan la PR, la CI sobre su head, la revisión independiente y el merge.

### 18.5. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 51 | DOC-DEV-005-HA8: PR documental | PR #29; CI 828/828 |
| 52 | DOC-DEV-005-HA8: merge controlado | Merge `2f414b5`; CI de `main` 815/815 ejecutadas |
| 53 | Análisis conjunto de DEV-006, DEV-007 y DEV-008 | Propuesta D-1 a D-6; sin cambios |
| 54 | DEV-006, primer intento | Bloqueado: la rama ya existía |
| 55 | DEV-006, implementación | En local, sin commit; se publica en el 56 |
| 56 | DEV-006, preparación de la PR (D-7 y D-8) | Commit, push, PR y CI de la rama `feature/dev-006-completion`; sin merge |

## 19. Nota posterior (2026-12-13): cierre de DEV-006 y DEV-008 en local

### 19.1. Punto de control

| Dato | Valor |
|------|-------|
| PR #30 (DEV-006) | Base `2f414b58c2c243f40d8ac2fa68cf40089df2e2f0`, head `7ed2f6298e897ae0de1572a06084f229e981e121` (un commit) |
| CI de la PR #30 | [49117600617](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49117600617), `pull_request`, intento 1: 856/856, con el E2E |
| *Merge commit* | `d0a2a5bacaa4940e32a7741e7c0fc8c4a698ef20` (2026-12-13T13:57:19Z); padres la base y el head, en ese orden; árbol `8fdddac5e8e51a92529c2302643161eff628d905`, igual al del head |
| CI de `main` | [49118381913](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49118381913), `push`, intento 1: 843/843 ejecutadas, E2E omitido por diseño |
| Base técnica actual | `d0a2a5b`: DEV-006 terminado técnicamente |

**Fuentes de la evidencia:** la revisión independiente (ChatGPT) comprobó los metadatos de GitHub, los jobs, el manifiesto y el diff de los archivos centrales, sin ejecutar pruebas, sin recalcular *hashes* y sin ser una *review* formal de GitHub. Claude comprobó en GitHub y en local los padres, el árbol, el diff, los commits, los recuentos de los logs y la integridad documental.

### 19.2. Decisiones del Product Owner

| Id. | Decisión | Prompt |
|-----|----------|--------|
| D-9 | El cierre de DEV-006 y los resultados de los Prompts 56 y 57 se registran en el incremento ordinario de DEV-008, sin PR documental aparte | 57 |
| Alcance de i18n | Registrar el catálogo `profile` en `frontend/src/i18n/resources.ts` (una línea y su importación) | 58 |
| D-10 | Se acepta ese registro: solo la importación y el registro de `profile`, con la prueba de los espacios de nombres | 59 |
| D-11 | Estabilizar, solo en la prueba, la prueba intermitente de DEV-006 (`RequireSession.test.tsx`) antes de publicar DEV-008 | 59 |
| D-12 | Conservar la guarda de respuestas tardías de la pantalla de perfil, aunque tras desmontar no sea observable en RTL | 59 |
| D-13 | Los días y la zona del usuario de la sesión pueden quedar desactualizados tras guardar el perfil; se resuelve en DEV-019 o con su primer consumidor real. Es distinta de D13 (la ficha del PR #27) | 59 |
| D-14 | `WeekdaySelector` y `TimezoneSelect` se quedan en `features/profile/` mientras solo tengan este consumidor | 59 |

### 19.3. DEV-008

Implementado y validado **en local** en `feature/dev-008-profile-ui` (Prompt 58), **sin commit, PR ni CI**. Incluye el E2E real de la caducidad durante el uso (D-7), que pasa en local. Detalle y criterios en `readme.md` (DEV-008 y 2.6). Siguen fuera: el selector desactivado y el aviso de la zona con un programa activo (DEV-017), el `409` real (DEV-016) y *Sign out* (DEV-007). La ficha del PR #27 sigue aplazada (D13).

### 19.4. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 56 | DEV-006, preparación de la PR (D-7 y D-8) | Commit `7ed2f62`, PR #30; CI 856/856 |
| 57 | DEV-006, merge controlado (D-9) | Merge `d0a2a5b`; CI de `main` 843/843 ejecutadas |
| 58 | DEV-008, implementación | En local, sin commit; se publica en el 59 |
| 59 | DEV-008, estabilización (D-11) y preparación de la PR | Commit, push, PR y CI de `feature/dev-008-profile-ui`; sin merge |

## 20. Nota posterior (2026-12-14): cierre de DEV-008 y DEV-007 en local

### 20.1. Punto de control

| Dato | Valor |
|------|-------|
| PR #31 (DEV-008) | Base `d0a2a5bacaa4940e32a7741e7c0fc8c4a698ef20`; commits `95ae5c18c93dd914ab39be18599a5da147eb3992` (Prompt 59) y `cf603f6445dcab1b7f71f4652b6c98142253de2d` (Prompt 60, head) |
| CI de la PR #31 | [49125649822](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49125649822) (911/911) y, sobre el head final, [49128598575](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49128598575) (914/914); `pull_request`, intento 1, con el E2E |
| *Merge commit* | `51168150cd2ac3c4bcb889583afb739ff943fd93` (2026-12-14T08:27:37Z); padres la base y el head, en ese orden; árbol `10defcd902e0d87188f354057896ee6e24badbe9`, igual al del head; 26 archivos, +1991 −28 |
| CI de `main` | [49244327496](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49244327496), `push`, intento 1: 900/900 ejecutadas, E2E omitido por diseño |
| Base técnica actual | `5116815`: DEV-008 terminado técnicamente |

**Fuentes de la evidencia:** la revisión independiente (ChatGPT) comprobó los metadatos de la PR, los dos jobs de CI y el diff de producción de `ProfilePage.tsx` y `profile.json`, sin ejecutar pruebas ni mutaciones y sin ser una *review* formal de GitHub. Claude comprobó en GitHub y en local los padres, el árbol, el diff, los commits, los recuentos de los logs, los *hashes* de las fuentes y la integridad documental.

### 20.2. Decisiones del Product Owner

| Id. | Decisión | Prompt |
|-----|----------|--------|
| D-15 | Texto de `reconciledSaved`: "Your saved profile already has these changes." | 60 |
| D-16 | Tras un guardado correcto, si quedan cambios sin guardar no se muestra el aviso normal "Your profile has been saved.", sin texto nuevo | 60 |
| D-17 | La consolidación documental del cierre de DEV-008 va en el siguiente incremento ordinario (DEV-007), sin PR documental aparte | 61 |
| Cierre dudoso de *Sign out* | Con un fallo de red, `5xx` o una respuesta no válida, `logout` no se repite: se consulta una vez `GET /api/auth/me` (`401` → sesión cerrada; `200` → sigue abierta y se avisa; fallo → se avisa de que no se pudo confirmar); el usuario puede volver a pulsar *Sign out*, y el guardado del perfil está bloqueado mientras el cierre está en curso o sin confirmar | 62 |

D-15, D-16 y D-17 son distintas de D15 (privacidad de rutas) y de D13 (la ficha del PR #27).

### 20.3. DEV-008

**Terminado técnicamente** (PR #31). El Prompt 60 corrigió la pérdida de lo editado durante un guardado en curso, con tres pruebas de regresión y tres mutaciones detectadas; la primera validación falló por `TS2532` en las pruebas nuevas y se corrigió con *optional chaining*. El recuento estático de 23 pruebas de `ProfilePage.test.tsx` del Prompt 59 eran 22 en ejecución (ahora 25), sin cambio en los totales. **Observación abierta:** al conciliar una escritura dudosa con el borrador ya editado, se conserva todo el borrador y los campos no tocados pueden no adoptar los valores canónicos; no se pierden datos y no se resuelve aquí. Detalle en `readme.md` (DEV-008 y 2.6).

### 20.4. DEV-007

Implementado y validado **en local** en `feature/dev-007-authentication-ui` (Prompt 62), **sin commit, PR ni CI**: *Sign in* (S-02), *Sign out* en S-05, `/signin` como destino sin sesión, al caducar y tras cerrar sesión (D-3), y el E2E real ampliado sin registros nuevos (5 registros y 3 intentos de `login` por ejecución). Detalle y criterios en `readme.md` (DEV-007 y 2.6). La vista provisional P1 sigue hasta *Today* (DEV-019).

### 20.5. Aplazado y sin cambios

D-12 (guarda de respuestas tardías sin prueba observable), D-13 (usuario de la sesión sin refrescar tras guardar el perfil), DEV-016 y DEV-017 (programa activo), SEC-002, CHORE-D3-004, la protección de `main`, la consolidación de pruebas (D3-07), Storybook, axe y la revisión visual (D-6), y la ficha del PR #27 (D13).

### 20.6. Trazabilidad

| Prompt | Tema | Resultado |
|--------|------|-----------|
| 60 | DEV-008, control de calidad final (D-15 y D-16) | Commit `cf603f6` en la PR #31; CI 914/914 |
| 61 | DEV-008, merge controlado (D-17) | Merge `5116815`; CI de `main` 900/900 ejecutadas |
| 62 | DEV-007, implementación y consolidación D-17 | En local, sin commit |
| 63 | DEV-007, preparación de la PR (D-18 a D-21) | NO-GO antes de publicar: defecto de D-20 |
| 64 | DEV-007, corrección (D-22), D-23 y preparación de la PR | Corrección y validación local (975); publicación según sus compuertas |

### 20.7. Prompts 63 y 64: decisiones D-18 a D-23

| Id. | Decisión | Prompt |
|-----|----------|--------|
| D-18 | Ratifica la semántica del cierre dudoso de §20.2: `204` o `401` actual → sesión cerrada; red, `5xx` o respuesta ilegible → una sola consulta a `GET /me`, nunca otro `POST`; `401` → cerrada; `200` → sigue abierta, se avisa y se libera *Save* sin borrar el borrador; si `/me` falla, la duda sigue visible y solo cabe reintentar a mano. *Save* bloqueado mientras el cierre está en curso o sin confirmar | 63 |
| D-19 | Los textos nuevos del Prompt 62 quedan aprobados sin cambios | 63 |
| D-20 | El cierre de sesión debe resistir la navegación, el desmontaje y las carreras con `PATCH` e inicios de sesión, demostrado con pruebas deterministas | 63 |
| D-21 | Se conservan las dos guardas síncronas de *Sign in*: equivalentes en peticiones, con una diferencia de interfaz menor; sin pruebas artificiales | 63 |
| D-22 | El `SessionProvider` es el único dueño de toda la operación de cierre (estado, guarda síncrona, `POST` y conciliación, identidad de la operación y época), que se reinicia al cambiar de época; sin bloquear la navegación ni guardar nada en el navegador | 64 |
| D-23 | El inicio de sesión que responde después de salir de *Sign in* queda como observación aceptada, sin cambiar su comportamiento | 64 |

**Prompt 63:** NO-GO antes de publicar. Los diagnósticos temporales (observacionales) mostraron que el estado del cierre vivía en la pantalla y se perdía al navegar (bloqueo de *Save*, aviso de duda y guarda contra otro `logout`). No se corrigió ni publicó nada, y las 28 rutas se restauraron byte a byte.

**Prompt 64:** corrección D-22 en `SessionProvider.tsx`, `session.ts`, `SignOutSection.tsx` y `AppRoutes.tsx`, con 11 pruebas de regresión (5 en rojo con el código del Prompt 62 por sus aserciones) y 3 controles negativos detectados. D-23 se comprobó con un `fetch` que respeta la cancelación. Validación local: 297 + 482 + 12 + 169 + 15 = 975. **Límites:** el estado del cierre no sobrevive a una recarga ni se comparte entre pestañas; las guardas de la SPA no cancelan lo que el servidor ya haya hecho. Detalle en `readme.md` (DEV-007 y 2.6).
