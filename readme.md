## Índice

0. [Ficha del proyecto](#0-ficha-del-proyecto)
1. [Descripción general del producto](#1-descripción-general-del-producto)
2. [Arquitectura del sistema](#2-arquitectura-del-sistema)
3. [Modelo de datos](#3-modelo-de-datos)
4. [Especificación de la API](#4-especificación-de-la-api)
5. [Historias de usuario](#5-historias-de-usuario)
6. [Tickets de trabajo](#6-tickets-de-trabajo)
7. [Pull requests](#7-pull-requests)

---

## 0. Ficha del proyecto

### **0.1. Tu nombre completo:**

Gerardo Galindo.

### **0.2. Nombre del proyecto:**

Cali Coach

### **0.3. Descripción breve del proyecto:**

Aplicación web *mobile-first* para practicantes intermedios de calistenia. Asigna un programa de entrenamiento preconfigurado, lo distribuye en los días que el atleta puede entrenar (de 2 a 6), le muestra la sesión de cada día, registra las series realizadas y le enseña su progreso (sección 1). **Estado:** la especificación del MVP está documentada (Entrega 1). DEV-001 añade el andamiaje técnico: frontend, backend, PostgreSQL local, CI y una comprobación técnica de salud (`GET /api/health`). DEV-002 añade Prisma y la primera migración (tabla `users`). DEV-003 añade la base común del backend: configuración segura, CSRF, reglas de cuerpo, validación, formato de errores, cabeceras de seguridad y el servicio del *build* de la SPA. DEV-004 añade la autenticación del backend (registro, inicio, sesión actual y cierre; HU-04 y HU-05), terminada con el PR #9. DEV-038 añade, **de forma parcial**, la base de internacionalización del frontend: `i18next` con inglés fijo y los catálogos `common`, `auth` y `errors`. DEV-039 añade, **también de forma parcial**, los tokens del tema oscuro, los estilos globales y los componentes base `Card`, `Button`, `TextField` e `InlineAlert`. DEV-006 añade, **también de forma parcial**, React Router, el cliente HTTP y la sesión. DEV-007 añade, **también de forma parcial**, el **registro de extremo a extremo** (S-01: React → `POST /api/auth/register` → PostgreSQL → sesión) y la restauración de la sesión al recargar (S-03), con un E2E real en la CI de cada PR. Todavía no hay inicio ni cierre de sesión en la interfaz ni otras funcionalidades de negocio. **Entrega 3 (actualizado el 2026-12-06):** los paquetes auxiliares CHORE-D3-001, DOC-D3-001, HARNESS-001, HARNESS-002 (arnés de desarrollo) y QA-D3-001 (fidelidad del *build* de la SPA en el E2E) están cerrados técnicamente y **no añaden funcionalidad al MVP**. La base técnica actual es `c348c4d` y la siguiente actividad funcional es DEV-005 ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §15). **Actualización (2026-12-13):** DOC-D3-002 se integró con la PR #27 (*merge commit* `7530b37`). Con la decisión D3-10 se reanuda el desarrollo supervisado, independiente del orquestador autónomo, y **DEV-005** (API de perfil, `GET` y `PATCH /api/profile`, sin interfaz hasta DEV-008) está **terminado técnicamente**: PR #28, *merge commit* `605a996`, con la CI en verde en la PR y en `main`. La base técnica actual es `605a996` y la siguiente actividad es el análisis conjunto, de solo lectura, de DEV-006, DEV-007 y DEV-008 ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §16 y §17). **Actualización (2026-12-13, Prompt 55):** la PR #29 (*merge commit* `2f414b5`, CI de `main` en verde) integró el cierre documental de DEV-005 y del piloto HA8. Tras el análisis conjunto (Prompt 53), **DEV-006 está implementado en local** en la rama `feature/dev-006-completion`, sin commit ni PR: estructura con sesión (`AppShell`, barra superior y navegación que pasa a rail desde 1024 px, solo con *Today*), rutas protegidas, caducidad de la sesión durante el uso y estados de carga y error con reintento. La base técnica sigue siendo `2f414b5`, y el orden aprobado es DEV-006 → DEV-008 → DEV-007 ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §18). **Actualización (2026-12-13, Prompt 58):** **DEV-006 está terminado técnicamente**: PR #30, *merge commit* `d0a2a5b`, con la CI en verde en la PR y en `main`. La base técnica actual es `d0a2a5b`. **DEV-008 está implementado en local** en la rama `feature/dev-008-profile-ui`, sin commit ni PR: la pantalla de perfil (pestaña *Profile*, días de entrenamiento y zona horaria) con `GET` y `PATCH /api/profile`, y el E2E real de la caducidad de la sesión durante el uso (D-7). Faltan el inicio y el cierre de sesión en la interfaz (DEV-007) ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §19). **Prompt 59:** DEV-008 se publica en una PR, sin merge; antes se estabilizó una prueba intermitente de DEV-006 (D-11). **Actualización (2026-12-14, Prompts 60 a 64):** **DEV-008 está terminado técnicamente**: PR #31, *merge commit* `5116815`, con la CI en verde en la PR y en `main`. La base técnica actual es `5116815`. **DEV-007 está implementado en local** en la rama `feature/dev-007-authentication-ui`, pendiente de PR: inicio de sesión (*Sign in*, S-02), cierre de sesión en *Profile* (S-05), con su estado en el `SessionProvider` (D-22), y, sin sesión o cuando caduca, la pantalla de acceso es *Sign in* (`/signin`, D-3) ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §20).

### **0.4. URL del proyecto:**

**No disponible todavía.** No hay ningún despliegue (DEV-036, sección 6; criterio de éxito CE6). En la Entrega 2 la aplicación se ejecuta en local (1.4).

**Entrega 3 (decisión D3-06, 2026-12-05):** la validación inicial del despliegue se adelanta para detectar pronto los problemas propios de la plataforma (HTTPS, la *cookie* `__Host-session` y `trust proxy`). La plataforma de alojamiento **no está elegida** y no hay infraestructura creada. Detalle en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §8.

> Puede ser pública o privada, en cuyo caso deberás compartir los accesos de manera segura. Puedes enviarlos a [alvaro@lidr.co](mailto:alvaro@lidr.co) usando algún servicio como [onetimesecret](https://onetimesecret.com/).

### 0.5. URL o archivo comprimido del repositorio

> Puedes tenerlo alojado en público o en privado, en cuyo caso deberás compartir los accesos de manera segura. Puedes enviarlos a [alvaro@lidr.co](mailto:alvaro@lidr.co) usando algún servicio como [onetimesecret](https://onetimesecret.com/). También puedes compartir por correo un archivo zip con el contenido

- **Repositorio:** https://github.com/GeraGalindo/AI4Devs-finalproject (remoto `origin`: `git@github.com:GeraGalindo/AI4Devs-finalproject.git`).
- **Visibilidad:** **público**, comprobado en GitHub el 2026-11-27. No hace falta compartir accesos.


---

## 1. Descripción general del producto

> Describe en detalle los siguientes aspectos del producto:

**Cali Coach** es una aplicación web *mobile-first* para practicantes intermedios de calistenia. Asigna al usuario un programa de entrenamiento estructurado, lo distribuye en los días que puede entrenar y le muestra cada semana cómo avanza hacia sus objetivos.

> **Estado de esta sección:** describe el **alcance planificado del MVP**. Ninguna funcionalidad se considera implementada hasta que aparezca en las secciones técnicas (2–4) y en las Pull Requests (sección 7). Los elementos marcados como *(supuesto)* están pendientes de validar, y los marcados como *(pendiente)* esperan una decisión del Product Owner.

### **1.1. Objetivo:**

> Propósito del producto. Qué valor aporta, qué soluciona, y para quién.

Ofrecer a practicantes intermedios de calistenia una **planificación de entrenamiento integrada y ajustada a su disponibilidad semanal**. Se entrega mediante programas preconfigurados con progresión semana a semana. El objetivo es que el usuario sepa en todo momento qué entrenar hoy, entrene con constancia y vea su progreso. En una fase posterior, las recomendaciones mediante IA se apoyarán sobre esta misma base.

#### Problema

| # | Problema | Cómo se manifiesta | Cómo lo aborda el MVP |
|---|----------|--------------------|-----------------------|
| P1 | Dificultad para progresar hacia habilidades de calistenia | El usuario no sabe qué ejercicios o progresiones le acercan a una habilidad concreta. | Programas preconfigurados con progresión definida semana a semana. |
| P2 | Falta de programación integrada | Rutinas sueltas (vídeos, notas, apps genéricas) sin orden ni calendario. | Un programa activo con sus sesiones asignadas a fechas concretas (un solo programa activo por usuario, DP-07). |
| P3 | Programas poco adaptados al nivel y la disponibilidad | Los planes asumen un número de días fijo que no encaja con la vida del usuario. | El usuario elige de 2 a 6 días fijos y el programa usa la distribución correspondiente. |
| P4 | Estancamientos | Repetir siempre el mismo estímulo sin una progresión planificada. | La progresión forma parte del diseño del programa, con variantes A/B distintas cuando un tipo de sesión se repite en la semana. El registro de series y repeticiones permite detectar estancamientos. La adaptación dinámica queda para la fase de IA. |
| P5 | Falta de reconocimiento del progreso | No hay un registro visible de lo conseguido, y eso desmotiva. | Historial de sesiones, desempeño registrado (series y repeticiones), porcentaje de adherencia, avance en el programa y, como deseable, hitos básicos. |

#### Público objetivo

- **Usuario principal:** practicante **intermedio** de calistenia que ya realiza los ejercicios básicos con buena técnica (dominadas, fondos, flexiones, sentadillas) y quiere estructurar su entrenamiento para seguir progresando. Entrena sin entrenador personal, normalmente en casa o en parques, y consulta la app desde el móvil durante la sesión. El nivel intermedio se describe con criterios orientativos de experiencia y capacidades, sin evaluación física obligatoria ni bloqueo del acceso por nivel (DP-03).
- **Fuera del público del MVP:** principiantes absolutos, atletas avanzados o de competición y entrenadores que gestionan a varios clientes.

#### Propuesta de valor

> *"Dime cuántos días puedes entrenar y Cali Coach te dice qué entrenar cada uno de ellos, semana a semana, hasta completar tu programa."*

- **Sin planificar por tu cuenta:** el calendario completo del programa se genera al empezar.
- **Ajustado a tu semana:** de 2 a 6 días, con una secuencia Push/Pull/Legs & Core coherente con ese número de días y variantes A/B distintas cuando un tipo se repite.
- **Progreso visible:** sabes en qué semana estás, cuántas sesiones has completado, qué series y repeticiones has hecho y, si se implementan, qué hitos has alcanzado.

#### Criterios de éxito del MVP

Son criterios de aceptación del producto. Se considerarán cumplidos solo cuando se verifiquen (tests o pruebas manuales documentadas en la sección 2.6). ~~**Hasta ahora no se ha ejecutado ninguna prueba.**~~ **Actualizado (2026-12-05, DOC-D3-001):** **todavía no se ha verificado ninguno.** Las pruebas que ya existen y se ejecutan en local y en la CI (2.6) cubren la base técnica, la autenticación y el registro; no son las pruebas de aceptación del MVP que exigen estos criterios.

| ID | Criterio | Cómo se verificará |
|----|----------|--------------------|
| CE1 | Un usuario nuevo puede registrarse, configurar sus días, elegir un programa y ver su primera sesión programada en una única sesión de uso y sin ayuda externa. | Prueba manual del flujo principal. |
| CE2 | Para cualquier combinación de días (2–6) y duración del programa, el calendario contiene exactamente `días × semanas` sesiones. Además, sigue la secuencia A/B correspondiente (RP3), empieza el próximo día disponible sin esperar al lunes y avanza en orden cronológico. | Tests unitarios de la lógica de planificación. |
| CE3 | Al terminar su fecha programada, según la zona horaria del usuario, una sesión que sigue `planned` pasa a `partial` si tiene al menos una serie registrada y a `skipped` si no tiene ninguna. Una sesión `completed` no cambia. Ninguna sesión se reprograma, y las posteriores conservan su fecha. | Tests unitarios, de integración y de concurrencia (2.6). |
| CE4 | El atleta puede registrar las series y repeticiones de cada ejercicio sin finalizar la sesión, y registrar no cambia el estado a `completed`. La vista de progreso refleja correctamente el desempeño registrado, los recuentos de `completed`, `partial` y `skipped` **por separado**, la adherencia y la semana actual. | Tests y prueba manual. |
| CE5 | El flujo principal funciona en navegadores móviles (Safari en iOS, Chrome en Android) y de escritorio, con anchos de pantalla desde **320 px** sin desplazamiento horizontal. | Prueba manual en dispositivos o emulación. |
| CE6 | La aplicación está desplegada y accesible mediante una URL. | Enlace en la sección 0.4. |

**Indicadores de producto** (se medirían tras el lanzamiento y no se usan para evaluar el MVP): porcentaje de usuarios que completan su primera semana, adherencia media (fórmula de DP-13) y tasa de finalización de programas.

### **1.2. Características y funcionalidades principales:**

> Enumera y describe las características y funcionalidades específicas que tiene el producto para satisfacer las necesidades identificadas.

#### Funcionalidades del MVP

Para que el alcance quepa en un proyecto académico de unas 30 horas, las funcionalidades se priorizan así: **Imprescindible**, sin la cual no hay MVP; **Deseable**, que se implementará si el tiempo lo permite.

| ID | Funcionalidad | Descripción | Problema | Prioridad |
|----|---------------|-------------|----------|-----------|
| F1 | Registro e inicio de sesión | Cuenta con email y contraseña para guardar el programa y el progreso de cada usuario. ~~*(supuesto)*~~ *(confirmada; implementada en el backend en DEV-004. Interfaz parcial en DEV-007: el registro está hecho; el inicio y el cierre de sesión siguen pendientes. F1 no está terminada. **Actualización (Prompt 62):** el inicio y el cierre de sesión están implementados en local, pendientes de PR)* | — | Imprescindible |
| F2 | Configuración de disponibilidad | El usuario elige entre 2 y 6 **días fijos** de la semana (por ejemplo, lunes, miércoles y viernes). **No se pueden cambiar mientras haya un programa activo** (DP-06). | P3 | Imprescindible |
| F3 | Catálogo de programas preconfigurados | Programas con nivel, objetivo, **duración en semanas** y sesiones por tipo y variante (Push A/B, Pull A/B, Push-Pull A, Legs & Core A/B). Las variantes A y B de un mismo tipo son sesiones diferentes, que pueden variar en ejercicios, volumen, intensidad y objetivo; su contenido concreto se definirá más adelante. Cada sesión indica ejercicios, series, repeticiones o tiempo y descanso. Las repeticiones prescritas son **fijas**, sin rangos (DP-05). Los programas se cargan como datos semilla: el catálogo inicial tiene **3 programas de 6 semanas** (DP-02, DP-04), cuyo contenido está por definir. | P1, P2, P4 | Imprescindible |
| F4 | Inscripción y generación del calendario | Al inscribirse, el sistema genera todas las sesiones del programa y las asigna a fechas según las reglas de planificación (ver abajo). Solo hay **un programa activo** por usuario (DP-07). | P2, P3 | Imprescindible |
| F5 | Sesión del día y calendario | Vista de la sesión de hoy (o de la próxima) con sus ejercicios, más un listado de las sesiones con su estado: `planned`, `completed`, `partial` o `skipped`. | P2 | Imprescindible |
| F6 | Finalizar sesión | El atleta finaliza **explícitamente** la sesión del día, que pasa a `completed`. Es la única forma de llegar a ese estado: registrar series no completa la sesión. Para finalizar hace falta **al menos una serie registrada** (DP-09). | P5 | Imprescindible |
| F7 | Cierre automático del día | Al terminar su fecha programada, según la zona horaria del usuario, una sesión que sigue `planned` pasa a `partial` (si tiene al menos una serie registrada) o a `skipped` (si no tiene ninguna). No se recupera, y las sesiones posteriores conservan su fecha. | P2 | Imprescindible |
| F8 | Panel de progreso | Semana actual / total. Recuentos de `completed`, `partial` y `skipped`, mostrados **por separado**. Adherencia (%), con la fórmula de DP-13, o "sin datos" si no hay sesiones evaluables. Consulta del desempeño registrado en F9. | P5 | Imprescindible |
| F9 | Registro de ejecución | Anotar las series realmente hechas en cada ejercicio de la sesión del día (repeticiones o, en los ejercicios por tiempo, segundos; DP-11), sin necesidad de finalizarla. Solo en su fecha programada (DP-08) y como mucho tantas series como las prescritas (DP-10). Registrar no cambia el estado. Si la sesión termina como `partial`, sus registros se conservan. Sirve para consultar el desempeño del atleta, no solo su adherencia. | P4, P5 | Imprescindible |
| F10 | Hitos de reconocimiento | Hitos simples calculados a partir del historial (por ejemplo, primera sesión, primera semana completa, programa finalizado). | P5 | Deseable |

#### Capacidades principales del MVP

Para presentar el producto, las nueve funcionalidades imprescindibles se agrupan en cinco capacidades. **Es solo una forma de presentarlas, no una redefinición:** F1–F10, sus descripciones y sus prioridades no cambian, y la cobertura detallada sigue en las matrices de las secciones 5 y 6.

| Capacidad principal | Funcionalidades | Historias Must (sección 5) | Incrementos (sección 6) |
|---------------------|-----------------|----------------------------|-------------------------|
| Gestión de cuenta y disponibilidad | F1 + F2 | HU-04, HU-05, HU-06 y HU-07 | I1 |
| Programas y planificación | F3 + F4 | HU-08, HU-09, HU-10, HU-11 y HU-22 | I2, I3 (HU-22 en I5) |
| Consulta del entrenamiento | F5 | HU-12, HU-13 y HU-14 | I3, I4 (HU-14) |
| Ejecución y cierre de sesiones | F6 + F7 + F9 | HU-15, HU-16, HU-17 y HU-18 | I4, I5 (núcleo del cierre adelantado a I3) |
| Seguimiento del progreso | F8 | HU-19 y HU-20; HU-21 es Should (DP-16) | I6 |

- **F10 (hitos, Deseable)** queda fuera de las cinco capacidades y del alcance obligatorio del MVP (DP-17, HU-23).
- Algunas historias tocan más de una capacidad: HU-07 (zona horaria) se configura en el perfil, pero la matriz de la sección 5 la asocia a F7 porque decide cuándo vence una sesión; HU-11 cubre F4 y F5; HU-14 y HU-20 usan los registros de F9; HU-22 cubre F4, F8 y RP6. La tabla las coloca en la capacidad de su pantalla principal.

#### Reglas de planificación

| Días/semana | Secuencia de sesiones |
|-------------|-----------------------|
| 2 | Push A, Pull A |
| 3 | Push A, Pull A, Push-Pull A |
| 4 | Push A, Pull A, Push B, Pull B |
| 5 | Push A, Pull A, Legs & Core A, Push B, Pull B |
| 6 | Push A, Pull A, Legs & Core A, Push B, Pull B, Legs & Core B |

- **RP1.** Cada programa define su duración en semanas. El atleta elige entre 2 y 6 días fijos por semana. El total de sesiones es `días por semana × semanas`.
- **RP2.** El programa empieza el **próximo día disponible** de los que ha seleccionado el atleta, sin esperar necesariamente al lunes. El día de la activación queda excluido aunque sea un día elegido: la primera sesión es el siguiente día elegido **posterior** a la activación, según la zona horaria del perfil (DP-01).
- **RP3.** Las sesiones se asignan **en orden cronológico** a los días seleccionados, siguiendo la secuencia de la tabla. Cuando un tipo aparece dos veces por semana, sus variantes A y B son sesiones diferentes.
- **RP4.** Cada bloque de N sesiones consecutivas forma una semana del programa, donde N es el número de sesiones semanales. Esa semana no tiene por qué coincidir con la semana natural.
- **RP5.** Al terminar su fecha programada, según la zona horaria del usuario, una sesión que sigue `planned` se cierra automáticamente: pasa a `partial` si tiene al menos una serie registrada y a `skipped` si no tiene ninguna. Una sesión `completed` no cambia. Ninguna sesión se reprograma, y las posteriores conservan su fecha.
- **RP6.** El programa termina cuando ninguna de sus sesiones sigue `planned`, es decir, cuando todas están en un estado final (`completed`, `partial` o `skipped`).

#### Estados de una sesión

| Estado | Significado | ¿Final en el MVP? |
|--------|-------------|-------------------|
| `planned` | Sesión programada y abierta. Se pueden registrar series y finalizarla durante su fecha. | No |
| `completed` | Sesión finalizada explícitamente por el atleta, con al menos una serie registrada (F6, DP-09). | Sí |
| `partial` | Su fecha programada terminó con al menos una serie registrada, pero sin que el atleta la finalizara. Conserva sus registros. | Sí |
| `skipped` | Su fecha programada terminó sin ninguna serie registrada. | Sí |

`partial` y `skipped` son resultados distintos del cierre automático (F7, RP5). Registrar series no cambia el estado a `completed`.

#### Decisiones del Product Owner

Las decisiones que estaban abiertas, entre ellas el inicio el mismo día, el número de programas, el criterio de "intermedio", el cambio de disponibilidad, el programa activo único, la fórmula de adherencia y la duración de la sesión de autenticación, ya están **confirmadas**. Ver el registro DP-01 a DP-17 más abajo. Su impacto técnico se detalla en 2.1.

#### Registro de decisiones del Product Owner (DP-01 a DP-17)

El Product Owner ha resuelto las 17 decisiones que estaban abiertas. **Todas están [Confirmada].** Esta tabla es la referencia, y las demás secciones remiten a ella. "Dónde se aplica" indica las partes del README y los tickets afectados.

| ID | Decisión confirmada | Dónde se aplica | Tickets |
|----|---------------------|-----------------|---------|
| DP-01 | **Primera sesión:** el siguiente día de entrenamiento elegido **posterior** a la fecha de activación, calculada con la zona horaria IANA del perfil. El día de activación queda excluido aunque sea un día elegido. No cambia ni el total de sesiones ni su orden | RP2; 2.2 (flujo 1); 2.6; HU-01 y HU-10; sección 4 (activación) | DEV-015, DEV-016 |
| DP-02 | **Catálogo inicial:** exactamente **3 programas** preconfigurados. Sus nombres, objetivos, ejercicios y prescripciones todavía no están definidos | F3; HU-08; T-03; *seeds* | DEV-010, DEV-013 |
| DP-03 | **Nivel intermedio:** se describe con criterios orientativos de experiencia y capacidades. Sin evaluación física obligatoria ni bloqueo del acceso por nivel | Público objetivo (1.1); `programs.level` (3.2) | DEV-010, DEV-013 |
| DP-04 | **Duración:** cada programa inicial dura **6 semanas de programa**. Una semana de programa son N sesiones (RP4), no una semana natural. Total: `N × 6` sesiones | RP1, RP4; *seeds*; ejemplos de la sección 4 | DEV-010, DEV-015 |
| DP-05 | **Prescripción por repeticiones:** objetivos **fijos**, sin rangos (3 × 8, no 3 × 8–12). Los ejercicios por repeticiones y por tiempo se mantienen separados | `template_exercises` (3.2), que ya usa valores fijos: el esquema no cambia | DEV-009, DEV-010 |
| DP-06 | **Días de entrenamiento:** **no se pueden cambiar mientras haya un programa activo**. Lo aplica el backend (`409 AVAILABILITY_LOCKED`), no solo la interfaz. La zona horaria no queda afectada (ver la cuestión independiente más abajo) | F2; sección 4 (`PATCH /api/profile`); 2.2; HU-01 y HU-06 | DEV-005, DEV-008 |
| DP-07 | **Un solo programa activo por usuario**, garantizado en el backend con control de concurrencia (índice único parcial). La reconciliación previa identifica las inscripciones que ya terminaron | F4; 2.2; 3.2; sección 4 | DEV-014, DEV-016, DEV-017, DEV-018 |
| DP-08 | **Fecha de registro:** solo se pueden registrar, editar o borrar series de una sesión **en su fecha programada**, y solo se puede finalizar ese mismo día, según la zona horaria del perfil. No hay registros anticipados ni cambios retroactivos. Los estados `completed`, `partial` y `skipped` son inmutables | F7, F9; 2.2 (T-registro, T-finalizar); sección 4 | DEV-022, DEV-023 |
| DP-09 | **Finalizar exige al menos una serie registrada**, aunque no hace falta registrar todas las prescritas. Finalizar produce `completed`. Al vencer, una sesión con registros y sin finalizar pasa a `partial`, y una sin registros pasa a `skipped` | F6; estados de 1.2; 2.2; sección 4 (`409 NO_SETS_LOGGED`); HU-03 y HU-17 | DEV-023, DEV-025 |
| DP-10 | **Límite de series:** solo se pueden registrar las series prescritas para cada ejercicio (`setNumber` ≤ `targetSets`). No hay series adicionales en el MVP. Lo aplica el backend | F9; sección 4 (`422 SET_NUMBER_OUT_OF_RANGE`); HU-15 | DEV-022, DEV-025 |
| DP-11 | **Ejercicios por tiempo:** el MVP admite ejercicios medidos en repeticiones (`reps`) y en tiempo (`time`). En los de tiempo se registran los **segundos** realmente hechos, y en los de repeticiones, el número hecho. Sin conversiones entre unidades | F9; `set_logs.duration_seconds` (3.2); sección 4; HU-15 | DEV-020, DEV-022, DEV-025 |
| DP-12 | **Sesiones evaluables para la adherencia:** solo las cerradas o finalizadas (`completed`, `partial`, `skipped`), según el estado reconciliado. Las sesiones `planned`, incluida la de hoy, no cuentan | F8; 3.2 (consultas de progreso); sección 4 (`progress`) | DEV-031, DEV-032, DEV-033 |
| DP-13 | **Fórmula de adherencia:** `completed` vale 1, `partial` 0,5 y `skipped` 0. **Adherencia (%) = 100 × (completed + 0,5 × partial) / (completed + partial + skipped)**. Sin sesiones evaluables, la adherencia es "sin datos" (`null`), nunca 0 % ni una división entre cero. No es lo mismo que el porcentaje de series hechas ni que el desempeño por ejercicio | F8; sección 4; HU-03 y HU-19 | DEV-030–DEV-033 |
| DP-14 | **Abandonar o cancelar** un programa activo queda **fuera del MVP**: no hay endpoint, botón ni ticket. Un programa activo termina con el cierre ya definido (RP6) | Fuera de alcance (1.2); 2.1 | Ninguno |
| DP-15 | **Sesión de autenticación:** 7 días absolutos. Al caducar, hay que volver a iniciar sesión. Sin renovación automática. Se mantienen la cookie `HttpOnly`, `Secure` y `SameSite` y la protección CSRF | F1; 2.5; sección 4 | DEV-004 |
| DP-16 | **HU-21 sigue siendo Should.** La pantalla de historial completo no forma parte del recorrido obligatorio. Los datos históricos de inscripciones y sesiones se conservan, y los endpoints existentes no se eliminan | HU-21; S-16 (`docs/design-system.md`) | DEV-034 |
| DP-17 | **HU-23 (hitos) queda como mejora posterior.** No hay insignias, recompensas ni notificaciones en el MVP. La historia se conserva | F10; HU-23 | Ninguno |

**Decisiones de planificación de la Entrega 3 (D3-01 a D3-09).** Las aprobó el Product Owner el 2026-12-05 y están en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) (§2), con su estado de ejecución. Complementan DP-01 a DP-17 y no las modifican.

**Contenido y cuestiones que siguen abiertos.** No forman parte del registro DP:
- **Contenido de los 3 programas** (DP-02): nombres, objetivos, ejercicios, prescripciones y para qué números de días (2 a 6) es compatible cada uno. Un programa solo se puede activar para un N si tiene plantilla para cada hueco de su secuencia (2.1).

  **Debe definirse antes de cerrar DEV-010 (I2).** Hasta entonces, las *seeds* llevan contenido provisional marcado como tal.
- **Zona horaria con un programa activo** (cuestión independiente de DP-06): DP-06 solo bloquea los días. Se mantiene el contrato actual: la zona se puede cambiar, las fechas no se recalculan y el riesgo está aceptado (2.1). Si el Product Owner quisiera bloquearla también, sería una decisión nueva.

**Decisiones técnicas abiertas.** No son del Product Owner; las resuelve el equipo técnico:
- la plataforma PaaS y el dominio (2.4, DEV-036);
- ~~bcrypt o argon2; la longitud mínima de la contraseña y los umbrales del límite de peticiones (DEV-004)~~ **Resueltas en DEV-004** (sección 6): Argon2id; contraseñas de 12 a 128 caracteres; 10 peticiones de `login` cada 15 minutos y 5 de `register` cada hora, por IP;
- TanStack Query (DEV-006): **diferido** en DEV-006 parcial (decisión M7); se reevaluará cuando haya más consultas;
- la comparación con el mockup visual, que no está en el repositorio (DEV-039);
- la estrategia futura para traducir el contenido guardado (DEV-038);
- el redondeo con que la API devuelve la adherencia (sección 4).

#### Fuera de alcance del MVP

- Recomendaciones, ajustes de carga o generación de programas mediante **IA** (fase posterior).
- Soporte **PWA** (instalación, modo sin conexión, notificaciones push) y empaquetado nativo con **Capacitor** (fase posterior).
- Recuperar, reprogramar o reabrir sesiones `partial` o `skipped`, y cambiar el estado de una sesión ya cerrada. Cambiar los días de entrenamiento con un programa activo (DP-06).
- Crear o editar programas propios y disponer de un panel de administración de contenidos (los programas llegan como datos semilla).
- Biblioteca multimedia propia (vídeos o animaciones de ejercicios), evaluación automática de la técnica y tests de nivel guiados.
- Funciones sociales, rankings, mensajería y perfiles de entrenador.
- Nutrición, integración con *wearables*, pagos, suscripciones y planes Free/Pro.
- **Idiomas adicionales al inglés y selector de idioma.** La interfaz del MVP es solo en inglés (`en`), y el contenido de programas y ejercicios también. Sí forma parte del MVP la **internacionalización técnica**, es decir, la preparación del frontend para añadir idiomas después (DEV-038, sección 6). Lo que queda fuera es la **localización**: traducir y adaptar a otros idiomas o regiones, incluido el contenido guardado en la base de datos. Ver `docs/design-system.md`, sección 8.
- Análisis de la técnica mediante IA, revisión de vídeos por entrenadores y funciones avanzadas de *Skills* y *Library*.
- Tener varios programas activos a la vez (DP-07).
- Abandonar o cancelar manualmente un programa activo (DP-14).
- Insignias, recompensas o notificaciones de hitos (DP-17; HU-23 queda como mejora posterior).

### **1.3. Diseño y experiencia de usuario:**

> Proporciona imágenes y/o videotutorial mostrando la experiencia del usuario desde que aterriza en la aplicación, pasando por todas las funcionalidades principales.

> **Estado (cierre de la Entrega 2):** solo está implementado el registro (S-01) y una vista provisional con sesión (DEV-007, parcial). Las capturas del resto del flujo y el videotutorial se añadirán cuando existan esas funcionalidades. Por ahora se describe el flujo principal previsto.

#### Captura de la Entrega 2: registro (S-01)

![Pantalla S-01 "Create your account" con tema oscuro: campos Email y Password, zona horaria Europe/Amsterdam y botón morado "Create account"](docs/s01-signup.png)

Captura real tomada por el Product Owner el 2026-11-27 durante su validación local en `http://localhost:5173` (ver "Validación manual local" en 1.4). Muestra la pantalla **Create your account** con el tema oscuro, los campos **Email** y **Password**, la zona horaria detectada del navegador (**Europe/Amsterdam**) y el botón primario morado **Create account**. El formulario está vacío: no aparece ningún dato personal.

#### Flujo principal

1. **Llegada:** el usuario abre la app desde el navegador del móvil o del escritorio y se registra o inicia sesión.
2. **Disponibilidad:** elige sus días fijos de entrenamiento (de 2 a 6).
3. **Elección de programa:** consulta el catálogo y ve el nivel, el objetivo, la duración y la secuencia A/B de cada programa según sus días.
4. **Inscripción:** confirma el programa. El sistema genera el calendario, que empieza el próximo día disponible sin esperar al lunes.
5. **Entrenamiento:** en cada día de entrenamiento abre la sesión del día, sigue los ejercicios y registra las series y repeticiones hechas. Registrar **no** finaliza la sesión, que sigue `planned`. Cuando termina, la finaliza explícitamente y pasa a `completed`, siempre que haya registrado al menos una serie (DP-09).
6. **Cierre del día:** si no la finaliza antes de que termine su fecha programada (en su zona horaria), la sesión se cierra automáticamente. Pasa a `partial` si registró al menos una serie, y conserva esos registros, o a `skipped` si no registró ninguna. Las siguientes sesiones mantienen su fecha.
7. **Progreso:** consulta en el panel la semana actual, la adherencia, el desempeño registrado y, si se implementan, los hitos.
8. **Fin del programa:** después de la última sesión, ve un resumen del programa y puede inscribirse en otro.

```mermaid
flowchart TD
    A[Registro / inicio de sesión] --> B[Elegir días fijos 2–6]
    B --> C[Elegir programa del catálogo]
    C --> D[Generar calendario con secuencia A/B desde el próximo día disponible]
    D --> E{"¿Hoy hay una sesión planned?"}
    E -- No --> P["Ver próxima sesión y progreso"]
    E -- Sí --> F["Abrir sesión del día"]
    F --> L["Registrar series y repeticiones, opcional y sin cambiar el estado"]
    L --> G{"¿Con al menos una serie, el atleta la finaliza antes de que termine su fecha, en su zona horaria?"}
    G -- Sí --> H["completed"]
    G -- No --> X{"¿Tiene al menos una serie registrada al terminar el día?"}
    X -- Sí --> I1["partial, conserva sus registros"]
    X -- No --> I2["skipped"]
    H --> J{"¿Queda alguna sesión planned?"}
    I1 --> J
    I2 --> J
    J -- Sí --> E
    J -- No --> K["Resumen de programa finalizado"]
```

#### Principios de diseño

- **Mobile-first:** pensada para usarse con una mano durante el entrenamiento, con objetivos táctiles grandes y la sesión del día a un toque desde el inicio.
- **Compatibilidad:** navegadores de iOS, Android y escritorio con un diseño adaptable. Más adelante, PWA y Capacitor.
- **Claridad:** en cada momento, una acción principal: ver la sesión de hoy, registrar series o finalizarla.
- **Identidad y navegación [Confirmada]:**
  - estética *Performance / Athletic*, con fondo azul-negro, acentos violetas y tarjetas oscuras con bordes discretos;
  - navegación **Today · Program · Progress · Profile**. *Program* incluye el catálogo, el programa activo y el calendario;
  - interfaz solo en inglés.

  El detalle y los tokens, que son una propuesta, están en `docs/design-system.md`.

### **1.4. Instrucciones de instalación:**
> Documenta de manera precisa las instrucciones para instalar y poner en marcha el proyecto en local (librerías, backend, frontend, servidor, base de datos, migraciones y semillas de datos, etc.)

> **Borrador de DEV-001, ampliado en DEV-002, DEV-003, DEV-004 y DEV-007 (parcial), revisado en el cierre de la Entrega 2 y con la versión exacta de Node de CHORE-D3-001.** Cubre el arranque local, las migraciones de Prisma, la configuración segura del backend, el secreto de la sesión, la base aislada de los E2E (`calicoach_e2e`), la validación manual del registro y una guía para comprobarlo. Las *seeds* se añadirán con DEV-010, y la versión definitiva de esta sección es de DEV-037.

#### Requisitos previos

| Herramienta | Versión | Uso |
|-------------|---------|-----|
| Node.js | **24.22.3**, la versión exacta de `.nvmrc` (CHORE-D3-001) | Frontend, backend y herramientas. Incluye npm **11.19.1**, la versión validada; no hace falta actualizar npm por separado |
| Docker con Docker Compose v2 | Reciente | PostgreSQL 17 local (`docker-compose.yml`) |
| Git | Cualquiera reciente | — |

No hace falta instalar PostgreSQL en el sistema.

**Versión de Node del proyecto.** La define `.nvmrc`. Con `nvm`, desde la raíz del repositorio:

```bash
nvm install   # solo si 24.22.3 no está instalada: la descarga y la instala
nvm use       # activa 24.22.3 en la shell actual
node -v       # v24.22.3
npm -v        # 11.19.1
```

`nvm use` solo cambia la shell actual: no modifica la versión por defecto de `nvm` ni la del sistema. `engines.node` del `package.json` raíz sigue en `>=24`, sin cambios; la versión exacta es la referencia para el desarrollo local y la CI, que la lee del mismo `.nvmrc`.

#### Puesta en marcha

```bash
npm install                              # instala los tres workspaces y genera Prisma Client (postinstall)
cp backend/.env.example backend/.env     # valores de desarrollo, sin secretos
npm run db:up                            # PostgreSQL 17 en localhost:5432 (espera al healthcheck)
npm run db:migrate                       # aplica las migraciones versionadas (prisma migrate deploy)
npm run dev                              # backend en :3000 y Vite en :5173
```

Si ya tenías un `backend/.env` de DEV-001 o DEV-002, compáralo con `backend/.env.example`: hacen falta `TEST_DATABASE_URL` (DEV-002) y `NODE_ENV` (obligatoria desde DEV-003; `APP_ORIGIN` tiene valor por defecto en desarrollo). `JWT_SECRET` (DEV-004) es opcional en desarrollo y obligatoria en producción.

Para probar la SPA tal como se servirá en producción (mismo origen, con la CSP de `helmet`), compila con `npm run build` y arranca el backend compilado con `APP_ORIGIN=http://localhost:3000 npm run start --workspace backend`: Express sirve `frontend/dist` en `http://localhost:3000`. `APP_ORIGIN` debe ser ese origen para que la comprobación CSRF acepte las peticiones de la SPA.

Abre `http://localhost:5173`: sin sesión, `/` lleva al registro (`/signup`, DEV-007) (**desde el Prompt 62, en local:** a *Sign in*, `/signin`, con un enlace a *Sign up*); con sesión, a una vista provisional con el email. La vista técnica *System status*, en `/diagnostics`, llama a `GET /api/health` a través del *proxy* de Vite y muestra el estado del backend y de la base de datos. Para arrancar cada aplicación por separado: `npm run dev -w backend` y `npm run dev -w frontend`. `npm run db:down` detiene PostgreSQL y conserva los datos en el volumen `db-data`.

#### Variables de entorno

| Archivo | Variable | Valor por defecto | Descripción |
|---------|----------|-------------------|-------------|
| `backend/.env` | `NODE_ENV` | — | **Obligatoria:** `development`, `test` o `production`. Sin ella, o con otro valor, el backend no arranca. Los scripts `dev`, `test` y `test:integration` la fijan |
| `backend/.env` | `APP_ORIGIN` | `http://localhost:5173` solo en `development`/`test` | Origen exacto de la SPA para la comprobación CSRF. **Obligatoria en `production`**, con `https` y sin ruta, *query*, fragmento ni credenciales |
| `backend/.env` | `JWT_SECRET` | Un valor fijo y público, solo en `development`/`test` | Secreto HS256 de los JWT de sesión (DEV-004). **Obligatoria en `production`:** al menos 32 bytes, sin espacios alrededor, con variedad de caracteres y distinta del valor de desarrollo o de un ejemplo (`change-me`, `example`…); si no, el backend no arranca. Genérala con `openssl rand -base64 48` y no la versiones. Nunca se imprime ni se registra |
| `backend/.env` | `PORT` | `3000` | Puerto del backend |
| `backend/.env` | `DATABASE_URL` | `postgres://calicoach:calicoach@localhost:5432/calicoach` | **Obligatoria.** Sin ella, el backend se niega a arrancar con un mensaje explícito. También es la base sobre la que actúan los comandos `db:*` |
| `backend/.env` | `TEST_DATABASE_URL` | `postgres://calicoach:calicoach@localhost:5432/calicoach_test` | **Obligatoria para `test:integration`.** Base desechable: su nombre debe terminar en `_test` y ser distinta de `DATABASE_URL`, o las pruebas se niegan a ejecutarse. Las pruebas la crean si no existe y le aplican las migraciones |
| `frontend/.env` (opcional) | `VITE_API_PROXY_TARGET` | `http://localhost:3000` | Destino del *proxy* `/api` de Vite |
| Entorno de la shell (opcional) | `E2E_DATABASE_URL` | `postgres://calicoach:calicoach@localhost:5432/calicoach_e2e` | Base de `npm run test:e2e` (DEV-007). Se lee **solo del entorno**, no de `backend/.env`. Debe ser un PostgreSQL local, con un nombre que termine en `_e2e` y distinta de `DATABASE_URL` y `TEST_DATABASE_URL`; si no, los E2E se niegan a ejecutarse. Normalmente no hace falta definirla |

La cookie de sesión no se configura con variables: es `session` sin `Secure` en `development`/`test` y `__Host-session` con `Secure` en `production` (sección 4). DEV-004 la emite al registrarse o iniciar sesión.

Solo se versionan los `.env.example`. Los `.env` están en `.gitignore`. Las credenciales de `docker-compose.yml` y de la CI son de desarrollo y no son secretos.

#### Comprobaciones y pruebas

| Comando | Qué hace | ¿Necesita PostgreSQL? |
|---------|----------|-----------------------|
| `npm run lint` | ESLint en todo el repositorio | No |
| `npm run typecheck` | `tsc` en backend, frontend y e2e | No |
| `npm test` | Unitarias del backend (Vitest + Supertest) y componentes del frontend (Vitest + React Testing Library) | No |
| `npm run test:integration` | Integración del backend contra PostgreSQL real, en la base `TEST_DATABASE_URL`: nombre terminado en `_test`, host local y distinta de `DATABASE_URL` (también con otro alias local, QA-M11-001) | Sí (`npm run db:up`) |
| `npm run build` | Compila el backend (`backend/dist`) y el frontend (`frontend/dist`) | No |
| `npm run test:e2e` | Playwright en Chromium, con dos proyectos: `chromium` (*smoke* a través del *proxy* de Vite, backend `:3001` y Vite `:5174`) y `spa-build` (el *build* real servido por Express en `:3100`, con la CSP de `helmet`; compila antes de arrancar). Desde DEV-007 usa su propia base, `calicoach_e2e` (`E2E_DATABASE_URL`, o la local de `docker-compose.yml` por defecto): antes de las pruebas la comprueba (nombre `*_e2e`, host local, distinta de `DATABASE_URL` y `TEST_DATABASE_URL`), la crea si no existe y le aplica las migraciones. Arranca siempre sus propios servidores, en puertos dedicados | Sí |

Antes de la primera ejecución E2E hay que descargar el navegador con `npx playwright install chromium`.

#### Migraciones (Prisma 7)

| Comando | Qué hace |
|---------|----------|
| `npm run db:migrate` | Aplica las migraciones pendientes (`prisma migrate deploy`) sobre `DATABASE_URL` |
| `npm run db:status` | Muestra el estado de las migraciones (`prisma migrate status`) |
| `npm run db:drift` | Compara la base con `schema.prisma` (`prisma migrate diff --exit-code`). No detecta los `CHECK` del SQL manual, que se comprueban con pruebas de integración |
| `npm run db:migrate:create --workspace backend -- --name <nombre>` | Crea una migración nueva **sin aplicarla**, para revisarla y añadirle el SQL manual. Usa una base desechable |

El esquema está en `backend/prisma/schema.prisma` y las migraciones en `backend/prisma/migrations/`. No se usa `prisma db push`. El procedimiento completo está en `CLAUDE.md` (sección 8).

#### Validación manual local (Entrega 2)

El Product Owner ejecutó el proyecto en su máquina siguiendo "Puesta en marcha". La captura de 1.3 es del 2026-11-27.

| Elemento | Versión |
|----------|---------|
| Sistema operativo | Ubuntu |
| Node.js | 24.13.0 |
| npm | 11.6.2 |
| Docker | 29.8.0 |
| Docker Compose | 5.5.1 |
| PostgreSQL | 17 (imagen `postgres:17-alpine` de `docker-compose.yml`) |

Qué se comprobó y cómo:

| Comprobación | Manual (Product Owner) | Automatizada (local y CI, 2.6) |
|--------------|------------------------|--------------------------------|
| `npm run db:up` levanta PostgreSQL | Sí | Sí: la CI usa PostgreSQL 17 de servicio |
| `npm run db:migrate` aplica las migraciones | Sí, sin errores | Sí: migraciones y *drift* en cada PR |
| `npm run dev` arranca backend y frontend, y `http://localhost:5173` abre la aplicación | Sí | Parcial: el *smoke* E2E recorre el *proxy* de Vite en `/diagnostics`; el registro E2E usa el *build* real servido por Express |
| Registro de un usuario desde S-01 | Sí, completado | Sí: `spa-build.signup.spec.ts` |
| Acceso a la vista provisional con sesión tras registrarse | Sí | Sí |
| Tema oscuro y paleta | **Aprobados visualmente** por el Product Owner | Contraste de los tokens en `tokens.test.ts`; CSP y 320 px en el E2E |
| Restauración de la sesión al recargar | Sí: `GET /api/auth/me` respondió HTTP `200`, la ruta `/` mostró la vista autenticada y, tras recargar con `Ctrl + R`, la vista autenticada siguió visible | Sí: el E2E recarga y comprueba `GET /api/auth/me` → `200` |
| Fila en `users` con el email normalizado y la contraseña solo como *hash* Argon2id | **No realizada** a mano (sin consulta directa a `users`) | Sí: el E2E la comprueba en `calicoach_e2e` |

#### Guía para comprobar el registro en local

Pasos breves para reproducir la funcionalidad de la Entrega 2. Comandos desde la raíz, en Linux o macOS (en Windows, WSL o Git Bash; ver "Limitaciones conocidas").

1. **Variables de entorno, sin sobrescribir un `backend/.env` existente:**

   ```bash
   [ -f backend/.env ] || cp backend/.env.example backend/.env
   ```

   Si ya existía, compáralo con `backend/.env.example` (ver "Puesta en marcha"). Los valores de ejemplo son de desarrollo; no hace falta `JWT_SECRET` en local.
2. **PostgreSQL:** `npm run db:up`.
3. **Migraciones:** `npm run db:migrate` (y, si quieres, `npm run db:status`).
4. **Frontend y backend:** `npm run dev` (backend en `:3000`, Vite en `:5173`).
5. **Cuenta de prueba:** abre `http://localhost:5173`. Sin sesión, la aplicación lleva a `/signup`. Usa un email ficticio (por ejemplo, en el dominio reservado `example.com`) y una contraseña de 12 a 128 caracteres elegida en ese momento: no la anotes en el repositorio. La zona horaria se toma del navegador; si no se detecta, se elige en la lista. Al crear la cuenta se ve la vista provisional con el email. El backend admite 5 registros por hora por IP y proceso: si aparece el aviso de demasiados intentos, espera o reinicia `npm run dev`.
6. **Restauración de la sesión:** recarga la página. Debe seguir la vista provisional con el mismo email, porque la SPA consulta `GET /api/auth/me` con la *cookie* `HttpOnly` de sesión.
7. **Fila creada en PostgreSQL, sin mostrar el *hash* completo:**

   ```bash
   docker compose exec db psql -U calicoach -d calicoach -c \
     "SELECT email, left(password_hash, 10) AS hash_prefix, timezone, available_weekdays, token_version, created_at FROM users ORDER BY created_at DESC LIMIT 5;"
   ```

   Lo esperado: el email en minúsculas y sin espacios, `hash_prefix` = `$argon2id$` (solo el prefijo del algoritmo), la zona IANA elegida, `available_weekdays` vacío (`NULL`) y `token_version` = `0`. No consultes ni copies `password_hash` completo.
8. **Pruebas:** `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` y, con PostgreSQL, `npm run test:integration`. Para el E2E: `npx playwright install chromium` la primera vez y `npm run test:e2e`, que usa su propia base `calicoach_e2e` y los puertos `:3001`, `:5174` y `:3100` (deben estar libres).

**Cerrar la sesión:** la interfaz todavía **no tiene cierre de sesión** (DEV-007, parcial). La API `POST /api/auth/logout` existe (DEV-004), pero ningún botón la llama. Para volver a ver el registro, borra la *cookie* `session` de `localhost` en las herramientas del navegador o usa una ventana privada; si no, la sesión dura 7 días en ese navegador. **Actualización (Prompt 62, en local):** la pestaña *Profile* tiene *Sign out*, que llama a `POST /api/auth/logout` y lleva a *Sign in*.

#### Limitaciones conocidas

- Solo existe la tabla `users` (DEV-002) y no hay *seeds*. Las rutas son `GET /api/health`, las de autenticación (`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` y `POST /api/auth/logout`, DEV-004) y las del perfil (`GET` y `PATCH /api/profile`, DEV-005, sin interfaz todavía: DEV-008). Desde DEV-007 (parcial) la interfaz tiene el registro (S-01) y una vista provisional con sesión, pero **no** el inicio de sesión (S-02) ni el cierre de sesión. **Actualización (2026-12-14):** el perfil tiene interfaz desde DEV-008 (PR #31), y el inicio y el cierre de sesión están implementados en local (DEV-007, Prompt 62). No hay otras funcionalidades de negocio.
- Prisma 7 lee como `[]` un `users.available_weekdays` que en PostgreSQL es `NULL`. Los repositorios de autenticación (DEV-004) y de perfil (DEV-005) lo convierten en `null` (3.2).
- El `package.json` raíz fuerza `effect` 3.22.1 (*override*) para corregir la vulnerabilidad GHSA-7589-6fvf-x4pw del CLI de Prisma 7.10.1 (2.6).
- El backend sirve el *build* de la SPA y aplica `helmet`, CSRF, las reglas de cuerpo y el formato de errores (DEV-003), y la autenticación con límite de peticiones (DEV-004). Sin `trust proxy` (DEV-036), el límite usa la IP del socket y guarda los contadores en memoria: no sirve detrás de un *proxy* ni con varias instancias, y se reinicia con el proceso.
- La vista de diagnóstico es técnica, en inglés y sin i18n ni *tokens* de diseño (DEV-038 y DEV-039 la migrarán o retirarán). Desde DEV-006 está en `/diagnostics`, fuera de la sesión. Desde DEV-007, `/` y las rutas desconocidas restauran la sesión y llevan al registro o a la vista provisional.
- `npm run dev` lanza los dos procesos con la shell (`&`), así que está pensado para Linux y macOS. En Windows, arranca cada aplicación por separado.
- Los scripts del backend `dev`, `test` y `test:integration` fijan el entorno con la sintaxis `NODE_ENV=… comando`, que también es de Linux y macOS. En Windows no funcionan desde `cmd` ni PowerShell; hay que usar WSL o una shell POSIX como Git Bash. No se ha añadido `cross-env` (decisión de la revisión de DEV-003).
- No hay despliegue (DEV-036).

---

## 2. Arquitectura del Sistema

> **Estado de esta sección:** describe la **arquitectura propuesta para el MVP**. Al cierre de la Entrega 2 está implementado y probado (2.3, 2.4, 2.5 y 2.6):
> - en el backend: el andamiaje de DEV-001 (estructura, entorno local, CI y `GET /api/health`), la persistencia de `users` de DEV-002 (Prisma y su primera migración), la base de seguridad de DEV-003 y la autenticación de DEV-004 (registro, inicio de sesión, sesión actual y cierre, con Argon2id y *cookie* `HttpOnly`);
> - en el frontend, **de forma parcial**: la base de i18n (DEV-038), los tokens y componentes base (DEV-039), el cliente HTTP, las rutas y la sesión (DEV-006), y el registro de extremo a extremo con la restauración de la sesión al recargar (DEV-007).
>
> El resto de componentes de negocio (perfil y disponibilidad, catálogo, inscripción, calendario, sesiones, registro de series, cierre automático y progreso) **no está implementado**. Las etiquetas indican el origen de cada decisión:
> - **[Confirmada]:** decisión del equipo o del Product Owner.
> - **[Propuesta]:** recomendación técnica pendiente de validar al implementar.
> - **[Pendiente]:** necesita una decisión de producto.

### **2.1. Diagrama de arquitectura:**
> Usa el formato que consideres más adecuado para representar los componentes principales de la aplicación y las tecnologías utilizadas. Explica si sigue algún patrón predefinido, justifica por qué se ha elegido esta arquitectura, y destaca los beneficios principales que aportan al proyecto y justifican su uso, así como sacrificios o déficits que implica.

#### Decisiones de arquitectura

| Decisión | Estado |
|----------|--------|
| SPA con React + TypeScript + Vite | [Confirmada] |
| API REST con JSON en Node.js + Express + TypeScript | [Confirmada] |
| PostgreSQL como única base de datos | [Confirmada] |
| **Monolito modular** en el backend: un proceso y una base de datos, con módulos por dominio y capas (controlador → servicio → repositorio) | [Confirmada] |
| Herramientas de prueba: Vitest, Supertest, React Testing Library y Playwright | [Confirmada] |
| Reglas de planificación (RP1–RP6), secuencias A/B, cierre según la zona horaria del usuario y estados `planned` / `completed` / `partial` / `skipped` (los tres últimos, finales) | [Confirmada] |
| Primera sesión: el siguiente día elegido posterior a la activación; el día de activación queda excluido (DP-01) | [Confirmada] |
| Un solo programa activo por usuario, garantizado en el backend (DP-07) | [Confirmada] |
| Lógica de dominio (planificación y cierre de sesiones) en **funciones puras** con un reloj inyectable | [Propuesta] |
| Cierre automático mediante **reconciliación bajo demanda**, con una tarea programada opcional que reutiliza la misma operación | [Propuesta] |
| Concurrencia: `READ COMMITTED` con **bloqueo de la fila de la sesión** (`FOR UPDATE`) en toda escritura sobre una sesión o sus registros. Orden fijo de bloqueos: sesiones por `id` ascendente → inscripción | [Propuesta] |
| Autenticación: JWT en cookie `__Host-` (`httpOnly`, `Secure`, `SameSite=Lax`), con protección CSRF mediante comprobación de `Origin` y una cabecera personalizada obligatoria | [Propuesta] |
| Calendario **materializado**: todas las sesiones se insertan al activar el programa | [Propuesta] |
| El backend sirve también el *build* de la SPA, con un mismo origen | [Propuesta] |
| Acceso a datos con Prisma (migraciones y *seeds*) y SQL directo para la operación de cierre | [Propuesta] |
| Interfaz solo en inglés (`en`), preparada para otros idiomas y sin selector de idioma. El contenido persistido no se traduce en el MVP | [Confirmada] |
| Internacionalización con `i18next` y `react-i18next`, y formatos con `Intl` (DEV-038) | [Confirmada] para `i18next` 27.1.1 y `react-i18next` 18.0.1 (DEV-038, implementado de forma parcial). Los formatos con `Intl` siguen como [Propuesta] |
| Identidad visual *Performance / Athletic* y navegación Today · Program · Progress · Profile (`docs/design-system.md`) | [Confirmada]. Los valores de los tokens son una [Propuesta] |

#### Diagrama de componentes

```mermaid
flowchart LR
    subgraph Cliente["Navegador · iOS / Android / escritorio"]
        SPA["SPA React + TS + Vite<br/>features: auth, perfil, programas,<br/>calendario, sesión, progreso"]
    end

    subgraph API["Backend Node.js + Express + TS · monolito modular"]
        MW["Middleware<br/>helmet · rate limit · auth · validación · errores"]
        subgraph Mod["Módulos de dominio"]
            AUTH[auth]
            PROF["profile<br/>disponibilidad + zona horaria"]
            PROG["programs<br/>catálogo de solo lectura"]
            ENR["enrollments<br/>activación + calendario"]
            SES["sessions<br/>registros, finalizar, cerrar"]
            PRG["progress<br/>métricas"]
        end
        DOM["domain<br/>scheduler · sessionLifecycle · clock<br/>funciones puras"]
        REPO["Repositorios<br/>Prisma / SQL"]
        JOB["Tarea programada opcional<br/>reconcileAll"]
    end

    DB[("PostgreSQL")]

    SPA -- "HTTPS · REST/JSON · cookie httpOnly" --> MW
    MW --> AUTH & PROF & PROG & ENR & SES & PRG
    ENR --> DOM
    SES --> DOM
    PRG --> SES
    AUTH & PROF & PROG & ENR & SES & PRG --> REPO
    JOB -.-> SES
    REPO --> DB
```

#### Patrón y justificación

- **Monolito modular por capas.** Cada módulo de dominio (`auth`, `profile`, `programs`, `enrollments`, `sessions`, `progress`) agrupa sus rutas, controlador, servicio y repositorio. Los módulos solo se comunican a través de sus servicios y nunca acceden a los repositorios de otro módulo.
- **Núcleo de dominio puro.** Las dos piezas con más reglas de negocio no dependen de Express ni de la base de datos:
  - generar el calendario (`scheduler`);
  - decidir el estado de cierre de una sesión (`sessionLifecycle`).

  Reciben la fecha actual como parámetro, lo que permite probarlas con tests unitarios deterministas.

**Beneficios**
- Un solo despliegue, una sola base de datos y transacciones ACID. Son suficientes para un MVP de unas 30 horas.
- Las reglas críticas (CE2, CE3) se prueban de forma aislada y rápida.
- Los límites entre módulos facilitan añadir más adelante el módulo de recomendaciones con IA sin reescribir el resto.

**Sacrificios y déficits**
- Escala solo verticalmente o replicando el proceso completo. Es aceptable para el volumen previsto.
- Con reconciliación bajo demanda, el estado de una sesión vencida no se actualiza en la base de datos hasta que alguien la consulta (ver 2.2). Para el MVP no importa, porque todas las lecturas pasan antes por la reconciliación.
- La disciplina entre módulos depende de convenciones y revisión de código, no de fronteras físicas.

#### Riesgos técnicos

| Riesgo | Impacto | Mitigación propuesta |
|--------|---------|----------------------|
| Carrera a medianoche: el atleta registra una serie mientras se cierra la sesión | Una serie queda en una sesión ya cerrada, o una sesión con actividad se cierra como `skipped` | Protocolo de bloqueo común a registro, finalización y cierre, con el cierre en dos sentencias (ver "Protocolo de concurrencia" en 2.2). No basta con una sola sentencia `UPDATE … EXISTS`. |
| El protocolo depende del nivel de aislamiento | Con otro nivel distinto de `READ COMMITTED`, el cierre podría fallar o clasificar mal | Fijar `READ COMMITTED` explícitamente en las transacciones de sesiones y cubrirlo con pruebas de concurrencia sobre PostgreSQL real (2.6). |
| *Deadlocks* o esperas largas por bloqueo | Peticiones abortadas (`40P01`, `55P03`) | Orden de bloqueos documentado, `lock_timeout` y reintento acotado de la transacción completa. Se reduce el riesgo, pero **no se garantiza que no haya *deadlocks***: el orden efectivo debe verificarse (2.2 y 2.6). |
| El dominio de la plataforma PaaS no figura en la *Public Suffix List* | Otras aplicaciones del mismo dominio padre serían *same-site*, y `SameSite=Lax` dejaría de proteger | La comprobación de `Origin` y de la cabecera personalizada no depende de `SameSite`. Usar un dominio propio o comprobar la lista (ver 2.5). |
| Errores de zona horaria o de cambio de horario (DST) | Sesiones cerradas un día antes o después | Guardar la fecha de cada sesión como `DATE` local, sin hora. Calcular "hoy" con la zona IANA del usuario y probar zonas extremas y cambios de horario. |
| El usuario cambia de zona horaria con un programa activo | Una sesión puede cerrarse antes o después de lo esperado | Riesgo aceptado en el MVP, documentado como pendiente. Las fechas planificadas no se recalculan. |
| El contenido de las variantes A/B y de los programas aún no está definido | Bloquea los datos semilla reales | *Seeds* con contenido provisional marcado como tal, sustituible sin cambiar código. |
| La autenticación por cookie no sirve tal cual en Capacitor | Retrabajo en la fase de app nativa | Aislar el transporte del token en el middleware `auth` y en el cliente HTTP. Fuera del MVP. |
| Alcance de unas 30 horas | No llegar a cerrar el MVP | Seis módulos pequeños, sin colas ni microservicios. La tarea programada es opcional. |

#### Decisiones del Product Owner que afectan a la arquitectura

Todas están **[Confirmada]** (registro DP-01 a DP-17 en 1.2). La tercera columna describe cómo se aplican [Propuesta].

| Tema | Por qué afecta | Decisión y aplicación |
|------|----------------|-------------------------------------|
| Primera sesión del programa (DP-01) | Cambia la fecha inicial del `scheduler`. | **[Confirmada]** El día de activación queda excluido: el `scheduler` empieza a buscar el día siguiente a `today` en la zona del perfil (`includeActivationDay = false`, fijo). |
| Cambio de días con un programa activo (DP-06) | La disponibilidad y la inscripción en curso deben ser coherentes. | **[Confirmada]** Prohibido mientras haya una inscripción activa: el backend responde `409 AVAILABILITY_LOCKED` después de reconciliar. La copia de `weekdays` en la inscripción se mantiene. La zona horaria no queda bloqueada. Ver "Carreras en la activación" en 2.2. |
| Abandonar un programa activo (DP-14) | Sin esta opción, el atleta no puede cambiar de programa hasta terminar el actual. | **[Confirmada]** Fuera del MVP: sin endpoint ni estado nuevo. El programa termina con el cierre ya definido (RP6). |
| Finalizar sin registros (DP-09) | Afecta a la validación de "finalizar" y a las métricas. | **[Confirmada]** No se permite: T-finalizar exige al menos una serie, comprobada con la sesión bloqueada (`409 NO_SETS_LOGGED`). |
| Registro o finalización fuera de la fecha (DP-08) | Afecta a la validación y a la carrera de medianoche. | **[Confirmada]** Solo en la fecha programada, en la zona del perfil, y en estado `planned`. Una sesión `partial` no puede pasar después a `completed`. |
| Adherencia y peso de `partial` (DP-12, DP-13) | Afecta a las métricas. | **[Confirmada]** `100 × (completed + 0,5 × partial) / (completed + partial + skipped)`, con los estados reconciliados. Sin sesiones evaluables, `null`. Los recuentos se siguen mostrando por separado. |
| Número de programas (DP-02) y días compatibles con cada uno | Afecta a la validación al activar. | **[Confirmada]** 3 programas de 6 semanas (DP-04). Qué N admite cada uno depende de su contenido, que aún no está definido (1.2). Al activar se comprueba que el programa tiene plantilla para cada hueco de la secuencia de N días; si falta alguna, `422`. |
| Criterio de atleta "intermedio" (DP-03) | Ninguno técnico en el MVP. | **[Confirmada]** Criterios orientativos y descriptivos del programa, sin evaluación ni bloqueo del acceso. |
| Duración de la sesión de autenticación (DP-15) | Afecta a la experiencia en el móvil y a la seguridad. | **[Confirmada]** 7 días de caducidad absoluta, sin renovación (ver 2.5). |

#### Coherencia con la sección 1

La sección 1 ya está alineada con el modelo de cuatro estados de esta sección: CE3, CE4, F5–F9, RP5, RP6, la tabla "Estados de una sesión", los pasos 5 y 6 del flujo principal y su diagrama. Estos dos puntos estaban abiertos cuando se redactó esta sección; ninguno es ya una decisión pendiente:

| Punto | Situación |
|-------|-----------|
| Un solo programa activo por usuario (F4) | **Confirmado** (DP-07) en las dos secciones. |
| Contenido del "perfil deportivo" | La sección 1 no lo define más allá de la disponibilidad (F2). La sección 3 no añade más datos: el MVP solo modela disponibilidad y zona horaria [Propuesta] (`users`, 3.2). |

### **2.2. Descripción de componentes principales:**

> Describe los componentes más importantes, incluyendo la tecnología utilizada

#### Responsabilidades por capa

| Capa | Tecnología | Responsabilidad | No debe |
|------|------------|-----------------|---------|
| **Frontend (SPA)** | React, TypeScript, Vite, React Router (`react-router` 8.5.1, DEV-006). [Propuesta] TanStack Query para el estado del servidor, diferido en DEV-006 (M7). | Pantallas *mobile-first* desde 320 px, formularios y presentación de estados y métricas. Llama a la API y la vuelve a consultar después de cada cambio. | Decidir estados de sesión ni calcular fechas del calendario: la fuente de verdad es el backend. |
| **Rutas y controladores** | Express. [Propuesta] Zod para validar. | Validar la entrada (cuerpo, parámetros), obtener el `userId` de la sesión autenticada, llamar al servicio y traducir el resultado o el error a HTTP. | Contener reglas de negocio ni SQL. |
| **Servicios** | TypeScript | Orquestar los casos de uso, aplicar reglas y permisos, definir los límites de las transacciones y llamar al dominio puro. | Depender de `req` o `res`. |
| **Dominio puro** | TypeScript sin dependencias | `scheduler.generate(...)`, `sessionLifecycle.resolveClosure(...)`, `WEEKLY_SEQUENCES`, interfaz `Clock`. | Hacer operaciones de entrada/salida. |
| **Repositorios** | [Propuesta] Prisma más SQL directo donde convenga | Hacer las consultas, filtrando **siempre** por el propietario (`user_id`), y ejecutar operaciones atómicas como el cierre. | Decidir reglas de negocio. |
| **PostgreSQL** | PostgreSQL | Persistencia y restricciones de integridad como red de seguridad: claves foráneas, `CHECK` de estados, índice único parcial "un programa activo por usuario", unicidad `(inscripción, orden de la sesión)`. | — |

El modelo de datos detallado se documentará en la sección 3.

#### Módulos del backend

| Módulo | Responsabilidad |
|--------|-----------------|
| `auth` | Registro, inicio y cierre de sesión. Contraseñas con *hash*. Emite y verifica el token. |
| `profile` | Perfil deportivo, días disponibles (2 a 6 días distintos de la semana) y zona horaria IANA. [Propuesta] Se toma del navegador (`Intl.DateTimeFormat().resolvedOptions().timeZone`) y el usuario puede editarla. |
| `programs` | Catálogo de solo lectura: programas, plantillas de sesión por hueco (`PUSH_A`, `PULL_B`, …) y prescripción de ejercicios. Se carga con *seeds*. |
| `enrollments` | Activa un programa, genera y guarda el calendario y detecta cuándo termina el programa. |
| `sessions` | Sesión del día y calendario. Registro de series y repeticiones. Finalización. Cierre automático (reconciliación). |
| `progress` | Métricas: semana actual de N, recuentos `completed` / `partial` / `skipped`, adherencia y desempeño por ejercicio. |

#### Ciclo de vida de una sesión

```mermaid
stateDiagram-v2
    [*] --> planned: activación del programa
    planned --> completed: el atleta la finaliza el día programado
    planned --> partial: cierre del día con ≥1 registro
    planned --> skipped: cierre del día sin registros
    completed --> [*]
    partial --> [*]
    skipped --> [*]
```

**Reglas de estado [Confirmada]:**
- Hay exactamente cuatro estados: `planned`, `completed`, `partial` y `skipped`.
- **Registrar series no completa la sesión.** Solo la acción explícita "finalizar" la pasa a `completed`. El atleta puede registrar series sin finalizarla.
- Al cerrar el día (en la zona horaria del usuario), una sesión `planned` **con** actividad pasa a `partial` y una **sin** actividad pasa a `skipped`. **`partial` y `skipped` son resultados distintos del cierre** y se cuentan por separado en las métricas.
- **Una sesión `partial` conserva todos sus registros**: el cierre no borra ni modifica ningún registro.
- Una sesión `completed` no cambia nunca automáticamente.
- **`completed`, `partial` y `skipped` son estados finales en el MVP**: ninguna transición sale de ellos.
- **Las sesiones posteriores conservan su fecha:** ni el cierre ni la finalización reprograman ni desplazan otras sesiones.

**Transiciones permitidas [Propuesta]**

| Desde | Hasta | Quién la provoca | Condiciones, comprobadas con la fila bloqueada |
|-------|-------|------------------|------------------------------------------------|
| `planned` | `completed` | El atleta (`POST /sessions/:id/complete`) | La sesión es suya, su fecha es hoy en su zona horaria (DP-08) y tiene **al menos una serie registrada** (DP-09). |
| `planned` | `partial` | Cierre (reconciliación) | La fecha ya pasó en la zona del usuario y la sesión tiene al menos un registro. |
| `planned` | `skipped` | Cierre (reconciliación) | La fecha ya pasó en la zona del usuario y la sesión no tiene registros. |
| `completed` / `partial` / `skipped` | — | — | Cualquier escritura (registrar, editar o borrar series, o finalizar) responde `409`. La excepción es finalizar una sesión ya `completed`: tras autorizar al propietario responde `200` sin modificarla, **aunque su fecha ya haya pasado**. |

- **Definición de "actividad" [Propuesta]:** la sesión tiene al menos un registro de serie **en el momento del cierre**, leído con la fila bloqueada. Si el atleta borra todos sus registros antes de que termine el día, la sesión se cierra como `skipped`.

#### Flujo 1: activación del programa y generación del calendario

1. `POST /api/enrollments { programId }`. El controlador valida la entrada y obtiene el `userId`.
2. **Reconciliación previa:** el servicio ejecuta T-cierre (`reconcile(userId, now)`) en **su propia transacción**, que se confirma antes de seguir. Sin este paso, una inscripción cuya última sesión venció ayer seguiría `active` en la base de datos y la activación respondería `409` por error. La reconciliación **no garantiza** que la inscripción anterior termine: solo pasa a `finished` si ya no le queda ninguna sesión `planned`. Si le quedan sesiones de hoy o futuras, sigue `active` y la activación responde `409`.
3. El `EnrollmentService` comprueba:
   - que el perfil tiene entre 2 y 6 días seleccionados y una zona horaria válida;
   - que no hay otra inscripción activa (lectura normal, sin bloqueo);
   - que el programa existe y tiene plantilla para cada hueco de `WEEKLY_SEQUENCES[N]`.

   Si algo falla, responde `409` o `422`.
4. Calcula `today = clock.todayIn(user.timezone)`.
5. Llama a `scheduler.generate({ today, weekdays, weeks, sequence, includeActivationDay })`, una función pura:
   - busca el primer día seleccionado **a partir de mañana**: el día de activación queda excluido aunque sea un día elegido (DP-01). "Mañana" se calcula con la zona horaria del perfil, y no se espera al lunes;
   - recorre el calendario día a día y asigna a cada día seleccionado la siguiente sesión de la secuencia, hasta generar `N × semanas` sesiones;
   - para cada sesión `i` (empezando en 0), calcula `weekNumber = floor(i / N) + 1` y el hueco `sequence[i mod N]`.
6. En **una sola transacción** (T-activación), que empieza bloqueando la fila del usuario (`SELECT … FROM users WHERE id = $user FOR UPDATE`) y vuelve a leer sus días con ese bloqueo, inserta la inscripción (con una copia de los días elegidos y del programa) y todas las sesiones en estado `planned`, cada una con su fecha local (`DATE`). Si el índice único parcial detecta otra inscripción activa, revierte la transacción y responde `409` sin reintentar.
7. Responde `201` con el resumen del calendario. La SPA vuelve a consultar el calendario y la sesión del día.

**Carreras en la activación [Propuesta].** La comprobación del paso 3 es una lectura sin bloqueo, así que puede quedarse obsoleta antes del paso 6. La garantía de "como mucho una inscripción `active`" la da el **índice único parcial**, no la comprobación previa ni la reconciliación:

| Carrera | Qué ocurre | Resultado |
|---------|------------|-----------|
| Dos activaciones simultáneas del mismo usuario | Las dos pasan el paso 3. En el paso 6, la segunda inserción espera en el índice único a que la primera confirme y recibe `23505`. | Una `201` y otra `409`. Nunca dos inscripciones `active`. |
| Activación mientras T-finalizar o T-cierre pasa a `finished` la inscripción anterior | Si el paso 3 aún ve la anterior `active`, la activación responde `409`. Si la ve ya `finished`, continúa: la inserción espera, si hace falta, a que la transacción que actualiza la fila anterior confirme. Si confirma, ya no hay conflicto; si se revierte, `23505`. Esta espera en el índice debe comprobarse con PostgreSQL real (API-40 en la sección 4). | `409` o `201`, nunca dos `active`. Tras un `409`, el cliente vuelve a leer la inscripción activa antes de reintentar (sección 4). |
| Reconciliación de otra petición del mismo usuario durante la activación | Bloquea las sesiones y las inscripciones existentes (2.2). La inscripción nueva aún no está confirmada y no es visible, así que no la bloquea ni la modifica. | Sin interferencia. El orden de bloqueos no cambia, porque T-activación solo inserta filas nuevas. |
| Cambio de días (`PATCH /api/profile`) durante la activación (DP-06) | Las dos operaciones bloquean la fila de `users` (`FOR UPDATE`) [Propuesta]. Si el cambio de días va primero, la activación espera y usa los días nuevos. Si la activación va primero, el cambio espera y, ya con el bloqueo, ve la inscripción activa. | El calendario usa siempre los días que hay en `users` cuando se activa. Un cambio de días nunca se confirma con una inscripción activa (`409 AVAILABILITY_LOCKED`). |

La reconciliación del paso 2 reduce los `409` injustificados, pero entre el paso 2 y el paso 6 no se mantiene ningún bloqueo. Por eso un `409` puede deberse a una carrera momentánea, y el cliente debe tratarlo como "vuelve a consultar" y no como un error definitivo.

#### Flujo 2: registro de series, finalización y cierre

Las tres operaciones siguen el **protocolo de concurrencia** descrito más abajo.

- **Registrar, editar o borrar una serie:** `POST/PATCH/DELETE /sessions/:id/sets…`, transacción **T-registro**. Solo se acepta si la sesión es del usuario (si no, `404`), está `planned` y su fecha es hoy en su zona horaria (si no, `409`). **No cambia el estado de la sesión.**
- **Finalizar:** `POST /api/sessions/:id/complete`, transacción **T-finalizar**. Es la **única** transición a `completed`. Primero autoriza al propietario (si no, `404`) y después decide según el estado leído con la fila bloqueada:
  - `completed`: responde `200` sin modificar nada, **aunque su fecha ya haya pasado**. Es idempotente;
  - `partial` o `skipped`: `409`. Nunca pueden finalizarse después;
  - `planned`: exige que su fecha sea hoy en la zona del usuario (si no, `409`) y que tenga **al menos una serie registrada** (si no, `409 NO_SETS_LOGGED`; DP-09). Después cambia `planned → completed`.
- **Cerrar automáticamente:** transacción **T-cierre**, a través de la reconciliación. Si después de cerrar la inscripción ya no tiene sesiones `planned`, pasa a `finished`.

#### Protocolo de concurrencia [Propuesta]

**Por qué no basta con una sola sentencia.** En `READ COMMITTED`, una sentencia del tipo `UPDATE … SET status = CASE WHEN EXISTS (registros) …` espera si otra transacción tiene bloqueada la fila de la sesión. Pero cuando consigue el bloqueo, la subconsulta `EXISTS` se evalúa con la **foto de datos (*snapshot*) tomada al empezar la sentencia**, que no incluye los registros confirmados mientras esperaba.

Ejemplo:
1. T-registro bloquea la sesión e inserta una serie.
2. Un `UPDATE` de cierre empieza y queda a la espera.
3. T-registro hace `COMMIT`.
4. El `UPDATE` continúa sin ver la serie y cierra la sesión como `skipped`, a pesar de tener actividad.

La clave foránea de `set_logs` tampoco basta. Insertar un registro bloquea la sesión en modo `FOR KEY SHARE`, pero después de esperar la inserción sigue adelante aunque la sesión ya esté cerrada.

**Invariante:** toda escritura sobre una sesión o sobre sus registros se hace **con la fila de esa sesión bloqueada (`FOR UPDATE`) y después de volver a comprobar su estado**. Así, mientras alguien tiene la fila bloqueada, nadie puede añadir ni quitar registros de esa sesión.

**Nivel de aislamiento:** `READ COMMITTED`, el predeterminado de PostgreSQL, fijado explícitamente. El protocolo se apoya en que cada sentencia toma una foto nueva de los datos. Con `REPEATABLE READ` o `SERIALIZABLE`, la espera terminaría en un error de serialización y habría que gestionar reintentos, lo que añade complejidad innecesaria al MVP.

**Orden previsto de adquisición de bloqueos:**
1. Filas de `scheduled_sessions`, en orden de `id` ascendente.
2. Fila de `enrollments`, bloqueada explícitamente (`FOR UPDATE`) antes de comprobar si quedan sesiones `planned`.

Aparte, la fila de `users` (`FOR UPDATE`) solo la bloquean T-activación y el cambio de días del perfil (DP-06). Las dos la bloquean al principio y ninguna bloquea después sesiones existentes, así que no forman un ciclo con las transacciones anteriores [Propuesta].

Las filas de `set_logs` no se bloquean explícitamente: quedan protegidas por el bloqueo de su sesión. Las transacciones del protocolo siguen este orden y ninguna bloquea una sesión después de una inscripción, lo que **reduce** el riesgo de esperas circulares. **No garantiza** que no vaya a haber *deadlocks*, por tres motivos:
- el orden efectivo depende de cómo ejecute PostgreSQL cada consulta;
- otras transacciones fuera del protocolo pueden tocar las mismas filas, como la activación, los cambios de perfil o futuras operaciones sobre inscripciones;
- las claves foráneas toman bloqueos implícitos.

**Puntos que hay que verificar al implementar:**
- **Orden efectivo.** Comprobar con `EXPLAIN` que el `SELECT … ORDER BY s.id FOR UPDATE` bloquea las filas en el orden de `id`, es decir, que el nodo `LockRows` está por encima del `Sort`. Hay que escribirlo en SQL directo, porque un ORM podría generar otra forma de consulta. Comprobarlo también en pruebas (C8 en 2.6).
- **Conflictos con la actualización de inscripciones.** Si T-finalizar (que cierra la última sesión de hoy) y T-cierre (que cierra una sesión vencida) comprueban a la vez si quedan sesiones `planned`, cada una puede ver la sesión de la otra todavía `planned`. Entonces ninguna marcaría la inscripción como `finished`. Para evitarlo, las dos bloquean la fila de la inscripción y comprueban las sesiones `planned` **en una sentencia posterior**, que ya ve lo que confirmó la otra. Además, cada reconciliación revisa todas las inscripciones activas del usuario, no solo las que acaba de tocar, así que una omisión se corregiría sola en la siguiente lectura. Las claves foráneas `scheduled_sessions → enrollments` y `set_logs → scheduled_sessions` toman bloqueos `FOR KEY SHARE`, que no entran en conflicto con actualizar columnas que no son clave (`status`). Aun así, debe comprobarse con PostgreSQL real.
- **Otras transacciones que tocan las mismas filas.** La activación (T-activación) inserta filas nuevas y no bloquea sesiones. Su única espera posible es la del índice único parcial, que se da en dos casos: otra activación simultánea (`23505` → `409`), o una T-finalizar o T-cierre que está pasando a `finished` la inscripción anterior (espera a que confirme; ver "Carreras en la activación"). Los cambios de zona horaria en `users` no bloquean sesiones. El cambio de días bloquea solo la fila de `users` (DP-06). T-cierre lee la zona horaria sin bloquearla; el riesgo ya está aceptado en 2.1.
- **Tratamiento de errores de bloqueo.** Cada transacción ejecuta `SET LOCAL lock_timeout = '5s'`.
  - Ante `40P01` (*deadlock* detectado) o `55P03` (tiempo de espera agotado), PostgreSQL anula la transacción entera, y se **reintenta la transacción completa** hasta 2 veces con una espera corta y aleatoria. Es seguro porque, al anularse, no queda nada guardado.
  - Si sigue fallando, la respuesta es `503`, sin servir datos a medio reconciliar, y se registra el error con el código SQLSTATE.
  - `23505` en la activación responde `409` y no se reintenta.
  - Si la conexión se pierde durante el `COMMIT` y no se sabe si se guardó, T-registro **no** se reintenta automáticamente, para no duplicar series. La SPA vuelve a consultar la sesión antes de decidir si reintenta, según la política de reintentos de la sección 4.

| Transacción | Pasos (cada uno es una sentencia) |
|-------------|-----------------------------------|
| **T-registro** | 1. `BEGIN` · 2. `SELECT … FROM scheduled_sessions s JOIN enrollments e … WHERE s.id = $id AND e.user_id = $user FOR UPDATE OF s` · 3. Tomar `now` del `Clock` **ya con el bloqueo**; si no existe → `404`, si no está `planned` o su fecha no es hoy en la zona del usuario → `409` · 4. `INSERT`, `UPDATE` o `DELETE` en `set_logs` · 5. `COMMIT` |
| **T-finalizar** | 1–2 igual que en T-registro · 3. Tomar `now` del `Clock` **ya con el bloqueo**. Si no existe → `404`. Si está `completed` → `COMMIT` sin escribir nada y `200`, sin comprobar la fecha. Si está `partial` o `skipped` → `409`. Si está `planned` y su fecha no es hoy en la zona del usuario → `409`. Si no existe ninguna serie (`NOT EXISTS (SELECT 1 FROM set_logs WHERE session_id = $id)`, ya con la sesión bloqueada) → `409 NO_SETS_LOGGED` (DP-09) · 4. `UPDATE scheduled_sessions SET status = 'completed', completed_at = $now WHERE id = $id AND status = 'planned'` · 5. `SELECT … FROM enrollments WHERE id = $enrollment FOR UPDATE` · 6. En otra sentencia, `UPDATE enrollments SET status = 'finished' WHERE id = $enrollment AND status = 'active' AND NOT EXISTS (sesiones planned)` · 7. `COMMIT` |
| **T-cierre** | 1. Tomar `now` del `Clock` **antes** de la consulta, porque forma parte del filtro de fechas · 2. `BEGIN` · 3. **Bloquear candidatas**: `SELECT s.id … WHERE e.user_id = $user AND s.status = 'planned' AND s.scheduled_date < ($now AT TIME ZONE u.timezone)::date ORDER BY s.id FOR UPDATE OF s` · 4. **Clasificar con una foto nueva**: `UPDATE scheduled_sessions s SET status = CASE WHEN EXISTS (SELECT 1 FROM set_logs l WHERE l.session_id = s.id) THEN 'partial' ELSE 'skipped' END, closed_at = $now WHERE s.id = ANY($ids) AND s.status = 'planned'` · 5. Bloquear las inscripciones activas del usuario (`FOR UPDATE`, ordenadas por `id`) · 6. En otra sentencia, marcar como `finished` las que no tengan sesiones `planned` · 7. `COMMIT` |

El SQL es ilustrativo; los nombres definitivos se fijarán en la sección 3. `$now` viene del `Clock` inyectado y no de `now()`, para que las pruebas puedan controlar el tiempo. Con varias instancias, todas usarían el reloj del sistema de su servidor; no se esperan desfases relevantes en un MVP con una sola instancia.

**Garantías del protocolo**

| Requisito | Cómo se garantiza |
|-----------|-------------------|
| No se registra una serie en una sesión ya cerrada | T-registro comprueba `status = 'planned'` **después** de bloquear la fila. Si T-cierre la tenía bloqueada, T-registro espera, lee la versión ya cerrada y responde `409`. Además, comprobar que la fecha sea hoy impide registrar en sesiones vencidas aunque la reconciliación aún no se haya ejecutado. |
| Una sesión con actividad no se cierra como `skipped` | El paso 3 de T-cierre (bloquear candidatas) solo termina cuando no queda ninguna T-registro en curso sobre esas sesiones. El paso 4 (clasificar) es otra sentencia, con una foto nueva que ya incluye esos registros confirmados. Mientras T-cierre tiene el bloqueo, nadie puede añadir ni borrar registros. |
| La clasificación `partial` / `skipped` usa información consistente | El estado de la sesión y la existencia de registros se leen dentro de la misma transacción, con la fila bloqueada y sin escrituras concurrentes posibles sobre esa sesión. |
| La reconciliación es idempotente | Tanto el `SELECT` como el `UPDATE` filtran por `status = 'planned'`. Una segunda ejecución, secuencial o simultánea, espera al bloqueo, vuelve a evaluar el filtro sobre la versión actual de la fila (que ya no es `planned`) y no modifica nada. `closed_at` se escribe una sola vez. |
| Una sesión `completed` nunca cambia | Ningún paso de T-cierre la selecciona, y T-finalizar y T-cierre se excluyen mutuamente por el bloqueo de la fila. |
| La inscripción pasa a `finished` cuando no quedan sesiones `planned` | Se bloquea la fila de la inscripción y la comprobación se hace en una sentencia posterior. La reconciliación revisa todas las inscripciones activas del usuario, lo que corrige cualquier omisión en la siguiente lectura. |
| *Deadlocks* y esperas | **No se garantiza que no haya *deadlocks*.** El orden de bloqueos los hace improbables, y `lock_timeout` más el reintento acotado los convierten en un error recuperable (ver "Puntos que hay que verificar"). Reintentar T-cierre es seguro porque es idempotente; reintentar T-registro y T-finalizar es seguro porque la transacción anulada no deja nada guardado. |

- **Tamaño de las transacciones:** la tarea programada opcional ejecuta T-cierre **por usuario**, en transacciones cortas, en lugar de una única transacción para todos.
- **Refuerzo opcional:** un *trigger* en `set_logs` que bloquee la sesión y rechace escrituras si no está `planned`. Haría cumplir la invariante aunque algún camino de código la olvidara. No es necesario para el MVP.
- **Verificabilidad:** el "ahora" se inyecta (`Clock`). La regla `partial` / `skipped` está también en `sessionLifecycle.resolveClosure`, probada por unidad, y el protocolo se prueba con PostgreSQL real (ver 2.6).

#### Estrategia de cierre automático

| Opción | Cómo funciona | Ventajas | Inconvenientes | Uso en el MVP |
|--------|---------------|----------|----------------|---------------|
| **Reconciliación bajo demanda** | Al principio de cada lectura del usuario (sesión de hoy, calendario, progreso), el servicio ejecuta T-cierre (`reconcile(userId, now)`) antes de leer. Aunque la lectura sea un `GET`, esta escritura es segura: es idempotente y solo aplica cambios que se producirían de todos modos con el paso del tiempo. | No necesita infraestructura. El usuario siempre ve el estado correcto. Es fácil de probar. | Las sesiones de quien no abre la app quedan `planned` en la base de datos hasta su siguiente visita. Hay una sentencia extra por lectura, barata gracias al índice. | **Mecanismo principal [Propuesta]** |
| **Tarea programada** | `node-cron` dentro del mismo proceso ejecuta cada hora `reconcile(all, now)`. Al ser cada hora, cubre la medianoche de todas las zonas horarias. | El estado guardado está al día aunque el usuario no entre, lo que sirve para métricas globales futuras. | Si el proceso se reinicia o hay varias instancias, puede saltarse o duplicar ejecuciones; la idempotencia neutraliza los duplicados. | **Opcional**: complemento, no requisito |

Las dos opciones llaman a la misma operación, así que la corrección del sistema no depende de la tarea programada.

#### Reconciliación en peticiones `GET` [Propuesta: compromiso aceptado para el MVP]

**El problema.** Con la reconciliación bajo demanda, algunos `GET` (sesión de hoy, detalle de una sesión, calendario, inscripciones y progreso) **escriben** en la base de datos antes de leer: `status`, `closed_at` y, en su caso, `enrollments.status`. Hay que distinguir dos propiedades:

| Propiedad | ¿La cumple la reconciliación? |
|-----------|-------------------------------|
| **Idempotencia interna** de la operación: ejecutarla una o varias veces deja el mismo estado | **Sí** (2.2, "Garantías del protocolo"). |
| **Método seguro** en HTTP (RFC 9110): el cliente no pide ni espera ningún cambio de estado con un `GET`. La norma no prohíbe efectos secundarios en el servidor, pero el cliente no es responsable de ellos | **En parte.** El cliente no pide el cambio, y el cambio no depende de la petición, sino del paso del tiempo: se habría producido igual con la tarea programada o con cualquier otra petición. Pero sí es una **escritura persistente** dentro de un `GET`, con bloqueos. |

**Por qué se acepta en el MVP**
- El **estado observable** a través de la API no depende de si una petición concreta escribió o no. Todas las lecturas de datos del usuario reconcilian antes de leer, así que dos clientes que lean en el mismo instante ven el mismo resultado, la haya materializado quien la haya materializado.
- La escritura es una función determinista del reloj y de los datos ya guardados. No usa ningún parámetro de la petición: no hay cuerpo, y la *query* solo filtra la lectura posterior.
- Los efectos de los `GET` que aprovechan los navegadores y los intermediarios siguen siendo inocuos:
  - **Reintentos automáticos:** la operación es idempotente.
  - **Precarga (*prefetch*):** solo adelanta un cierre que ya correspondía.
  - **`GET` provocado desde otro sitio** (sin CSRF, 2.5): tampoco tiene más efecto que adelantar ese cierre.
  - **Cachés:** las respuestas llevan `Cache-Control: no-store` (sección 4).
- Eliminarla del todo exigiría:
  - o bien **derivar el estado efectivo al leer**: tratar en cada consulta una sesión `planned` con fecha pasada como `partial` o `skipped`, y una inscripción sin sesiones efectivamente `planned` como `finished`, sin cambiar la fila;
  - o bien un **endpoint explícito** o una **tarea programada obligatoria**.

  Las dos cosas son un rediseño de todas las rutas de lectura o un cambio de infraestructura. Quedan como alternativas **[Pendiente]** (ver la tabla siguiente).

**Restricciones que mantienen el compromiso acotado [Propuesta]**
1. Un `GET` solo puede ejecutar `reconcile(userId, now)` para el usuario autenticado. Nunca otra escritura, y nunca a partir de datos de la petición.
2. La reconciliación va en **su propia transacción corta**, confirmada antes de la lectura, para que la lectura no mantenga bloqueos.
3. Si la reconciliación falla por bloqueo (`40P01`/`55P03`) tras el reintento acotado, el `GET` responde `503` y no sirve datos a medio reconciliar (2.2). El cliente trata ese `503` como reintentable.
4. `HEAD` se comporta como `GET` (Express lo encamina igual), lo que es aceptable por las mismas razones.
5. La documentación de la API (sección 4) indica explícitamente qué `GET` reconcilian. No es una escritura oculta, sino un efecto documentado.

**Costes que se aceptan:** los `GET` pueden esperar bloqueos (hasta `lock_timeout`) o responder `503`. No se pueden enviar a una réplica de solo lectura. Y cada lectura cuesta una transacción adicional, barata gracias a los índices parciales (3.2).

| Alternativa para no escribir en `GET` | Coste | Estado |
|---------------------------------------|-------|--------|
| Derivar el estado efectivo en cada lectura y persistirlo solo desde operaciones `POST` y la tarea opcional | Repetir la regla de cierre en todas las consultas de lectura. `enrollments.status` y `finished_at` quedarían desfasados respecto a lo que muestra la API. Un registro en curso a medianoche podría verse un instante como `skipped` y después como `partial` | [Pendiente] |
| Endpoint explícito `POST /api/sessions/reconcile`, llamado por la SPA antes de leer | Un endpoint nuevo, y la corrección de las lecturas dependería de que el cliente lo llame | [Pendiente] |
| Tarea programada obligatoria | Infraestructura y el riesgo de ejecuciones perdidas (tabla anterior), además de un desfase de hasta una hora | [Pendiente] |

#### Diagrama de secuencia: cierre de sesiones

```mermaid
sequenceDiagram
    autonumber
    actor A as Atleta
    participant SPA as SPA React
    participant C as SessionsController
    participant S as SessionService
    participant R as SessionRepository
    participant DB as PostgreSQL
    participant W as T-registro concurrente
    participant J as Tarea programada opcional

    Note over W,DB: T-registro previa: BEGIN, SELECT FOR UPDATE de la sesión, INSERT de la serie, aún sin COMMIT
    A->>SPA: Abre "Hoy" o "Progreso"
    SPA->>C: GET /api/sessions/today
    C->>S: getToday(userId)
    S->>S: now = clock.now()
    S->>R: closeExpired(userId, now)
    R->>DB: BEGIN READ COMMITTED
    R->>DB: SELECT sesiones planned con fecha anterior a hoy local ORDER BY id FOR UPDATE
    Note over R,DB: Espera mientras W tenga bloqueada alguna de esas sesiones
    W->>DB: COMMIT, libera el bloqueo
    DB-->>R: ids bloqueados
    R->>DB: UPDATE status partial o skipped WHERE id = ANY(ids) AND status = planned
    Note over R,DB: Sentencia nueva con foto nueva: ve la serie de W, así que la sesión queda partial
    R->>DB: SELECT inscripciones activas del usuario FOR UPDATE
    R->>DB: UPDATE enrollments SET finished si no quedan sesiones planned
    R->>DB: COMMIT
    Note over R,DB: Si aparece 40P01 o 55P03, ROLLBACK y reintento acotado, o 503
    R-->>S: n sesiones cerradas
    S->>R: findToday(userId, todayIn(tz))
    R-->>S: sesión de hoy con registros
    S-->>C: DTO
    C-->>SPA: 200 JSON
    SPA-->>A: Muestra completed, partial y skipped por separado

    Note over J,S: Alternativa: la misma T-cierre, ejecutada usuario por usuario
    J->>S: reconcile(all, now)
    S->>R: closeExpired(userId, now) para cada usuario con sesiones vencidas
```

La regla `partial` / `skipped` está en `sessionLifecycle.resolveClosure` y el repositorio la aplica en bloque con SQL. Los tests de integración comprueban que la sentencia y la función pura coinciden.

### **2.3. Descripción de alto nivel del proyecto y estructura de ficheros**

> Representa la estructura del proyecto y explica brevemente el propósito de las carpetas principales, así como si obedece a algún patrón o arquitectura específica.

[Propuesta] Un único repositorio con dos aplicaciones (`frontend`, `backend`) y pruebas E2E. El frontend se organiza por *features*; el backend, por módulos de dominio y capas.

```text
/
├── frontend/                  # SPA React + TS + Vite
│   └── src/
│       ├── app/               # router, providers, layout mobile-first
│       ├── features/          # auth, profile, programs, calendar, session, progress
│       │   └── <feature>/     # pages, components, hooks, api.ts
│       ├── locales/en/        # catálogos de traducción por funcionalidad (DEV-038)
│       └── shared/            # cliente HTTP, componentes UI, utilidades
├── backend/                   # API Express + TS (monolito modular)
│   ├── src/
│   │   ├── modules/
│   │   │   └── <módulo>/      # *.routes.ts, *.controller.ts, *.service.ts,
│   │   │                      # *.repository.ts, *.schemas.ts, *.test.ts
│   │   ├── domain/            # scheduler, sessionLifecycle, weeklySequences, clock (puro)
│   │   ├── shared/            # config, db, middleware (auth, errores, validación)
│   │   ├── jobs/              # reconcile job (opcional)
│   │   └── app.ts / server.ts # composición de la app / arranque
│   ├── prisma/                # schema, migrations, seed (programas preconfigurados)
│   └── tests/integration/     # Supertest + PostgreSQL de pruebas
├── e2e/                       # Playwright (móvil 320 px y escritorio)
├── docker-compose.yml         # PostgreSQL local
├── docs/                      # design-system.md (sistema de diseño del MVP)
├── readme.md
└── prompts.md
```

- `domain/` no importa nada de Express, Prisma ni `node-cron`, y solo importa de sí mismo.
- Cada módulo expone únicamente su servicio. Los demás módulos no importan sus repositorios.
- Los tests unitarios están junto al código (`*.test.ts`). Los de integración y E2E, en carpetas propias.

**Estado tras DEV-001.** Existe el subconjunto mínimo de esta estructura, sin carpetas vacías: cada ticket creará las suyas.
- **Raíz:** `package.json` con npm *workspaces* (`backend`, `frontend`, `e2e`), `tsconfig.base.json`, `eslint.config.js`, `docker-compose.yml`, `.github/workflows/ci.yml` y `CLAUDE.md`.
- **Backend:** `src/app.ts`, `src/server.ts`, `src/shared/config.ts`, `src/shared/db.ts` (con `pg`), `src/modules/health/` y `tests/integration/`.
- **Frontend:** `src/app/App.tsx` y `src/features/diagnostics/`.
- **E2E:** `playwright.config.ts` y `tests/`.

**Añadido en DEV-002.**
- **Backend:** `prisma.config.ts`, `prisma/schema.prisma` y `prisma/migrations/` (tabla `users`); `src/shared/prisma.ts` con la factoría `createPrisma(pool)`, que reutiliza el pool de `db.ts` y todavía no se usa en las rutas; `src/generated/prisma/` (Prisma Client, generado en `npm install` y fuera de Git); `tests/support/` (salvaguardas de la base de pruebas).

**Añadido en DEV-003.**
- **Backend:** `src/domain/clock.ts` (interfaz `Clock`, `systemClock` y `fixedClock`; el primer archivo de `domain/`) y `src/shared/http/` (`errors.ts`, `request-id.ts`, `csrf.ts`, `body.ts`, `validate.ts`, `security-headers.ts`, `spa.ts` y `error-handler.ts`). `src/shared/config.ts` incorpora `NODE_ENV`, `APP_ORIGIN`, la cookie de sesión y el arranque seguro.
- Todavía no existen `jobs/`, las *seeds*, `locales/` ni los módulos de negocio.

### **2.4. Infraestructura y despliegue**

> Detalla la infraestructura del proyecto, incluyendo un diagrama en el formato que creas conveniente, y explica el proceso de despliegue que se sigue

> Todavía no hay despliegue. El entorno local y la CI existen desde DEV-001 (ver 1.4). El resto es una propuesta mínima, alineada con CE6 (aplicación accesible mediante una URL).

```mermaid
flowchart LR
    Dev["Desarrollador"] -- push / PR --> GH["GitHub"]
    GH -- "CI: lint · typecheck · tests" --> CI["GitHub Actions"]
    GH -- "deploy rama main" --> PaaS
    subgraph PaaS["PaaS · un servicio web"]
        N["Node.js<br/>Express API + estáticos de la SPA"]
    end
    U["Navegador"] -- HTTPS --> N
    N --> PG[("PostgreSQL gestionado")]
```

- **Local [Implementado en DEV-001 y DEV-002]:** PostgreSQL 17 con `docker-compose`, backend (`tsx watch`) y frontend (Vite) con sus servidores de desarrollo; el *proxy* de Vite redirige `/api` al backend. Las migraciones de Prisma se aplican con `npm run db:migrate` (DEV-002); la *seed* llegará con DEV-010.
- **Despliegue [Propuesta]:** un único servicio web en una plataforma PaaS, todavía por elegir. Express sirve la API en `/api` y el *build* estático de la SPA, con un mismo origen y sin CORS. La base de datos es un PostgreSQL gestionado. Las migraciones se ejecutan en el paso de *release*, y los secretos se guardan en variables de entorno.
- **CI [Implementado en DEV-001]:** `.github/workflows/ci.yml` ejecuta en cada PR y en cada *push* a `main`: `npm ci`, *lint*, comprobación de tipos, tests unitarios y de componentes, tests de integración contra un PostgreSQL 17 de servicio y *build*. No usa secretos. El *smoke* E2E (Playwright, Chromium) solo se lanzaba manualmente con `workflow_dispatch`; **desde DEV-007, el job de E2E corre en cada PR** (y con `workflow_dispatch`), prepara `calicoach_e2e` con migraciones, ejecuta toda la suite y comprueba que la base de desarrollo sigue sin tablas. Primera ejecución en GitHub: en verde en el PR #3, en `workflow_dispatch` (con E2E) y en `main` tras el merge (ver sección 7). **Ampliada en DEV-002 (en verde en el PR #5 y en `main`, sección 7):** aplica las migraciones (`db:migrate`), muestra su estado (`db:status`), comprueba el *drift* (`db:drift`), verifica que la salvaguarda rechaza la base de desarrollo como base de pruebas, ejecuta la integración en `calicoach_test` y comprueba que una fila centinela de la base de desarrollo sigue intacta. **Mantenimiento CHORE-D3-001 (PR #23):** la aplicación se instala con Node 24.22.3 desde `.nvmrc`, y las acciones pasan a `actions/checkout@v5`, `actions/setup-node@v5` y `actions/upload-artifact@v6`, que se ejecutan internamente con `node24`. Ese runtime interno de las acciones es independiente del Node que compila y prueba la aplicación (ver 2.6).
- **Sin** colas, *brokers*, cachés externas ni microservicios. La tarea programada opcional se ejecuta en el mismo proceso.

### **2.5. Seguridad**

> Enumera y describe las prácticas de seguridad principales que se han implementado en el proyecto, añadiendo ejemplos si procede

> Son medidas **previstas**. Desde DEV-003 están implementadas las comunes: cabeceras de `helmet` con CSP estricta, protección CSRF, regla de cuerpo y tipo de contenido, validación con Zod, manejador de errores sin trazas, arranque seguro y el servicio de la SPA bajo el mismo origen (ver "Implementación en DEV-003", al final de esta sección). Desde DEV-004 lo están también las contraseñas (Argon2id), el JWT en cookie con revocación por `token_version` y el límite de peticiones de `register` y `login` (ver "Implementación en DEV-004"). La autorización por propietario llega con los tickets de cada recurso.

| Área | Medida [Propuesta] |
|------|--------------------|
| Contraseñas | *Hash* con bcrypt o argon2, longitud mínima y nunca registrarlas en *logs*. **Resuelto en DEV-004:** Argon2id, de 12 a 128 caracteres (ver "Implementación en DEV-004"). |
| Autenticación | JWT en una cookie `__Host-session` (`httpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, sin `Domain`). Caducidad y revocación más abajo. |
| CSRF | Comprobación de `Origin` y cabecera personalizada obligatoria en toda operación que modifica datos (más abajo). |
| Autorización | Restricción por usuario en todas las capas (más abajo). |
| Validación | Esquemas Zod en todas las entradas: días distintos entre 0 y 6 (de 2 a 6 días), zona horaria IANA válida, repeticiones enteras no negativas, etc. |
| Inyección SQL | Solo consultas parametrizadas (Prisma o `$1`), sin concatenar SQL. |
| Fuerza bruta | `express-rate-limit` en el inicio de sesión y el registro. |
| Cabeceras y errores | `helmet` y un manejador de errores central que no expone trazas en producción. |
| Integridad | Restricciones en PostgreSQL (`CHECK`, claves foráneas, índices únicos) como segunda línea de defensa. Transacciones en la activación y, con el protocolo de bloqueo de 2.2, en el registro, la finalización y el cierre. |
| Secretos | Variables de entorno, `.env` en `.gitignore` y un `.env.example` sin valores reales. |
| Datos personales | Se guarda lo mínimo: email, perfil deportivo y registros de entrenamiento. |

#### Sesión y caducidad [Propuesta; la duración está confirmada (DP-15)]

- **Contenido del JWT:** `sub` (id del usuario), `ver` (`token_version`), `iat` y `exp`, sin datos personales. Se firma con HS256 y un secreto de al menos 32 bytes leído de una variable de entorno. Al verificarlo se fija el algoritmo y se rechaza cualquier otro, incluido `none`.
- **Caducidad:** 7 días absolutos, sin renovación deslizante. La cookie tiene el mismo `Max-Age`. Al caducar, hay que volver a iniciar sesión. **La duración y la ausencia de renovación están confirmadas (DP-15).** No se añade ningún mecanismo de renovación automática.
- **Revocación:** en cada petición, el middleware `auth` carga el usuario y compara `ver` con `users.token_version`. **Cerrar sesión** borra la cookie e incrementa `token_version`. **Cambiar la contraseña** también lo incrementa. En el MVP, cerrar sesión desconecta todos los dispositivos; es una simplificación aceptada. Si el usuario no existe o la versión no coincide, la respuesta es `401`.

#### Protección CSRF [Propuesta]

Las cookies viajan solas en cada petición, así que cualquier operación que modifica datos necesita protección CSRF. El middleware `csrf` se aplica a todas las peticiones `POST`, `PUT`, `PATCH` y `DELETE` bajo `/api`, **incluidos registro, inicio y cierre de sesión**. Protegerlos evita también el *login CSRF*, en el que un atacante inicia sesión en el navegador de la víctima con su propia cuenta.

1. **`Origin`:** si llega la cabecera, debe coincidir exactamente con `APP_ORIGIN` (variable de entorno, por ejemplo `https://cali-coach.example`). Si no coincide, o vale `null`, la respuesta es `403`.
2. **Peticiones sin `Origin`:** los navegadores actuales envían `Origin` en toda petición `POST`, `PUT`, `PATCH` o `DELETE`, así que su ausencia se trata como sospechosa:
   - si llega `Sec-Fetch-Site`, debe valer `same-origin`;
   - si no, el origen de `Referer` debe coincidir con `APP_ORIGIN`;
   - si no llega ninguna de las dos cabeceras, la respuesta es `403`.

   Los clientes que no son navegadores (curl, Supertest) deben enviar `Origin` explícitamente. Así no hay excepciones que mantener.
3. **Cabecera personalizada obligatoria:** `X-CSRF-Protection: 1`. Si falta, la respuesta es `403`. Una página de otro origen no puede añadir cabeceras personalizadas sin pasar una comprobación CORS previa (*preflight*), y el servidor **no habilita CORS**, así que esa comprobación falla.
4. **Tipo de contenido:** los cuerpos deben ser `application/json`. Cualquier otro tipo, como formularios o `text/plain`, responde `415`, lo que cierra la vía de los formularios HTML de otros sitios.
5. **`GET` sin efectos para el atacante:** las peticiones `GET` no tienen efectos que un atacante pueda aprovechar. La única escritura que provocan es la reconciliación de 2.2, que es idempotente y solo adelanta lo que ocurriría de todos modos.

`SameSite=Lax` es una capa adicional y no la defensa principal. No protege frente a otros subdominios del mismo sitio, y los navegadores antiguos lo aplican de forma desigual.

#### Autorización por usuario [Propuesta]

- El `userId` sale **solo** del JWT verificado y nunca del cuerpo, la ruta o la *query*.
- Todas las funciones de repositorio que acceden a datos del atleta reciben `userId` como parámetro obligatorio. Las sesiones y sus registros se localizan siempre a través de `enrollments.user_id = $userId`.
- Un recurso de otro usuario o inexistente responde `404`, con el mismo mensaje en ambos casos, para no revelar si existe.
- El catálogo de programas es de solo lectura y requiere estar autenticado. **No hay rol de administrador ni rutas de escritura** del catálogo: el contenido se carga con *seeds* desde la línea de comandos.
- Hay tests de integración específicos para el acceso entre usuarios (2.6).

#### Despliegue bajo un mismo origen [Propuesta]

- Express sirve la API (`/api/*`) y la SPA (`/*`) desde el mismo dominio. **No se instala el middleware `cors`**, así que el navegador bloquea las peticiones de otros orígenes.
- En desarrollo, el *proxy* de Vite mantiene el mismo origen (`/api` → backend), así que las comprobaciones de `Origin` y de la cabecera personalizada funcionan igual que en producción, con `APP_ORIGIN=http://localhost:<puerto>`. **La cookie no es igual:**
  - en desarrollo se llama `session` y no lleva `Secure`, porque el prefijo `__Host-` exige `Secure` y no todos los navegadores aceptan cookies `Secure` en `http://localhost` (WebKit, que se usa en las pruebas E2E, entre ellos);
  - fuera de `NODE_ENV=development` o `test`, el servidor **se niega a arrancar** si la cookie no es `__Host-session` con `Secure` o si `APP_ORIGIN` no es `https`.

  El contrato detallado y las diferencias que deben cubrir las pruebas E2E están en la sección 4.
- **HTTPS obligatorio.** `helmet` añade HSTS y una CSP restrictiva (`default-src 'self'`). Detrás del *proxy* de la plataforma PaaS, se configura `app.set('trust proxy', 1)` para que funcionen las cookies `Secure` y el control de frecuencia por IP.
- El prefijo `__Host-` impide que otro subdominio sobrescriba o fije la cookie (*cookie tossing*).
- Si el dominio por defecto de la plataforma PaaS **no** está en la *Public Suffix List*, otras aplicaciones bajo el mismo dominio padre serían *same-site* y `SameSite=Lax` no protegería. Las comprobaciones de `Origin` y de la cabecera personalizada siguen protegiendo. Se recomienda un dominio propio.
- Capacitor (`capacitor://localhost`) tendrá otro origen. Su autenticación se rediseñará en esa fase y queda fuera del MVP.

#### Implementación en DEV-003

- **Orden de los controles** (sección 4): `X-Request-Id` y `helmet` → CSRF en todo `POST`, `PUT`, `PATCH` y `DELETE` bajo `/api` → cuerpo y tipo de contenido por ruta (`jsonBody` o `noBody`) → validación Zod (`validate`) → servicio → `404` en JSON y manejador central de errores. Desde DEV-004, el límite de peticiones y la autenticación van entre el cuerpo y la validación.
- **CSRF:** `Origin` igual a `APP_ORIGIN` (`null` se rechaza); sin `Origin`, `Sec-Fetch-Site: same-origin` o un `Referer` del mismo origen; y siempre `X-CSRF-Protection: 1` (cualquier otro valor también se rechaza) → `403 CSRF_REJECTED`. Se evalúa antes de leer el cuerpo, así que un `Origin` ajeno con JSON mal formado recibe `403`.
- **Cuerpo:** las operaciones con cuerpo exigen `application/json` (→ `415`), JSON válido (→ `400 MALFORMED_JSON`) y como máximo **16 KB** (→ `413 PAYLOAD_TOO_LARGE`). Las operaciones sin cuerpo no exigen `Content-Type` y rechazan cualquier cuerpo no vacío, incluido `{}` o uno por fragmentos (→ `400 VALIDATION_ERROR`).
- **Errores:** `{ error: { code, message, details?, requestId } }` con `Content-Type: application/json`. El `requestId` coincide con la cabecera `X-Request-Id`, un UUID nuevo en cada respuesta que ignora el valor del cliente. Un error no controlado responde `500 INTERNAL_ERROR` sin traza, SQL ni mensaje interno **en ningún entorno**; la causa va al *log* con el `requestId`.
- **`helmet`:** CSP `default-src 'self'` sin `'unsafe-inline'` (tampoco en estilos: la vista de diagnóstico usa una hoja de estilos), `object-src 'none'` y `frame-ancestors 'none'`. HSTS y `upgrade-insecure-requests` solo con `NODE_ENV=production`. `trust proxy` sigue desactivado hasta DEV-036.
- **Arranque seguro:** `NODE_ENV` obligatorio (`development`, `test` o `production`) y, en `production`, `APP_ORIGIN` con `https`, o el servidor no arranca. La cookie es fija por entorno, sin variables: en `production` siempre es `__Host-session` con `Secure`, así que no se puede relajar.
- **`Clock`:** se inyecta con `createApp({ clock })` y solo se admite un reloj distinto del del sistema con `NODE_ENV=test`. No hay variables ni endpoints para controlarlo.
- **SPA:** Express sirve `frontend/dist` si existe. Las rutas `GET` sin extensión de fichero reciben `index.html`; `/api` nunca se intercepta, y un recurso estático inexistente responde `404`. El proyecto E2E `spa-build` lo comprueba con el *build* real en Chromium, sin violaciones de CSP.

#### Implementación en DEV-004

Fusionada en `main` con el PR #9 y con la CI en verde (2.6 y sección 7). Decisiones D1–D10 en la sección 6.

- **Rutas** (`src/modules/auth/`): `POST /api/auth/register` y `POST /api/auth/login` pasan por CSRF → `jsonBody` → límite de peticiones → Zod → servicio; `GET /api/auth/me` por `requireAuth`; `POST /api/auth/logout` por CSRF → `noBody` → servicio. Todas responden con `Cache-Control: no-store`.
- **Contraseñas (D1, D2):** Argon2id con la librería `argon2` (m = 19 456 KiB, t = 2, p = 1). Solo se guarda el *hash* en `password_hash` y la verificación la hace la librería. Con un email inexistente se verifica contra un *hash* de relleno válido, calculado una vez por proceso, para que la respuesta tarde lo mismo. La contraseña tiene de 12 a 128 caracteres (puntos de código), sin reglas de composición y sin recortarla. En el `login` no se aplica el mínimo: una contraseña corta es simplemente incorrecta (`401`).
- **JWT (D3, D4):** HS256 con `jose`; solo se acepta ese algoritmo (`none`, HS384/HS512 o RS256 → `401`). El payload debe tener exactamente `sub` (uuid), `ver` (entero ≥ 0), `iat` y `exp`, con `exp − iat` ≤ 7 días e `iat` no futuro. `iat`, `exp` y la comprobación de caducidad usan el `Clock` inyectado. `requireAuth` carga el usuario y compara `ver` con `token_version`. El secreto es `JWT_SECRET` (1.4).
- **Cookie (D5, D10):** se lee con `parseCookie` y se escribe con `stringifySetCookie` de la librería `cookie`. Solo cuenta la cookie del entorno: en `production`, `__Host-session` (una cookie `session` se ignora). Siempre `HttpOnly; SameSite=Lax; Path=/`, sin `Domain` y con `Max-Age=604800`; `Secure` en `production`. `logout` la borra con los mismos atributos y `Max-Age=0`. `register` y `login` sustituyen la cookie anterior sin tenerla en cuenta. El JWT nunca va en el cuerpo ni en la URL, y no se aceptan identidades de la *query*, de `Authorization` ni de otras cabeceras.
- **Revocación:** `logout` con una sesión válida ejecuta un único `UPDATE … SET token_version = token_version + 1 WHERE id = … AND token_version = <ver del token>` (`updateMany` de Prisma). Así varias peticiones simultáneas lo incrementan una sola vez, y todas las sesiones anteriores del usuario quedan revocadas en todos los dispositivos. Sin sesión válida responde `204` sin tocar la base de datos.
- **Límite de peticiones (D6):** `express-rate-limit` en memoria, un contador por endpoint y por `createApp`: `login` 10 peticiones cada 15 minutos y `register` 5 cada hora, por IP del socket (sin `trust proxy` ni `X-Forwarded-For`). Cuenta todos los intentos que superan el CSRF y la lectura del cuerpo, también los correctos y los que fallan la validación. No cuenta los rechazados antes, en los pasos 2 y 3 del orden de la sección 4. Al superarlo → `429 RATE_LIMITED` con `Retry-After`. El reloj del limitador es el del sistema, no el `Clock`.
- **Zona horaria (D7):** se acepta un identificador con forma IANA reconocido por `Intl.DateTimeFormat`, incluido `UTC`, y se guarda tal como llega. Se rechazan los desfases (`+01:00`, `-05:00`, `UTC+1`): `Intl` los acepta, pero PostgreSQL los interpreta con el signo invertido (convención POSIX), así que "hoy" saldría con horas de diferencia. Se comprobó que `Intl` y PostgreSQL resuelven igual los nombres IANA, también en minúsculas o en desuso (`Asia/Calcutta`, `Etc/GMT+5`).
- **Errores y *logs*:** el `401` de `login` es idéntico para un email inexistente y una contraseña incorrecta (D9), y solo cambia `requestId`. El repositorio sustituye cualquier error de Prisma por `UserRepositoryError`, con la operación y el código de Prisma, sin el mensaje original ni la causa, porque podrían contener el email o el *hash*. Una violación de unicidad (`P2002`) → `409 EMAIL_ALREADY_REGISTERED`. Ni las contraseñas, ni los *hashes*, ni los JWT, ni el secreto aparecen en respuestas o *logs*.
- **Persistencia:** Prisma sobre el pool compartido (`createPrisma`). El registro no escribe `available_weekdays`, que queda `NULL`, y el repositorio devuelve `null` cuando Prisma lee `[]`. Sin cambios en el esquema, las migraciones ni las restricciones.

### **2.6. Tests**

> Describe brevemente algunos de los tests realizados

> **Estado (cierre de la Entrega 2):** DEV-001 añadió las primeras pruebas, solo técnicas. Desde entonces existen las pruebas de los tickets implementados, con sus resultados locales y de CI más abajo: restricciones de `users` contra PostgreSQL (DEV-002), la cadena de seguridad (DEV-003), las pruebas de negocio de la autenticación (registro, inicio, sesión y cierre, contra PostgreSQL real; DEV-004), los componentes y la sesión del frontend (DEV-038, DEV-039 y DEV-006) y el E2E del registro con la fila comprobada en la base (DEV-007). La tabla de niveles que sigue a los resultados de DEV-001 es la estrategia prevista para el MVP: las pruebas de las funcionalidades que aún no existen (programas, calendario, sesiones, progreso y concurrencia C1–C8) **no están escritas todavía**.

**Pruebas de DEV-001 y resultados** (ejecución **local** del 2026-11-22, Node 24.13.0 y PostgreSQL 17 en Docker). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #3 y en `main`, y el *smoke* E2E pasó con `workflow_dispatch` (sección 7):

| Suite | Comando | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Backend, unitarias | `npm test` | `GET /api/health`: `200` con la BD disponible; `503 TEMPORARILY_UNAVAILABLE` sin filtrar el error interno; configuración (`DATABASE_URL` obligatoria y `PORT` válido) | 5/5 |
| Frontend, componentes | `npm test` | Vista de diagnóstico: todo correcto, BD caída (`503`), error de red, error del *proxy* sin JSON y reintento | 5/5 |
| Backend, integración | `npm run test:integration` | `200` contra PostgreSQL real y `503` contra un puerto cerrado | 2/2 |
| E2E *smoke* | `npm run test:e2e` | La SPA llega al backend y a PostgreSQL a través del *proxy* de Vite (Chromium) | 1/1, también con `CI=1` |

**Pruebas de DEV-002 y resultados** (ejecución **local** del 2026-11-26, Node 24.13.0 y PostgreSQL 17.12 en Docker). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #5 y en `main` (auditoría sin vulnerabilidades altas, migraciones, *drift*, salvaguarda, integración 36/36 y fila centinela intacta; sección 7). Las pruebas de integración usan solo la base `calicoach_test` (`TEST_DATABASE_URL`):

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Salvaguardas de la base de pruebas | `test-database-guard.test.ts` | Falta `TEST_DATABASE_URL`, nombre sin `_test`, misma base que `DATABASE_URL`, caso válido y negativa a vaciar tablas conectada a la base de desarrollo | 5/5 |
| Esquema de `users` | `users.schema.test.ts` | Columnas, tipos, nulabilidad y valores por defecto (`information_schema`); PK y `CHECK` con nombre en `pg_constraint`; índice único `users_email_key` sobre `email` en `pg_index`; migración aplicada en `_prisma_migrations` | 4/4 |
| Restricciones de `users` | `users.constraints.test.ts` | Inserciones válidas y valores por defecto; `23514` con email sin normalizar, `token_version` negativo y días `[]`, 1 día, 7 días, fuera de 0–6; `23505` con email duplicado (`users_email_key`); `23502` con `NULL` en columnas obligatorias | 18/18 |
| Prisma Client | `prisma.test.ts` | `createPrisma(pool)`: alta y lectura, `@updatedAt`, errores de restricción a través de Prisma, canario de `NULL` → `[]` en `available_weekdays` y `$disconnect()` sin cerrar el pool | 7/7 |
| Salud (DEV-001) | `health.test.ts` | Sin cambios | 2/2 |

Otras comprobaciones locales de DEV-002:
- **Sin regresiones de DEV-001:** *lint*, tipos y *build* sin errores; unitarias del backend 5/5, componentes 5/5 y E2E 1/1.
- **`npm ci` desde cero:** el `postinstall` genera Prisma Client sin necesitar `DATABASE_URL`.
- **Migración desde cero en una base desechable:** `migrate deploy` aplica `20261126175055_create_users`; una segunda ejecución no aplica nada; `migrate status` está al día y `db:drift` devuelve 0. Los tres `CHECK` y `users_pkey` aparecen en `pg_constraint`, y `users_email_key` en `pg_index` con `indisunique = true`. El *drift* no sustituye a estas comprobaciones, porque Prisma no compara los `CHECK`.
- **Aislamiento:** con una base "de desarrollo" desechable que contenía una fila centinela, las salvaguardas rechazaron los tres casos inseguros y la suite completa se ejecutó en `calicoach_test`; la fila centinela siguió intacta. La base local `calicoach` no se modificó (0 tablas antes y después). La CI repite esta comprobación con su propia fila centinela.
- **Auditoría:** `npm audit` informaba de 3 vulnerabilidades altas al añadir Prisma 7.10.1 (GHSA-7589-6fvf-x4pw, ReDoS en `effect` ≤ 3.22.0, que llega por `prisma` → `@prisma/config`, fijado en `effect` 3.20.0). Solo afecta al CLI de desarrollo, no al cliente de ejecución. Se corrige con un *override* de `effect` a 3.22.1 en el `package.json` raíz, la primera versión corregida según la *advisory*, sin cambiar de versión de Prisma ni ninguna otra dependencia existente. Con él, `npm audit` informa de 0 vulnerabilidades, y `generate`, `migrate dev`, `migrate deploy`, `migrate status` y `migrate diff` funcionan. La versión de desarrollo `7.11.0-dev.4` de Prisma ya fija `effect` 3.22.1, lo que indica que es compatible. La CI ejecuta `npm audit --audit-level=high` y falla con vulnerabilidades altas o críticas.
- **Limitaciones del *override*:**
  - **Entrada del *lockfile* ajustada a mano.** Con npm *workspaces*, npm 11.6.2 (y también npm 12) ignora el *override* si ya existe un `package-lock.json`, incluso tras desinstalar y reinstalar Prisma; solo lo aplica al regenerar el *lockfile* desde cero, lo que cambiaba 15 dependencias transitivas ajenas a DEV-002 (entre ellas una segunda copia de `vite`). Por eso se sustituyó solo la entrada `node_modules/effect` por la que npm resuelve con el *override* (3.22.1, `resolved` e `integrity` del registro). `npm ci` desde cero produce siempre el mismo árbol, y `npm install`, `npm update` o `npm dedupe` posteriores conservan 3.22.1.
  - **`npm ls` marca `effect` como `invalid`** y termina con código 1, porque compara la versión instalada con la exacta que declara `@prisma/config` (3.20.0) sin aplicar el *override*. Ocurre también en una instalación limpia con *workspaces* (sin ellos, npm muestra `overridden`). Es un problema de cómo npm presenta el árbol: `npm ci`, `npm audit` y las operaciones de Prisma funcionan.
  - **Retirada:** el *override* se eliminará en un ticket de mantenimiento, después de verificar una versión estable de Prisma que incorpore la corrección.

**Pruebas de DEV-003 y resultados** (ejecución **local** del 2026-11-26, Node 24.13.0 y PostgreSQL 17.12 en Docker). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #7 y en `main`, y el E2E completo (6/6, incluidas las 5 pruebas de la SPA real con la CSP) pasó con `workflow_dispatch` sobre el commit del PR (sección 7). Las pruebas de la API usan rutas de prueba que solo inyectan los tests (`createApp({ extraApiRoutes })`) y no necesitan PostgreSQL:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Configuración | `src/shared/config.test.ts` | Las 3 pruebas de DEV-001 y 24 nuevas: `NODE_ENV` obligatorio y limitado; `APP_ORIGIN` por defecto en desarrollo, obligatorio y `https` en producción, sin ruta, *query*, fragmento ni credenciales; cookie fija por entorno, que no se puede relajar en producción con variables de entorno | 27/27 |
| `Clock` | `src/domain/clock.test.ts` | Reloj del sistema, reloj fijo inmutable y rechazo de instantes no válidos | 4/4 |
| Contrato común | `src/app.contract.test.ts` | API-01–API-05 (CSRF y `415`); operaciones sin cuerpo (sin `Content-Type`, con cuerpo JSON, de texto, `{}` o por fragmentos); `400 MALFORMED_JSON`; `413` con más de 16 KB; precedencia de los controles; API-36–API-38 (formato, `details.fields`, `uuid` de ruta, días repetidos, `404` JSON y `500` en producción sin traza ni SQL); `X-Request-Id`; cabeceras de `helmet`; inyección del `Clock`; servicio de la SPA | 67/67 |
| Salud (DEV-001) | `src/modules/health/health.test.ts` y `tests/integration/health.test.ts` | Sin cambios en las aserciones: solo reciben la configuración que ahora exige `createApp` | 2/2 y 2/2 |

| SPA real con la CSP (E2E) | `e2e/tests/spa-build.csp.spec.ts` (proyecto `spa-build`) | El *build* real servido por Express: `/` y `/today` devuelven la aplicación, que llega al backend y a PostgreSQL; la CSP contiene las directivas aprobadas, sin `unsafe-inline` ni `unsafe-eval`; los recursos de `/assets/` cargan con `200`, la hoja de estilos se aplica, y no hay violaciones de CSP (`securitypolicyviolation`) ni errores en la consola; un control positivo comprueba que un estilo en línea sí se detecta como violación; `/api/*` no queda interceptado; un recurso estático inexistente responde `404` | 5/5 |

Otras comprobaciones locales de DEV-003:
- **Regresión:** *lint*, tipos y *build* sin errores; componentes del frontend 5/5; integración con PostgreSQL 36/36 (DEV-001 y DEV-002) en `calicoach_test`, con la base de desarrollo sin tocar; *smoke* E2E de DEV-001 1/1. El E2E completo (6/6) se ejecutó con `CI=1` y los servidores arrancados desde cero.
- **Arranque seguro con el servidor compilado:** sin `NODE_ENV`, con `NODE_ENV=staging`, en producción sin `APP_ORIGIN` o con `APP_ORIGIN` `http`, el proceso termina con código 1 y un mensaje explícito. Con una configuración de producción válida arranca, y las antiguas variables de la cookie no tienen ningún efecto.
- **Dependencias:** `helmet` 8.3.0 (nueva) y `zod` 4.6.7 (ya estaba en el *lockfile* como dependencia transitiva), con versión exacta. Ninguna otra versión del *lockfile* cambia, `effect` sigue en 3.22.1 y `npm audit --audit-level=high` informa de 0 vulnerabilidades.

**Pruebas de DEV-004 y resultados** (ejecución **local** del 2026-11-27, Node 24.13.0 y PostgreSQL 17.12 en Docker). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #9 y en `main` (backend 201/201, frontend 5/5 e integración 104/104), y el E2E completo (6/6) pasó con `workflow_dispatch` sobre el commit del PR (sección 7). Las unitarias no necesitan PostgreSQL; las de integración usan la app real con Prisma sobre `calicoach_test`:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Configuración | `src/shared/config.test.ts` | Las 27 de DEV-001 y DEV-003 y 15 nuevas sobre `JWT_SECRET`: valor de desarrollo por defecto; mínimo de 32 bytes (bytes, no caracteres); en producción, rechazo si falta, es corto, tiene espacios alrededor, es el de desarrollo, un ejemplo o un valor repetitivo; el mensaje nunca incluye el secreto | 42/42 |
| Esquemas | `src/modules/auth/auth.schemas.test.ts` | Email normalizado, con formato, ASCII y de 254 caracteres como máximo; contraseña de 11, 12, 128 y 129 caracteres (también con emojis), sin recortar ni reglas de composición; zonas IANA aceptadas (incluidas `UTC` y `Etc/GMT+5`) y guardadas tal cual; desfases (`+01:00`, `-05:00`, `UTC+1`…) y zonas desconocidas rechazados; campos desconocidos, ausentes o de otro tipo; `login` sin mínimo de longitud | 45/45 |
| JWT | `src/modules/auth/auth.token.test.ts` | Cabecera y claims exactos, 7 días; caducado con el reloj inyectado; `alg: none`, HS384, HS512 y RS256; payload o firma alterados y otro secreto; claims ausentes, de otro tipo, de más, emitido en el futuro o con más de 7 días; tokens mal formados | 21/21 |
| Contraseñas | `src/modules/auth/auth.password.test.ts` | Formato `$argon2id$v=19$m=19456,t=2,p=1$`, sal aleatoria, verificación correcta e incorrecta y *hash* de relleno | 3/3 |
| Servicio | `src/modules/auth/auth.service.test.ts` | Con dobles en memoria: el *hash* llega al repositorio; `409`; mismo `401` con verificación de relleno para el email inexistente; revocación por `ver`; `logout` sin token válido no toca el repositorio | 6/6 |
| Saneamiento | `src/modules/auth/auth.repository.test.ts` | Un error de Prisma que contiene el email y el *hash* se sustituye en las cuatro operaciones por `UserRepositoryError`, sin causa; solo `P2002` en `create` → email duplicado | 6/6 |
| Cookie | `src/shared/http/session-cookie.test.ts` | API-10: atributos exactos en producción y en desarrollo; borrado con `Max-Age=0`; lectura solo de la cookie del entorno | 5/5 |
| Registro | `tests/integration/auth.register.test.ts` | HU-04: `201` con el usuario, la cookie y la zona del navegador; *hash* Argon2id, `available_weekdays` `NULL` y `token_version` 0 en la fila; email normalizado; zonas guardadas tal cual; `409` (también con otras mayúsculas) sin fila ni cookie; 5 registros simultáneos → un `201` y cuatro `409`, una fila; `400` por campo sin crear nada; 12 y 128 caracteres; `415` | 19/19 |
| Sesión | `tests/integration/auth.session.test.ts` | HU-05 y API-07: `login` correcto, email normalizado, el mismo `401` sin cookie, `400` y sustitución de la cookie (D10); `me` sin escrituras, `401` sin cookie o con otra, sin aceptar identidades fuera de la cookie; API-08 por HTTP (caducado con el `Clock`, `none`, HS512, alterado, usuario inexistente); API-09: `logout` revoca dos dispositivos; idempotencia; `logout` y `me` simultáneos; API-43 (parte de `logout`) | 18/18 |
| Seguridad | `tests/integration/auth.security.test.ts` | API-06 y CSRF en `register`, `login` y `logout` (5 variantes cada uno, sin cookie ni efectos); API-11 en los dos limitadores, con `Retry-After`, contadores independientes, `X-Forwarded-For` ignorado, orden respecto al cuerpo y contadores por instancia; API-10 por HTTP en producción; sin credenciales en los *logs* de un flujo completo ni en los de un fallo de la base de datos | 24/24 |
| Repositorio | `tests/integration/auth.repository.test.ts` | `NULL` → `null` y días configurados sin cambios; sin `passwordHash` en la sesión; `users_email_key` → email duplicado; incremento condicionado de `token_version`, también con 8 revocaciones simultáneas | 7/7 |
| Regresión | El resto de suites | DEV-001, DEV-002 y DEV-003 sin cambios en las aserciones: solo reciben `jwtSecret` y un repositorio que falla si se usa | 67/67, 4/4, 2/2 y 36/36 |

Otras comprobaciones locales de DEV-004:
- **Totales:** `npm test` 201/201 del backend (101 nuevas) y 5/5 del frontend; `npm run test:integration` 104/104 (68 nuevas) en `calicoach_test`, con la base de desarrollo sin tocar (0 tablas); `npm run test:e2e` 6/6 con `CI=1`. `npm ci`, *lint*, tipos, *build* y `git diff --check`, sin errores.
- **Pruebas de mutación manuales:** se quitaron de forma temporal, uno a uno, la condición de `token_version` del `UPDATE`, la restricción de algoritmo de `jose`, `HttpOnly`, el orden del limitador, la conversión `[]` → `null`, el saneamiento de errores y la verificación de relleno. Las pruebas detectaron cada cambio. La primera prueba de concurrencia de `logout` por HTTP no detectaba la falta de la condición, así que se añadió una prueba determinista del repositorio; la de los *logs* con la base caída no detectaba la falta de saneamiento, así que se añadió la prueba unitaria con un error que contiene el email y el *hash*.
- **Arranque seguro con el servidor compilado:** en producción, sin `JWT_SECRET`, con el valor de desarrollo, con uno corto o con un ejemplo, el proceso termina con código 1 y un mensaje que no incluye el valor; con un secreto aleatorio de 48 bytes arranca.
- **Dependencias:** `argon2` 0.45.2, `jose` 6.2.17, `express-rate-limit` 8.7.4 y `cookie` 2.0.2, con versión exacta y publicadas hace más de dos semanas. `argon2` es nativo, con binarios precompilados, y trae como dependencias de producción `@phc/format`, `node-addon-api`, `node-gyp-build` y `cross-env` (de ahí que `cross-spawn` y las suyas dejen de ser solo de desarrollo en el *lockfile*). Ninguna versión existente cambia, `effect` sigue en 3.22.1 (`npm ls` lo sigue marcando `invalid`, ver arriba) y `npm audit --audit-level=high` informa de 0 vulnerabilidades.

**Pruebas de DEV-038 (parcial) y resultados** (ejecución **local** del 2026-11-27, Node 24.13.0). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #11 y en `main` (backend 201/201, frontend 41/41 e integración 104/104), y el E2E completo (6/6, incluidas las 4 pruebas de la CSP sobre el *build* real) pasó con `workflow_dispatch` sobre el commit del PR (sección 7). No necesitan PostgreSQL:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Configuración y catálogos | `frontend/src/i18n/i18n.test.ts` | Inicialización síncrona solo en `en`, sin detector ni *backend*; instancias independientes; una clave de cada *namespace*; ningún texto vacío en los catálogos; claves inexistentes rechazadas por `typecheck` (`@ts-expect-error`) | 5/5 |
| Claves faltantes | `frontend/src/i18n/i18n.test.ts` | Una clave inexistente usada en ejecución queda registrada; el detector lanza el error y vacía su estado; cada prueba empieza con el registro vacío; fuera de las pruebas la interfaz muestra la clave y solo se avisa en desarrollo | 4/4 |
| Errores de la API | `frontend/src/i18n/i18n.test.ts` | `translateErrorCode`: un código conocido; el mensaje genérico para un código desconocido, ausente, con otra forma o que intenta otra clave (`common:appName`, `__proto__`), sin registrar claves faltantes; cada código del catálogo tiene su mensaje; los códigos que puede devolver `POST /api/auth/register` (sección 4) están traducidos | 12/12 |
| Proveedor en React | `frontend/src/i18n/I18nProvider.test.tsx` | Un componente traducido con la instancia de la app y con una aislada; un error traducido por `code`; una clave faltante en un componente; `App` montada dentro del proveedor, con la vista de diagnóstico intacta | 5/5 |
| Regla de ESLint | `frontend/src/i18n/no-literal-text.lint.test.ts` | Con la configuración real: rechaza texto en JSX, literales y plantillas como hijos, y `aria-label`, `placeholder`, `title` y `alt` literales; acepta `t()`, expresiones, `alt=""` y atributos no visibles; no se aplica a las pruebas ni a `features/diagnostics/` | 10/10 |
| Regresión | `DiagnosticsPage.test.tsx` y el resto de suites | Las 5 pruebas de diagnóstico sin cambios; backend e integración sin cambios | 5/5, 201/201 y 104/104 |

Otras comprobaciones locales de DEV-038:
- **Totales:** `npm test` 201/201 del backend y 41/41 del frontend (36 nuevas); `npm run test:integration` 104/104; `CI=1 npm run test:e2e` 6/6, incluidas las 4 pruebas de CSP sobre el *build* real. `npm ci`, *lint*, tipos, *build* y `git diff --check`, sin errores.
- **Comprobaciones manuales:** una prueba temporal con una clave mal escrita (`auth:signUp.tittle`) falla con `Missing translation keys: auth:signUp.tittle`; añadir al catálogo una clave que las pruebas esperan inexistente rompe `typecheck` (`TS2578`).
- **Dependencias:** `i18next` 27.1.1 y `react-i18next` 18.0.1, con versión exacta. El *lockfile* solo añade esas dos y `html-parse-stringify` 4.0.1; ninguna versión existente cambia, `effect` sigue en 3.22.1 y `npm audit --audit-level=high` informa de 0 vulnerabilidades.
- **Tamaño del *bundle*:** el JS pasa de 221,40 kB (69,33 kB gzip) a 272,14 kB (85,36 kB gzip).
**Pruebas de DEV-039 (parcial) y resultados** (ejecución **local** del 2026-11-27, Node 24.13.0). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #13 y en `main` (backend 201/201, frontend 94/94 e integración 104/104), y el E2E completo (6/6, incluidas las 4 pruebas de la CSP sobre el *build* real) pasó con `workflow_dispatch` sobre el commit del PR (sección 7). No necesitan PostgreSQL:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Tokens y contraste | `frontend/src/shared/styles/tokens.test.ts` | Lee los CSS reales: los colores coinciden con `docs/design-system.md` 2.1 y reproducen sus contrastes; texto, texto secundario y error ≥ 4,5:1 sobre `bg`, `surface` y `surface-raised`; texto sobre `primary` y `primary-pressed` ≥ 4,5:1; bordes de control, de error, foco y acento ≥ 3:1; el fondo primario no llega a 3:1 sobre `surface-raised`, por eso `Button.css` da a la variante `primary` el borde `border-control`, que la prueba busca en la regla real y que supera 3:1 sobre los tres fondos, en estado normal y pulsado, sin cambiar el contraste del texto (5,70 y 7,10); el deshabilitado, como excepción WCAG; todas las variables usadas existen; sin recursos externos | 18/18 |
| `Button` | `frontend/src/shared/ui/Button.test.tsx` | `type="button"` y `primary` por defecto; `secondary`, atributos y `ref`; clic, Enter y Espacio; `disabled` nativo; en `loading`: enfocable, `aria-busy` y `aria-disabled`, conserva el foco, indicador decorativo sin texto, y ni `onClick` ni el envío del formulario con clic, doble clic, Enter, Espacio o Enter en un campo; caso de control al terminar | 9/9 |
| `TextField` | `frontend/src/shared/ui/TextField.test.tsx` | Etiqueta asociada con `id` generado o propio; ayuda y error en `aria-describedby` y en la descripción accesible; `aria-invalid` solo con error; error sin `role="alert"`; conserva los identificadores del consumidor sin duplicados; `ref`, `name`, `type`, `autoComplete` y `required`; controlado y no controlado; teclado y `disabled` | 12/12 |
| `InlineAlert` | `frontend/src/shared/ui/InlineAlert.test.tsx` | `error` → `role="alert"`; `info` → `role="status"`; título y mensaje; icono decorativo además del texto; atributos y clases | 5/5 |
| `Card` | `frontend/src/shared/ui/Card.test.tsx` | `<div>` sin rol implícito; variante `raised`; `className`, atributos, `ref` y semántica del consumidor | 3/3 |
| Utilidades | `frontend/src/shared/ui/classNames.test.ts` | Unión de clases y de listas de identificadores sin vacíos ni duplicados | 3/3 |
| Con i18n | `frontend/src/shared/ui/ui-i18n.test.tsx` | Textos traducidos y errores con `translateErrorCode` pasados por props; mensaje genérico para un código desconocido; una clave inexistente sigue haciendo fallar la prueba | 3/3 |
| Regresión | El resto de suites | DEV-038 (36) y diagnóstico (5) sin cambios; backend e integración sin cambios | 41/41, 201/201 y 104/104 |

Otras comprobaciones locales de DEV-039:
- **Totales:** `npm test` 201/201 del backend y 94/94 del frontend (53 nuevas); `npm run test:integration` 104/104; `CI=1 npm run test:e2e` 6/6, incluidas las 4 pruebas de CSP sobre el *build* real, con `main.diagnostics` en 480 px. `npm ci`, *lint*, tipos, *build*, `npm audit --audit-level=high` (0 vulnerabilidades) y `git diff --check`, sin errores. Sin dependencias nuevas.
- **Mutaciones temporales:** quitar el `preventDefault` de `loading`, dejar que `loading` ejecute `onClick`, descartar el `aria-describedby` del consumidor y quitar el borde del botón primario. Las pruebas detectaron las cuatro.
- **Contraste del botón primario:** el fondo `primary` da 2,78:1 sobre `surface-raised`. A petición del autor, el botón primario lleva un borde `border-control` (4,08, 3,77 y 3,38:1 sobre `bg`, `surface` y `surface-raised`), igual en estado normal y pulsado; el color primario y el texto blanco no cambian.
- ***Build*:** el JS no cambia (272,14 kB), porque ninguna pantalla usa aún los componentes y Vite no los incluye; el CSS pasa de 0,09 kB a 2,14 kB (tokens y estilos globales). El CSS de los componentes entrará en el *build*, y en el E2E de la CSP, cuando DEV-007 los use.
**Pruebas de DEV-006 (parcial) y resultados** (ejecución **local** del 2026-11-27, Node 24.13.0). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #15 y en `main` (backend 201/201, frontend 180/180 e integración 104/104), y el E2E completo (6/6, incluidas las 4 pruebas de la CSP sobre el *build* real) pasó con `workflow_dispatch` sobre el commit del PR, sin cambiar sus archivos (sección 7). No necesitan PostgreSQL: `fetch` se sustituye en cada prueba:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Cliente HTTP | `frontend/src/shared/api/client.test.ts` | `GET` con `credentials: 'same-origin'` y `Accept`, sin CSRF, `Content-Type` ni cuerpo; `POST` con cuerpo: JSON, `Content-Type` y `X-CSRF-Protection: 1`; `POST` sin cuerpo: CSRF sin `Content-Type` ni cuerpo; `PUT`, `PATCH` y `DELETE` con CSRF; nunca fija `Origin`; rechazo de 13 rutas externas o mal formadas sin llamar a `fetch`; `AbortSignal`; JSON y `204`; cuerpo vacío o inesperado, forma no válida, JSON mal formado y HTML → `invalid-response`; `400` con `invalidFields` (solo los nombres: `body.` quitado, sin duplicados y descartando rutas vacías, anidadas, de `params`/`query` o mal formadas), `409`, `429` y `Retry-After` (segundos o fecha); ni `error.message`, ni `details.fields[].message`, ni el HTML de una respuesta inesperada quedan en `ApiError`, tampoco serializado; `requestId` del cuerpo o de la cabecera; sobre de error no válido; sin el `message` del servidor; red → `network`; cancelación → `aborted` | 49/49 |
| API de sesión | `frontend/src/features/auth/api.test.ts` | `PublicUser` con `availableWeekdays` `null` o configurado, solo campos públicos; formas no válidas rechazadas; `getMe()` llama a `GET /api/auth/me` | 9/9 |
| Sesión | `frontend/src/features/auth/SessionProvider.test.tsx` | `200` → `authenticated`; `401 UNAUTHENTICATED` → `unauthenticated`; `401` con otro código o sin él, `403`, `429`, `500`, `503`, red, respuesta no válida y excepción → `unavailable`; la cancelación no cambia el estado; `restore()` reintenta y descarta la consulta anterior; cancelación al desmontar; `signedIn` durante una restauración gana a un `401` o un usuario atrasados; `signedOut`; StrictMode; sin `localStorage` ni `document.cookie`; `useSession` fuera del *provider* falla | 21/21 |
| Rutas | `frontend/src/app/AppRoutes.test.tsx` | `/diagnostics`; `/` → `/diagnostics`; `/today`, `/signup` y rutas desconocidas → `/` → `/diagnostics`; ninguna ruta activa llama a `/api/auth/me`; `App` con `BrowserRouter` | 7/7 |
| Regresión | El resto de suites | DEV-038, DEV-039 y diagnóstico sin cambios; backend e integración sin cambios | 94/94, 201/201 y 104/104 |

Otras comprobaciones locales de DEV-006:
- **Totales:** `npm test` 201/201 del backend y 180/180 del frontend (86 nuevas); `npm run test:integration` 104/104; `CI=1 npm run test:e2e` 6/6 **sin cambiar sus archivos**: `/` y `/today` acaban en `/diagnostics`, con las 4 pruebas de CSP y sin errores de consola. `npm ci`, *lint*, tipos, *build* y `git diff --check`, sin errores.
- **Mutaciones temporales:** quitar la cabecera CSRF, enviar siempre `Content-Type`, aceptar `//`, usar `credentials: 'include'`, tratar cualquier `401` como `unauthenticated`, no descartar las respuestas obsoletas, convertir la cancelación en `unavailable` y no abortar al sustituir una consulta. Tras la corrección pedida por el autor: volver a guardar `details.fields[].message`, recuperar la propiedad `fields`, aceptar cualquier ruta de campo y conservar duplicados. Las pruebas detectaron las doce.
- **Dependencias:** `react-router` 8.5.1 (versión exacta), que trae `cookie-es` 3.1.1 y `@remix-run/route-pattern` 0.22.1; en el *lockfile*, `@types/react-dom` pasa de `dev` a `devOptional` porque React Router la declara como *peer* opcional. Ninguna otra versión cambia, `effect` sigue en 3.22.1 y `npm audit --audit-level=high` informa de 0 vulnerabilidades.
- ***Build*:** el JS pasa de 272,14 kB (85,36 kB gzip) a 309,05 kB (97,90 kB gzip), por React Router. El cliente y la sesión aún no entran en el *build*, porque ninguna ruta activa los usa.
**Pruebas de DEV-007 (parcial) y resultados** (ejecución **local** del 2026-11-27, Node 24.13.0 y PostgreSQL 17.12 en Docker). **En GitHub Actions** se obtuvieron los mismos resultados en el PR #17 y en `main` (backend 201/201, frontend 270/270, salvaguardas de E2E 12/12 e integración 104/104), y el job de E2E se ejecutó **automáticamente por el PR**: preparó `calicoach_e2e` y pasó 13/13 (sección 7). La funcionalidad de registro está integrada en `main`:

| Suite | Archivo | Qué comprueba | Resultado local |
|-------|---------|---------------|-----------------|
| Validación | `frontend/src/features/auth/signUpValidation.test.ts` | Email normalizado como en el backend (`trim` y minúsculas), el mismo patrón que `z.email()` (copia literal de Zod 4.6.7: ASCII, puntos, guiones, dominio), 254 aceptado y 255 rechazado tras recortar; contraseña de 11/12 y 128/129 caracteres, también con emojis (puntos de código), sin recortar | 33/33 |
| Zonas horarias | `frontend/src/features/auth/timeZones.test.ts` | La misma validación que el backend (`UTC`, `Etc/GMT+5`, `Asia/Calcutta`; desfases, `Etc/Unknown` y formas mal hechas rechazadas; 64 caracteres); detección sin valor por defecto; lista con `UTC`, válida, sin duplicados y ordenada; sin `Intl.supportedValuesOf` | 26/26 |
| Formulario S-01 | `frontend/src/features/auth/SignUpPage.test.tsx` | Etiquetas, ayudas y zona detectada; registro con `signedIn` y navegación; validación local con resumen y foco; un solo envío con doble clic, Enter repetido y clics durante el envío; `400` con `invalidFields` (también de la zona, que pasa a selección manual), `409` en el email, `429` en minutos redondeados hacia arriba, `403`, `413`, `415`, `500`, `503` y códigos desconocidos, sin texto del servidor; tras un error de red o una respuesta no válida, `GET /me` (`200` entra, `401` conserva el formulario, otro fallo → resultado incierto con "Check again" sin repetir el registro); zona manual con `<select>` sin valor elegido o con texto validado | 26/26 |
| Rutas y sesión | `frontend/src/app/AppRoutes.test.tsx` | `/diagnostics` sin `/me`; `/` sin sesión → `/signup` y con sesión → vista provisional; `/signup` con sesión → `/`; estado de carga; `unavailable` con reintento en `/` y `/signup`; rutas desconocidas; registro → vista provisional; `App` con el *router*. Sustituyen a las 7 de DEV-006, que describían la redirección temporal de `/` | 12/12 |
| Salvaguardas de E2E | `e2e/support/e2e-database.test.ts` (`node --test`) | `calicoach_e2e` por defecto; rechazo de `calicoach`, `calicoach_test`, nombres sin `_e2e`, hosts remotos, URL que no son `postgres://` y la misma base que `DATABASE_URL` o `TEST_DATABASE_URL` (del entorno o de `backend/.env`), sin mostrar credenciales | 12/12 |
| E2E de registro | `e2e/tests/spa-build.signup.spec.ts` (*build* real, 320 × 640, `America/Bogota`) | `/` → `/signup`; registro con el email en mayúsculas → `201 { user }` sin token; *cookie* `session` `HttpOnly` y `Lax`; vista con el email normalizado; fila en `calicoach_e2e` con el email normalizado, *hash* Argon2id sin la contraseña, la zona, `available_weekdays` `NULL` y `token_version` 0; al recargar, `/me` → `200` y la sesión se mantiene; sin desplazamiento horizontal y controles de al menos 44 × 44 px; email duplicado → `409` junto al campo y una sola fila; zona manual (`Asia/Tokyo`) guardada. Solo se toleran los errores declarados por escenario | 3/3 |
| E2E existentes | `diagnostics.smoke.spec.ts` y `spa-build.csp.spec.ts` | El *smoke* y la CSP en el navegador sobre `/diagnostics`, sin errores de consola; la cabecera CSP en `/`, `/diagnostics`, `/today` y `/signup`; `/today` acaba en `/signup` con solo el `401` esperado de `/me` y los estilos de los componentes aplicados; detector de violaciones; `/api/*` y recursos inexistentes | 10/10 |
| Regresión | El resto de suites | DEV-038, DEV-039, DEV-006 (salvo las rutas) y diagnóstico; la prueba de montaje de `App` de DEV-038 abre ahora `/diagnostics`; backend e integración sin cambios | 173/173, 201/201 y 104/104 |

Otras comprobaciones locales de DEV-007:
- **Totales:** `npm test` 201/201 del backend, 270/270 del frontend (90 nuevas) y 12/12 de las salvaguardas de E2E; `npm run test:integration` 104/104; `CI=1 npm run test:e2e` 13/13 sobre `calicoach_e2e`. `npm ci`, *lint*, tipos, *build* y `git diff --check`, sin errores.
- **Aislamiento de PostgreSQL:** tras el E2E, `calicoach` sigue con 0 tablas y la suma MD5 de `users` en `calicoach_test` es la misma que antes; `calicoach_e2e` tiene los usuarios del E2E. `npm run db:prepare --workspace e2e` rechaza `calicoach`, `calicoach_test` y un host remoto.
- **Mutación temporal:** sin declarar el `401` esperado de `/me`, el E2E de registro falla con `unexpected HTTP error responses`: el *helper* no silencia la consola.
- **Límite de peticiones y estabilidad (A2):** cada escenario de registro cuenta sus `POST /api/auth/register` (1, 1 más el de la API y 1: 4 en total, por debajo de 5 por hora). Los tres escenarios están en el mismo archivo y Playwright los ejecuta en orden, en un solo *worker* (`fullyParallel: false`), sin reintentos. El limitador vive en memoria en el proceso de `spa-build`, que se arranca de nuevo en cada ejecución: dos ejecuciones seguidas dieron 13/13 sin `429`. Con `--repeat-each=2` (8 registros contra el mismo servidor) aparece el `429` a partir del sexto, como era de esperar. Un puerto ocupado hace fallar Playwright de inmediato (`… is already used`).
- **Dependencias:** `pg` 8.23.1 y `@types/pg` 8.23.1 en `e2e`, que ya estaban en el *lockfile* por el backend: no se descarga nada nuevo. `npm audit --audit-level=high` informa de 0 vulnerabilidades.
- ***Build*:** el JS pasa de 309,05 kB (97,90 kB gzip) a 329,24 kB (104,70 kB gzip) y el CSS de 2,14 kB a 6,61 kB: el formulario y los componentes de DEV-039 entran por fin en el *build* y en el E2E de la CSP.

**QA-M11-001: fortalecimiento de la suite** (ejecución local del 2026-12-01, con Node 24.13.0 y PostgreSQL 17.12 en Docker; **integrado en `main`** con el PR #20, merge commit `cc5683d`, y la CI en verde). Incremento de calidad previo a la Entrega 3, sin funcionalidad nueva ni cambios en el código de producción. Informe completo, con la evidencia Red → Green y las mutaciones: [`docs/qa-m11-001.md`](docs/qa-m11-001.md).

| Mejora | Qué cambia | Evidencia |
|--------|-----------|-----------|
| QA-01: restauración de sesión | `AppRoutes.test.tsx`: la prueba que decía "a reload restores it" no recargaba (solo `/me` 401 y el registro); ahora se llama como lo que hace. Una prueba nueva desmonta la app, monta otra instancia y recupera la sesión solo con `GET /api/auth/me` `200` | Sin `/me` al arrancar, la prueba antigua seguía en verde y la nueva falla |
| QA-02: aislamiento de la integración | `health.test.ts` usa `TEST_DATABASE_URL` (antes, `DATABASE_URL`). La salvaguarda compara los alias locales (`localhost`, `127.0.0.1`, `[::1]`) y el puerto por defecto, exige un host local y comprueba `current_database()` antes de migrar. La prueba que se niega a vaciar la base de desarrollo falla en CI si falta `DATABASE_URL` y en local se marca omitida con su motivo | Rojo antes del cambio (`expected 'calicoach' to match /_test$/` y 5 casos de alias y host) |
| QA-03: zonas horarias | `timezone-parity.test.ts`. **Contrato** (bloquea): PostgreSQL acepta toda zona que admite el backend y da el resultado esperado, escrito a mano, en 30 instantes de medianoche y cambios de hora (Madrid, Bogotá, Kiritimati, Pago Pago, Calcuta y Lord Howe). **Diagnóstico** (no bloquea): compara Node con PostgreSQL en 427 zonas (418 canónicas y 9 alias en el entorno auditado) e informa de diferencias conocidas, resueltas y nuevas | Contrato superado en local y en CI. El diagnóstico depende de la versión de Node y tzdata, y sus diferencias no son fallos funcionales: en local, 15 en 7 zonas (Node 24.13.0, tzdata 2025b); en CI, 1 en `America/Havana` (Node 24.22.3, tzdata 2026e). Decisión de autoridad en 3.2 |
| QA-04: mutaciones | M2 (sin comparar la versión del token) y M3 (sin el mapeo de P2002) detectadas; M7 (sin `form-action`) sobrevivía. Nueva prueba de contrato con todas las directivas de la CSP | M7: rojo contra el mutante y verde con el código original |
| QA-05: catálogo compartido | `test-fixtures/auth-validation-cases.json` (65 casos de contraseña, email y zona), leído por las pruebas del backend y del frontend | Ninguna divergencia. Con un cambio solo en el backend, el frontend antiguo seguía en verde; con el catálogo, falla |

Totales locales: backend 201 → 268, frontend 270 → 337, integración 104 → 143 (diagnóstico de zonas incluido), salvaguardas de E2E 12 → 12. No se ha eliminado ninguna prueba. *Lint*, tipos y *build* sin errores. El E2E de Playwright no se ha ejecutado: no se ha modificado.

Resultados en CI:
- **PR #20:** 773/773 pruebas (backend 268, frontend 337, salvaguardas de E2E 12, integración 143 y Playwright 13) y `npm audit` sin vulnerabilidades. La auditoría quedó desbloqueada antes con SEC-001 (PR #21, merge commit `57c0826`), que actualizó `cross-spawn` a 7.1.2.
- **`main` tras el merge:** la CI también pasa. El E2E se omite por diseño, porque `ci.yml` solo lo ejecuta en *pull requests* o a mano.

Detalle en [`docs/qa-m11-001.md`](docs/qa-m11-001.md) §6.1.

**CHORE-D3-001: mantenimiento de la CI** (Entrega 3, decisión D3-02; PR #23, *merge commit* `1f964e5`, 2026-12-05). Paquete de mantenimiento auxiliar, no un ticket DEV. No cambia el código de la aplicación, las pruebas, las dependencias ni el *lockfile*.

| Cambio | Antes | Después |
|--------|-------|---------|
| `.nvmrc` | `24` | `24.22.3` (npm 11.19.1 incluido) |
| `actions/checkout` (×2) | `@v4` (runtime interno `node20`) | `@v5` (`node24`) |
| `actions/setup-node` (×2) | `@v4` (`node20`) | `@v5` (`node24`) |
| `actions/upload-artifact` (×1) | `@v4` (`node20`) | `@v6` (`node24`) |

- **Sin cambios:** `engines.node` (`>=24`), los *triggers*, los jobs, los permisos, la caché, la condición del E2E, la imagen de PostgreSQL y el contrato de zonas horarias.
- **Validación local** (2026-12-05, Node 24.22.3 instalada con `nvm`): 773/773 pruebas (backend 268, frontend 337, salvaguardas de E2E 12, integración 143 y Playwright 13); `npm audit --audit-level=high` sin vulnerabilidades altas ni críticas.
- **CI del PR** ([47496060784](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47496060784), sobre `cd77e4c`): 773/773, con el mismo desglose. Los avisos de Node 20 de las acciones han desaparecido.
- **CI de `main` tras el merge** ([47503381434](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47503381434), sobre `1f964e5`): 760/760 ejecutadas (backend 268, frontend 337, salvaguardas 12 e integración 143). Playwright se omite por diseño en los *push*.
- **En las dos CI:** el contrato de zonas horarias (bloqueante) pasa y el diagnóstico (no bloqueante) solo informa. `npm audit` da 1 vulnerabilidad baja (`minimatch`, aceptada temporalmente como SEC-002) y ninguna alta ni crítica.
- **Límites:** fijar Node reduce la variación del runtime, pero no garantiza la misma tzdata de PostgreSQL en todos los entornos. La subida real de artefactos con `upload-artifact@v6` no se ha comprobado, porque ese paso solo corre si falla el E2E (CHORE-D3-003). La deuda técnica aceptada está en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §11.
- *Actualización (2026-12-06):* la subida real de artefactos se comprobó en el intento 1 de la run [47644513034](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47644513034), cuando falló el E2E: `upload-artifact@v6` subió `playwright-report` (ID 15985856155, 1 020 033 bytes). **CHORE-D3-003 queda cerrado** ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §15).

**QA-D3-001: fidelidad del *build* de producción en el E2E** (Entrega 3; PR #26, *merge commit* `c348c4d`, 2026-12-06). Paquete de calidad auxiliar, no un ticket DEV. No cambia el código de la aplicación ni las dependencias.

- **Incidente:** en el intento 1 de la run 47644513034 (PR #25), el escenario `spa-build.signup.spec.ts:40` vio dos `401` de `GET /api/auth/me` en lugar de uno, con el código de la aplicación sin cambios. El reintento autorizado pasó.
- **Causa:** el proyecto `spa-build` compilaba la SPA con `NODE_ENV=development`, heredado del `env` de su servidor, y servía un *bundle* de desarrollo de React. Es un **defecto de fidelidad del *build*, confirmado**. Con ese *bundle*, `StrictMode` repite los efectos y `SessionProvider` lanza una segunda consulta de la sesión, abortando la primera: **mecanismo confirmado** de forma experimental (E1: 2 peticiones por carga en desarrollo y 1 en producción, 3 ejecuciones de cada tipo). **El fallo intermitente original no se reprodujo**; la explicación está muy respaldada, pero no demostrada.
- **Solución (S1):** `e2e/playwright.config.ts` compila con `NODE_ENV=production` y mantiene `development` para el servidor Express, que sigue en `http://localhost` sin HSTS ni `upgrade-insecure-requests`. El escenario `/today` de `spa-build.csp.spec.ts` cuenta las peticiones **iniciadas** a `/api/auth/me` y exige exactamente una; una ejecución con el *bundle* de desarrollo comprobó que la salvaguarda detecta el duplicado. `StrictMode`, `SessionProvider` y las aserciones existentes no cambian, y no hay escenarios nuevos.
- **Validación:** local, 773/773; CI de la PR ([47650047354](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650047354)), 773/773 con Playwright 13/13; CI de `main` ([47650856327](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650856327)), 760/760 ejecutadas, con Playwright omitido por diseño.
- **Limitaciones aceptadas:** la sintaxis `VAR=valor cmd` es de POSIX; `spa-build` ya no detecta por la consola las claves de traducción inexistentes, que solo se avisan en desarrollo; el E2E final local se ejecutó sin trazas; la evidencia experimental se conserva fuera del repositorio y no se publica. Que la salvaguarda pase no garantiza que no vuelva a haber fallos intermitentes por otras causas.

**Pruebas de DEV-005 y resultados** (ejecución **local** del 2026-12-13, Node 24.22.3, npm 11.19.1 y PostgreSQL 17 en Docker, sobre `calicoach_test`; repetida sin cambios en el Prompt 48). **En GitHub Actions** (sin reintentos): la CI del PR #28 ([49102159860](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49102159860), `pull_request`, intento 1, sobre el head `00d953c`) pasa con **828/828** (backend 297, frontend 337, salvaguardas de E2E 12, integración 169 y Playwright 13), y la de `main` ([49103774995](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49103774995), `push`, intento 1, sobre el *merge commit* `605a996`) con **815/815 ejecutadas**, con el E2E omitido por diseño. Las dos con Node 24.22.3 y PostgreSQL 17.12; `npm audit` sin vulnerabilidades altas (sigue la baja de `minimatch`, SEC-002); el contrato de zonas horarias (bloqueante) pasa y el diagnóstico (informativo) señala una diferencia; el aviso `DEP0169` (CHORE-D3-004) sigue. El E2E no se ejecutó en local: el cambio es solo de backend y no toca la SPA (Prompt 47).

| Bloque | Archivo | Qué se comprueba | Resultado |
|--------|---------|------------------|-----------|
| Esquema | `src/modules/profile/profile.schemas.test.ts` | 2 y 6 días, orden ascendente (D3-A); 1 y 7 días, repetidos, fuera de rango, fracciones, cadenas, booleanos, `null` y objetos rechazados; zonas `+01:00`, `Etc/Unknown`, más de 64 caracteres, vacía, número y `null`; `{}` y campos desconocidos; un campo válido y otro no; `auth` usa el mismo validador de zonas (D2-A) | 23/23 |
| Servicio | `src/modules/profile/profile.service.test.ts` | Solo se envían los campos recibidos; fallo de bloqueo → `503` sin reintento ni detalles; otros fallos llegan al manejador central; usuario desaparecido → `401`; `lockFailureCode` reconoce solo `55P03` y `40P01` y termina con objetos cíclicos | 6/6 |
| API | `tests/integration/profile.api.test.ts` | `401` sin sesión o con una cookie no válida; `GET` de un usuario nuevo con días `null` y sin cambiar la fila; días válidos ordenados; 9 entradas no válidas sin cambios; `America/Bogota` y 3 zonas rechazadas; actualizaciones parciales y combinadas; un campo no válido no guarda el otro; `{}`, campo desconocido, `415` y `403` sin CSRF sin cambios; aislamiento entre usuarios (`userId` en el cuerpo rechazado y en la *query* ignorado); `no-store` y formato de errores | 22/22 |
| Concurrencia | `tests/integration/profile.concurrency.test.ts` | Con la fila bloqueada desde otra conexión: el `SELECT … FOR UPDATE` es lo que espera, `503` tras el `lock_timeout` real de 5 s (entre 4,5 y 10 s) y fila sin cambios; un bloqueo corto se espera y se aplica; dos `PATCH` simultáneos de campos distintos guardan los dos; los errores reales `55P03` y `40P01` que lanza Prisma se reconocen | 4/4 |

Otras comprobaciones locales de DEV-005:
- **Totales:** `npm test`: backend 268 → 297, frontend 337 y salvaguardas de E2E 12, sin cambios; `npm run test:integration` 143 → 169. *Lint*, tipos y *build* sin errores. No se ha eliminado ni modificado ninguna prueba existente.
- **Regresión de D2-A:** `auth.schemas.test.ts`, `auth.register.test.ts` y `timezone-parity.test.ts` pasan sin cambios; la prueba nueva comprueba que `auth` reexporta los mismos objetos.
- **Sincronización:** las pruebas de concurrencia esperan, con un límite de 3 s, a que `pg_stat_activity` muestre las sesiones bloqueadas; no usan pausas fijas. Cinco ejecuciones seguidas: 4/4 en cada una, unos 8,7 s.
- **Mutaciones temporales** (código restaurado y comprobado con SHA-256): sin `SET LOCAL lock_timeout`, las cuatro pruebas de concurrencia fallan; sin `FOR UPDATE`, fallan dos, porque lo que espera pasa a ser el `UPDATE`. La primera versión de las pruebas no detectaba esta segunda mutación y se reforzó.
- **Forma real del error de Prisma** (D1-A): con Prisma 7.10.1 y `@prisma/adapter-pg`, `55P03` y `40P01` llegan como `PrismaClientKnownRequestError` `P2010`, con el SQLSTATE en `meta.driverAdapterError.cause.originalCode`.

**Pruebas de DEV-006 y resultados** (ejecución **local** del 2026-12-13, Prompt 55, Node 24.22.3, npm 11.19.1 y PostgreSQL 17 en Docker; **sin CI todavía**: la PR no está creada).

| Bloque | Archivo | Qué se comprueba |
|--------|---------|------------------|
| Rutas protegidas y caducidad | `frontend/src/features/auth/RequireSession.test.tsx` (nuevo) | Con el `SessionProvider` y el cliente HTTP reales: nada protegido durante la restauración ni con `unavailable` (`503` o red), que no es "sin sesión" y ofrece reintentar `/me`; sin sesión → `/signup`; un `401 UNAUTHENTICATED` durante el uso lleva a `/signup` sin volver a consultar `/me`; dos `401` simultáneos → una sola transición; `401 INVALID_CREDENTIALS`, `403`, `503` y un error de red no cierran la sesión, llegan una vez a la pantalla y no se reintentan |
| Carreras de la sesión | `frontend/src/features/auth/SessionProvider.test.tsx` (6 casos nuevos) | Un `401` antiguo no cierra una sesión más nueva (`signedIn` posterior); un segundo `401` de la misma época no hace nada; durante una restauración no aborta `/me` ni cambia el estado; tras `signedOut` o desmontar no hace nada |
| Estructura con sesión | `frontend/src/app/AppRoutes.test.tsx` (2 casos nuevos y una comprobación más) | `/` con sesión dentro de `AppShell`: barra superior, `main` y solo la pestaña *Today*, activa (`aria-current`); acceso, carga y `unavailable` fuera de la estructura |
| Componentes | `frontend/src/shared/ui/{AppShell,TopBar,BottomNav,ErrorState,Spinner}.test.tsx` (nuevos) | *Landmarks*, orden del foco, `aria-current` exacto, iconos decorativos, teclado, `role="alert"`/`role="status"`, reintento solo con `onRetry` y etiqueta, sin textos por defecto |
| E2E | `e2e/tests/spa-build.signup.spec.ts` (escenario de registro ampliado, **sin registros nuevos**) | En el *build* real con la CSP: a 320 px, barra inferior con solo *Today* activa, sin desplazamiento horizontal y con objetivos de 44 px; a 1023 px sigue la barra; a 1024 px, rail a la izquierda con el contenido al lado |

Otras comprobaciones locales de DEV-006:
- **Totales:** `npm test`: backend 297, frontend 337 → **365**, salvaguardas de E2E 12; `npm run test:integration` 169/169; `npm run test:e2e` **13/13** (Chromium, sin reintentos; 4 registros por ejecución, como antes). *Lint*, tipos y *build* sin errores. No se ha eliminado ninguna prueba (D3-07); las existentes de rutas y sesión pasan sin cambiar sus expectativas.
- **Mutaciones temporales** (código restaurado): sin la comprobación de la época actual falla la prueba de "durante una restauración"; sin la de la sesión confirmada (`authenticatedAt`) falla la de "durante la primera carga"; si cualquier `401` cerrara la sesión, falla la de `INVALID_CREDENTIALS`.
- **Límite (D-7):** la caducidad **durante el uso** se prueba en RTL con el `SessionProvider` y el cliente reales; en el navegador se probará, como criterio obligatorio de DEV-008, con el primer consumidor autenticado real (`GET /api/profile`), porque en DEV-006 ninguna pantalla hace todavía peticiones autenticadas aparte de `/me`. Ese E2E **no** ha pasado todavía.
- **Actualización (2026-12-13, Prompt 58):** el E2E de D-7 existe y pasa **en local** con DEV-008 (`e2e/tests/spa-build.profile.spec.ts`; ver "Pruebas de DEV-008"). La CI de la PR de DEV-008 está pendiente.

**Pruebas de DEV-008 y resultados** (ejecución **local** del 2026-12-13, Prompt 58, Node 24.22.3, npm 11.19.1 y PostgreSQL 17 en Docker; **sin CI todavía**: la PR no está creada).

| Bloque | Archivo | Qué se comprueba |
|--------|---------|------------------|
| Pantalla de perfil | `frontend/src/features/profile/ProfilePage.test.tsx` (nuevo) | Con las rutas, el `SessionProvider`, `useAuthenticatedRequest` y el cliente HTTP reales, y `fetch` simulado: ruta protegida con la pestaña *Profile* activa y su título; carga; días de lunes a domingo con sus valores (1–6 y 0); aviso si los días no están configurados; `503` o red al leer → error y reintento manual; `401 UNAUTHENTICATED` en `GET` o en `PATCH` → `/signup` sin volver a consultar `/me` ni repetir el `PATCH`; `PATCH` parcial (solo los campos cambiados) con la cabecera CSRF y la respuesta canónica; sin cambios no hay petición; 1 o 7 días rechazados en local junto al campo; doble clic, Enter y dos envíos en el mismo ciclo → un solo `PATCH`; `400` en el campo de `error.invalidFields`; `409 AVAILABILITY_LOCKED` simulado (D-5) junto a los días; `403` como fallo seguro; escritura dudosa (red o `503`) sin repetición: bloqueo del guardado, conciliación con `GET`, edición conservada y fallo de la propia conciliación; respuestas tardías tras salir de la pantalla |
| Reglas y API | `frontend/src/features/profile/{profileForm,api}.test.ts` (nuevos) | Orden canónico, límites de 2 a 6, zona IANA (rechaza `+01:00`), `PATCH` parcial, conciliación, forma de la respuesta (rechaza días fuera de 0–6), cabeceras de `GET` y `PATCH` y el código del `409` |
| Componentes | `frontend/src/features/profile/{WeekdaySelector,TimezoneSelect}.test.tsx` (nuevos) | Grupo con nombre y descripción, valores del contrato, teclado, error asociado sin `role="alert"`, desactivado (para DEV-017); zona guardada aunque el navegador no la ofrezca y campo de texto sin `Intl.supportedValuesOf` |
| Rutas e i18n | `frontend/src/app/AppRoutes.test.tsx` y `frontend/src/i18n/i18n.test.ts` (ajustados) | Pestañas *Today* y *Profile* con sus enlaces y `aria-current`; catálogo `profile` registrado y sin textos vacíos |
| E2E | `e2e/tests/spa-build.profile.spec.ts` (nuevo, **1 registro**) y `spa-build.signup.spec.ts` (dos pestañas) | En el *build* real con la CSP: registro real → *Profile* → `GET` (`no-store`) → `PATCH` con los dos campos y CSRF → `PATCH` solo de días → fila en `calicoach_e2e` → recarga; 320, 1023 y 1024 px, objetivos de 44 px y sin desplazamiento horizontal; **caducidad durante el uso (D-7):** se borra la *cookie* de sesión del contexto aislado y, sin recargar, *Today* → *Profile*: el backend responde `401 UNAUTHENTICATED` a `GET /api/profile` y la SPA lleva a `/signup` sin perfil visible ni otra consulta a `/me` |

Otras comprobaciones locales de DEV-008:
- **Totales:** `npm test`: backend 297, frontend 365 → **419**, salvaguardas de E2E 12; `npm run test:integration` 169/169; `npm run test:e2e` **14/14** (Chromium, sin reintentos; **5 registros por ejecución**, el límite: 4 + 1). *Lint*, tipos y *build* sin errores. No se ha eliminado ninguna prueba (D3-07).
- **Prueba intermitente de DEV-006 (sin cambios en esta rama):** en una repetición final de `npm test` falló una vez `RequireSession.test.tsx`, "two requests failing with 401 at the same time produce a single transition" (`signUpMounts` era 0 al comprobarlo); pasó en 8 de 8 ejecuciones aisladas y en la repetición completa siguiente (419/419). Parece que el contador de montajes se lee antes de que React ejecute el efecto cuando la máquina va cargada. No se cambia aquí, porque está fuera del alcance de DEV-008; queda como pendiente. **Actualización (Prompt 59, D-11): resuelto.** Ver la nota siguiente.
- **D-11 (Prompt 59): estabilización de esa prueba, solo en la prueba.**
  - **Causa, con evidencia:** `SignUpProbe` contaba sus montajes en un efecto pasivo, que React ejecuta después de poner el elemento en el DOM, en otra tarea de su planificador (`setImmediate` en jsdom). La prueba encontraba el elemento y leía el contador antes de esa tarea. **Reproducción controlada:** con `setImmediate` retrasado 30 ms en una copia temporal del archivo, el fallo sale 3 de 3 veces con la misma firma (`expected +0 to be 1`); la prueba hermana "a 401 UNAUTHENTICATED during use…" tiene el mismo defecto latente y también falla en esas condiciones.
  - **Corrección (`RequireSession.test.tsx`):** el contador va en `useLayoutEffect`, que React ejecuta en el mismo *commit* que pone el elemento en el DOM, y las dos pruebas esperan a que terminen todas sus lecturas (`settledReads`) y, después, a que la pantalla de acceso esté en el DOM, antes de comprobar que hubo **exactamente un** montaje. Sin esperas fijas, reintentos ni aserciones quitadas; el código de producción no cambia.
  - **Control negativo** (copias temporales, borradas): si el segundo `401`, liberado cuando la pantalla de acceso ya se ve, provoca una segunda transición, la prueba corregida falla (`expected 2 to be 1`), con el planificador normal y con el retrasado; sin esa transición, pasa. **Límite:** una segunda transición que no vuelva a montar la pantalla no se ve aquí; la cubre `SessionProvider.test.tsx` ("a second 401 from the same epoch is a no-op…").
  - **Resultado:** el archivo corregido pasa con el planificador retrasado y en 10 ejecuciones independientes seguidas. No prueba que nunca vaya a fallar.
- **Un fallo real corregido:** en la primera ejecución del E2E, la casilla de cada día medía 42 px de alto (el borde no contaba); se corrigió el CSS y la segunda ejecución, con servidores nuevos, pasó entera.
- **Mutaciones temporales** (código restaurado): si un `503` no se tratara como dudoso, o si la conciliación descartara lo editado, falla una prueba en cada caso; sin los dos bloqueos síncronos (`useRef`) falla la de dos envíos en el mismo ciclo. La guarda de respuestas tardías tras desmontar no es observable en RTL (React ignora la actualización), así que no tiene una prueba que la detecte; se conserva como defensa (D-12).
- **Límites:** el `409` es un *mock* del contrato; la restricción real del backend llega con DEV-016. El `409` real, el selector desactivado y el aviso de la zona con un programa activo dependen de DEV-016 y DEV-017.
- **Prompt 60 (control de calidad final; D-15 y D-16):** se confirmó y reprodujo, en una prueba temporal (borrada), que lo editado mientras un `PATCH` estaba en curso se perdía al llegar la respuesta. Corrección mínima en `ProfilePage.tsx` (`settledDraft`) y **tres pruebas de regresión** en `ProfilePage.test.tsx` (dos fallan con el código anterior; la tercera, un cambio deshecho, pasa con los dos). **Tres mutaciones** temporales detectadas: aviso siempre visible, zona que nunca adopta el valor del servidor y días que siempre lo adoptan. La primera validación completa falló en `typecheck`, `build` y, por arrastre, el E2E (`TS2532`: índices de *array* sin comprobar en las pruebas nuevas); corregido con *optional chaining* (`?.body`). Totales locales y de la CI de la PR (run [49128598575](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49128598575)): 297 + 422 + 12 + 169 + 14 E2E = **914**. **Recuento corregido:** `ProfilePage.test.tsx` tenía 22 pruebas en ejecución antes del Prompt 60 (el informe del 59 dio 23 por conteo estático) y ahora 25; los totales globales eran correctos. CI de `main` tras el merge (run [49244327496](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49244327496)): 900 ejecutadas, E2E omitido por diseño.

**Pruebas de DEV-007 y resultados** (ejecución **local** del 2026-12-14, Prompt 62, Node 24.22.3, npm 11.19.1 y PostgreSQL 17 en Docker; **sin CI todavía**: la PR no está creada).

| Bloque | Archivo | Qué se comprueba |
|--------|---------|------------------|
| *Sign in* | `frontend/src/features/auth/SignInPage.test.tsx` (nuevo, 23) | Etiquetas y `autocomplete`; `POST /api/auth/login` con CSRF y el cuerpo tecleado, `signedIn` con el usuario de la respuesta y paso a `/`; validación local con resumen y foco (sin el mínimo del registro; 128 como máximo); envío único con doble clic, Enter repetido y clics en curso; `401 INVALID_CREDENTIALS` con el mismo mensaje genérico para un email sin cuenta y una contraseña incorrecta, sin marcar campos ni consultar `/me`; `400` por campo; `429` en minutos y sin `Retry-After`; `403`, `415`, `5xx` y códigos nuevos traducidos, con nuevo intento manual; red o respuesta no válida → `GET /me` (`200` entra, `401` conserva el formulario, fallo → incierto y "Check again" solo repite `/me`) sin repetir el inicio de sesión |
| *Sign out* | `frontend/src/features/auth/SignOutSection.test.tsx` (nuevo, 25: 14 del Prompt 62 y 11 de regresión del Prompt 64) | Con las rutas, el `SessionProvider` y el cliente HTTP reales: `POST /api/auth/logout` con CSRF, sin cuerpo ni `Content-Type`; `204` o `401` → *Sign in* sin navegación ni contenido protegido, también con "atrás"; disponible aunque el perfil no cargue; envío único (también con dos clics en la misma tarea) y *Save* bloqueado mientras está en curso; `403` traducido sin bloquear; cierre dudoso (red, `503`, respuesta no válida) → una consulta a `/me`: `401` cierra, `200` avisa y deja reintentar a mano, fallo deja la duda visible con *Save* bloqueado; carreras: un `logout` que responde después de un nuevo inicio de sesión no cierra la sesión nueva, y dos `401` dan una sola transición. **Prompt 64 (D-20 y D-22):** con el cierre pendiente, sin confirmar o conciliando con `/me`, navegar *Profile* → *Today* → *Profile* conserva el bloqueo de *Save* (con el borrador listo para guardar), el estado ocupado y el aviso, y no envía otro `logout` ni otro `/me`; el `204` cierra la sesión aunque el usuario esté en *Today*; `/me` 200 libera *Save* y conserva el borrador; una sesión nueva empieza sin la duda anterior, y un `logout` antiguo que responde tarde no consulta `/me` ni libera la guarda del cierre nuevo; y los órdenes de `PATCH` y `logout` (200, `401` y fallo de red después del `204`; 200 antes) |
| Reglas y API | `frontend/src/features/auth/{signInValidation,api}.test.ts` (3 nuevas y 4 añadidas) | Contraseña de inicio de sesión (obligatoria, sin mínimo, 128 puntos de código); `login` y `logout` con sus cabeceras; `INVALID_CREDENTIALS` sin el texto del servidor; un cuerpo inesperado en `logout` es una respuesta no válida |
| Rutas | `frontend/src/app/AppRoutes.test.tsx`, `features/auth/RequireSession.test.tsx` y `features/profile/ProfilePage.test.tsx` (ajustados por D-3) | Sin sesión, `/`, `/today` y rutas desconocidas → `/signin` tras un solo `/me`; `/signin` con sesión → `/`; enlaces entre *Sign in* y *Sign up* sin otra consulta a `/me`; `unavailable` también en `/signin`; inicio de sesión correcto sin otro `/me`; la caducidad durante el uso lleva a `/signin`. D-11 se conserva: el contador de montajes (ahora de la pantalla de *Sign in*) sigue en `useLayoutEffect` con `settled()` |
| E2E | `e2e/tests/spa-build.profile.spec.ts` (ampliado, **sin registros nuevos**), `spa-build.signup.spec.ts` y `spa-build.csp.spec.ts` (ajustados por D-3) | En el *build* real con la CSP, el mismo usuario del recorrido del perfil: *Sign out* → `POST /api/auth/logout` real (`204`, CSRF, sin cuerpo, `no-store`, `Set-Cookie` que borra `session`), la cookie desaparece del navegador y la anterior, reenviada al servidor, recibe `401 UNAUTHENTICATED` (revocada); "atrás" y recargar `/profile` llevan a *Sign in*; una contraseña incorrecta y un email sin cuenta reciben el mismo `401 INVALID_CREDENTIALS` y el mismo mensaje; *Sign in* real con las mismas credenciales (cookie `HttpOnly`, `SameSite=Lax`, sin token en el cuerpo) y las preferencias guardadas siguen en `GET /api/profile`; por último, la caducidad durante el uso (D-7) lleva a `/signin` sin otra consulta a `/me` |

Otras comprobaciones locales de DEV-007:
- **Totales:** `npm test`: backend 297, frontend 422 → **471**, salvaguardas de E2E 12; `npm run test:integration` 169/169; `npm run test:e2e` **15/15** (Chromium, sin reintentos). *Lint*, tipos y *build* sin errores. No se ha eliminado ninguna prueba (D3-07). **Tras la corrección del Prompt 64:** frontend **482** (+11), total 297 + 482 + 12 + 169 + 15 = **975**; el E2E no cambia.
- **Rojo y verde de la corrección (Prompt 64):** con el código de producción del Prompt 62 y las pruebas nuevas, fallan 5 de las 11 por sus aserciones (*Save* habilitado tras volver, aviso ausente, una consulta a `/me` de más tras un `logout` antiguo); con la corrección pasan las 25. **Controles negativos** sobre `SessionProvider.tsx` (código restaurado y comprobado por *hash*): sin la guarda síncrona falla la prueba de dos clics en la misma tarea; sin reiniciar la operación al cambiar de época, la sesión nueva no puede cerrar sesión; sin la guarda de identidad y época, el `logout` antiguo consulta `/me`. Las otras 6 regresiones (órdenes de `PATCH`, `401` antiguo tras un nuevo inicio de sesión, `/me` 200 con la pantalla montada) ya pasaban con el código del Prompt 62: protegen comportamiento que no se ha roto.
- **Presupuestos del E2E:** registros, **5 por ejecución** (4 en `spa-build.signup.spec.ts` y 1 en el del perfil; el límite es 5 por hora y proceso, sin cambios); `login`, **3 intentos por ejecución**, todos en el recorrido del perfil (el límite es 10 cada 15 minutos por IP y proceso, sin cambios). Cada ejecución arranca sus propios servidores (`reuseExistingServer: false`), así que los contadores empiezan de cero.
- **Un fallo de la prueba corregido:** la primera ejecución del E2E falló en la comprobación de `Set-Cookie` de `logout`, porque Playwright no incluye esa cabecera en `headers()`; se usa `allHeaders()`. La segunda ejecución, con servidores nuevos, pasó 15/15. No era un fallo de la aplicación.
- **Mutaciones temporales** (código restaurado): sin la guarda de época del cierre falla la prueba de la carrera; sin el bloqueo de *Save* fallan 2; sin la consulta a `/me` tras un cierre dudoso fallan 5; con `/signup` como destino sin sesión fallan 23; sin el bloqueo síncrono (`useRef`) de *Sign out* falla la prueba de dos clics en la misma tarea. Quitar la comprobación de `inFlight` al principio del envío de *Sign in* no la detecta ninguna prueba porque `run()` repite la misma guarda (mutación equivalente).
- **Límites:** los `429`, `503`, fallos de red y cierres dudosos son *mocks* del contrato en RTL; el E2E no provoca un `429` real (A2). El usuario de la sesión no se refresca tras guardar el perfil (D-13). El estado del cierre de sesión no sobrevive a una recarga ni se comparte entre pestañas (D-22).

| Nivel | Herramienta | Qué se prueba | Casos clave |
|-------|-------------|---------------|-------------|
| Unidad: `scheduler` | Vitest | Generación del calendario (CE2) | Tablas con N = 2…6 y varias duraciones: total `N × semanas`, secuencia A/B exacta de cada N, `weekNumber = floor(i/N)+1`, fechas en orden y solo en los días elegidos. Inicio a mitad de semana. Cambios de mes, de año y de horario. Política confirmada DP-01: una activación en un día elegido empieza el siguiente día elegido, nunca el mismo día. Con 6 semanas (DP-04), `N × 6` sesiones. |
| Unidad: `sessionLifecycle` y `clock` | Vitest | Reglas de cierre (CE3) | Una sesión `planned` con registros pasa a `partial`; sin registros, a `skipped`. Una `completed` no cambia. Aplicar el cierre dos veces da lo mismo. Sesión de hoy aún abierta. "Hoy" en zonas extremas (`Pacific/Kiritimati`, `Pacific/Pago_Pago`) alrededor de medianoche. |
| Integración: API + BD | Vitest + Supertest + PostgreSQL de pruebas | Flujos y restricciones | Activación transaccional y `409` si ya hay un programa activo. Registro rechazado fuera del día o con la sesión cerrada (`409`). Registrar series no cambia el estado. `reconcile` idempotente. El usuario B recibe `404` con recursos del usuario A. Finalización idempotente, `409` sobre `partial` o `skipped`, y `409 NO_SETS_LOGGED` sin series (DP-09). Cambio de días con un programa activo → `409 AVAILABILITY_LOCKED` (DP-06). Métricas con `partial` separado y adherencia según DP-13. |
| Integración: seguridad | Vitest + Supertest | CSRF y sesión | Petición que modifica datos sin `Origin` ni `Sec-Fetch-Site` ni `Referer` → `403`. Con `Origin` ajeno o `null` → `403`. Sin `X-CSRF-Protection` → `403`. `Content-Type` distinto de JSON → `415`. JWT caducado, con algoritmo distinto o con `token_version` antiguo (tras cerrar sesión) → `401`. |
| Concurrencia | Vitest + `pg`, dos conexiones a PostgreSQL real | Protocolo de 2.2 | Escenarios C1–C8 (más abajo). |
| Componentes | React Testing Library | UI de la sesión y del progreso | Registrar y editar series. Mostrar `completed`, `partial` y `skipped` de forma distinta. No permitir acciones sobre sesiones cerradas. |
| E2E | Playwright | Flujo principal (CE1, CE5) | Registro → disponibilidad → activación → registro de series → finalizar → progreso, con *viewport* de 320 px y de escritorio, en los motores Chromium y WebKit. WebKit en Playwright **no** sustituye a una prueba manual en Safari real de iOS. Dos perfiles: **desarrollo**, con el *proxy* de Vite y la cookie `session`, y **similar a producción**, con el *build* servido por Express sobre HTTPS y la cookie `__Host-session` (ver sección 4). |

**Control del tiempo [Propuesta]:**
- Los servicios reciben un `Clock` inyectado.
- En las pruebas unitarias y de integración se usa un reloj fijo.
- En E2E, el *frontend* usa la API de reloj de Playwright y el backend un reloj configurable **solo** cuando `NODE_ENV=test`. Ese reloj configurable no puede activarse en producción.

#### Pruebas de concurrencia propuestas

> Están pensadas para implementarse más adelante contra un **PostgreSQL real** (contenedor de pruebas), nunca contra *mocks*. Todavía no existen.

**Montaje:**
- Dos conexiones independientes (`pg.Client` A y B) y relojes fijos por transacción: `now` de registro = día D a las 23:59:59 y `now` de cierre = día D+1 a las 00:00:01, ambos en la zona horaria del usuario.
- Para comprobar que una transacción está **bloqueada esperando**, en vez de usar esperas fijas (`sleep`) se consulta `pg_stat_activity` hasta ver la conexión con `wait_event_type = 'Lock'`. Así la prueba es determinista.
- Las transacciones se controlan paso a paso con *hooks* de prueba en el repositorio, por ejemplo una pausa antes del `COMMIT`.

| ID | Escenario | Resultado esperado |
|----|-----------|--------------------|
| C1 | A (T-registro) bloquea la sesión e inserta una serie sin confirmar. B (T-cierre) empieza. Se comprueba que B está bloqueada. A hace `COMMIT`. | B termina. La sesión queda **`partial`** y la serie se conserva. Es la regresión del fallo de la sentencia única `UPDATE … EXISTS`. |
| C2 | B (T-cierre) bloquea la sesión sin confirmar. A (T-registro) empieza. Se comprueba que A está bloqueada. B hace `COMMIT`. | A recibe `409`. La sesión queda **`skipped`** y no tiene registros. |
| C3 | Dos T-cierre simultáneas sobre el mismo usuario, con varias sesiones vencidas. | Estado final idéntico al de una sola ejecución. La segunda actualiza 0 filas y `closed_at` no cambia. No se espera ningún *deadlock*. Si apareciera `40P01`, el reintento debe llevar al mismo estado final, y se registra como hallazgo que hay que analizar. |
| C4 | T-finalizar (A) y T-cierre (B) sobre la misma sesión S, con fecha D y al menos una serie registrada (DP-09), alrededor de la medianoche de D en la zona del usuario. | Ver el desglose de C4 más abajo. |
| C5 | A (T-registro) borra el único registro de la sesión justo antes de medianoche, mientras B (T-cierre) espera. | La sesión queda `skipped`, coherente con la definición de actividad en el momento del cierre. |
| C6 | Prueba de carga: N peticiones de registro en paralelo y K ejecuciones de reconciliación con relojes alrededor de medianoche, repetidas M veces. | Se cumplen las invariantes (más abajo). Los errores `40P01` y `55P03`, si aparecen, se cuentan y se resuelven con el reintento acotado, sin que se incumpla ninguna invariante. |
| C7 | Conflicto en la inscripción: A (T-finalizar) finaliza la última sesión de hoy mientras B (T-cierre) cierra la penúltima sesión vencida de la misma inscripción. | Al terminar las dos, la inscripción está `finished` (la ve la segunda en bloquearla). Sin el bloqueo de la inscripción, la prueba debe fallar, lo que demuestra que detecta el problema. |
| C8 | Orden efectivo de bloqueos: dos T-cierre sobre un usuario con sesiones S1 < S2 < S3, con S2 bloqueada previamente por una T-registro. | Con la extensión `pgrowlocks`, o comprobando qué filas espera cada conexión, se verifica que T-cierre bloquea S1 y espera en S2 sin haber tomado S3. El plan de ejecución (`EXPLAIN`) muestra `LockRows` sobre `Sort`. |

**Desglose de C4.** Instantes clave de cada transacción:

| Paso | A: T-finalizar | B: T-cierre |
|------|----------------|-------------|
| Toma del reloj | **Después** de obtener el bloqueo de S: `now_A` | **Antes** del `SELECT … FOR UPDATE`, porque forma parte del filtro de fechas: `now_B` |
| Obtención del bloqueo | `SELECT … FOR UPDATE OF s` sobre S | `SELECT … ORDER BY id FOR UPDATE OF s` sobre las sesiones vencidas según `now_B` |
| Comprobación de condiciones | Con el bloqueo: `status = 'planned'` y `scheduled_date = hoy(now_A, tz)` | El filtro `scheduled_date < hoy(now_B, tz)` se evalúa con `now_B`. `status = 'planned'` se vuelve a evaluar sobre la versión más reciente de la fila después de esperar, y otra vez en el `UPDATE` |

| Caso | Relojes y orden | Resultado esperado |
|------|-----------------|--------------------|
| C4a | A obtiene el bloqueo primero con `now_A` = D 23:59:59. B usa `now_B` = D+1 00:00:01 y espera. | A: `completed`. B, tras el `COMMIT` de A, vuelve a evaluar `status`, excluye S y actualiza 0 filas. Estado final: `completed`. |
| C4b | B obtiene el bloqueo primero con `now_B` = D+1 00:00:01 y cierra S. A espera. | A lee S ya cerrada y responde `409`. Estado final: `partial` o `skipped`, según los registros. |
| C4c | A envía la petición a las 23:59:59 de D, pero obtiene el bloqueo con `now_A` = D+1 00:00:00,5, sin que B se haya ejecutado. | A responde `409`, porque la fecha ya no es hoy. S sigue `planned` hasta la siguiente reconciliación, que la cierra como `partial` o `skipped`. El límite lo marca el momento en que se obtiene el bloqueo y se lee el reloj, no el envío de la petición. |
| C4d | B usa `now_B` = D 23:59:59, antes de medianoche. | S no está vencida y B no la selecciona. A finaliza con normalidad. |

En todos los casos: nunca `completed` después de cerrada, ni cerrada después de `completed`.

**Invariantes que se comprueban al final de cada escenario** (SQL ilustrativo):
- `SELECT count(*) FROM scheduled_sessions s WHERE s.status = 'skipped' AND EXISTS (SELECT 1 FROM set_logs l WHERE l.session_id = s.id)` debe ser 0.
- No hay registros con `created_at` posterior al `closed_at` de su sesión.
- Ninguna sesión `completed` tiene `closed_at`.
- Ninguna sesión `completed` deja de tener al menos un registro (DP-09). Mientras está `planned` no se puede finalizar sin series, y una vez `completed` sus series ya no se pueden borrar.
- Ninguna inscripción `active` deja de tener sesiones `planned` después de ejecutar `reconcile`.
- Volver a ejecutar `reconcile` no cambia ninguna fila.

---

## 3. Modelo de Datos

### **3.1. Diagrama del modelo de datos:**

> Recomendamos usar mermaid para el modelo de datos, y utilizar todos los parámetros que permite la sintaxis para dar el máximo detalle, por ejemplo las claves primarias y foráneas.

> **Estado de esta sección:** describe el **modelo de datos propuesto** para el MVP. Desde DEV-002 existe la tabla `users`, creada con una migración de Prisma y comprobada con pruebas de integración (3.2, "Implementación de `users`"). El resto de tablas, las migraciones restantes y las semillas no existen todavía. Se usan las mismas etiquetas que en la sección 2:
> - **[Confirmada]:** reglas de producto que el modelo respeta (estados, secuencias A/B, RP1–RP6, cierre según la zona horaria del usuario).
> - **[Propuesta]:** tablas, tipos, restricciones e índices. Es el valor por defecto de toda la sección salvo que se indique otra cosa.
> - **[Pendiente]:** necesita una decisión del Product Owner.

#### Convenciones [Propuesta]

- **Nombres** en inglés y `snake_case`, coherentes con el SQL ilustrativo de 2.2: `users`, `enrollments`, `scheduled_sessions`, `set_logs`, `token_version`, `scheduled_date`, `completed_at`, `closed_at`, `set_logs.session_id`.
- **Claves primarias** `uuid` con `DEFAULT gen_random_uuid()` (incluido en PostgreSQL desde la versión 13). No revelan cuántos registros hay ni facilitan enumerar recursos. El orden de bloqueo "por `id` ascendente" de 2.2 sigue funcionando: solo necesita un orden total y estable, no cronológico.
- **Catálogo:** además del `uuid`, una columna `code` única que sirve de clave natural para que las *seeds* sean idempotentes.
- **Estados y valores cerrados:** `text` con `CHECK (… IN (…))`, como anticipa 2.2 ("`CHECK` de estados"). Añadir un valor en el futuro es cambiar un `CHECK`, sin `ALTER TYPE`.
- **Tiempo:** los instantes son `timestamptz`; las fechas del calendario, `date` sin hora. Los contadores pequeños usan `smallint`.
- **Días de la semana:** `smallint` de 0 a 6, con 0 = domingo, igual que `Date.prototype.getDay()` en JavaScript y `EXTRACT(DOW FROM …)` en PostgreSQL.

```mermaid
erDiagram
    users ||--o{ enrollments : "se inscribe"
    programs ||--o{ enrollments : "se activa en"
    programs ||--o{ session_templates : "una plantilla por hueco"
    session_templates ||--o{ template_exercises : "prescribe"
    exercises ||--o{ template_exercises : "aparece en"
    enrollments ||--|{ scheduled_sessions : "materializa"
    session_templates ||--o{ scheduled_sessions : "se instancia en"
    scheduled_sessions ||--o{ set_logs : "contiene"
    template_exercises ||--o{ set_logs : "se ejecuta en"

    users {
        uuid id PK
        text email UK "NOT NULL, normalizado en minúsculas"
        text password_hash "NOT NULL"
        integer token_version "NOT NULL, DEFAULT 0, >= 0"
        text timezone "NOT NULL, zona IANA"
        smallint[] available_weekdays "NULL hasta configurar, de 2 a 6 valores entre 0 y 6"
        timestamptz created_at "NOT NULL"
        timestamptz updated_at "NOT NULL"
    }

    programs {
        uuid id PK
        text code UK "NOT NULL, clave de seed"
        text name "NOT NULL"
        text description "NULL"
        text level "NOT NULL, descriptivo"
        text goal "NOT NULL"
        smallint duration_weeks "NOT NULL, > 0"
        timestamptz created_at "NOT NULL"
    }

    session_templates {
        uuid id PK
        uuid program_id FK "NOT NULL, UK con slot"
        text slot "NOT NULL, PUSH_A ... LEGS_CORE_B"
        text name "NOT NULL"
        text description "NULL"
    }

    exercises {
        uuid id PK
        text code UK "NOT NULL, clave de seed"
        text name "NOT NULL"
        text description "NULL"
        text measurement "NOT NULL, reps o time"
    }

    template_exercises {
        uuid id PK
        uuid session_template_id FK "NOT NULL"
        smallint week_number "NOT NULL, >= 1"
        smallint position "NOT NULL, >= 1"
        uuid exercise_id FK "NOT NULL, FK compuesta con measurement"
        text measurement FK "NOT NULL, reps o time"
        smallint target_sets "NOT NULL, > 0"
        smallint target_reps "NULL, > 0, solo si reps"
        smallint target_seconds "NULL, > 0, solo si time"
        smallint rest_seconds "NOT NULL, >= 0"
    }

    enrollments {
        uuid id PK
        uuid user_id FK "NOT NULL, único si active (DP-07)"
        uuid program_id FK "NOT NULL"
        text status "NOT NULL, active o finished"
        smallint[] weekdays "NOT NULL, copia de 2 a 6 días"
        smallint duration_weeks "NOT NULL, copia, > 0"
        timestamptz activated_at "NOT NULL"
        timestamptz finished_at "NULL salvo si finished"
    }

    scheduled_sessions {
        uuid id PK
        uuid enrollment_id FK "NOT NULL, FK compuesta con program_id"
        uuid program_id FK "NOT NULL, copia de la inscripción"
        uuid session_template_id FK "NOT NULL, FK compuesta con program_id"
        smallint sequence_index "NOT NULL, >= 0, UK con enrollment_id"
        smallint week_number "NOT NULL, >= 1"
        date scheduled_date "NOT NULL, fecha local, UK con enrollment_id"
        text status "NOT NULL, planned completed partial skipped"
        timestamptz completed_at "NULL salvo si completed"
        timestamptz closed_at "NULL salvo si partial o skipped"
        timestamptz created_at "NOT NULL"
    }

    set_logs {
        uuid id PK
        uuid session_id FK "NOT NULL"
        uuid template_exercise_id FK "NOT NULL, FK compuesta con measurement"
        text measurement FK "NOT NULL, reps o time"
        smallint set_number "NOT NULL, >= 1"
        smallint reps "NULL, >= 0, solo si reps"
        smallint duration_seconds "NULL, >= 0, solo si time"
        timestamptz created_at "NOT NULL, tomado del Clock"
        timestamptz updated_at "NOT NULL"
    }
```

**Cómo leer el diagrama**
- Las claves foráneas compuestas aparecen como dos columnas marcadas `FK`; el detalle está en 3.2.
- `enrollments ||--|{ scheduled_sessions` (al menos una sesión) lo garantiza la transacción de activación, no una restricción SQL.
- Los comentarios resumen los `CHECK`. Los índices parciales, como el de programa activo o los de reconciliación, no se pueden representar en Mermaid y se describen en 3.2.
- No hay tablas para el progreso, la adherencia ni los hitos (F10): se calculan a partir de `scheduled_sessions` y `set_logs` (ver "Consultas de progreso").

### **3.2. Descripción de entidades principales:**

> Recuerda incluir el máximo detalle de cada entidad, como el nombre y tipo de cada atributo, descripción breve si procede, claves primarias y foráneas, relaciones y tipo de relación, restricciones (unique, not null…), etc.

#### Resumen de entidades

| Entidad | Tipo de dato | Responsabilidad | Módulo (2.2) |
|---------|--------------|-----------------|--------------|
| `users` | Del usuario | Cuenta, credenciales, revocación de tokens, zona horaria y disponibilidad. | `auth`, `profile` |
| `programs` | Catálogo (*seed*) | Programa preconfigurado con nivel, objetivo y duración en semanas. | `programs` |
| `session_templates` | Catálogo (*seed*) | Plantilla de sesión de un programa para un hueco de la secuencia (`PUSH_A`, `PULL_B`, …). | `programs` |
| `exercises` | Catálogo (*seed*) | Ejercicio y su forma de medida (repeticiones o tiempo). | `programs` |
| `template_exercises` | Catálogo (*seed*) | **Prescripción**: qué ejercicio, en qué orden, cuántas series, repeticiones o tiempo y descanso, para cada semana de una plantilla. | `programs` |
| `enrollments` | Del usuario | Inscripción de un usuario en un programa, con copia de los días elegidos y de la duración. | `enrollments` |
| `scheduled_sessions` | Del usuario | Calendario materializado: una fila por sesión, con fecha local, orden, semana y estado. | `enrollments` (inserción), `sessions` (estado) |
| `set_logs` | Del usuario | **Registro real**: cada serie hecha por el atleta en una sesión. | `sessions` |

Relaciones principales:
- Un usuario tiene 0..N inscripciones, y como máximo una `active` (DP-07).
- Un programa tiene 0..N plantillas, una por hueco.
- Una plantilla tiene 0..N prescripciones, una por semana y posición.
- Una inscripción tiene 1..N sesiones (`días × semanas`).
- Una sesión tiene 0..N registros de series.
- Cada registro apunta a la prescripción que ejecuta.

#### `users`

Cuenta del atleta. Contiene también la zona horaria y la disponibilidad que gestiona el módulo `profile`, porque la sección 1 no define más datos de "perfil deportivo" (ver pendientes).

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK, `DEFAULT gen_random_uuid()` | Identificador. Es el `sub` del JWT (2.5). |
| `email` | `text` | NOT NULL, UNIQUE, `CHECK (email = lower(btrim(email)))` | Se guarda normalizado. Así la unicidad no depende de mayúsculas ni requiere la extensión `citext`. |
| `password_hash` | `text` | NOT NULL | *Hash* bcrypt o argon2 (2.5); **Argon2id desde DEV-004**. La contraseña nunca se guarda. |
| `token_version` | `integer` | NOT NULL, `DEFAULT 0`, `CHECK (token_version >= 0)` | Revocación de tokens: se incrementa al cerrar sesión o cambiar la contraseña (2.5). |
| `timezone` | `text` | NOT NULL | Zona horaria IANA (por ejemplo, `Europe/Madrid`). Se toma del navegador al registrarse y es editable (2.2). Su validez se comprueba en la aplicación (ver "Reglas con validación transaccional"). |
| `available_weekdays` | `smallint[]` | NULL; `CHECK (available_weekdays IS NULL OR (cardinality(available_weekdays) BETWEEN 2 AND 6 AND available_weekdays <@ '{0,1,2,3,4,5,6}'::smallint[]))` | Días fijos elegidos (F2). Vale NULL hasta que el usuario los configura. |
| `created_at` / `updated_at` | `timestamptz` | NOT NULL, `DEFAULT now()` | Auditoría básica. |

- **Relaciones:** 1 → 0..N `enrollments`.
- **Índices:** el UNIQUE de `email`, que también sirve para el inicio de sesión.
- **Justificación:**
  - La disponibilidad es un *array* y no una tabla aparte. Se lee y se escribe siempre entera, se copia tal cual en la inscripción y tiene como mucho 6 valores.
  - El `CHECK` asegura el número de días y el rango, pero **no** que no se repitan. Eso lo valida Zod (ver "Reglas con validación transaccional").
- **Implementación de `users` (DEV-002):** migración `backend/prisma/migrations/20261126175055_create_users`, generada por Prisma y completada con un bloque de SQL manual para los `CHECK`.
  - **Nombres:** `users_pkey` (PK), `users_email_key` (índice único de `email`; Prisma lo crea como **índice**, así que aparece en `pg_index` y no en `pg_constraint`), `users_email_normalized_chk`, `users_token_version_nonneg_chk` y `users_available_weekdays_chk`.
  - **`available_weekdays` y `NULL` (decisión D1 de DEV-002):** la columna sigue siendo nullable y vale `NULL` hasta que el usuario configura sus días. Prisma 7.10.1 la **devuelve como `[]`** cuando es `NULL` y no permite filtrar ni escribir `null`. Como el `CHECK` impide guardar un *array* vacío, `[]` leído con Prisma siempre significa "sin configurar". Los repositorios de usuarios (DEV-004 y DEV-005) deben convertir `[]` en `null` antes de devolver datos al dominio o a la API (sección 4 espera `"availableWeekdays": null`). Las consultas de "sin configurar" usan `IS NULL` en SQL. Una prueba canario falla si Prisma cambia este comportamiento.
  - **`updated_at`:** lo actualiza Prisma (`@updatedAt`). Un `UPDATE` en SQL directo debe fijarlo explícitamente.

#### `programs`

Programa preconfigurado del catálogo (F3). Es de solo lectura en tiempo de ejecución y se carga con *seeds*.

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `code` | `text` | NOT NULL, UNIQUE | Clave estable para las *seeds* (por ejemplo, `upper-body-8w`, valor ilustrativo). |
| `name` | `text` | NOT NULL | Nombre visible. |
| `description` | `text` | NULL | Texto descriptivo. |
| `level` | `text` | NOT NULL | Nivel **descriptivo**, con criterios orientativos. No se usa en ninguna regla ni restringe el acceso (DP-03). |
| `goal` | `text` | NOT NULL | Objetivo del programa (F3). |
| `duration_weeks` | `smallint` | NOT NULL, `CHECK (duration_weeks > 0)` | Duración en semanas (RP1). |
| `created_at` | `timestamptz` | NOT NULL, `DEFAULT now()` | — |

- **Relaciones:**
  - 1 → 0..N `session_templates`.
  - 1 → 0..N `enrollments`.
- **Justificación:** el catálogo inicial tiene 3 programas de 6 semanas (DP-02, DP-04). Su contenido todavía no está definido (1.2), y el modelo no depende de él.

#### `session_templates`

Plantilla de sesión de un programa para un **hueco** de la secuencia semanal. Las variantes A y B de un mismo tipo son plantillas distintas [Confirmada, F3].

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `program_id` | `uuid` | NOT NULL, FK → `programs(id)` `ON DELETE RESTRICT` | Programa al que pertenece. |
| `slot` | `text` | NOT NULL, `CHECK (slot IN ('PUSH_A','PUSH_B','PULL_A','PULL_B','PUSH_PULL_A','LEGS_CORE_A','LEGS_CORE_B'))` | Hueco de la secuencia. Son exactamente las siete variantes confirmadas en F3 y en la tabla de 1.2. |
| `name` | `text` | NOT NULL | Nombre visible (por ejemplo, "Push A"). |
| `description` | `text` | NULL | Objetivo o enfoque de la variante, cuyo contenido aún no está definido. |

- **Restricciones de tabla:**
  - `UNIQUE (program_id, slot)`: como mucho una plantilla por hueco en cada programa.
  - `UNIQUE (id, program_id)`: destino de una clave foránea compuesta de `scheduled_sessions`.
- **Relaciones:**
  - N → 1 `programs`.
  - 1 → 0..N `template_exercises`.
  - 1 → 0..N `scheduled_sessions`.
- **Índices:** `UNIQUE (program_id, slot)` cubre la comprobación de la activación: que haya una plantilla para cada hueco de `WEEKLY_SEQUENCES[N]`.
- **Justificación:**
  - La secuencia de cada N (2–6) es una constante del dominio (`WEEKLY_SEQUENCES`), no una tabla, porque es igual para todos los programas [Confirmada, tabla de 1.2].
  - Que un programa sea compatible con un N concreto se deduce de si tiene plantillas para todos sus huecos (2.1: `422` si falta alguna).

#### `exercises`

Ejercicio del catálogo. No tiene contenido multimedia, que está fuera del alcance del MVP.

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `code` | `text` | NOT NULL, UNIQUE | Clave estable para las *seeds*. |
| `name` | `text` | NOT NULL | Nombre visible. |
| `description` | `text` | NULL | Indicaciones breves. |
| `measurement` | `text` | NOT NULL, `CHECK (measurement IN ('reps','time'))` | Se mide en repeticiones o en tiempo (F3: "repeticiones o tiempo"). |

- **Restricciones de tabla:** `UNIQUE (id, measurement)`, destino de una clave foránea compuesta de `template_exercises`.
- **Relaciones:** 1 → 0..N `template_exercises`.
- **Justificación:** la forma de medida pertenece al ejercicio (por ejemplo, un *hold* se mide en tiempo). Se propaga con claves foráneas compuestas para que ni la prescripción ni el registro puedan usar otra.

#### `template_exercises` (prescripción)

Lo que el programa **prescribe** para una plantilla en una semana concreta: ejercicio, orden, series, repeticiones o tiempo y descanso (F3).

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `session_template_id` | `uuid` | NOT NULL, FK → `session_templates(id)` `ON DELETE RESTRICT` | Plantilla a la que pertenece. |
| `week_number` | `smallint` | NOT NULL, `CHECK (week_number >= 1)` | Semana del programa a la que se aplica. |
| `position` | `smallint` | NOT NULL, `CHECK (position >= 1)` | Orden del ejercicio dentro de la sesión. |
| `exercise_id` | `uuid` | NOT NULL | Ejercicio prescrito. |
| `measurement` | `text` | NOT NULL; FK compuesta `(exercise_id, measurement)` → `exercises(id, measurement)` `ON DELETE RESTRICT` | Copia de la forma de medida del ejercicio. La clave foránea impide que no coincida. |
| `target_sets` | `smallint` | NOT NULL, `CHECK (target_sets > 0)` | Series prescritas. |
| `target_reps` | `smallint` | NULL, `CHECK (target_reps > 0)` | Repeticiones por serie, si se mide en repeticiones. |
| `target_seconds` | `smallint` | NULL, `CHECK (target_seconds > 0)` | Segundos por serie, si se mide en tiempo. |
| `rest_seconds` | `smallint` | NOT NULL, `CHECK (rest_seconds >= 0)` | Descanso entre series. |

- **Restricciones de tabla:**
  - `CHECK ((measurement = 'reps' AND target_reps IS NOT NULL AND target_seconds IS NULL) OR (measurement = 'time' AND target_seconds IS NOT NULL AND target_reps IS NULL))`.
  - `UNIQUE (session_template_id, week_number, position)`.
  - `UNIQUE (id, measurement)`: destino de la clave foránea compuesta de `set_logs`.
- **Relaciones:**
  - N → 1 `session_templates`.
  - N → 1 `exercises`.
  - 1 → 0..N `set_logs`.
- **Índices:**
  - El UNIQUE anterior (por plantilla y semana) sirve para cargar la sesión del día.
  - `(exercise_id)`, para la clave foránea y para el desempeño por ejercicio.
- **Justificación:**
  - La prescripción depende de la semana porque la sección 1 define una "progresión definida semana a semana" (P1).
  - Indexar por `(plantilla, semana)` permite que cada semana cambie el ejercicio, el volumen o el descanso sin tablas adicionales.
  - Que `week_number` no supere la duración del programa, y que haya prescripción para todas las semanas, es una regla entre tablas. Se valida en las *seeds* y al activar (ver "Reglas con validación transaccional").
  - Las repeticiones prescritas son **fijas**, sin rangos (DP-05). Por ejemplo, 3 × 8 es `target_sets = 3` y `target_reps = 8`. El esquema no necesita columnas de rango.

#### `enrollments`

Inscripción de un usuario en un programa (F4). Guarda una **copia** de los datos que determinan el calendario, para que los cambios posteriores del perfil o del catálogo no alteren el programa en curso (2.1).

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `user_id` | `uuid` | NOT NULL, FK → `users(id)` `ON DELETE RESTRICT` | Propietario. Toda autorización pasa por esta columna (2.5). |
| `program_id` | `uuid` | NOT NULL, FK → `programs(id)` `ON DELETE RESTRICT` | Programa inscrito. |
| `status` | `text` | NOT NULL, `DEFAULT 'active'`, `CHECK (status IN ('active','finished'))` | `finished` cuando ninguna sesión sigue `planned` (RP6). |
| `weekdays` | `smallint[]` | NOT NULL, `CHECK (cardinality(weekdays) BETWEEN 2 AND 6 AND weekdays <@ '{0,1,2,3,4,5,6}'::smallint[])` | Copia de `users.available_weekdays` en el momento de activar. N = `cardinality(weekdays)`. |
| `duration_weeks` | `smallint` | NOT NULL, `CHECK (duration_weeks > 0)` | Copia de `programs.duration_weeks` en el momento de activar. |
| `activated_at` | `timestamptz` | NOT NULL | Instante de la activación, tomado del `Clock`. |
| `finished_at` | `timestamptz` | NULL | Instante en que la inscripción pasó a `finished`. |

- **Restricciones de tabla:**
  - `CHECK ((status = 'finished') = (finished_at IS NOT NULL))`.
  - `UNIQUE (id, program_id)`: destino de una clave foránea compuesta de `scheduled_sessions`.
- **Índices:**
  - `ux_enrollments_one_active`: `UNIQUE (user_id) WHERE status = 'active'`, para un solo programa activo **[Confirmada, DP-07]** (ver más abajo).
  - `ix_enrollments_user`: `(user_id, activated_at)`, para el historial de inscripciones y para la clave foránea.
- **Relaciones:**
  - N → 1 `users`.
  - N → 1 `programs`.
  - 1 → 1..N `scheduled_sessions`.
- **Justificación:**
  - No hay estado de abandono porque abandonar un programa queda fuera del MVP (DP-14).
  - La fecha de inicio y la de fin no se guardan: se obtienen de la primera y la última sesión, así que no hay que mantener ningún dato redundante.
  - La zona horaria **no** se copia. El cierre usa la zona actual de `users`, de acuerdo con el riesgo aceptado en 2.1.

#### `scheduled_sessions`

Calendario materializado (F4, F5). Se inserta completo en la activación, con todas las sesiones en `planned`. Cada fila es una sesión con su fecha local, su orden, su semana del programa y su estado.

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. Fija el orden de bloqueo (2.2). |
| `enrollment_id` | `uuid` | NOT NULL; FK compuesta `(enrollment_id, program_id)` → `enrollments(id, program_id)` `ON DELETE RESTRICT` | Inscripción a la que pertenece. |
| `program_id` | `uuid` | NOT NULL | Copia del programa de la inscripción. Solo existe para las dos claves foráneas compuestas. |
| `session_template_id` | `uuid` | NOT NULL; FK compuesta `(session_template_id, program_id)` → `session_templates(id, program_id)` `ON DELETE RESTRICT` | Plantilla del hueco `sequence[i mod N]`. La clave foránea compuesta garantiza que pertenece al mismo programa que la inscripción. |
| `sequence_index` | `smallint` | NOT NULL, `CHECK (sequence_index >= 0)` | Posición `i` en el calendario, empezando en 0 (2.2, flujo 1). |
| `week_number` | `smallint` | NOT NULL, `CHECK (week_number >= 1)` | Semana del programa: `floor(i / N) + 1` (RP4). No coincide necesariamente con la semana natural. |
| `scheduled_date` | `date` | NOT NULL | Fecha local de la sesión en la zona horaria del usuario. **No se recalcula nunca** [Confirmada, RP5]. |
| `status` | `text` | NOT NULL, `DEFAULT 'planned'`, `CHECK (status IN ('planned','completed','partial','skipped'))` | Los cuatro estados confirmados. `completed`, `partial` y `skipped` son finales [Confirmada]. |
| `completed_at` | `timestamptz` | NULL | Instante en que el atleta finalizó la sesión (T-finalizar). |
| `closed_at` | `timestamptz` | NULL | Instante del cierre automático (T-cierre). Se escribe una sola vez. |
| `created_at` | `timestamptz` | NOT NULL, `DEFAULT now()` | — |

- **Restricción de tabla** que hace coherentes el estado y los instantes:
  `CHECK ((status = 'planned' AND completed_at IS NULL AND closed_at IS NULL) OR (status = 'completed' AND completed_at IS NOT NULL AND closed_at IS NULL) OR (status IN ('partial','skipped') AND closed_at IS NOT NULL AND completed_at IS NULL))`.
  Hace cumplir en SQL la invariante de 2.6 "ninguna sesión `completed` tiene `closed_at`".
- **Unicidad:**
  - `UNIQUE (enrollment_id, sequence_index)`: la "unicidad (inscripción, orden de la sesión)" de 2.2.
  - `UNIQUE (enrollment_id, scheduled_date)`: como mucho una sesión por día en cada inscripción (RP3 asigna una sesión a cada día seleccionado).
- **Índices** (ver también "Índices para la reconciliación"):
  - Los dos UNIQUE anteriores, que cubren el calendario ordenado, la sesión de hoy (`enrollment_id`, `scheduled_date`) y la clave foránea `enrollment_id`.
  - `ix_sessions_planned_due`: `(enrollment_id, scheduled_date) WHERE status = 'planned'`.
  - `ix_sessions_planned_date`: `(scheduled_date) WHERE status = 'planned'`, solo si se activa la tarea programada opcional.
  - `(session_template_id)`, para la clave foránea hacia el catálogo.
- **Relaciones:**
  - N → 1 `enrollments`.
  - N → 1 `session_templates`.
  - 1 → 0..N `set_logs`.
- **Justificación:**
  - No hay columna `user_id`. La propiedad se resuelve siempre a través de `enrollments.user_id`, como en el SQL de 2.2 y en la regla de autorización de 2.5. Así se evita una copia que habría que mantener coherente.
  - El hueco (`PUSH_A`, …) no se copia, porque se obtiene de la plantilla.

#### `set_logs` (registro real)

Cada serie que el atleta **realmente** hizo (F9). Registrar series no cambia el estado de la sesión [Confirmada], y el cierre no borra ni modifica registros, así que una sesión `partial` los conserva [Confirmada].

| Columna | Tipo | Restricciones | Descripción |
|---------|------|---------------|-------------|
| `id` | `uuid` | PK | Identificador. |
| `session_id` | `uuid` | NOT NULL, FK → `scheduled_sessions(id)` `ON DELETE RESTRICT` | Sesión en la que se hizo la serie. Mismo nombre que en el SQL de 2.2. |
| `template_exercise_id` | `uuid` | NOT NULL; FK compuesta `(template_exercise_id, measurement)` → `template_exercises(id, measurement)` `ON DELETE RESTRICT` | Prescripción que se ejecutó. Da acceso al ejercicio y a los valores objetivo. |
| `measurement` | `text` | NOT NULL | Copia de la forma de medida. La clave foránea compuesta impide que no coincida. |
| `set_number` | `smallint` | NOT NULL, `CHECK (set_number >= 1)` | Número de serie dentro del ejercicio. |
| `reps` | `smallint` | NULL, `CHECK (reps >= 0)` | Repeticiones hechas: enteras y no negativas (2.5). |
| `duration_seconds` | `smallint` | NULL, `CHECK (duration_seconds >= 0)` | Segundos hechos, en ejercicios medidos por tiempo **[Confirmada, DP-11]**. Nunca se convierten en repeticiones. |
| `created_at` | `timestamptz` | NOT NULL | Lo escribe la aplicación con el `now` del `Clock`, no con `now()`, para la invariante de 2.6 sobre `closed_at`. |
| `updated_at` | `timestamptz` | NOT NULL | Última edición. |

- **Restricciones de tabla:**
  - `CHECK ((measurement = 'reps' AND reps IS NOT NULL AND duration_seconds IS NULL) OR (measurement = 'time' AND duration_seconds IS NOT NULL AND reps IS NULL))`.
  - `UNIQUE (session_id, template_exercise_id, set_number)`.
- **Índices:**
  - El UNIQUE anterior empieza por `session_id`. Sirve para el `EXISTS` de T-cierre, para cargar los registros de una sesión y para la clave foránea.
  - `(template_exercise_id)`, para el desempeño por ejercicio y para la clave foránea.
- **Relaciones:**
  - N → 1 `scheduled_sessions`.
  - N → 1 `template_exercises`.
- **Justificación:**
  - Borrar una serie es un `DELETE` físico. La "actividad" se evalúa en el momento del cierre (2.2), así que no hace falta borrado lógico.
  - Las filas de `set_logs` nunca se bloquean explícitamente: las protege el bloqueo de su sesión (2.2).

#### Prescripción frente a registro real

| Aspecto | Prescrito (`template_exercises`) | Realizado (`set_logs`) |
|---------|----------------------------------|------------------------|
| Origen | Catálogo cargado con *seeds*, igual para todos los usuarios | Lo escribe el atleta durante la sesión de hoy |
| Granularidad | Una fila por ejercicio, plantilla y semana, con `target_sets` series | Una fila por cada serie hecha (`set_number`) |
| Valores | `target_reps` o `target_seconds`, más `rest_seconds` | `reps` o `duration_seconds` reales. El descanso real no se registra |
| Cambios | Solo con *seeds*, sin rutas de escritura (2.5), y nunca en programas con inscripciones (ver "Inmutabilidad del catálogo") | `INSERT`, `UPDATE` y `DELETE` solo mientras la sesión está `planned` y su fecha es hoy |
| Uso | Mostrar qué hay que hacer | Desempeño, decidir entre `partial` y `skipped`, e historial |

Compararlos es una consulta que une `set_logs` con `template_exercises` (series hechas frente a `target_sets` y repeticiones frente a `target_reps`). No hay ningún campo calculado que guardar.

#### Inmutabilidad del catálogo [Propuesta]

**Regla técnica del MVP:** el contenido de un programa que ya tiene alguna inscripción (`enrollments.program_id`) **no se modifica**. Esto incluye:
- sus `session_templates`;
- sus `template_exercises` (ejercicio, posición, series, repeticiones o segundos y descanso);
- los datos de `programs` que determinan el calendario, como `duration_weeks`.

Si hay que cambiar ese contenido, se crea una **nueva versión del programa**: una fila nueva en `programs`, con un `code` nuevo, y sus propias plantillas y prescripciones. La versión anterior se conserva tal cual.

**Por qué protege el historial:**
- `set_logs.template_exercise_id` y `scheduled_sessions.session_template_id` apuntan a filas concretas del catálogo. Si esas filas cambiaran, los registros antiguos se compararían con objetivos que el atleta nunca tuvo. Por ejemplo, 3 × 8 hechas frente a un `target_reps` que después pasó a 10.
- Con la regla, cada registro sigue unido exactamente a la prescripción vigente cuando se entrenó. La comparación entre lo prescrito y lo realizado (desempeño, F8 y F9) da el mismo resultado hoy y dentro de un año.
- Las inscripciones en curso no cambian de contenido a mitad de programa. Es coherente con la copia de `weekdays` y `duration_weeks` en `enrollments`, que ya protege el calendario de cambios posteriores.
- `ON DELETE RESTRICT` ya impide **borrar** prescripciones con registros, pero no impide **modificarlas**. Esta regla cubre ese hueco.

**Alcance en el MVP:**
- Es una regla de proceso para quien prepara las *seeds*: el *upsert* por `code` solo puede crear programas nuevos o modificar programas sin inscripciones.
- No se implementa ningún mecanismo de versionado: ni columnas de versión, ni relación entre versiones, ni *triggers*, ni comprobaciones automáticas.
- Cómo se ofrecen las versiones en el catálogo, por ejemplo ocultando las antiguas a los usuarios nuevos, queda fuera de esta sección y pendiente de decidir.

#### Integridad referencial

- **`ON DELETE RESTRICT` en todas las claves foráneas [Propuesta].** El MVP no tiene ningún flujo que borre usuarios, inscripciones, sesiones ni contenido del catálogo. El único borrado es el de `set_logs`, que es una hoja. `RESTRICT` convierte cualquier borrado accidental en un error en lugar de una pérdida en cascada del historial. Si en el futuro se añade la eliminación de cuentas, se decidirá entonces su política (cascada o anonimización).
- **Claves foráneas compuestas** para reglas entre tablas que SQL sí puede garantizar:
  - `scheduled_sessions (enrollment_id, program_id)` → `enrollments (id, program_id)`.
  - `scheduled_sessions (session_template_id, program_id)` → `session_templates (id, program_id)`.

    Juntas impiden asignar a una sesión una plantilla de otro programa.
  - `template_exercises (exercise_id, measurement)` → `exercises (id, measurement)`.
  - `set_logs (template_exercise_id, measurement)` → `template_exercises (id, measurement)`.

    Juntas impiden registrar en tiempo un ejercicio prescrito en repeticiones, o al revés.
- **`CHECK`** para los dominios cerrados (estados, huecos, medidas), los rangos y la coherencia entre el estado y los instantes.
- **Lo que SQL no puede garantizar** se valida en las transacciones (ver más abajo). El *trigger* opcional de 2.2 sería el refuerzo, y no es necesario en el MVP.

#### Programa activo único [Confirmada, DP-07]

- **Decisión:** un solo programa activo por usuario (F4), garantizado en el backend teniendo en cuenta la concurrencia.
- **Índice:** `ux_enrollments_one_active`, `UNIQUE (user_id) WHERE status = 'active'`.
- **Papel:** es la garantía frente a la concurrencia. La comprobación previa la hace `EnrollmentService` después de reconciliar (2.2, flujo 1). Si dos activaciones simultáneas pasan esa comprobación, la segunda en confirmarse recibe `23505` y responde `409` sin reintentar (2.2).
- **Varios programas activos** quedan fuera del MVP. Permitirlos sería un cambio de alcance: habría que sustituir el índice y revisar la "sesión de hoy".
- **Implementación:** Prisma no expresa de forma nativa todos los índices parciales ni los `CHECK`. Se añadirían con SQL en la migración y habría que comprobar que las migraciones posteriores no los eliminan (ver riesgos).

#### Índices para la reconciliación

| Índice | Definición | Pensado para |
|--------|------------|--------------|
| `ix_sessions_planned_due` | `scheduled_sessions (enrollment_id, scheduled_date) WHERE status = 'planned'` | T-cierre, paso 3: candidatas vencidas (`scheduled_date < hoy`) de las inscripciones del usuario. Es también candidato para la comprobación "¿quedan sesiones `planned`?" de T-finalizar y T-cierre (`NOT EXISTS … WHERE enrollment_id = $e AND status = 'planned'`); hay que verificarlo con `EXPLAIN ANALYZE` (ver abajo). |
| `ux_enrollments_one_active` / `ix_enrollments_user` | Ver `enrollments` | Encontrar las inscripciones del usuario al principio de T-cierre, y las activas que hay que bloquear en el paso 5. |
| `UNIQUE (session_id, template_exercise_id, set_number)` en `set_logs` | Empieza por `session_id` | El `EXISTS` que decide entre `partial` y `skipped` en el paso 4 de T-cierre. |
| `ix_sessions_planned_date` (opcional) | `scheduled_sessions (scheduled_date) WHERE status = 'planned'` | Tarea programada opcional. Busca las sesiones `planned` cuya fecha ya es pasada en la zona horaria más adelantada y, a partir de ellas, los usuarios que hay que reconciliar uno a uno (2.2). |

- **Un índice no garantiza un plan de ejecución.** El planificador de PostgreSQL elige el plan según las estadísticas, el volumen de datos y los parámetros de cada consulta. Con tablas pequeñas, como las de un MVP, puede preferir un recorrido secuencial aunque exista el índice. La tabla anterior indica **para qué** se proponen los índices, no qué plan se obtendrá.
- **Verificación pendiente [Propuesta]:** al implementar, ejecutar `EXPLAIN ANALYZE` sobre PostgreSQL real, con un volumen de datos representativo, para:
  - el `SELECT … FOR UPDATE` de candidatas de T-cierre;
  - las consultas `NOT EXISTS` de T-finalizar y T-cierre;
  - el `EXISTS` de clasificación.

  Así se comprueba si usan `ix_sessions_planned_due` y el UNIQUE de `set_logs`. Si no los usan y el coste es relevante, se revisarán la definición de los índices o las consultas. Todavía no se ha ejecutado ningún `EXPLAIN`.
- Los índices parciales sobre `status = 'planned'` **se reducen solos** a medida que las sesiones se cierran, así que la consulta de reconciliación más frecuente, que no encuentra nada vencido, tiene pocas entradas candidatas.
- El filtro "fecha anterior a hoy" depende de la zona horaria de cada usuario, así que no se puede indexar como expresión. Se calcula "hoy" para el usuario y se usa como límite del rango sobre `scheduled_date`.
- El `ORDER BY s.id` de T-cierre obliga a ordenar las candidatas por `id`, porque el índice está ordenado por `(enrollment_id, scheduled_date)`. Que el nodo `LockRows` quede por encima del `Sort` es **lo que hay que comprobar** con `EXPLAIN` (2.2, C8); no lo garantiza la existencia del índice.

#### Fechas locales y zona horaria

- **`scheduled_date` es una fecha de calendario (`date`) en la zona horaria del usuario**, no un instante. El `scheduler` trabaja con fechas y nunca con horas, así que los cambios de horario no desplazan ninguna sesión.
- **"Hoy" para un usuario** es `($now AT TIME ZONE users.timezone)::date`, donde `$now` es un `timestamptz` del `Clock`:
  - una sesión está **vencida** si `scheduled_date < hoy`;
  - es **la de hoy** si `scheduled_date = hoy`.
- **Instantes** (`activated_at`, `completed_at`, `closed_at`, `finished_at`, `set_logs.created_at`): `timestamptz` con el `now` del `Clock`, para que las pruebas controlen el tiempo (2.6).
- **Cambio de zona horaria:** las fechas planificadas no se recalculan [Confirmada]. Afecta solo a cuándo se considera vencida una sesión, que es el riesgo aceptado en 2.1.
- **Fecha local en el código:** se recomienda tratar `date` como texto `YYYY-MM-DD` en el dominio y no convertirlo a la hora local del servidor (ver riesgos).
- **PostgreSQL es la autoridad de las zonas horarias [Confirmada, QA-M11-001]:** la interpretación de las zonas IANA en las reglas de negocio (activación y calendario, sesión de hoy, restricciones de registro por fecha, cierre automático y sesiones evaluables que dependan de la fecha) se hace en PostgreSQL. JavaScript (`Intl`) solo valida que la zona existe y no toma decisiones de negocio con su propia conversión. Motivo: Node y PostgreSQL usan sus propias bases de datos de zonas, cuyas versiones pueden diferir, y el resultado depende del entorno:
  - en local, Node 24.13.0 (ICU 77.1, tzdata 2025b) y PostgreSQL 17.12 (tzdata 2026f del sistema) dan horas distintas en 7 zonas, como `America/Vancouver`;
  - en la CI del PR #20, con Node 24.22.3 (tzdata 2026e), solo difiere `America/Havana`.

  Ver `docs/qa-m11-001.md`. Se aplicará al implementar la Entrega 3.

#### Prevención de duplicados

| Qué se podría duplicar | Cómo se evita |
|------------------------|---------------|
| Dos calendarios por una doble activación | `ux_enrollments_one_active` (DP-07) y la activación en una sola transacción (2.2): o se insertan la inscripción y todas sus sesiones, o nada. |
| Dos sesiones con el mismo orden o la misma fecha en una inscripción | `UNIQUE (enrollment_id, sequence_index)` y `UNIQUE (enrollment_id, scheduled_date)`. |
| La misma serie registrada dos veces (doble toque o reenvío tras perder la conexión) | `UNIQUE (session_id, template_exercise_id, set_number)`. Un segundo `INSERT` con la misma terna falla con `23505` en lugar de crear una fila duplicada (ver la aclaración debajo de la tabla). |
| Dos plantillas para el mismo hueco, o dos prescripciones en la misma posición | `UNIQUE (program_id, slot)` y `UNIQUE (session_template_id, week_number, position)`. |
| Contenido del catálogo duplicado al repetir las *seeds* | `code` único en `programs` y `exercises`, y *upsert* por clave natural, limitado por la "Inmutabilidad del catálogo". |
| Dos cuentas con el mismo email | `email` normalizado y `UNIQUE`. |
| Doble cierre o doble finalización | No es una cuestión de unicidad: ambos filtran por `status = 'planned'` con la fila bloqueada (2.2), y el `CHECK` de estado e instantes impide combinaciones incoherentes. |

**Duplicados frente a idempotencia.** `UNIQUE (session_id, template_exercise_id, set_number)` **evita filas duplicadas** con la misma terna, pero **no hace idempotente la API**:
- un reenvío que llegue con otro `set_number`, por ejemplo calculado de nuevo en el cliente, crea una serie distinta y válida;
- un reenvío con la misma terna falla con `23505`, y la base de datos no distingue si es el mismo intento repetido o un intento distinto con otros valores de `reps` o `duration_seconds`;
- una edición (`UPDATE`) o un borrado (`DELETE`) repetidos no quedan cubiertos por la restricción.

La política de reintentos y las respuestas HTTP quedan para la **sección 4**. Por ejemplo: cómo identifica el cliente cada serie, qué código devuelve un conflicto de unicidad y si se usa una clave de idempotencia. El modelo solo aporta la restricción de unicidad como red de seguridad.

#### Reglas con validación transaccional

Estas reglas **no** se pueden garantizar solo con restricciones SQL. Las hace cumplir la aplicación, normalmente dentro de las transacciones de 2.2:

1. **Solo se escriben registros en una sesión `planned` cuya fecha es hoy** en la zona del usuario. Lo garantiza T-registro, con `FOR UPDATE` sobre la sesión y la comprobación hecha después de obtener el bloqueo. Una clave foránea no puede depender del estado de la fila padre.
2. **Los estados finales son inmutables:** `completed`, `partial` y `skipped` no admiten nuevas escrituras ni cambios de estado [Confirmada]. Un `CHECK` no puede comparar el valor anterior con el nuevo, así que lo hace cumplir el filtro `status = 'planned'` de todos los `UPDATE`, y opcionalmente el *trigger* de 2.2.
3. **`scheduled_date`, `sequence_index`, `week_number` y `session_template_id` no cambian después de la activación.** El repositorio no expone ninguna actualización de esas columnas; un *trigger* opcional lo reforzaría.
4. **Clasificar entre `partial` y `skipped`** según haya o no registros en el momento del cierre. Lo hace T-cierre, en una sentencia posterior al bloqueo (2.2). Un `CHECK` no puede consultar otra tabla.
5. **La inscripción pasa a `finished` cuando, y solo cuando, no le quedan sesiones `planned`** (RP6). Lo hacen T-finalizar y T-cierre con la inscripción bloqueada.
6. **El calendario es correcto:** exactamente `N × duration_weeks` sesiones, el hueco `sequence[i mod N]`, `week_number = floor(i / N) + 1`, fechas solo en los días elegidos y en orden creciente según `sequence_index`. Lo garantizan el `scheduler` (probado por unidad, CE2) y la inserción en una sola transacción.
7. **El programa tiene contenido completo para el N del usuario:** una plantilla para cada hueco de `WEEKLY_SEQUENCES[N]` y prescripciones para cada semana entre 1 y `duration_weeks`. Se comprueba al activar (`422`, 2.1) y al validar las *seeds*.
8. **Cada registro corresponde a la sesión en la que se escribe:** la prescripción (`template_exercise_id`) debe pertenecer a la plantilla y a la semana de esa sesión. Lo comprueba T-registro con la sesión bloqueada. Hacerlo con SQL exigiría copiar en `set_logs` la plantilla y la semana para formar otra clave foránea compuesta; no compensa en el MVP.
   - **Prueba de integración propuesta** (Vitest + Supertest + PostgreSQL de pruebas, aún no escrita ni ejecutada): sobre una sesión `planned` de hoy, intentar registrar una serie con un `template_exercise_id` que pertenece a **otra plantilla** del mismo programa y, en un segundo caso, a la **misma plantilla pero otra semana**. En ambos casos debe verificarse que:
     - la petición se rechaza (el código HTTP concreto se fijará en la sección 4);
     - no se inserta ninguna fila en `set_logs`;
     - el estado de la sesión no cambia.

     Como la medida coincide en los dos casos, la clave foránea compuesta no los detecta. Solo pasan si funciona la validación transaccional.
9. **La disponibilidad tiene días distintos** y la zona horaria es una zona IANA válida. Lo comprueba Zod en la entrada. Un `CHECK` no puede consultar `pg_timezone_names`, porque no es inmutable.
10. **No hay registros posteriores al cierre de su sesión** (`created_at` ≤ `closed_at`), invariante de 2.6. Es una consecuencia del protocolo de bloqueo y de usar el mismo `Clock`.
11. **Un solo programa activo** (DP-07): lo comprueba el servicio después de reconciliar, y el índice parcial lo garantiza ante la concurrencia.
12. **Finalizar exige al menos una serie** (DP-09): T-finalizar comprueba `EXISTS` en `set_logs` con la sesión bloqueada, así que no puede borrarse la última serie en paralelo. Un `CHECK` no puede consultar otra tabla. Como los estados finales son inmutables, toda sesión `completed` conserva al menos una serie.
13. **No se pueden cambiar los días con un programa activo** (DP-06): el cambio de días reconcilia, bloquea la fila de `users` y comprueba que no hay ninguna inscripción `active` antes de actualizar. T-activación bloquea la misma fila (2.2, "Carreras en la activación").

#### Verificación de los flujos de la sección 2

| Flujo (2.2) | Lecturas y escrituras | Qué lo soporta en el modelo |
|-------------|-----------------------|-----------------------------|
| **Activación** | Leer `users.timezone` y `available_weekdays`. Comprobar que no hay inscripción `active`. Leer las plantillas del programa por hueco y sus prescripciones por semana. Insertar `enrollments` y `N × semanas` filas de `scheduled_sessions` en `planned`. | `UNIQUE (program_id, slot)` para comprobar los huecos. Copias `weekdays` y `duration_weeks`. Claves foráneas compuestas de programa. `UNIQUE (enrollment_id, sequence_index)` y `(enrollment_id, scheduled_date)`. `ux_enrollments_one_active`, que convierte una carrera en `23505` → `409`. |
| **Registro (T-registro)** | `SELECT` de la sesión unida a `enrollments` por `user_id`, con `FOR UPDATE OF s`. Comprobar estado y fecha. `INSERT`, `UPDATE` o `DELETE` en `set_logs`. | La PK de la sesión y `enrollments.user_id` para autorizar. `UNIQUE (session_id, template_exercise_id, set_number)`. Claves foráneas compuestas de medida. Regla transaccional 8. |
| **Finalización (T-finalizar)** | Igual que el registro, más la comprobación de que hay al menos una serie (regla 12), `UPDATE status = 'completed', completed_at`, bloquear la inscripción y comprobar `NOT EXISTS` de sesiones `planned`. | El `CHECK` de estado e instantes. `ix_sessions_planned_due` como índice candidato para el `NOT EXISTS`, pendiente de verificar con `EXPLAIN ANALYZE`. El `CHECK` de `status` y `finished_at` en `enrollments`. |
| **Reconciliación (T-cierre)** | Candidatas `planned` vencidas del usuario, ordenadas por `id` y bloqueadas. `UPDATE` a `partial` o `skipped` con `closed_at`. Bloquear las inscripciones activas y marcar `finished` las que no tengan sesiones `planned`. | `ix_sessions_planned_due`, `ix_enrollments_user` o `ux_enrollments_one_active`, y el UNIQUE de `set_logs` para el `EXISTS`. `ix_sessions_planned_date` para la tarea opcional. |
| **Progreso** | Ver "Consultas de progreso". | Índices UNIQUE por inscripción y los índices de `set_logs` y `template_exercises`. |

**Consultas de progreso** (F8; ninguna guarda datos calculados):
- **Semana actual / total:** el `week_number` de la sesión de hoy o de la próxima `planned` (si no queda ninguna, la última), sobre `duration_weeks` de la inscripción.
- **Recuentos de `completed`, `partial` y `skipped` por separado:** `GROUP BY status` sobre las sesiones de la inscripción, cerradas según `closed_at` o `completed_at`. Una inscripción tiene como mucho `6 × duration_weeks` filas.
- **Adherencia** (DP-12, DP-13): `100 × (completed + 0,5 × partial) / (completed + partial + skipped)`, sobre las sesiones ya reconciliadas. Las `planned`, incluida la de hoy, no cuentan. Si el denominador es 0, el resultado es `null` ("sin datos"). No se guarda en ninguna columna.
- **Desempeño por ejercicio:** `set_logs` → `template_exercises` → `exercises`, con la fecha de `scheduled_sessions`, comparado con los valores prescritos.
- **Historial:** `ix_enrollments_user` para las inscripciones, más el calendario y los registros de cada una, incluidas las `finished`.
- **Hitos (F10, deseable):** se calcularían con las mismas consultas, sin tablas nuevas.

#### Decisiones del Product Owner que afectan al modelo

Todas están **[Confirmada]** (registro DP-01 a DP-17 en 1.2). **Ninguna exige cambiar el esquema** de 3.1 y 3.2; algunas añaden validaciones en las transacciones (reglas 12 y 13).

| Decisión | Impacto en el modelo | Aplicación |
|----------|----------------------|------------|
| Un solo programa activo (DP-07) | Índice único parcial y una sola "sesión de hoy". | `ux_enrollments_one_active`, ya en el esquema. |
| Primera sesión al día siguiente de la activación (DP-01) | Ninguno: es una regla del `scheduler`. | No hay ningún `CHECK` que relacione `scheduled_date` con `activated_at`. |
| Días bloqueados con un programa activo (DP-06) | Ninguno en el esquema. | Regla transaccional 13. La copia de `enrollments.weekdays` se mantiene. |
| Abandonar un programa: fuera del MVP (DP-14) | Ninguno. | `enrollments.status` sigue siendo `active` o `finished`. |
| Adherencia y peso de `partial` (DP-12, DP-13) | Ninguno: se calcula. | Sin columnas calculadas (ver "Consultas de progreso"). |
| 3 programas de 6 semanas (DP-02, DP-04) | Solo valores de las *seeds* (`duration_weeks = 6`). | El esquema admite cualquier duración positiva. |
| Repeticiones fijas (DP-05) | **Ninguno:** `template_exercises.target_reps` ya es un valor fijo, y no existen columnas de rango. | Se mantiene el `CHECK` de forma de medida: `target_reps` solo con `reps` y `target_seconds` solo con `time`. |
| Solo las series prescritas (DP-10) | Ninguno en SQL: `set_number ≤ target_sets` es una regla entre tablas. | La valida T-registro (`422`); ver la regla 8. |
| Segundos en los ejercicios por tiempo (DP-11) | `set_logs.duration_seconds`, ya en el esquema. | `CHECK` de forma de medida y FK compuesta `(template_exercise_id, measurement)`. |
| Finalizar exige al menos una serie (DP-09) | Ninguno en el esquema. | Regla transaccional 12. |
| Datos del "perfil deportivo" además de la disponibilidad | No hay más columnas. | No forma parte del registro DP: el MVP no modela más datos de perfil [Propuesta]. |
| Eliminar la cuenta | Política de borrado. | Fuera del MVP. `RESTRICT` en todas las claves foráneas. |

#### Riesgos de integridad y concurrencia

| Riesgo | Impacto | Mitigación propuesta |
|--------|---------|----------------------|
| Los `CHECK`, los índices parciales y algunas claves foráneas compuestas se añaden con SQL manual, fuera del esquema de Prisma | Una migración generada después podría eliminarlos o no reflejarlos, y la integridad dependería solo de la aplicación | Revisar cada migración generada y añadir un test de integración que compruebe que existen los objetos (por ejemplo, insertar dos inscripciones `active` y esperar `23505`). |
| Prisma convierte `date` en un `Date` de JavaScript a medianoche UTC | Si se convierte a la hora local del servidor, una sesión puede aparecer en el día anterior o en el siguiente | Tratar las fechas como `YYYY-MM-DD` en el dominio, probar con zonas extremas (2.6) y no usar conversiones a hora local. |
| La base de datos de zonas horarias de Node (ICU) y la de PostgreSQL pueden tener versiones distintas | Raras veces, "hoy" calculado en T-registro (aplicación) y en T-cierre (SQL) podría no coincidir | Calcular "hoy" en un solo sitio, el `Clock` de la aplicación, y pasarlo como parámetro a T-cierre en lugar de usar `AT TIME ZONE` en SQL. Se puede ajustar al implementar, porque el SQL de 2.2 es ilustrativo. |
| Cambiar en las *seeds* una prescripción que ya tiene registros | Cambian a posteriori los valores objetivo con los que se compara el desempeño histórico, y `RESTRICT` impide borrarla | Regla de "Inmutabilidad del catálogo": no modificar programas con inscripciones; cualquier cambio crea una nueva versión con otro `code`. En el MVP no hay ningún mecanismo automático que lo impida, así que depende de revisar las *seeds*. |
| Bloqueos implícitos de las claves foráneas (`FOR KEY SHARE`) | Una inserción en `set_logs` toma `FOR KEY SHARE` sobre la sesión, que la misma T-registro ya tiene bloqueada, y sobre su prescripción del catálogo, que nadie modifica en ejecución | Es compatible con el protocolo de 2.2. Para bloquear la inscripción bastaría `FOR NO KEY UPDATE`, que no entra en conflicto con `FOR KEY SHARE`. Debe verificarse con PostgreSQL real (C7, C8). |
| Disponibilidad con días repetidos | `cardinality` contaría días duplicados y el calendario sería incorrecto | Validar con Zod. Opcionalmente, una función SQL inmutable dentro del `CHECK`. |
| Un camino de código que escriba en `set_logs` o en `scheduled_sessions` sin el protocolo | Registros en sesiones cerradas o estados finales modificados | Concentrar esas escrituras en el repositorio de `sessions`. El *trigger* de refuerzo de 2.2 es opcional. Pruebas C1–C8 e invariantes de 2.6. |

---

## 4. Especificación de la API

> Si tu backend se comunica a través de API, describe los endpoints principales (máximo 3) en formato OpenAPI. Opcionalmente puedes añadir un ejemplo de petición y de respuesta para mayor claridad

> **Estado de esta sección:** describe el **contrato REST propuesto** para el MVP. Además del endpoint técnico `GET /api/health` (DEV-001), DEV-004 implementa los cuatro de autenticación (`register`, `login`, `me` y `logout`), fusionados con el PR #9; ningún otro endpoint de negocio existe todavía. Desde DEV-003 están implementadas las convenciones comunes: orden de los controles, CSRF, cuerpo y tipo de contenido, validación Zod, `404` en JSON y formato de errores con `requestId` (2.5, "Implementación en DEV-003"). Etiquetas, como en las secciones 2 y 3:
> - **[Confirmada]:** reglas de producto.
> - **[Propuesta]:** rutas, formatos y códigos HTTP. Es el valor por defecto de toda la sección.
> - **[Pendiente]:** necesita una decisión del Product Owner.
>
> Para cumplir la plantilla, los **tres endpoints principales** aparecen en formato OpenAPI al final de la sección. El resto del contrato se documenta en tablas y fichas.

#### Convenciones generales [Propuesta]

- **Base y formato:**
  - todas las rutas cuelgan de `/api` y usan el mismo origen que la SPA, sin CORS (2.5);
  - los cuerpos de petición y respuesta son `application/json` en UTF-8.
- **Nombres:** los campos JSON van en `camelCase` y corresponden uno a uno con las columnas de la sección 3 (`scheduled_date` → `scheduledDate`). Los campos **derivados** (calculados, sin columna propia) se marcan como tales en cada ficha. Ningún ejemplo usa atributos que no estén en el modelo, salvo esos derivados.
- **Tipos:**
  - identificadores: `uuid` en texto;
  - fechas de calendario: `"YYYY-MM-DD"`, la fecha local del usuario, sin hora;
  - instantes: ISO 8601 en UTC (`"2026-11-20T18:05:12.000Z"`);
  - días de la semana: enteros de 0 a 6, con 0 = domingo (3.1).
- **Autenticación:** todas las rutas requieren sesión salvo `POST /api/auth/register`, `POST /api/auth/login` y el endpoint técnico `GET /api/health`. Esta última excepción se aprobó en DEV-001 porque el endpoint no lee ni devuelve datos de usuario. El `userId` sale siempre del JWT (2.5).
- **Reconciliación previa** (2.2): antes de responder, ejecutan `reconcile(userId, now)` (T-cierre) en una transacción propia:
  - estas lecturas: `GET /api/enrollments`, `/api/enrollments/active`, `/api/enrollments/{id}`, `/api/enrollments/{id}/sessions`, `/api/sessions/today`, `/api/sessions/{id}`, `/api/enrollments/{id}/progress` y `/api/enrollments/{id}/progress/exercises`;
  - la activación (`POST /api/enrollments`);
  - el cambio de días (`PATCH /api/profile` con `availableWeekdays`), para que una inscripción ya vencida no bloquee el cambio sin motivo (DP-06).

  En los `GET` es una **escritura documentada**, no oculta. Se acepta como compromiso del MVP, con las restricciones de "Reconciliación en peticiones `GET`" (2.2). Los `GET` de autenticación, perfil y catálogo **no** escriben nada.
- **Paginación:** no la hay en el MVP. Una inscripción tiene como mucho `6 × duration_weeks` sesiones, y el historial de inscripciones de un usuario es corto.
- **Cabeceras de respuesta:**
  - `Cache-Control: no-store` en todas las respuestas con datos del usuario;
  - `X-Request-Id` para correlacionar con los *logs*. No se guarda en la base de datos.

#### Resumen de endpoints

| Grupo | Método y ruta | Propósito | Éxito |
|-------|---------------|-----------|-------|
| Autenticación | `POST /api/auth/register` | Crear cuenta e iniciar sesión | `201` |
| Autenticación | `POST /api/auth/login` | Iniciar sesión | `200` |
| Autenticación | `GET /api/auth/me` | Usuario de la sesión actual | `200` |
| Autenticación | `POST /api/auth/logout` | Cerrar sesión y revocar tokens | `204` |
| Perfil | `GET /api/profile` | Consultar disponibilidad y zona horaria | `200` |
| Perfil | `PATCH /api/profile` | Actualizar disponibilidad o zona horaria | `200` |
| Catálogo | `GET /api/programs` | Listar programas | `200` |
| Catálogo | `GET /api/programs/{programId}` | Detalle de un programa con sus plantillas | `200` |
| Catálogo | `GET /api/programs/{programId}/templates/{templateId}` | Plantilla con sus ejercicios prescritos | `200` |
| Inscripciones | `POST /api/enrollments` | Activar un programa y generar el calendario | `201` |
| Inscripciones | `GET /api/enrollments/active` | Inscripción activa, si existe | `200` |
| Inscripciones | `GET /api/enrollments` | Historial de inscripciones | `200` |
| Inscripciones | `GET /api/enrollments/{enrollmentId}` | Detalle de una inscripción | `200` |
| Sesiones | `GET /api/enrollments/{enrollmentId}/sessions` | Calendario de la inscripción | `200` |
| Sesiones | `GET /api/sessions/today` | Sesión de hoy y la próxima | `200` |
| Sesiones | `GET /api/sessions/{sessionId}` | Detalle de una sesión con prescripción y registros | `200` |
| Sesiones | `POST /api/sessions/{sessionId}/complete` | Finalizar explícitamente la sesión | `200` |
| Registros | `POST /api/sessions/{sessionId}/sets` | Registrar una serie realizada | `201` |
| Registros | `PATCH /api/sessions/{sessionId}/sets/{setId}` | Editar una serie | `200` |
| Registros | `DELETE /api/sessions/{sessionId}/sets/{setId}` | Borrar una serie | `204` |
| Progreso | `GET /api/enrollments/{enrollmentId}/progress` | Resumen: semana, recuentos por estado y adherencia | `200` |
| Progreso | `GET /api/enrollments/{enrollmentId}/progress/exercises` | Desempeño por ejercicio: prescrito frente a realizado | `200` |
| Técnico | `GET /api/health` | Comprobar que el backend responde y que PostgreSQL es accesible. Público, sin datos de usuario (DEV-001) | `200` |

No hay rutas de escritura del catálogo ni de administración (2.5). Tampoco hay rutas para reabrir, reprogramar o cambiar el estado de sesiones cerradas, porque están fuera del alcance del MVP (1.2).

#### Autenticación, cookies y CSRF [Propuesta, según 2.5]

**Cookie de sesión**

| Entorno | Cookie | Atributos |
|---------|--------|-----------|
| Producción | `__Host-session=<JWT>` | `HttpOnly; Secure; SameSite=Lax; Path=/`, sin `Domain`. `Max-Age=604800`, 7 días absolutos, sin renovación automática (**DP-15, confirmada**). Al caducar, hay que volver a iniciar sesión. |
| Desarrollo y E2E local (`http://localhost`, a través del *proxy* de Vite) | `session=<JWT>` | `HttpOnly; SameSite=Lax; Path=/`, sin `Secure` ni el prefijo `__Host-`, porque el prefijo exige `Secure` y no todos los navegadores aceptan cookies `Secure` en `http://localhost`; WebKit es uno de ellos. |
| E2E similar a producción (*build* servido por Express sobre HTTPS local o en el entorno desplegado) | `__Host-session=<JWT>` | Los mismos que en producción. |

- El nombre y los atributos se fijan en la configuración (`NODE_ENV`, `APP_ORIGIN`). La cookie relajada solo se permite con `NODE_ENV=development` o `test`. Con cualquier otro valor, el servidor **se niega a iniciar** si la cookie no es `__Host-session` con `Secure` o si `APP_ORIGIN` no es `https`.
- Al iniciar sesión, la cookie se envía con `Set-Cookie`. Al cerrarla, se envía la misma cookie vacía con `Max-Age=0`.
- El JWT contiene `sub`, `ver`, `iat` y `exp` y se firma con HS256. Se rechazan otros algoritmos, incluido `none`. En cada petición se compara `ver` con `users.token_version` (2.5).
- La API **nunca** devuelve el JWT en el cuerpo de una respuesta.

**Orden de los controles en cada petición** (los primeros responden antes):
1. `helmet` y `X-Request-Id`.
2. **CSRF** en **todas** las peticiones `POST`, `PUT`, `PATCH` y `DELETE` bajo `/api`, tengan cuerpo o no, **incluidos `register`, `login` y `logout`**:
   - si llega `Origin`, debe ser exactamente `APP_ORIGIN`; si no coincide, o vale `null` → `403`;
   - sin `Origin`: si llega `Sec-Fetch-Site`, debe valer `same-origin`; si no llega, el origen de `Referer` debe coincidir con `APP_ORIGIN`; sin ninguna de las dos cabeceras → `403`;
   - `X-CSRF-Protection: 1` es obligatoria; si falta → `403`.

   Los clientes que no son navegadores (curl, Supertest) envían `Origin` explícitamente. La comprobación CSRF **no depende del cuerpo**, así que protege igual las operaciones sin cuerpo.
3. **Cuerpo y tipo de contenido:**
   - **Operaciones con cuerpo** (`register`, `login`, `PATCH /api/profile`, `POST /api/enrollments` y `POST`/`PATCH` de series): `Content-Type: application/json` obligatorio; si no → `415`.
   - **Operaciones sin cuerpo** (`POST /api/auth/logout`, `POST /api/sessions/{id}/complete` y `DELETE /api/sessions/{id}/sets/{setId}`): **no** se exige `Content-Type`. Si llega un cuerpo no vacío → `400 VALIDATION_ERROR`, sea cual sea su tipo.

   Así no hace falta enviar un `{}` artificial, y la protección sigue siendo la del paso 2: una página de otro sitio puede enviar un `POST` sin cuerpo con un formulario, pero sin `X-CSRF-Protection` y con un `Origin` ajeno o `null`.
4. **Límite de peticiones** (`express-rate-limit`) en `register` y `login`: si se supera → `429` con `Retry-After`. Umbrales de DEV-004: `login` 10 peticiones cada 15 minutos y `register` 5 cada hora, por IP (2.5, "Implementación en DEV-004").
5. **Autenticación:** sin cookie, JWT inválido, caducado, con otro algoritmo o con `ver` antiguo → `401`.
6. **Validación** con Zod de parámetros, *query* y cuerpo → `400`.
7. **Servicio:** reglas de negocio y transacciones (`404`, `409`, `422`, `503`).

Las peticiones `GET` no pasan por CSRF. Su única escritura es la reconciliación documentada en las convenciones, que es idempotente y no depende de ningún dato de la petición (2.2 y 2.5).

**Diferencias entre desarrollo y producción que deben cubrir las pruebas E2E [Propuesta]**

| Aspecto | Desarrollo (*proxy* de Vite) | Producción y E2E similar a producción | Prueba que lo cubre |
|---------|------------------------------|----------------------------------------|---------------------|
| Cookie | `session`, sin `Secure` | `__Host-session`, con `Secure` | E2E similar a producción: iniciar sesión, recargar la página y comprobar que se conserva la sesión. API-10 comprueba los atributos |
| Esquema y `APP_ORIGIN` | `http://localhost:<puerto>` | `https://…` | E2E similar a producción: `Origin` correcto aceptado y uno ajeno rechazado (API-02) |
| Origen de la SPA | Servidor de Vite, con `/api` redirigido al backend | Express sirve el *build* y `/api` | E2E similar a producción sobre el *build* |
| `helmet`: HSTS y CSP | La CSP puede relajarse por la recarga en caliente de Vite | HSTS y `default-src 'self'` | E2E similar a producción: sin errores de CSP en la consola del navegador |
| `trust proxy` y límite de peticiones por IP | Sin *proxy* inverso | Detrás del *proxy* de la plataforma PaaS | Comprobación manual en el entorno desplegado, que E2E local no reproduce |
| Reloj configurable | Disponible solo con `NODE_ENV=test` | No disponible | Las pruebas que dependen de la medianoche solo se ejecutan en el perfil de desarrollo o pruebas |

Los dos perfiles se complementan: el de desarrollo cubre los flujos y el control del tiempo, y el similar a producción cubre la cookie, HTTPS y las cabeceras.

**Autorización por propietario**
- Toda consulta sobre inscripciones, sesiones, registros y progreso filtra por `enrollments.user_id = userId` del JWT.
- Un recurso de otro usuario responde **igual** que uno inexistente: `404`, `NOT_FOUND`, mismo mensaje y mismo formato.
- Un `setId` que no pertenece al `sessionId` de la ruta también responde `404`.
- No hay roles. El catálogo es legible por cualquier usuario autenticado.

**Respuestas que no revelan información**
- `login`: el mismo `401 INVALID_CREDENTIALS` si el email no existe o la contraseña es incorrecta. Se calcula un *hash* de relleno cuando el usuario no existe, para que el tiempo de respuesta no lo delate.
- Ningún mensaje de error incluye datos de otros usuarios, identificadores internos que no sean del propio usuario, SQL ni trazas. En producción, un `500` solo devuelve `INTERNAL_ERROR` y el `requestId`.
- `register` con un email ya registrado responde `409 EMAIL_ALREADY_REGISTERED`, lo que **revela que la cuenta existe**. Es un riesgo aceptado provisionalmente (ver riesgos): evitarlo exigiría verificar el email, y eso está fuera del MVP.

**Validación de entradas** (Zod, en modo estricto: los campos desconocidos → `400`):
- Email con formato válido, normalizado con `trim` y minúsculas antes de buscarlo o guardarlo, tal como lo exige el `CHECK` de 3.2.
- Contraseña de 12 a 128 caracteres, sin reglas de composición ni recortes (DEV-004, D2). En `login` solo se aplica el máximo.
- `timezone`: debe ser una zona IANA aceptada por `Intl.DateTimeFormat`, incluida `UTC`. Se rechazan los desfases como `+01:00` o `-05:00`, que no son zonas IANA y que PostgreSQL interpretaría con el signo invertido (DEV-004, D7).
- `availableWeekdays`: de 2 a 6 enteros **distintos** entre 0 y 6.
- Identificadores de ruta: formato `uuid`; si no lo tienen → `400`.
- `setNumber`, `reps` y `durationSeconds`: enteros dentro del rango de `smallint`, con los mínimos de 3.2.
- Tamaño máximo del cuerpo JSON: unos pocos KB, con el valor exacto al implementar. Si se supera → `413`.

#### Formato de errores [Propuesta]

Todas las respuestas de error usan la misma estructura:

```json
{
  "error": {
    "code": "SESSION_NOT_OPEN",
    "message": "La sesión ya está cerrada y no admite cambios.",
    "details": {},
    "requestId": "b3f1c2d4-6a7e-4f0b-9c1d-2e3f4a5b6c7d"
  }
}
```

- `code` es estable y está pensado para la SPA. `message` es para personas y puede cambiar.
- **Idioma de los mensajes [Propuesta]:**
  - `message` es un texto **técnico**, para desarrollo y *logs*, y **la interfaz no lo muestra**. La SPA traduce cada error a partir de `code`, con las claves `errors.<CODE>` (DEV-038, `docs/design-system.md` sección 8). Por eso los ejemplos de `message` de esta sección pueden estar en español sin afectar a la interfaz, que es solo en inglés;
  - el contrato de la API **no se localiza**: rutas, campos JSON, estados, `code` del catálogo y códigos de error son iguales en cualquier idioma, y la API no usa `Accept-Language` en el MVP;
  - si se decide que los mensajes técnicos también se escriban en inglés, es un cambio de redacción y no del contrato.
- `details` es opcional. En los errores de validación contiene `fields`, por ejemplo `[{ "path": "availableWeekdays", "message": "Deben ser días distintos" }]`.

**Matriz de códigos HTTP**

| HTTP | Significado en esta API | Códigos de error |
|------|-------------------------|------------------|
| `400` | Petición mal formada: JSON inválido, tipos, rangos, campos desconocidos o que faltan, `uuid` mal formado | `MALFORMED_JSON`, `VALIDATION_ERROR` |
| `401` | No autenticado: falta la cookie o el JWT no es válido, está caducado o revocado. También credenciales incorrectas | `UNAUTHENTICATED`, `INVALID_CREDENTIALS` |
| `403` | Operación prohibida: comprobación CSRF fallida (`Origin`, `Sec-Fetch-Site`, `Referer` o `X-CSRF-Protection`). No se usa para recursos de otros usuarios | `CSRF_REJECTED` |
| `404` | Recurso inexistente **o** no visible para el usuario, o ruta desconocida | `NOT_FOUND` |
| `409` | Conflicto con el **estado actual** del recurso o con una restricción de unicidad | `EMAIL_ALREADY_REGISTERED`, `ACTIVE_ENROLLMENT_EXISTS`, `SESSION_NOT_OPEN`, `SESSION_NOT_TODAY`, `SET_ALREADY_EXISTS`, `NO_SETS_LOGGED` (DP-09), `AVAILABILITY_LOCKED` (DP-06) |
| `413` | Cuerpo demasiado grande | `PAYLOAD_TOO_LARGE` |
| `415` | El tipo de contenido no es `application/json` | `UNSUPPORTED_MEDIA_TYPE` |
| `422` | Petición bien formada pero **incompatible con las reglas de negocio** o con los datos a los que hace referencia | `PROFILE_INCOMPLETE`, `PROGRAM_NOT_FOUND`, `PROGRAM_INCOMPATIBLE`, `PRESCRIPTION_MISMATCH`, `MEASUREMENT_MISMATCH`, `SET_NUMBER_OUT_OF_RANGE` |
| `429` | Límite de peticiones superado, con `Retry-After` | `RATE_LIMITED` |
| `500` | Error no controlado, sin detalles en producción | `INTERNAL_ERROR` |
| `503` | Bloqueo no resuelto tras el reintento acotado (`40P01`/`55P03`, 2.2). La transacción se anuló y no se guardó nada. En `GET /api/health`, PostgreSQL no es accesible | `TEMPORARILY_UNAVAILABLE` |

**Criterio entre `409` y `422`:**
- `409` cuando el problema es el estado actual del recurso al que se dirige la petición: la sesión ya está cerrada o no es de hoy, ya hay un programa activo, la serie ya existe. Repetir la petición más tarde podría tener otro resultado. Es el criterio de 2.2 para "no `planned`" o "fecha distinta de hoy".
- `422` cuando el contenido de la petición no encaja con las reglas o con los datos que referencia: una prescripción de otra plantilla, un programa sin plantillas para el N del usuario, un perfil sin disponibilidad. Repetir la misma petición dará el mismo error mientras no cambien esos datos.
- Una referencia del **cuerpo** que no existe (`programId`, `templateExerciseId`) responde `422`. `404` se reserva para los recursos de la **ruta**.

#### Técnico

**`GET /api/health`** [Implementado en DEV-001]
- **Propósito:** comprobación técnica de integración, no funcionalidad de negocio. Lo usan la vista de diagnóstico y el *smoke* E2E.
- **Autenticación:** no requiere (excepción documentada en las convenciones generales). No pasa por CSRF porque es un `GET` sin efectos.
- **Comportamiento:** ejecuta `SELECT 1` con un tiempo máximo de 2 s. Responde con `Cache-Control: no-store`.
- **Respuesta `200`:** `{ "status": "ok", "database": "up" }`.
- **Respuesta `503`:** `{ "error": { "code": "TEMPORARILY_UNAVAILABLE", "message": "Database is unavailable.", "details": { "database": "down" }, "requestId": "<uuid>" } }`. No incluye la causa interna ni la cadena de conexión, que solo van al *log*.
- **Desde DEV-003:** todas sus respuestas llevan `X-Request-Id` y las cabeceras de `helmet`, y el `503` incluye `requestId` con el mismo valor.

#### Autenticación

> **Implementado en DEV-004** (los cuatro endpoints de este apartado), fusionado en `main` con el PR #9. Detalle en 2.5, "Implementación en DEV-004".

**`POST /api/auth/register`**
- **Propósito:** crear una cuenta (F1) e iniciar sesión en la misma respuesta.
- **Autenticación:** no requiere. Sí pasa por CSRF y por el límite de peticiones.
- **Cuerpo:** `{ "email": "ana@example.com", "password": "********", "timezone": "Europe/Madrid" }`. La SPA envía `timezone` a partir de `Intl.DateTimeFormat().resolvedOptions().timeZone`, porque `users.timezone` es NOT NULL (3.2).
- **Respuesta `201`:** `Set-Cookie` y `{ "user": { "id": "…", "email": "ana@example.com", "timezone": "Europe/Madrid", "availableWeekdays": null } }`.
- **Errores:** `400`, `403`, `409 EMAIL_ALREADY_REGISTERED`, `415`, `429`.
- **Reglas:** se guarda el *hash* de la contraseña, nunca la contraseña, y nunca se escribe en *logs*. `availableWeekdays` empieza en `null` hasta que se configura (flujo principal, paso 2).

**`POST /api/auth/login`**
- **Propósito:** iniciar sesión.
- **Cuerpo:** `{ "email": "…", "password": "…" }`.
- **Respuesta `200`:** `Set-Cookie` y `{ "user": { … } }`, con la misma forma que en el registro.
- **Errores:** `400`, `401 INVALID_CREDENTIALS` (mensaje genérico), `403`, `415`, `429`.

**`GET /api/auth/me`**
- **Propósito:** saber si hay sesión y quién es el usuario, al cargar la SPA.
- **Respuesta `200`:** `{ "user": { "id", "email", "timezone", "availableWeekdays" } }`.
- **Errores:** `401`.

**`POST /api/auth/logout`**
- **Propósito:** cerrar sesión.
- **Cuerpo:** ninguno. No necesita `Content-Type` (operación sin cuerpo). Sí exige la comprobación CSRF completa: `Origin` y `X-CSRF-Protection`.
- **Respuesta `204`:** incrementa `users.token_version` y borra la cookie con `Max-Age=0`. Cierra la sesión en todos los dispositivos (2.5).
- **Errores:**
  - `403` si falla la comprobación CSRF: un *logout CSRF* desde otro sitio no tiene efecto;
  - `400` si llega un cuerpo no vacío.

  Sin sesión válida responde también `204` y borra la cookie, así que es idempotente.

#### Perfil

**`GET /api/profile`**
- **Respuesta `200`:** `{ "timezone": "Europe/Madrid", "availableWeekdays": [1, 3, 5] }`.
- **Errores:** `401`.

**`PATCH /api/profile`**
- **Propósito:** configurar o cambiar los días fijos (F2) o la zona horaria.
- **Cuerpo:** al menos uno de estos campos: `{ "availableWeekdays": [1, 3, 5] }` o `{ "timezone": "America/Bogota" }`.
- **Respuesta `200`:** el perfil completo, con la misma forma que en `GET`.
- **Errores:** `400` (días repetidos, menos de 2 o más de 6, fuera de 0–6, zona no válida, cuerpo vacío), `401`, `403`, `409 AVAILABILITY_LOCKED`, `415`, `503`.
- **Reglas:**
  - **No se pueden cambiar los días mientras haya un programa activo** [Confirmada, DP-06]. Si el cuerpo incluye `availableWeekdays`:
    - el servidor reconcilia primero;
    - después, con la fila de `users` bloqueada, comprueba que no haya ninguna inscripción `active`;
    - si la hay, responde `409 AVAILABILITY_LOCKED` y no cambia nada, ni siquiera la zona horaria que llegue en la misma petición.

    La restricción la aplica el backend: desactivar el control en la interfaz no basta.
  - **Cambiar la zona horaria se permite**, también con un programa activo, y no recalcula fechas. Solo cambia cuándo vence una sesión (riesgo aceptado en 2.1). DP-06 no la bloquea; ver la cuestión independiente en 1.2.
  - La SPA desactiva el selector de días mientras hay un programa activo, explica por qué y avisa del efecto de cambiar la zona.

#### Catálogo

Lectura para cualquier usuario autenticado. No requiere reconciliación.

**`GET /api/programs`**
- **Respuesta `200`:**

  ```json
  {
    "programs": [
      {
        "id": "0b6a3c1e-2f4d-4e5a-9b7c-1d2e3f4a5b6c",
        "code": "upper-body-8w",
        "name": "Fuerza tren superior",
        "description": "Programa ilustrativo: el contenido real está pendiente.",
        "level": "intermedio",
        "goal": "Progresar en empujes y tracciones",
        "durationWeeks": 6,
        "slots": ["PUSH_A", "PULL_A", "PUSH_PULL_A", "PUSH_B", "PULL_B"]
      }
    ]
  }
  ```

  `slots` es **derivado**: los huecos que tienen plantilla (`session_templates.slot`). Sirve para que la SPA muestre con qué números de días es compatible el programa. Todos los valores son ilustrativos: el número de programas está confirmado (3, DP-02), pero su contenido sigue por definir (1.2).
- **Errores:** `401`.

**`GET /api/programs/{programId}`**
- **Respuesta `200`:** los campos del programa más:
  - `templates`: `[{ "id", "slot", "name", "description" }]`;
  - `weeklySequence` (**derivado**): la secuencia de huecos de `WEEKLY_SEQUENCES[N]` para el N del perfil del usuario, por ejemplo `["PUSH_A", "PULL_A", "PUSH_PULL_A"]`, o `null` si aún no ha configurado su disponibilidad (flujo principal, paso 3);
  - `compatible` (**derivado**): `true` si hay una plantilla para cada hueco de esa secuencia.
- **Errores:** `400` (`uuid` mal formado), `401`, `404`.

**`GET /api/programs/{programId}/templates/{templateId}`**
- **Parámetros de *query*:** `week` (opcional, entero ≥ 1). Sin `week` se devuelven todas las semanas.
- **Respuesta `200`:**

  ```json
  {
    "template": { "id": "5c1d…", "slot": "PUSH_A", "name": "Push A", "description": null },
    "prescriptions": [
      {
        "id": "9e8d7c6b-5a49-4382-a1b0-c9d8e7f6a5b4",
        "weekNumber": 1,
        "position": 1,
        "exercise": { "id": "…", "code": "pike-push-up", "name": "Pike push-up", "description": null, "measurement": "reps" },
        "measurement": "reps",
        "targetSets": 3,
        "targetReps": 8,
        "targetSeconds": null,
        "restSeconds": 120
      }
    ]
  }
  ```

- **Errores:** `400` (`week` no válido), `401`, `404` (el programa no existe, o la plantilla no existe o pertenece a otro programa).

#### Inscripciones

**`POST /api/enrollments`** (ver también OpenAPI)
- **Propósito:** activar un programa y generar su calendario materializado (F4, flujo 1 de 2.2).
- **Cuerpo:** `{ "programId": "0b6a3c1e-…" }`.
- **Pasos:**
  1. `reconcile(userId, now)`, en su propia transacción y **antes** de comprobar si hay un programa activo. Una inscripción cuya última sesión ya venció pasa así a `finished`. No garantiza que la anterior termine: si le quedan sesiones `planned` de hoy o futuras, sigue `active` y la respuesta es `409`.
  2. Comprobar el perfil, que no haya otra inscripción activa y que el programa sea compatible. Es una lectura sin bloqueo.
  3. `scheduler.generate(...)`.
  4. Una sola transacción (T-activación): la inscripción y sus `N × semanas` sesiones en `planned`. El índice único parcial es lo que garantiza que no haya dos activas ("Carreras en la activación", 2.2).
- **Respuesta `201`:** `Location: /api/enrollments/{id}` y

  ```json
  {
    "enrollment": {
      "id": "6f1c2d3e-4b5a-4c7d-8e9f-0a1b2c3d4e5f",
      "programId": "0b6a3c1e-2f4d-4e5a-9b7c-1d2e3f4a5b6c",
      "status": "active",
      "weekdays": [1, 3, 5],
      "durationWeeks": 6,
      "activatedAt": "2026-11-18T19:42:10.000Z",
      "finishedAt": null,
      "startDate": "2026-11-20",
      "endDate": "2026-12-30",
      "sessionCount": 18
    }
  }
  ```

  En el ejemplo, la activación es un miércoles y el calendario empieza el viernes 20, el siguiente día elegido. Si la activación fuera un lunes, día elegido, también quedaría excluido y el programa empezaría el miércoles (DP-01). Con 3 días y 6 semanas hay 18 sesiones (DP-04). `startDate`, `endDate` y `sessionCount` son **derivados**: se obtienen de la primera y la última sesión y del total.
- **Errores:**
  - `400`;
  - `401`;
  - `403`;
  - `409 ACTIVE_ENROLLMENT_EXISTS`: ya hay una activa, también si el índice parcial devuelve `23505` en una carrera. Puede deberse a una carrera momentánea con T-finalizar o T-cierre, así que el cliente vuelve a consultar antes de reintentar (ver "Reintentos e idempotencia");
  - `415`;
  - `422 PROFILE_INCOMPLETE`: sin `availableWeekdays`;
  - `422 PROGRAM_NOT_FOUND`;
  - `422 PROGRAM_INCOMPATIBLE`: falta la plantilla de algún hueco o la prescripción de alguna semana;
  - `503`.
- **Reglas:**
  - **Una sola inscripción activa por usuario** [Confirmada, DP-07], garantizada por el índice único parcial.
  - **El día de activación queda excluido** aunque sea un día elegido: la primera sesión es el siguiente día elegido posterior, según la zona del perfil [Confirmada, DP-01].
  - No hay forma de abandonar un programa (2.1).

**`GET /api/enrollments/active`**
- **Respuesta `200`:** `{ "enrollment": { … } }`, con la misma forma que en `201`, o `{ "enrollment": null }` si no hay ninguna activa. No tener programa activo es un estado normal y no un error, así que no se responde `404`.
- **Errores:** `401`, `503`.

**`GET /api/enrollments`**
- **Respuesta `200`:** `{ "enrollments": [ … ] }`, ordenadas por `activatedAt` de más reciente a más antigua, incluidas las `finished`. Cada una incluye `program: { "id", "code", "name" }`.
- **Errores:** `401`, `503`.

**`GET /api/enrollments/{enrollmentId}`**
- **Respuesta `200`:** la inscripción con `program`.
- **Errores:** `400`, `401`, `404` (no existe o es de otro usuario), `503`.

#### Sesiones

**Forma de una sesión.** El resumen se usa en el calendario; el detalle, en la sesión de hoy y en `GET /api/sessions/{id}`:

```json
{
  "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  "enrollmentId": "6f1c2d3e-4b5a-4c7d-8e9f-0a1b2c3d4e5f",
  "sequenceIndex": 0,
  "weekNumber": 1,
  "scheduledDate": "2026-11-20",
  "status": "planned",
  "completedAt": null,
  "closedAt": null,
  "template": { "id": "5c1d…", "slot": "PUSH_A", "name": "Push A" },
  "canLog": true,
  "prescriptions": [ { "id": "9e8d…", "position": 1, "exercise": { "…": "…" }, "measurement": "reps", "targetSets": 3, "targetReps": 8, "targetSeconds": null, "restSeconds": 120 } ],
  "sets": [ { "id": "c7d8…", "templateExerciseId": "9e8d…", "measurement": "reps", "setNumber": 1, "reps": 8, "durationSeconds": null, "createdAt": "2026-11-20T18:05:12.000Z", "updatedAt": "2026-11-20T18:05:12.000Z" } ]
}
```

- `canLog` es **derivado**: `true` si `status = 'planned'` y `scheduledDate` es hoy en la zona del usuario. Sirve para que la SPA desactive acciones; la API lo vuelve a comprobar en cada escritura.
- `prescriptions` son las de la plantilla **para la semana de la sesión** (`week_number`). `prescriptions` y `sets` solo aparecen en el detalle.

**`GET /api/enrollments/{enrollmentId}/sessions`**
- **Propósito:** el calendario (F5).
- **Parámetros de *query*:** `from` y `to` (fechas opcionales, con `from` ≤ `to`) y `status` (opcional: `planned`, `completed`, `partial` o `skipped`).
- **Respuesta `200`:** `{ "sessions": [ resumen… ] }`, ordenadas por `sequenceIndex`.
- **Errores:** `400`, `401`, `404`, `503`.

**`GET /api/sessions/today`**
- **Propósito:** la sesión de hoy o la próxima (F5).
- **Respuesta `200`:**
  - `today` (**derivado**): fecha local del usuario;
  - `timezone`;
  - `session`: detalle de la sesión con `scheduledDate = today` en la inscripción activa, o `null`. Puede estar ya `completed`, en cuyo caso `canLog` es `false`;
  - `nextSession`: resumen de la siguiente sesión `planned` posterior a hoy, o `null`.

  Sin inscripción activa, `session` y `nextSession` valen `null`.
- **Errores:** `401`, `503`.

**`GET /api/sessions/{sessionId}`**
- **Respuesta `200`:** el detalle de la sesión.
- **Errores:** `400`, `401`, `404`, `503`.

**`POST /api/sessions/{sessionId}/complete`** (ver también OpenAPI)
- **Propósito:** finalización explícita (F6). Es **la única forma** de llegar a `completed` [Confirmada].
- **Cuerpo:** ninguno. No necesita `Content-Type` (operación sin cuerpo; un cuerpo no vacío → `400`). Sí pasa por la comprobación CSRF completa.
- **Transacción:** T-finalizar (2.2), con la sesión bloqueada y `now` tomado después del bloqueo. El orden coincide con el paso 3 de T-finalizar en 2.2.
- **Orden de comprobación:**
  1. la sesión no existe o es de otro usuario → `404`. La autorización va siempre primero;
  2. ya está `completed` → `200` con la sesión sin cambios, **aunque su fecha ya haya pasado**. No escribe nada, es idempotente y `completedAt` no cambia;
  3. está `partial` o `skipped` → `409 SESSION_NOT_OPEN`;
  4. está `planned` pero su fecha no es hoy → `409 SESSION_NOT_TODAY`;
  5. está `planned`, es de hoy, pero no tiene ninguna serie registrada → `409 NO_SETS_LOGGED` (DP-09);
  6. si no, `planned → completed`.

  Si con ello no quedan sesiones `planned`, la inscripción pasa a `finished`.
- **Respuesta `200`:** `{ "session": { …detalle… }, "enrollmentStatus": "active" }`. `enrollmentStatus` vale `finished` si era la última sesión.
- **Errores:** `400`, `401`, `403`, `404`, `409`, `503`.
- **Reglas:** hace falta **al menos una serie registrada**, aunque no todas las prescritas [Confirmada, DP-09]. El botón "Finish" de la SPA está desactivado hasta entonces, pero la regla la aplica el backend.

#### Registros de series

Las tres operaciones siguen **T-registro** (2.2):
- bloquean la sesión con `FOR UPDATE`;
- toman `now` después del bloqueo;
- exigen que la sesión sea `planned` y de hoy en la zona del usuario.

**Nunca cambian el estado de la sesión** [Confirmada]. Los estados finales no admiten escrituras [Confirmada].

**Orden de comprobación común:**
1. `404`: la sesión, o la serie en `PATCH` y `DELETE`, no existe, es de otro usuario o la serie no pertenece a esa sesión.
2. `409 SESSION_NOT_OPEN`: la sesión es `completed`, `partial` o `skipped`.
3. `409 SESSION_NOT_TODAY`: la sesión es `planned` pero su fecha no es hoy. Pasa con las sesiones futuras y con las vencidas que aún no se han reconciliado (C4c en 2.6).
4. Reglas del contenido (`422`), solo en `POST`.

**`POST /api/sessions/{sessionId}/sets`** (ver también OpenAPI)
- **Cuerpo:** `{ "templateExerciseId": "9e8d…", "setNumber": 1, "reps": 8 }`, o con `"durationSeconds": 30` en lugar de `reps`. Debe llegar exactamente uno de los dos (`400` si llegan los dos o ninguno).
- **Reglas de contenido (`422`):**
  - `PRESCRIPTION_MISMATCH`: `templateExerciseId` no existe, o no pertenece a la plantilla **y** a la semana de la sesión (regla transaccional 8 de 3.2).
  - `MEASUREMENT_MISMATCH`: se envía `reps` para un ejercicio medido en tiempo, o al revés.
  - `SET_NUMBER_OUT_OF_RANGE`: `setNumber` es mayor que `targetSets`. **Solo se admiten las series prescritas** [Confirmada, DP-10]. El backend lo aplica aunque la interfaz ya limite las filas.
- **Unicidad:** si ya existe una serie con la misma `(session, templateExercise, setNumber)` → `409 SET_ALREADY_EXISTS`, con la serie guardada en `details.existingSet`. Esa serie es del propio usuario, así que no se revela información ajena.
- **Respuesta `201`:** `Location` y `{ "set": { … } }`.
- **Errores:** `400`, `401`, `403`, `404`, `409`, `415`, `422`, `503`.
- **Nota:** en los ejercicios `time` se registran los **segundos** hechos (`durationSeconds`), y en los `reps`, el número de repeticiones. Las unidades nunca se convierten ni se mezclan [Confirmada, DP-11].

**`PATCH /api/sessions/{sessionId}/sets/{setId}`**
- **Cuerpo:** `{ "reps": 7 }` o `{ "durationSeconds": 25 }`, según la forma de medida de la serie. `templateExerciseId`, `setNumber` y `measurement` no se pueden cambiar (`400` si se envían).
- **Respuesta `200`:** `{ "set": { … } }`, con `updatedAt` actualizado.
- **Errores:** `400`, `401`, `403`, `404`, `409`, `415`, `422 MEASUREMENT_MISMATCH`, `503`.

**`DELETE /api/sessions/{sessionId}/sets/{setId}`**
- **Respuesta `204`.** Es un borrado físico (3.2). Si se borran todos los registros antes de medianoche, la sesión se cerrará como `skipped` (2.2).
- **Errores:** `400`, `401`, `403`, `404` (también si la serie ya se había borrado), `409`, `503`.

#### Progreso

**`GET /api/enrollments/{enrollmentId}/progress`**
- **Propósito:** el panel de progreso (F8). Todos los valores son **derivados**; no hay columnas de progreso (3.2).
- **Respuesta `200`:**

  ```json
  {
    "enrollmentId": "6f1c2d3e-4b5a-4c7d-8e9f-0a1b2c3d4e5f",
    "status": "active",
    "currentWeek": 3,
    "totalWeeks": 6,
    "counts": { "planned": 11, "completed": 5, "partial": 1, "skipped": 1, "total": 18 },
    "adherence": 78.6
  }
  ```

  - `counts` muestra `completed`, `partial` y `skipped` **por separado** [Confirmada, CE4 y F8].
  - `currentWeek`: el `weekNumber` de la sesión de hoy o de la próxima `planned`; si no queda ninguna, la última.
  - `adherence`: porcentaje de 0 a 100 calculado como `100 × (completed + 0,5 × partial) / (completed + partial + skipped)` [Confirmada, DP-12 y DP-13], sobre los estados reconciliados. Las `planned`, incluida la de hoy, no cuentan. Vale `null` si no hay sesiones evaluables, nunca 0 ni una división entre cero.
    - En el ejemplo: 100 × (5 + 0,5) / 7 = 78,57.
    - El redondeo a un decimal es una [Propuesta] técnica.
    - No es el porcentaje de series hechas ni una medida del desempeño.
- **Errores:** `400`, `401`, `404`, `503`.

**`GET /api/enrollments/{enrollmentId}/progress/exercises`**
- **Parámetros de *query*:** `exerciseId` (opcional).
- **Respuesta `200`:** prescrito frente a realizado (F9):

  ```json
  {
    "exercises": [
      {
        "exercise": { "id": "…", "code": "pike-push-up", "name": "Pike push-up", "measurement": "reps" },
        "sessions": [
          {
            "sessionId": "a1b2…",
            "scheduledDate": "2026-11-20",
            "weekNumber": 1,
            "status": "completed",
            "prescribed": { "targetSets": 3, "targetReps": 8, "targetSeconds": null },
            "performed": [ { "setNumber": 1, "reps": 8, "durationSeconds": null }, { "setNumber": 2, "reps": 7, "durationSeconds": null } ]
          }
        ]
      }
    ]
  }
  ```

  Incluye las sesiones `partial` con sus registros. Las `skipped` y `planned` no tienen nada realizado y no aparecen.
- **Errores:** `400`, `401`, `404`, `503`.

#### Reintentos e idempotencia [Propuesta]

**Principio.** Una restricción `UNIQUE` **evita filas duplicadas**, pero **no hace idempotente un endpoint**. Un `POST` repetido no devuelve la misma respuesta que el primero: devuelve un conflicto. La recuperación tras un fallo de red es responsabilidad explícita del cliente, que sigue las reglas de esta tabla. No se usa una cabecera `Idempotency-Key`, porque exigiría guardar las claves y sus respuestas en una tabla que el modelo de 3.2 no tiene. Si se quiere, es una decisión pendiente para el modelo de datos.

| Situación | `POST /api/sessions/{id}/sets` | `POST /api/enrollments` |
|-----------|-------------------------------|-------------------------|
| El servidor responde `503` | La transacción se anuló y no se guardó nada. El cliente **puede reintentar** la misma petición, con una espera y un límite de intentos. | Igual: se puede reintentar. |
| El servidor responde `409` | **No reintentar.** Si es `SET_ALREADY_EXISTS`, el cliente consulta el registro actual con `GET /api/sessions/{id}`; `details.existingSet` es solo informativo y puede estar desfasado. Si la serie guardada tiene los valores enviados, lo trata como éxito. Si no, se la muestra al usuario, que decide si la edita con `PATCH`. **No se convierte automáticamente en un *upsert*.** Con `SESSION_NOT_OPEN` o `SESSION_NOT_TODAY`, la sesión ya no admite cambios: el cliente refresca la vista y no reintenta. | `ACTIVE_ENROLLMENT_EXISTS`: el cliente consulta `GET /api/enrollments/active`. Si la activa es del mismo `programId`, lo trata como éxito. Si es `null`, porque la anterior acaba de terminar en una carrera (2.2), puede reintentar una vez. Si es otra, informa al usuario. |
| Error de red o tiempo agotado: no se sabe si se guardó | **No reintentar a ciegas.** El cliente consulta `GET /api/sessions/{id}`. Si la serie existe con los mismos valores, terminado. Si no existe y `canLog` sigue en `true`, reintenta con el **mismo** `setNumber`; si el primer intento sí se guardó, recibirá `409` y no un duplicado. Si `canLog` es `false`, no reintenta. | Consultar `GET /api/enrollments/active` antes de reintentar. Como el índice parcial impide una segunda activa, un reintento no crea un segundo calendario (DP-07). |
| Reintentos en el servidor | Solo para `40P01`/`55P03`, como mucho 2 veces y antes de responder (2.2). Nunca ante un error de conexión durante el `COMMIT`. | Igual. `23505` **no** se reintenta: se responde `409`. |

- **`setNumber` lo asigna el cliente** a partir de la posición de la serie en la pantalla (serie 1, 2, 3 de ese ejercicio), no "el siguiente libre". Así, reenviar la misma petición choca con el `UNIQUE` en lugar de crear otra serie. Si el cliente calculara un `setNumber` nuevo en cada intento, el `UNIQUE` no evitaría la duplicación (3.2).
- **`setNumber` y el `UNIQUE` evitan duplicados, pero no hacen idempotente la API.** El segundo envío no recibe el `201` del primero, sino un `409`. Además, el servidor no distingue un reenvío de un intento distinto con otros valores. Por eso la decisión final siempre parte de **consultar el estado actual** (`GET /api/sessions/{id}`) y no de la respuesta de error.
- **Tras un fallo de red en `PATCH` o `DELETE`**, el cliente también consulta la sesión antes de repetir la operación.
- **`PATCH`** fija valores absolutos, así que repetirlo deja el mismo estado. Solo cambia `updatedAt`.
- **`DELETE`** repetido deja el mismo estado, pero responde `404` la segunda vez; el cliente lo trata como éxito.
- **`POST …/complete`** sí es idempotente: sobre una sesión `completed` responde `200` sin cambios.
- **`POST /api/auth/logout`** es idempotente (`204`).
- **El programa activo único** (DP-07, confirmado) es lo que protege la activación frente a los reintentos. Si en el futuro se permitieran varios programas activos, haría falta una clave de idempotencia, con su tabla.

#### Especificación OpenAPI de los endpoints principales

Siguiendo la plantilla, estos son los tres endpoints principales: activación, registro de una serie y finalización. Es documentación del contrato, no un fichero ejecutable.

```yaml
openapi: 3.0.3
info:
  title: Cali Coach API (MVP, propuesta)
  version: 0.1.0
servers:
  - url: /api
security:
  - sessionCookie: []
paths:
  /enrollments:
    post:
      summary: Activar un programa y generar el calendario materializado
      parameters:
        - $ref: '#/components/parameters/CsrfHeader'
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              additionalProperties: false
              required: [programId]
              properties:
                programId: { type: string, format: uuid }
      responses:
        '201':
          description: Inscripción activa con todas sus sesiones en planned
          headers:
            Location: { schema: { type: string } }
          content:
            application/json:
              schema:
                type: object
                properties:
                  enrollment: { $ref: '#/components/schemas/Enrollment' }
        '400': { $ref: '#/components/responses/Error' }
        '401': { $ref: '#/components/responses/Error' }
        '403': { $ref: '#/components/responses/Error' }
        '409':
          description: ACTIVE_ENROLLMENT_EXISTS (un solo programa activo, DP-07)
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '415': { $ref: '#/components/responses/Error' }
        '422':
          description: PROFILE_INCOMPLETE, PROGRAM_NOT_FOUND o PROGRAM_INCOMPATIBLE
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '503': { $ref: '#/components/responses/Error' }

  /sessions/{sessionId}/sets:
    post:
      summary: Registrar una serie realizada sin cambiar el estado de la sesión
      parameters:
        - $ref: '#/components/parameters/SessionId'
        - $ref: '#/components/parameters/CsrfHeader'
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              additionalProperties: false
              required: [templateExerciseId, setNumber]
              properties:
                templateExerciseId: { type: string, format: uuid }
                setNumber: { type: integer, minimum: 1, maximum: 32767 }
                reps: { type: integer, minimum: 0, maximum: 32767 }
                durationSeconds: { type: integer, minimum: 0, maximum: 32767 }
              oneOf:
                - required: [reps]
                  not: { required: [durationSeconds] }
                - required: [durationSeconds]
                  not: { required: [reps] }
      responses:
        '201':
          description: Serie registrada; la sesión sigue planned
          headers:
            Location: { schema: { type: string } }
          content:
            application/json:
              schema:
                type: object
                properties:
                  set: { $ref: '#/components/schemas/SetLog' }
        '400': { $ref: '#/components/responses/Error' }
        '401': { $ref: '#/components/responses/Error' }
        '403': { $ref: '#/components/responses/Error' }
        '404': { $ref: '#/components/responses/Error' }
        '409':
          description: SESSION_NOT_OPEN, SESSION_NOT_TODAY o SET_ALREADY_EXISTS (con details.existingSet)
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '415': { $ref: '#/components/responses/Error' }
        '422':
          description: PRESCRIPTION_MISMATCH, MEASUREMENT_MISMATCH o SET_NUMBER_OUT_OF_RANGE
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '503': { $ref: '#/components/responses/Error' }

  /sessions/{sessionId}/complete:
    post:
      summary: Finalizar explícitamente la sesión de hoy (planned a completed)
      parameters:
        - $ref: '#/components/parameters/SessionId'
        - $ref: '#/components/parameters/CsrfHeader'
      responses:
        '200':
          description: Sesión completed; idempotente si ya lo estaba
          content:
            application/json:
              schema:
                type: object
                properties:
                  session: { $ref: '#/components/schemas/Session' }
                  enrollmentStatus: { type: string, enum: [active, finished] }
        '400': { $ref: '#/components/responses/Error' }
        '401': { $ref: '#/components/responses/Error' }
        '403': { $ref: '#/components/responses/Error' }
        '404': { $ref: '#/components/responses/Error' }
        '409':
          description: SESSION_NOT_OPEN (partial o skipped), SESSION_NOT_TODAY o NO_SETS_LOGGED (sin series registradas, DP-09)
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '503': { $ref: '#/components/responses/Error' }

components:
  securitySchemes:
    sessionCookie:
      type: apiKey
      in: cookie
      name: __Host-session
      description: JWT HS256 (sub, ver, iat, exp). En desarrollo, cookie session sin Secure.
  parameters:
    SessionId:
      name: sessionId
      in: path
      required: true
      schema: { type: string, format: uuid }
    CsrfHeader:
      name: X-CSRF-Protection
      in: header
      required: true
      description: Debe valer 1. Además se valida Origin (o Sec-Fetch-Site / Referer).
      schema: { type: string, enum: ['1'] }
  responses:
    Error:
      description: Error con formato uniforme
      content:
        application/json:
          schema: { $ref: '#/components/schemas/Error' }
  schemas:
    Error:
      type: object
      required: [error]
      properties:
        error:
          type: object
          required: [code, message, requestId]
          properties:
            code: { type: string }
            message: { type: string }
            details: { type: object }
            requestId: { type: string }
    Enrollment:
      type: object
      properties:
        id: { type: string, format: uuid }
        programId: { type: string, format: uuid }
        status: { type: string, enum: [active, finished] }
        weekdays: { type: array, items: { type: integer, minimum: 0, maximum: 6 }, minItems: 2, maxItems: 6 }
        durationWeeks: { type: integer, minimum: 1 }
        activatedAt: { type: string, format: date-time }
        finishedAt: { type: string, format: date-time, nullable: true }
        startDate: { type: string, format: date, description: Derivado }
        endDate: { type: string, format: date, description: Derivado }
        sessionCount: { type: integer, description: Derivado }
    Session:
      type: object
      properties:
        id: { type: string, format: uuid }
        enrollmentId: { type: string, format: uuid }
        sequenceIndex: { type: integer, minimum: 0 }
        weekNumber: { type: integer, minimum: 1 }
        scheduledDate: { type: string, format: date }
        status: { type: string, enum: [planned, completed, partial, skipped] }
        completedAt: { type: string, format: date-time, nullable: true }
        closedAt: { type: string, format: date-time, nullable: true }
        canLog: { type: boolean, description: Derivado }
        sets: { type: array, items: { $ref: '#/components/schemas/SetLog' } }
    SetLog:
      type: object
      properties:
        id: { type: string, format: uuid }
        templateExerciseId: { type: string, format: uuid }
        measurement: { type: string, enum: [reps, time] }
        setNumber: { type: integer, minimum: 1 }
        reps: { type: integer, minimum: 0, nullable: true }
        durationSeconds: { type: integer, minimum: 0, nullable: true }
        createdAt: { type: string, format: date-time }
        updatedAt: { type: string, format: date-time }
```

**Ejemplo de petición y respuestas:** registro de una serie y su reenvío.

```http
POST /api/sessions/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/sets HTTP/1.1
Origin: https://cali-coach.example
X-CSRF-Protection: 1
Content-Type: application/json
Cookie: __Host-session=<JWT>

{ "templateExerciseId": "9e8d7c6b-5a49-4382-a1b0-c9d8e7f6a5b4", "setNumber": 1, "reps": 8 }
```

```json
{
  "set": {
    "id": "c7d8e9f0-a1b2-4c3d-8e4f-5a6b7c8d9e0f",
    "templateExerciseId": "9e8d7c6b-5a49-4382-a1b0-c9d8e7f6a5b4",
    "measurement": "reps",
    "setNumber": 1,
    "reps": 8,
    "durationSeconds": null,
    "createdAt": "2026-11-20T18:05:12.000Z",
    "updatedAt": "2026-11-20T18:05:12.000Z"
  }
}
```

Si se reenvía la misma petición, la respuesta es `409`:

```json
{
  "error": {
    "code": "SET_ALREADY_EXISTS",
    "message": "Esa serie ya está registrada.",
    "details": { "existingSet": { "id": "c7d8e9f0-a1b2-4c3d-8e4f-5a6b7c8d9e0f", "setNumber": 1, "reps": 8, "durationSeconds": null } },
    "requestId": "e4f5a6b7-c8d9-4e0f-a1b2-c3d4e5f6a7b8"
  }
}
```

#### Matriz de pruebas de contrato y seguridad propuestas

> Son **propuestas**: no se ha escrito ni ejecutado ninguna. Se implementarían con Vitest y Supertest contra un PostgreSQL de pruebas y un `Clock` fijo (2.6). Las de concurrencia reutilizan el montaje de C1–C8, con dos conexiones y detección de esperas mediante `pg_stat_activity`.

| ID | Área | Escenario | Resultado esperado |
|----|------|-----------|--------------------|
| API-01 | CSRF | `POST /api/sessions/{id}/sets` sin `Origin`, sin `Sec-Fetch-Site` y sin `Referer` | `403 CSRF_REJECTED`. No se inserta nada |
| API-02 | CSRF | `Origin` de otro dominio, o `Origin: null` | `403` |
| API-03 | CSRF | Sin `Origin`, con `Sec-Fetch-Site: cross-site`; o con `Referer` de otro origen | `403` |
| API-04 | CSRF | `Origin` correcto pero sin `X-CSRF-Protection` | `403` |
| API-05 | CSRF | `Content-Type: text/plain` o un formulario | `415` |
| API-06 | CSRF | `POST /api/auth/login` desde otro origen (*login CSRF*) | `403`, sin `Set-Cookie` |
| API-07 | Autenticación | Login con un email que no existe y con una contraseña incorrecta | El mismo `401 INVALID_CREDENTIALS` y el mismo cuerpo |
| API-08 | Autenticación | JWT caducado, con `alg: none`, con otro algoritmo o con la firma alterada | `401` |
| API-09 | Autenticación | Usar la cookie anterior después de `logout` (`token_version` incrementado) | `401` |
| API-10 | Autenticación | Atributos de `Set-Cookie` con la configuración de producción | `__Host-session`, `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, sin `Domain` y nunca el JWT en el cuerpo |
| API-11 | Autenticación | Superar el límite de `login` | `429 RATE_LIMITED` con `Retry-After` |
| API-12 | Acceso cruzado | El usuario B pide `GET` de la sesión, la inscripción y el progreso del usuario A | `404 NOT_FOUND`, con un cuerpo idéntico al de un `uuid` inexistente |
| API-13 | Acceso cruzado | B intenta `POST`, `PATCH` y `DELETE` de series y `complete` en recursos de A | `404`. Los datos de A no cambian |
| API-14 | Acceso cruzado | `PATCH /api/sessions/{S1}/sets/{setDeS2}` con las dos sesiones del mismo usuario | `404` |
| API-15 | Activación concurrente | Dos `POST /api/enrollments` simultáneos del mismo usuario | Uno `201` y otro `409 ACTIVE_ENROLLMENT_EXISTS`. Una sola inscripción `active` con exactamente `N × semanas` sesiones |
| API-16 | Activación | Perfil sin `availableWeekdays`; programa sin plantilla para algún hueco del N del usuario | `422 PROFILE_INCOMPLETE` y `422 PROGRAM_INCOMPATIBLE`. No se inserta nada |
| API-17 | Activación | Inscripción activa cuya última sesión venció ayer, seguida de `POST /api/enrollments` | La reconciliación previa la pasa a `finished` y la nueva activación responde `201` |
| API-18 | Doble envío | El mismo `POST …/sets` dos veces | `201` y después `409 SET_ALREADY_EXISTS` con `details.existingSet`. Una sola fila |
| API-19 | Doble envío | Dos `POST …/sets` iguales en paralelo | Uno `201` y otro `409`. Una sola fila |
| API-20 | Duplicados frente a idempotencia | Dos `POST …/sets` con el mismo ejercicio y distinto `setNumber` | Dos `201` y dos filas. Documenta que el `UNIQUE` no hace idempotente la API |
| API-21 | Finalización | Registrar series y consultar la sesión | Sigue `planned`. Solo `complete` la pasa a `completed` |
| API-22 | Finalización | `complete` dos veces sobre una sesión con al menos una serie | `200` las dos veces, con el mismo `completedAt` |
| API-23 | Finalización | `complete` sobre una sesión `partial`, sobre una `skipped` y sobre una `planned` futura | `409 SESSION_NOT_OPEN`, `409 SESSION_NOT_OPEN` y `409 SESSION_NOT_TODAY` |
| API-24 | Finalización | `complete` de la última sesión `planned` | `enrollmentStatus: finished`, y `GET /api/enrollments/active` devuelve `null` |
| API-25 | Estados finales | `POST`, `PATCH` y `DELETE` de series en una sesión `completed`, `partial` o `skipped` | `409 SESSION_NOT_OPEN`. Ni los registros ni el estado cambian |
| API-26 | Registro y cierre concurrentes | El equivalente HTTP de C1: un `POST …/sets` con el reloj a las 23:59:59 se bloquea antes del `COMMIT` y un `GET /api/sessions/today` a las 00:00:01 espera | La sesión acaba `partial` y la serie se conserva |
| API-27 | Registro y cierre concurrentes | El equivalente de C2: la reconciliación bloquea primero y el `POST …/sets` espera | `409 SESSION_NOT_OPEN`. La sesión queda `skipped`, sin registros |
| API-28 | Registro tras medianoche | `POST …/sets` a las 00:00:01 sobre la sesión de ayer, aún `planned` y sin reconciliar | `409 SESSION_NOT_TODAY` |
| API-29 | Prescripción incorrecta | `templateExerciseId` de otra plantilla del mismo programa | `422 PRESCRIPTION_MISMATCH`. Ninguna fila nueva y el estado sin cambios (prueba de la regla 8 de 3.2) |
| API-30 | Prescripción incorrecta | `templateExerciseId` de la misma plantilla en otra semana | `422 PRESCRIPTION_MISMATCH`. Ninguna fila nueva |
| API-31 | Prescripción incorrecta | `templateExerciseId` inexistente; `reps` en un ejercicio por tiempo; `setNumber` mayor que `targetSets` | `422 PRESCRIPTION_MISMATCH`, `422 MEASUREMENT_MISMATCH` y `422 SET_NUMBER_OUT_OF_RANGE` |
| API-32 | Zona horaria | Usuario en `Pacific/Kiritimati` (UTC+14) y otro en `Pacific/Pago_Pago` (UTC−11), con el mismo instante UTC | Cada `GET /api/sessions/today` devuelve su `today` local. Solo se cierran las sesiones vencidas en la zona de cada uno |
| API-33 | Zona horaria | Usuario en `Europe/Madrid`: `GET /api/sessions/today` a las 23:30 y a las 00:01 locales | A las 23:30 la sesión sigue `planned` y `canLog` vale `true`. A las 00:01 pasa a `partial` o `skipped` y la siguiente conserva su fecha |
| API-34 | Zona horaria | `PATCH /api/profile` cambia la zona con un programa activo | Ningún `scheduledDate` cambia. Solo cambia cuándo vence cada sesión |
| API-35 | Zona horaria | Cierre durante un cambio de horario (DST) en `Europe/Madrid` | La sesión del día del cambio se cierra al terminar su fecha local |
| API-36 | Formato de errores | Todas las respuestas `4xx` y `5xx` | Cuerpo `{ error: { code, message, requestId } }` y `Content-Type: application/json` |
| API-37 | Formato de errores | JSON mal formado; campo desconocido; `uuid` de ruta mal formado; `availableWeekdays` con días repetidos | `400 MALFORMED_JSON` o `400 VALIDATION_ERROR` con `details.fields` |
| API-38 | Formato de errores | `GET /api/ruta-inexistente`, y un error interno forzado en producción | `404 NOT_FOUND` en JSON, y `500 INTERNAL_ERROR` sin traza ni SQL |
| API-39 | Formato de errores | Tiempo de espera de bloqueo forzado (`lock_timeout`) en `POST …/sets` | `503 TEMPORARILY_UNAVAILABLE` y ninguna fila nueva |
| API-40 | Activación concurrente | T-finalizar sobre la última sesión `planned` (sin `COMMIT`) mientras llega un `POST /api/enrollments` | Se comprueba que la inserción espera en el índice o que la activación responde `409`. Tras el `COMMIT`, una nueva consulta y un reintento dan `201`. Nunca hay dos `active` |
| API-41 | Activación | Inscripción `active` con su última sesión hoy y aún `planned`, seguida de `POST /api/enrollments` | `409 ACTIVE_ENROLLMENT_EXISTS`: la reconciliación previa no la pasa a `finished` |
| API-42 | Finalización | `complete` sobre una sesión `completed` cuya fecha ya pasó | `200`, sin cambios en `completedAt` ni en la inscripción |
| API-43 | Operaciones sin cuerpo | `POST /api/auth/logout` y `POST …/complete` con `Origin` correcto, `X-CSRF-Protection` y sin `Content-Type`; después, los mismos con un cuerpo no vacío; después, sin `X-CSRF-Protection` | `204` y `200`; después `400`; después `403` sin efecto (la sesión no se cierra, la sesión de entrenamiento no cambia) |
| API-44 | Reconciliación en `GET` | Dos `GET /api/sessions/today` simultáneos a las 00:00:01, con una sesión vencida | Las dos responden lo mismo. La sesión se cierra una sola vez y `closed_at` no cambia |
| API-45 | Reconciliación en `GET` | `GET /api/auth/me`, `GET /api/profile` y `GET /api/programs` con sesiones vencidas | No cambia ninguna fila: solo reconcilian los `GET` documentados |
| API-46 | Días bloqueados (DP-06) | `PATCH /api/profile` con `availableWeekdays` y una inscripción activa; la misma petición con solo `timezone`; la primera petición tras vencer la última sesión del programa | `409 AVAILABILITY_LOCKED` sin cambios; `200` con la zona cambiada; `200` tras la reconciliación previa |
| API-47 | Finalizar sin series (DP-09) | `complete` sobre una sesión `planned` de hoy sin series; después, con una serie | `409 NO_SETS_LOGGED` y la sesión sigue `planned`; después `200` y `completed` |

#### Decisiones del Product Owner y propuestas técnicas que afectan a la API

| Tema | Estado | Tratamiento en la API |
|------|--------|-----------------------|
| Un solo programa activo (DP-07) | [Confirmada] | `409 ACTIVE_ENROLLMENT_EXISTS` y `GET /api/enrollments/active`. |
| Primera sesión al día siguiente de la activación (DP-01) | [Confirmada] | El contrato no cambia; afecta a las fechas generadas. |
| Días bloqueados con un programa activo (DP-06) | [Confirmada] | `PATCH /api/profile` reconcilia y responde `409 AVAILABILITY_LOCKED`. La zona horaria sigue siendo editable. **Es un código de error nuevo.** |
| Abandonar un programa (DP-14) | [Confirmada]: fuera del MVP | Sin endpoint. |
| Finalizar exige al menos una serie (DP-09) | [Confirmada] | `409 NO_SETS_LOGGED`. **Es un código de error nuevo.** |
| Fórmula de adherencia (DP-12, DP-13) | [Confirmada] | `adherence` en %, o `null` sin sesiones evaluables. El redondeo a un decimal es una [Propuesta]. |
| Solo las series prescritas (DP-10) | [Confirmada] | `422 SET_NUMBER_OUT_OF_RANGE` si `setNumber > targetSets`. |
| Segundos en los ejercicios por tiempo (DP-11) | [Confirmada] | `durationSeconds` en las series `time` y `reps` en las `reps`, sin convertir. |
| Duración de la sesión de autenticación (DP-15) | [Confirmada] | `Max-Age` de 7 días, sin renovación. |
| Fecha de registro y finalización (DP-08) | [Confirmada] | `409 SESSION_NOT_TODAY` fuera de la fecha programada. |
| Cookie sin `Secure` ni `__Host-` en desarrollo | [Propuesta] | Solo con `NODE_ENV=development`. En producción, el servidor se niega a arrancar sin una cookie segura. |
| `setNumber` asignado por el cliente | [Propuesta] | Base de la política de reintentos. |
| Reconciliación dentro de `GET` | [Propuesta]: compromiso del MVP | Se mantiene, documentada y acotada (2.2). Las alternativas sin escrituras en `GET` (estado derivado al leer, `POST /api/sessions/reconcile`, tarea obligatoria) quedan [Pendiente] y no se añaden al contrato. |
| Operaciones sin cuerpo | [Propuesta] | Sin `Content-Type` obligatorio. Cualquier cuerpo → `400`. CSRF completo. |
| `Idempotency-Key` | No se incluye | Requeriría una tabla nueva: pendiente para el modelo de datos si se necesita. |
| Umbrales del límite de peticiones, longitud mínima de la contraseña y tamaño máximo del cuerpo | [Propuesta]: fijados al implementar | Cuerpo: 16 KB (DEV-003). Contraseña: de 12 a 128 caracteres. Límite: 10 `login` cada 15 minutos y 5 `register` cada hora, por IP (DEV-004). |

#### Riesgos e inconsistencias detectadas respecto a las secciones 1–3

| Punto | Detalle | Tratamiento |
|-------|---------|-------------|
| Activación con una inscripción vencida sin reconciliar | El flujo 1 de 2.2 no mencionaba la reconciliación. | **Corregido en 2.2:** el paso 2 del flujo 1 reconcilia antes de comprobar, y se han añadido las "Carreras en la activación". API-17, API-40 y API-41. |
| `complete` sobre una sesión `completed` de otro día | 2.2 decía "`200` sin efecto", pero T-finalizar exigía que la fecha fuera hoy. | **Corregido en 2.2:** el paso 3 de T-finalizar comprueba el estado antes que la fecha. API-42. |
| Cambio de contraseña | 2.5 lo menciona como causa de revocación, pero F1 no incluye esa funcionalidad. | Sin endpoint en el MVP. La revocación por cambio de contraseña aplicará cuando exista. |
| Rutas de 2.2 sin el prefijo `/api` | 2.2 usa `POST /enrollments` y `POST /sessions/:id/complete`; el diagrama de secuencia sí usa `/api/sessions/today`. | Esta sección fija el prefijo `/api`. Las rutas de 2.2 se entienden como relativas. |
| Enumeración de cuentas al registrarse | `409 EMAIL_ALREADY_REGISTERED` revela que un email tiene cuenta. | Riesgo aceptado provisionalmente, con límite de peticiones. Evitarlo exigiría verificar el email, que está fuera del MVP. |
| Escrituras en peticiones `GET` | La reconciliación hace que algunos `GET` escriban, esperen bloqueos o respondan `503`. | Se documenta como compromiso del MVP en 2.2 ("Reconciliación en peticiones `GET`"), con sus restricciones y alternativas [Pendiente]. La lista de `GET` que reconcilian está en las convenciones. API-44 y API-45. |
| Cookie distinta en desarrollo | `__Host-session` en producción y `session` en desarrollo. 2.5 decía que la cookie funcionaba "igual que en producción". | **Corregido en 2.5.** Hay dos perfiles E2E y una tabla de diferencias ("Diferencias entre desarrollo y producción…"). API-10. |
| Operaciones sin cuerpo | El control de tipo de contenido iba antes que el CSRF y no decía nada de `logout`, `complete` ni `DELETE`. | El CSRF va primero y no depende del cuerpo. Las operaciones sin cuerpo no exigen `Content-Type` y rechazan cualquier cuerpo. API-43. |
| Valores derivados en las respuestas | `slots`, `weeklySequence`, `compatible`, `startDate`, `endDate`, `sessionCount`, `today`, `canLog` y las métricas no son columnas. | Están marcados como derivados. No requieren columnas nuevas en 3.2. |

---

## 5. Historias de Usuario

> Documenta 3 de las historias de usuario principales utilizadas durante el desarrollo, teniendo en cuenta las buenas prácticas de producto al respecto.

> **Estado de esta sección:** son las tres historias que cubren el **flujo principal del MVP** (1.3), redactadas a partir de las secciones 1–4. Todavía no hay implementación, así que ninguna está terminada. Las pruebas citadas son **propuestas** de 2.6 y de la sección 4: no se ha escrito ni ejecutado ninguna. Las decisiones del Product Owner que afectan a estas historias están **[Confirmada]** (DP-01 a DP-17, en 1.2); lo que sigue sin definir, como el contenido de los 3 programas, se indica en cada historia.

**Historia de Usuario 1**

**HU-01 — Activar un programa adaptado a mis días de entrenamiento**

> **Como** atleta intermedio de calistenia, **quiero** elegir mis días fijos de entrenamiento y un programa preconfigurado, **para** obtener un calendario completo que me diga qué entrenar cada día sin planificarlo yo.

- **Prioridad:** Imprescindible (F2, F3 y F4).
- **Contexto y valor:** resuelve la falta de programación integrada y de adaptación a la disponibilidad (P2, P3). Es la puerta de entrada al producto: sin calendario no hay sesión del día, ni registro, ni progreso. Cubre los pasos 2 a 4 del flujo principal y el criterio de éxito CE2. Junto con HU-02, también CE1.

**Criterios de aceptación**

1. **Disponibilidad válida.**
   - **Dado** un atleta autenticado,
   - **cuando** guarda entre 2 y 6 días distintos de la semana (`PATCH /api/profile`),
   - **entonces** el perfil los guarda y los devuelve.

   Con 1 o 7 días, con días repetidos o con valores fuera de 0–6, la respuesta es `400` y el perfil no cambia.
2. **Catálogo según los días.**
   - **Dado** un atleta con 3 días configurados,
   - **cuando** consulta el detalle de un programa,
   - **entonces** ve su nivel, objetivo y duración en semanas, la secuencia que le corresponde (Push A, Pull A, Push-Pull A) y si el programa es compatible con sus días.
3. **Calendario materializado.**
   - **Dado** un atleta con lunes, miércoles y viernes configurados y sin inscripción activa,
   - **cuando** activa un programa compatible de 6 semanas (DP-04),
   - **entonces** se crean de una vez exactamente 18 sesiones `planned`:
     - siguen en orden la secuencia de la tabla de 1.2, que se repite cada 3 sesiones;
     - solo caen en esos días;
     - están en orden cronológico;
     - cada una tiene `weekNumber = floor(i / 3) + 1`.
4. **Inicio sin esperar al lunes.**
   - **Dado** que el atleta activa el programa un miércoles,
   - **cuando** se genera el calendario,
   - **entonces** la primera sesión cae en el siguiente día elegido (el viernes), sin esperar al lunes.

   **El día de activación queda excluido aunque sea un día elegido** (DP-01). Si activa un lunes, día elegido, la primera sesión es el miércoles. El cálculo usa la zona horaria del perfil.
5. **Secuencias A/B.**
   - **Dado** cualquier número de días entre 2 y 6,
   - **cuando** se genera el calendario,
   - **entonces** cada bloque semanal sigue exactamente la secuencia de la tabla de 1.2. Por ejemplo, con 4 días: Push A, Pull A, Push B, Pull B.

   A y B son sesiones distintas.
6. **Un solo programa activo (DP-07).**
   - **Dado** un atleta con una inscripción que aún tiene sesiones `planned` hoy o en el futuro,
   - **cuando** intenta activar otro programa,
   - **entonces** recibe `409` y no se crea nada.
7. **Inscripción anterior vencida.**
   - **Dado** un atleta cuya inscripción tuvo su última sesión ayer, todavía sin reconciliar,
   - **cuando** activa un programa,
   - **entonces** la reconciliación previa cierra esa sesión y pasa la inscripción a `finished`, y la nueva activación responde `201`.
8. **Datos incompletos.**
   - **Dado** un atleta sin días configurados, o un programa sin plantilla para algún hueco de su secuencia,
   - **cuando** intenta activar,
   - **entonces** recibe `422` y no se crea nada.
9. **Los días no se pueden cambiar con un programa activo (DP-06).**
   - **Dado** un programa activo,
   - **cuando** el atleta intenta cambiar sus días,
   - **entonces** recibe `409` y el perfil no cambia.

   Si cambia su zona horaria, ninguna fecha del calendario activo cambia; solo cambia cuándo vence cada sesión (2.1).

**Reglas de negocio:** RP1–RP4, la tabla de secuencias de 1.2, el calendario materializado (2.1) y la copia de los días y de la duración en la inscripción (3.2).

**Endpoints:**
- `GET` y `PATCH /api/profile`;
- `GET /api/programs` y `GET /api/programs/{programId}`;
- `GET /api/programs/{programId}/templates/{templateId}`;
- `POST /api/enrollments`;
- `GET /api/enrollments/active`;
- `GET /api/enrollments/{enrollmentId}/sessions`.

**Entidades:** `users`, `programs`, `session_templates`, `template_exercises`, `exercises`, `enrollments` y `scheduled_sessions`.

**Dependencias y supuestos:**
- Necesita la autenticación (F1).
- Necesita *seeds* con los 3 programas iniciales, de 6 semanas (DP-02, DP-04). Su contenido todavía no está definido (1.2).
- Decisiones confirmadas que aplica (1.2):
  - DP-01: inicio el día elegido posterior a la activación;
  - DP-06: días bloqueados con un programa activo;
  - DP-07: un solo programa activo;
  - DP-03: "intermedio" como criterio orientativo;
  - DP-14: abandonar un programa queda fuera del MVP.

**Casos negativos y de concurrencia:**
- Dos activaciones simultáneas: una `201` y otra `409`, nunca dos inscripciones activas.
- Activación mientras se finaliza la última sesión de la inscripción anterior: `409` o `201`. Tras un `409`, el cliente vuelve a consultar.
- Activación sin `X-CSRF-Protection` o con un `Origin` ajeno: `403` y no se crea nada.
- Activación sin sesión: `401`.

**Historia de Usuario 2**

**HU-02 — Consultar la sesión del día y registrar mis series**

> **Como** atleta, **quiero** ver la sesión que me toca hoy y anotar las series y repeticiones que hago realmente, **para** conservar mi desempeño y poder comparar lo realizado con lo prescrito.

- **Prioridad:** Imprescindible (F5, F7 y F9).
- **Contexto y valor:** es el uso diario de la app, desde el móvil y durante el entrenamiento (1.1). Aporta el dato que distingue el desempeño de la simple asistencia (P4, P5). Cubre los pasos 5 y 6 del flujo principal y los criterios de éxito CE3, CE4 (registro) y CE5 (uso móvil).

**Criterios de aceptación**

1. **Sesión de hoy.**
   - **Dado** un atleta con programa activo y una sesión programada hoy en su zona horaria,
   - **cuando** abre "Hoy" (`GET /api/sessions/today`),
   - **entonces** ve la plantilla (por ejemplo, Push A) y, para la **semana del programa de esa sesión**, cada ejercicio con sus series, repeticiones o tiempo y descanso, además de las series ya registradas.

   Si hoy no tiene sesión, ve la próxima.
2. **Registrar no finaliza.**
   - **Dado** una sesión `planned` de hoy,
   - **cuando** registra una serie de un ejercicio prescrito,
   - **entonces** la serie se guarda (`201`) y la sesión **sigue `planned`**.
3. **Editar y borrar.**
   - **Dado** una sesión `planned` de hoy con series registradas,
   - **cuando** edita las repeticiones de una serie o la borra,
   - **entonces** el cambio se guarda y el estado de la sesión no cambia.
4. **Solo la sesión de hoy.**
   - **Dado** una sesión `planned` de otro día, sea futura o vencida y aún sin reconciliar,
   - **cuando** intenta registrar, editar o borrar una serie,
   - **entonces** recibe `409` y no cambia nada.
5. **Estados finales.**
   - **Dado** una sesión `completed`, `partial` o `skipped`,
   - **cuando** intenta registrar, editar o borrar una serie,
   - **entonces** recibe `409`, y los registros y el estado no cambian.
6. **Prescripción correcta.**
   - **Dado** una sesión de hoy,
   - **cuando** envía una serie con una prescripción de **otra plantilla**, o de la **misma plantilla en otra semana**,
   - **entonces** recibe `422` y no se guarda nada.

   Pasa lo mismo si envía repeticiones para un ejercicio medido en tiempo, o al revés.
7. **Sin duplicados.**
   - **Dado** una serie ya registrada con un número de serie,
   - **cuando** se reenvía la misma petición (doble toque o reintento),
   - **entonces** recibe `409` y solo existe una serie.

   El cliente consulta la sesión antes de decidir si reintenta (sección 4).
8. **Cierre con registros: `partial`.**
   - **Dado** una sesión `planned` con al menos una serie registrada y sin finalizar,
   - **cuando** termina su fecha en la zona horaria del atleta y se reconcilia,
   - **entonces** pasa a `partial`, conserva todas sus series y la sesión siguiente mantiene su fecha.
9. **Cierre sin registros: `skipped`.**
   - **Dado** una sesión `planned` sin series al terminar su fecha, porque no se registró ninguna o se borraron todas,
   - **cuando** se reconcilia,
   - **entonces** pasa a `skipped`, no se reprograma y la sesión siguiente mantiene su fecha.
10. **Zona horaria.**
    - **Dado** un atleta en `Europe/Madrid`,
    - **cuando** consulta "Hoy" a las 23:30 y a las 00:01 de su hora local,
    - **entonces** a las 23:30 la sesión sigue abierta y a las 00:01 aparece cerrada como `partial` o `skipped`.
11. **Pantalla estrecha.**
    - **Dado** un móvil de 320 px de ancho,
    - **cuando** el atleta registra series,
    - **entonces** el flujo se completa sin desplazamiento horizontal (CE5).

**Reglas de negocio:** F9, RP5, la tabla "Estados de una sesión" (1.2), las reglas de estado y la definición de actividad (2.2), y las reglas transaccionales 1, 2, 4 y 8 de 3.2.

**Endpoints:**
- `GET /api/sessions/today`;
- `GET /api/sessions/{sessionId}`;
- `POST /api/sessions/{sessionId}/sets`;
- `PATCH` y `DELETE /api/sessions/{sessionId}/sets/{setId}`.

**Entidades:** `scheduled_sessions`, `set_logs`, `template_exercises`, `exercises`, `enrollments` y `users` (por `timezone`).

**Dependencias y supuestos:**
- Necesita HU-01: un calendario activo.
- Decisiones confirmadas que aplica (1.2):
  - DP-10: solo las series prescritas; una de más → `422`;
  - DP-11: segundos en los ejercicios por tiempo y repeticiones en los de repeticiones;
  - DP-08: solo en la fecha programada.
- Riesgo aceptado: un cambio de zona horaria con un programa activo cambia cuándo vence cada sesión (2.1).

**Casos negativos y de concurrencia:**
- **Serie justo antes de medianoche mientras se cierra la sesión** (C1): la sesión acaba `partial` y conserva la serie.
- **Cierre que bloquea primero** (C2): el registro recibe `409` y la sesión queda `skipped`.
- **Borrar la única serie mientras el cierre espera** (C5): la sesión queda `skipped`.
- **Dos envíos iguales en paralelo:** una `201` y una `409`, con una sola fila.
- **Acceso a sesiones o series de otro atleta:** `404`, idéntico al de un recurso inexistente.
- **Escritura sin la protección CSRF:** `403`.
- **Bloqueo no resuelto:** `503` sin guardar nada. El cliente puede reintentar.

**Historia de Usuario 3**

**HU-03 — Finalizar mis sesiones y consultar mi progreso**

> **Como** atleta, **quiero** marcar explícitamente como terminada la sesión de hoy y consultar mi progreso en el programa, **para** conocer mis avances y mantener la constancia.

- **Prioridad:** Imprescindible (F6 y F8). Los hitos (F10) son deseables y **no** forman parte de esta historia.
- **Contexto y valor:** cierra el ciclo diario y hace visible el progreso, que motiva la constancia (P5). Distingue lo que el atleta completó de lo que solo empezó o no hizo. Cubre los pasos 5, 7 y 8 del flujo principal y el criterio de éxito CE4 (progreso).

**Criterios de aceptación**

1. **Finalización explícita.**
   - **Dado** una sesión `planned` de hoy con al menos una serie registrada (DP-09),
   - **cuando** el atleta pulsa "Finalizar" (`POST /api/sessions/{id}/complete`),
   - **entonces** la sesión pasa a `completed`.

   Es la única forma de llegar a ese estado. Sin ninguna serie, la finalización se rechaza (`409`) y la sesión sigue `planned`. No hace falta registrar todas las series prescritas.
2. **Finalización repetida.**
   - **Dado** una sesión ya `completed`, de hoy o de un día pasado,
   - **cuando** se vuelve a finalizar,
   - **entonces** la respuesta es `200` y la sesión no cambia.
3. **Sesiones cerradas.**
   - **Dado** una sesión `partial` o `skipped`,
   - **cuando** el atleta intenta finalizarla,
   - **entonces** recibe `409`.

   Una sesión cerrada no puede pasar después a `completed`.
4. **Solo hoy.**
   - **Dado** una sesión `planned` futura, o una de ayer aún sin reconciliar,
   - **cuando** el atleta intenta finalizarla,
   - **entonces** recibe `409`.

   El límite lo marca el momento en que se procesa la petición, no cuándo se envió (C4c).
5. **Fin del programa.**
   - **Dado** que solo queda una sesión `planned` en la inscripción,
   - **cuando** se finaliza, o cuando se cierra automáticamente,
   - **entonces** la inscripción pasa a `finished` (RP6).

   El atleta ve el resumen del programa y puede inscribirse en otro.
6. **Panel de progreso.**
   - **Dado** un programa con sesiones en distintos estados,
   - **cuando** el atleta abre el progreso,
   - **entonces** ve:
     - la semana actual sobre el total;
     - los recuentos `completed`, `partial` y `skipped` **por separado**;
     - la adherencia: `100 × (completed + 0,5 × partial) / (completed + partial + skipped)`, solo sobre sesiones evaluables, o "sin datos" si no hay ninguna (DP-12, DP-13).
7. **Desempeño.**
   - **Dado** sesiones `completed` y `partial` con series registradas,
   - **cuando** el atleta consulta el desempeño por ejercicio,
   - **entonces** ve, para cada sesión, lo prescrito (series y repeticiones o tiempo) junto a lo que realizó.

   Las sesiones `partial` aparecen con sus registros.
8. **Historial.**
   - **Dado** un atleta con programas terminados,
   - **cuando** consulta su historial,
   - **entonces** ve sus inscripciones `finished`, cada una con su calendario y su progreso.

**Reglas de negocio:** F6, F8, RP6, las transiciones permitidas y T-finalizar (2.2), y la regla 5 de 3.2 (la inscripción pasa a `finished` cuando no quedan sesiones `planned`). El progreso se calcula y no tiene columnas propias (3.2).

**Endpoints:**
- `POST /api/sessions/{sessionId}/complete`;
- `GET /api/enrollments/{enrollmentId}/progress`;
- `GET /api/enrollments/{enrollmentId}/progress/exercises`;
- `GET /api/enrollments`;
- `GET /api/enrollments/{enrollmentId}/sessions`.

**Entidades:** `scheduled_sessions`, `enrollments`, `set_logs`, `template_exercises` y `exercises`.

**Dependencias y supuestos:**
- Necesita HU-01 y, para el desempeño, HU-02.
- Decisiones confirmadas que aplica (1.2):
  - DP-12 y DP-13: fórmula de adherencia y peso de `partial`;
  - DP-09: finalizar exige al menos una serie;
  - DP-14: abandonar un programa queda fuera del MVP.

**Casos negativos y de concurrencia:**
- **Finalizar y cerrar a la vez alrededor de medianoche** (C4a–C4d): nunca queda `completed` una sesión ya cerrada, ni se cierra una ya `completed`.
- **Finalizar la última sesión de hoy mientras se cierra la penúltima vencida** (C7): la inscripción termina `finished`.
- **Finalizar sin `X-CSRF-Protection`:** `403` y la sesión no cambia.
- **Finalizar o consultar el progreso de otro atleta:** `404`.

#### Resumen de criterios de aceptación

| Historia | Criterios principales |
|----------|-----------------------|
| HU-01 | Días de 2 a 6, sin repetir. Calendario de `N × semanas` sesiones `planned`, con la secuencia A/B de 1.2 y empezando el siguiente día elegido. Día de activación excluido (DP-01). Un solo programa activo (DP-07). Días bloqueados con un programa activo (DP-06). Reconciliación previa a la activación. `422` con datos incompletos. El calendario activo no cambia al editar el perfil. |
| HU-02 | Sesión de hoy con la prescripción de su semana. Registrar, editar o borrar no cambia el estado. Solo en una sesión `planned` de hoy. `422` si la prescripción no corresponde. `409` si la serie está duplicada. Al cierre, `partial` con series o `skipped` sin ellas. Las fechas no se desplazan. |
| HU-03 | Única transición a `completed`, con al menos una serie (DP-09). Finalizar una sesión ya `completed` es idempotente. `409` sobre `partial` o `skipped` y fuera del día. La inscripción pasa a `finished` al no quedar sesiones `planned`. Progreso con recuentos separados, adherencia según DP-13 y comparación entre lo prescrito y lo realizado. |

#### Trazabilidad

| Historia | Sección 1 | Sección 2 | Sección 3 | Sección 4 | Pruebas propuestas |
|----------|-----------|-----------|-----------|-----------|--------------------|
| HU-01 | P2, P3; F2, F3, F4; RP1–RP4; CE1, CE2 | Módulos `profile`, `programs` y `enrollments`; `scheduler` y `WEEKLY_SEQUENCES`; flujo 1 y "Carreras en la activación" | `users`, `programs`, `session_templates`, `template_exercises`, `enrollments`, `scheduled_sessions`; `ux_enrollments_one_active` | `PATCH /api/profile`, `GET /api/programs/…`, `POST /api/enrollments`, `GET /api/enrollments/active` | Unidad del `scheduler` (2.6); API-01–06, API-15–17, API-34, API-40, API-41 |
| HU-02 | P4, P5; F5, F7, F9; RP5; CE3, CE4, CE5 | Módulo `sessions`; T-registro, T-cierre y protocolo de concurrencia; `sessionLifecycle`; reconciliación en `GET` | `scheduled_sessions`, `set_logs`, `template_exercises`, `exercises`; reglas 1, 2, 4 y 8 | `GET /api/sessions/today`, `GET /api/sessions/{id}`, `POST`, `PATCH` y `DELETE …/sets` | C1, C2, C5, C6; API-13, API-14, API-18–21, API-25–33, API-44; E2E con 320 px |
| HU-03 | P5; F6, F8; RP6; CE4 | T-finalizar y bloqueo de la inscripción; módulo `progress` | `scheduled_sessions`, `enrollments`, `set_logs`; regla 5; consultas de progreso | `POST …/complete`, `GET …/progress`, `GET …/progress/exercises`, `GET /api/enrollments` | C4a–C4d, C7; API-12, API-21–24, API-42, API-43; E2E del flujo principal |

#### Dependencias y decisiones

- **Orden de implementación:** primero HU-01, después HU-02 y por último HU-03. HU-03 necesita el registro de HU-02, porque finalizar exige al menos una serie (DP-09).
- **Fuera de estas historias**, aunque son Imprescindibles: el registro y el inicio de sesión (F1) son un requisito técnico de las tres, pero no tienen historia propia por el límite de tres que fija la plantilla. Lo mismo ocurre con el cierre automático (F7), que se reparte entre HU-02 (cierre de la sesión) y HU-03 (fin del programa).
- **Decisiones del Product Owner, todas [Confirmada]** (registro DP-01 a DP-17 en 1.2):
  - HU-01: DP-01, DP-02, DP-03, DP-04, DP-06, DP-07 y DP-14;
  - HU-02: DP-08, DP-10 y DP-11;
  - HU-03: DP-09, DP-12, DP-13 y DP-14;
  - las tres: DP-15.

  Queda por definir el **contenido** de los 3 programas (1.2), que no es una decisión DP.

#### Backlog ampliado del MVP [Propuesta]

> **Qué es este apartado.** Es una ampliación que **complementa** las tres historias oficiales de la plantilla, sin sustituirlas:
> - HU-01, HU-02 y HU-03 se mantienen como historias de **alto nivel**;
> - las historias HU-04 a HU-23 las descomponen en incrementos pequeños, verificables y entregables por separado.
>
> Igual que el resto de la sección:
> - ~~no hay nada implementado~~ **Actualizado (2026-12-05, DOC-D3-001):** HU-04 (crear cuenta) está implementada en el backend (DEV-004) y en la interfaz (S-01, DEV-007). HU-05 (iniciar, mantener y cerrar la sesión) está implementada en el backend (DEV-004) y solo en parte en la interfaz: la sesión se restaura al recargar (S-03), pero faltan el inicio de sesión (S-02), el cierre y la vuelta al acceso cuando la sesión caduca (DEV-007). Las historias HU-06 a HU-23 no están implementadas. Ninguna historia se da por terminada aquí;
> - las pruebas citadas son propuestas, salvo las de la parte ya implementada de HU-04 y HU-05, que existen y se ejecutan en la CI (2.6);
> - las decisiones del Product Owner están confirmadas y se citan por su identificador (DP-01 a DP-17, en 1.2). El campo "Pendiente" de cada historia recoge solo lo que todavía no está definido.
>
> Los criterios que ya están en HU-01 a HU-03 no se repiten: se citan como "HU-0X, criterio N".

**Prioridades.** La sección 1 solo distingue **Imprescindible** y **Deseable**. Aquí se traducen así:
- **Must Have** = Imprescindible.
- **Should Have** = Deseable, o algo que no está como funcionalidad propia en F1–F10 pero se deduce de la sección 1 (se indica en cada caso).
- **Could Have:** no se usa, porque la sección 1 no define nada de ese nivel.

Las prioridades marcadas como *(propuesta)* no vienen literalmente de la sección 1. La única que lo estaba, la de HU-21, la confirmó el Product Owner como Should (DP-16).

**Nombres de pantallas.** Las historias, tanto HU-01 a HU-03 como el backlog, nombran pantallas y botones en español ("Hoy", "Calendario", "Finalizar"). Son descripciones funcionales, no los textos de la interfaz. La interfaz del MVP es solo en inglés, y su navegación confirmada es **Today · Program · Progress · Profile**:
- "Hoy" corresponde a *Today*;
- el calendario, el catálogo y el programa activo están en *Program*.

Las etiquetas exactas están en `docs/design-system.md` (secciones 4–6). El calendario sigue siendo una funcionalidad del MVP (HU-12).

##### Criterios de aceptación comunes (CT)

Se aplican a **todas** las historias del backlog. No se repiten en cada una:

- **CT-01 · Diseño adaptable:**
  - **Dado** un *viewport* de entre 320 px y escritorio,
  - **cuando** se usa la pantalla de la historia,
  - **entonces** no hay desplazamiento horizontal y las acciones principales son accesibles con una mano (CE5, 1.3).
- **CT-02 · Carga y errores:**
  - **Dado** una petición en curso o fallida,
  - **cuando** se muestra la pantalla,
  - **entonces**:
    - se ve un estado de carga;
    - si la petición falla, se ve un mensaje comprensible según el `error.code` (sección 4);
    - ante un `503`, la pantalla ofrece reintentar;
    - las listas vacías tienen un estado vacío explícito.
- **CT-03 · Accesibilidad básica:**
  - **Dado** cualquier control,
  - **cuando** se usa con lector de pantalla o con teclado,
  - **entonces**:
    - tiene una etiqueta accesible;
    - el foco es visible;
    - los errores se anuncian (`aria-live`);
    - los objetivos táctiles miden al menos 44 × 44 px;
    - los estados de sesión no dependen solo del color (T-02).
- **CT-04 · Operaciones protegidas:**
  - **Dado** una operación sobre datos del atleta,
  - **cuando** se hace sin sesión válida, sin la protección CSRF o sobre un recurso de otro atleta,
  - **entonces**, respectivamente, la respuesta es `401`, `403` o el mismo `404` que para un recurso inexistente, y no cambia nada (2.5 y sección 4).
- **CT-05 · Sin envíos duplicados:**
  - **Dado** una acción que modifica datos,
  - **cuando** el usuario pulsa dos veces o falla la red,
  - **entonces** se envía una sola petición y, antes de reintentar, se consulta el estado actual (sección 4, "Reintentos e idempotencia").
- **CT-06 · Fechas locales:**
  - **Dado** una fecha de sesión,
  - **cuando** se muestra,
  - **entonces** se presenta tal como la devuelve la API, como fecha local del atleta (`YYYY-MM-DD`), sin convertirla con la zona del navegador (3.2).

##### A. Autenticación y perfil

**HU-04 — Crear mi cuenta**
> **Como** atleta nuevo, **quiero** registrarme con mi email y una contraseña, **para** guardar mi programa y mi progreso.

- **Valor:** es la puerta de entrada. Sin cuenta no se puede guardar nada (F1).
- **Prioridad:** Must Have.
- **Alto nivel:** requisito previo de HU-01 a HU-03.
- **Requisitos:** F1 y CE1.
- **Endpoints:** `POST /api/auth/register`.
- **Entidades:** `users`.
- **Dependencias:** ninguna.
- **Criterios:**
  1. **Dado** un email no registrado y una contraseña válida, **cuando** me registro, **entonces** se crea la cuenta, quedo con la sesión iniciada y mi zona horaria se toma del navegador.
  2. **Dado** un email ya registrado, **cuando** intento registrarme, **entonces** veo que ese email ya tiene cuenta (`409`) y no se crea otra.
  3. **Dado** un email mal formado o una contraseña más corta que el mínimo, **cuando** envío el formulario, **entonces** veo el error junto al campo (`400`).
- **Casos negativos:**
  - registro desde otro origen → `403`;
  - superar el límite de peticiones → `429` con un mensaje de espera.
- **Pendiente:**
  - ~~la longitud mínima de la contraseña se fijará al implementar (2.5)~~ **Resuelto en DEV-004:** de 12 a 128 caracteres;
  - el `409` revela que la cuenta existe: es un riesgo aceptado provisionalmente (sección 4).

**HU-05 — Iniciar sesión, mantenerla y cerrarla**
> **Como** atleta registrado, **quiero** iniciar sesión, seguir conectado al volver a abrir la app y poder cerrar sesión, **para** acceder a mis datos de forma segura.

- **Valor:** acceso diario sin fricción y control sobre la sesión (F1).
- **Prioridad:** Must Have.
- **Alto nivel:** requisito previo de HU-01 a HU-03.
- **Requisitos:** F1.
- **Endpoints:** `POST /api/auth/login`, `GET /api/auth/me` y `POST /api/auth/logout`.
- **Entidades:** `users` (`token_version`).
- **Dependencias:** HU-04.
- **Criterios:**
  1. **Dado** unas credenciales correctas, **cuando** inicio sesión, **entonces** entro en la app y, al recargar la página, sigo dentro (`GET /api/auth/me`).
  2. **Dado** un email inexistente o una contraseña incorrecta, **cuando** inicio sesión, **entonces** veo el mismo mensaje genérico en los dos casos (`401`).
  3. **Dado** que tengo la sesión iniciada, **cuando** la cierro, **entonces** vuelvo a la pantalla de acceso, y la sesión queda cerrada en todos mis dispositivos (2.5).
  4. **Dado** que mi sesión ha caducado, **cuando** hago cualquier acción, **entonces** vuelvo a la pantalla de acceso (`401`).
- **Casos negativos:**
  - intento de *login CSRF* desde otro sitio → `403`;
  - usar la cookie anterior después de cerrar sesión → `401` (API-09).
- **Decisión:** la sesión dura 7 días, sin renovación automática (DP-15). **Pendiente:** ninguno propio.

**HU-06 — Configurar mis días de entrenamiento**
> **Como** atleta, **quiero** elegir entre 2 y 6 días fijos de la semana, **para** que el programa se ajuste a mi disponibilidad.

- **Valor:** adaptar el programa a la vida real del atleta (P3, F2).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01.
- **Requisitos:** F2.
- **Endpoints:** `GET` y `PATCH /api/profile`.
- **Entidades:** `users.available_weekdays`.
- **Dependencias:** HU-05.
- **Criterios:**
  - HU-01, criterio 1.
  - **Dado** que no he configurado mis días, **cuando** abro el perfil, **entonces** la app me pide elegirlos antes de activar un programa.
  - **Dado** un programa activo, **cuando** abro mis días, **entonces** el selector aparece desactivado y explica por qué. Si se intenta el cambio igualmente, la API responde `409` y el perfil no cambia (DP-06; HU-01, criterio 9).
- **Casos negativos:** 1 o 7 días, o días repetidos → `400`, y el perfil no cambia.
- **Decisión:** los días no se pueden cambiar con un programa activo (DP-06). La zona horaria sí (HU-07). **Pendiente:** ninguno propio.

**HU-07 — Revisar y ajustar mi zona horaria**
> **Como** atleta, **quiero** ver y, si hace falta, corregir la zona horaria con la que se calcula mi "hoy", **para** que mis sesiones se abran y cierren en mi día real.

- **Valor:** el cierre automático y la sesión del día dependen de la zona horaria del usuario (F7, RP5).
- **Prioridad:** Must Have. F1 y F2 no mencionan la zona horaria, pero el cierre según la zona del usuario está confirmado. Que sea editable es una [Propuesta] de 2.2.
- **Alto nivel:** HU-01 y HU-02.
- **Requisitos:** F7 (zona del usuario).
- **Endpoints:** `GET` y `PATCH /api/profile`.
- **Entidades:** `users.timezone`.
- **Dependencias:** HU-04, que la toma del navegador al registrarse.
- **Criterios:**
  1. **Dado** mi perfil, **cuando** lo abro, **entonces** veo la zona horaria detectada, por ejemplo `Europe/Madrid`.
  2. **Dado** una zona IANA válida, **cuando** la guardo, **entonces** el "hoy" de la app pasa a calcularse con ella.
  3. **Dado** un programa activo, **cuando** cambio de zona, **entonces** se me avisa de que las fechas no cambian y solo cambia cuándo vence cada sesión (riesgo aceptado en 2.1).
- **Casos negativos:** una zona que no es válida → `400`.
- **Pendiente:** ninguno propio. El riesgo de cambiar de zona con un programa activo está aceptado en 2.1.

##### B. Programas de entrenamiento

**HU-08 — Explorar el catálogo de programas**
> **Como** atleta, **quiero** ver los programas disponibles con su nivel, objetivo y duración, **para** elegir el que encaja conmigo.

- **Valor:** decidir con información (P1, F3).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01.
- **Requisitos:** F3.
- **Endpoints:** `GET /api/programs`.
- **Entidades:** `programs` y `session_templates` (para `slots`).
- **Dependencias:** HU-05 y las *seeds* de T-03.
- **Criterios:**
  1. **Dado** el catálogo cargado, **cuando** lo abro, **entonces** veo cada programa con su nombre, nivel, objetivo y duración en semanas.
  2. **Dado** mis días configurados, **cuando** veo el catálogo, **entonces** distingo qué programas son compatibles con mi número de días.
- **Casos negativos:** catálogo vacío → un estado vacío explícito (CT-02).
- **Decisiones:** 3 programas de 6 semanas (DP-02, DP-04), y "intermedio" como criterio orientativo, sin bloqueo del acceso (DP-03).
- **Pendiente:** el contenido de los 3 programas (1.2).

**HU-09 — Ver el detalle de un programa y sus prescripciones**
> **Como** atleta, **quiero** ver la secuencia semanal que me tocaría y los ejercicios prescritos de cada sesión, **para** saber qué voy a entrenar antes de inscribirme.

- **Valor:** transparencia sobre el plan antes de comprometerse (F3, paso 3 del flujo principal).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01.
- **Requisitos:** F3 y RP3.
- **Endpoints:** `GET /api/programs/{programId}` y `GET /api/programs/{programId}/templates/{templateId}`.
- **Entidades:** `programs`, `session_templates`, `template_exercises` y `exercises`.
- **Dependencias:** HU-08.
- **Criterios:**
  1. **Dado** mis días configurados, **cuando** abro un programa, **entonces** veo la secuencia que me corresponde según la tabla de 1.2 (HU-01, criterio 2).
  2. **Dado** una plantilla (por ejemplo, Push A), **cuando** la abro, **entonces** veo, para cada semana, sus ejercicios en orden con las series, las repeticiones o el tiempo, y el descanso.
  3. **Dado** que no he configurado mis días, **cuando** abro un programa, **entonces** veo sus plantillas y se me indica que configure mis días para ver mi secuencia.
- **Casos negativos:** una plantilla que no pertenece al programa → `404`.
- **Decisión:** repeticiones fijas, por ejemplo 3 × 8 (DP-05). **Pendiente:** el contenido de las prescripciones (1.2).

**HU-10 — Activar un programa**
> **Como** atleta, **quiero** confirmar un programa compatible, **para** que se genere mi calendario completo.

- **Valor:** convierte la elección en un plan con fechas (F4).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01, que es su desarrollo directo.
- **Requisitos:** F4 y RP1–RP4.
- **Endpoints:** `POST /api/enrollments`.
- **Entidades:** `enrollments` y `scheduled_sessions`.
- **Dependencias:** HU-06 y HU-09.
- **Criterios:** HU-01, criterios 3–8. Además:
  - **Dado** la pantalla de confirmación, **cuando** la reviso, **entonces** veo el día de inicio y el número total de sesiones antes de confirmar.
- **Casos negativos:**
  - dos activaciones simultáneas → solo una inscripción activa (API-15);
  - programa incompatible → `422`.
- **Decisiones:** un solo programa activo (DP-07), primera sesión el día elegido posterior a la activación (DP-01) y abandono fuera del MVP (DP-14).
- **Pendiente:** ninguno propio.

**HU-11 — Consultar mi programa activo**
> **Como** atleta, **quiero** ver qué programa tengo activo y en qué fechas empieza y termina, **para** orientarme en mi plan.

- **Valor:** contexto permanente del plan en curso (F4, F5).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01.
- **Requisitos:** F4 y F5.
- **Endpoints:** `GET /api/enrollments/active`.
- **Entidades:** `enrollments` y `programs`.
- **Dependencias:** HU-10.
- **Criterios:**
  1. **Dado** un programa activo, **cuando** abro la app, **entonces** veo su nombre, los días elegidos, la fecha de inicio y la de fin.
  2. **Dado** que no tengo ningún programa activo, **cuando** abro la app, **entonces** se me invita a elegir uno del catálogo.
- **Casos negativos:** un programa cuya última sesión ya venció aparece como terminado, no como activo, tras la reconciliación.
- **Decisión:** un solo programa activo (DP-07). **Pendiente:** ninguno propio.

##### C. Calendario y sesiones

**HU-12 — Ver mi calendario con el estado de cada sesión**
> **Como** atleta, **quiero** ver todas las sesiones de mi programa con su fecha y su estado, **para** saber qué he hecho y qué me queda.

- **Valor:** visión completa del plan y de la constancia (P2, P5, F5).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-01 y HU-02.
- **Requisitos:** F5 y RP4.
- **Endpoints:** `GET /api/enrollments/{enrollmentId}/sessions`.
- **Entidades:** `scheduled_sessions` y `session_templates`.
- **Dependencias:** HU-10.
- **Criterios:**
  1. **Dado** un programa activo, **cuando** abro el calendario, **entonces** veo las sesiones en orden, cada una con su fecha local, su plantilla (por ejemplo, Push A), su semana del programa y su estado.
  2. **Dado** sesiones en los cuatro estados, **cuando** las veo, **entonces** distingo con texto e icono si están pendientes (`planned`), completadas (`completed`), parciales (`partial`) u omitidas (`skipped`) (CT-03).
  3. **Dado** una sesión omitida, **cuando** reviso las siguientes, **entonces** conservan su fecha original (RP5).
- **Casos negativos:** el calendario de otro atleta → `404`.
- **Pendiente:** ninguno propio.

**HU-13 — Ver la sesión de hoy o la próxima**
> **Como** atleta, **quiero** abrir la app y ver directamente la sesión que me toca hoy, o la próxima si hoy no entreno, **para** empezar a entrenar sin buscarla.

- **Valor:** es la acción principal del uso diario (1.3).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-02.
- **Requisitos:** F5.
- **Endpoints:** `GET /api/sessions/today`.
- **Entidades:** `scheduled_sessions`, `template_exercises` y `set_logs`.
- **Dependencias:** HU-10.
- **Criterios:**
  - HU-02, criterio 1.
  - **Dado** que hoy ya finalicé mi sesión, **cuando** abro "Hoy", **entonces** la veo como completada y sin acciones de registro.
  - **Dado** que mi programa terminó, **cuando** abro "Hoy", **entonces** no veo ninguna sesión y se me dirige al resumen (HU-22).
- **Casos negativos:** sin programa activo → estado vacío con acceso al catálogo.
- **Decisión:** un solo programa activo (DP-07), así que hay una sola sesión "de hoy". **Pendiente:** ninguno propio.

**HU-14 — Consultar el detalle de cualquier sesión**
> **Como** atleta, **quiero** abrir una sesión pasada o futura y ver su prescripción y, si la hubo, mi ejecución, **para** prepararme o revisar lo que hice.

- **Valor:** revisar sesiones concretas, incluidas las `partial` con sus registros (F5, F9).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-02 y HU-03.
- **Requisitos:** F5 y F9.
- **Endpoints:** `GET /api/sessions/{sessionId}`.
- **Entidades:** `scheduled_sessions`, `template_exercises`, `exercises` y `set_logs`.
- **Dependencias:** HU-12.
- **Criterios:**
  1. **Dado** una sesión futura, **cuando** la abro, **entonces** veo la prescripción de su semana sin poder registrar.
  2. **Dado** una sesión `partial` o `completed`, **cuando** la abro, **entonces** veo sus series registradas junto a la prescripción, en modo solo lectura.
  3. **Dado** una sesión `skipped`, **cuando** la abro, **entonces** veo que se omitió y que no tiene registros.
- **Casos negativos:** la sesión de otro atleta → `404`.
- **Pendiente:** ninguno propio.

##### D. Ejecución del entrenamiento

Las historias HU-15 a HU-17 comparten las **validaciones de estado y de fecha local** de HU-02 (criterios 4 y 5) y de HU-03 (criterios 3 y 4):
- solo se puede actuar sobre una sesión `planned` cuya fecha es hoy en la zona del atleta;
- los estados finales no admiten cambios (`409`).

**HU-15 — Registrar una serie realizada**
> **Como** atleta, **quiero** anotar las repeticiones o el tiempo de cada serie mientras entreno, **para** conservar mi desempeño real.

- **Valor:** el dato de desempeño que distingue a Cali Coach de un simple control de asistencia (P4, F9).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-02.
- **Requisitos:** F9 y CE4.
- **Endpoints:** `POST /api/sessions/{sessionId}/sets`.
- **Entidades:** `set_logs` y `template_exercises`.
- **Dependencias:** HU-13.
- **Criterios:**
  - HU-02, criterios 2, 6 y 7.
  - **Dado** un ejercicio medido en repeticiones, **cuando** registro una serie, **entonces** el formulario me pide repeticiones. Si se mide en tiempo, me pide segundos.
  - **Dado** una serie guardada, **cuando** vuelvo a la sesión, **entonces** la veo en su posición (serie 1, 2, 3…).
- **Casos negativos:**
  - una prescripción de otra plantilla o semana → `422` (API-29, API-30);
  - doble envío → una sola serie (API-18, API-19);
  - una sesión que no es de hoy → `409`.
- **Decisiones:**
  - solo las series prescritas; una de más → `422` (DP-10);
  - segundos en los ejercicios por tiempo (DP-11);
  - solo en la fecha programada (DP-08).
- **Pendiente:** ninguno propio.

**HU-16 — Corregir o eliminar una serie registrada**
> **Como** atleta, **quiero** corregir una serie mal anotada o eliminarla, **para** que mi registro refleje lo que hice.

- **Valor:** fiabilidad del historial de desempeño (F9).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-02.
- **Requisitos:** F9.
- **Endpoints:** `PATCH` y `DELETE /api/sessions/{sessionId}/sets/{setId}`.
- **Entidades:** `set_logs`.
- **Dependencias:** HU-15.
- **Criterios:**
  - HU-02, criterio 3.
  - **Dado** una serie, **cuando** cambio sus repeticiones, **entonces** se guarda el nuevo valor y la sesión sigue `planned`.
  - **Dado** que elimino todas las series de la sesión de hoy, **cuando** termina el día sin finalizarla, **entonces** la sesión se cierra como `skipped` (2.2).
- **Casos negativos:**
  - editar o eliminar en una sesión cerrada → `409` (API-25);
  - una serie que no pertenece a la sesión → `404` (API-14).
- **Pendiente:** ninguno propio.

**HU-17 — Finalizar explícitamente mi sesión**
> **Como** atleta, **quiero** marcar como terminada la sesión de hoy cuando acabo, **para** que cuente como completada.

- **Valor:** es la única forma de llegar a `completed`, y distingue lo terminado de lo empezado (F6).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-03.
- **Requisitos:** F6.
- **Endpoints:** `POST /api/sessions/{sessionId}/complete`.
- **Entidades:** `scheduled_sessions` y `enrollments`.
- **Dependencias:** HU-13 y HU-15, porque finalizar exige al menos una serie registrada (DP-09).
- **Criterios:**
  - HU-03, criterios 1–5.
  - **Dado** el botón "Finalizar", **cuando** lo pulso, **entonces** se me pide confirmarlo y, tras confirmar, la sesión aparece completada y sin acciones de registro.
  - **Dado** una sesión de hoy sin ninguna serie, **cuando** la veo, **entonces** el botón "Finalizar" aparece desactivado y explica que hace falta al menos una serie. Si se intenta igualmente, la API responde `409` (DP-09; API-47).
- **Casos negativos:**
  - finalizar sin la protección CSRF → `403`;
  - finalizar una sesión de otro día → `409` (API-23).
- **Decisión:** finalizar exige al menos una serie, aunque no todas las prescritas (DP-09). **Pendiente:** ninguno propio.

**HU-18 — Ver cerradas automáticamente las sesiones que no finalicé**
> **Como** atleta, **quiero** que una sesión que no finalicé se cierre sola al terminar su día, como parcial si registré algo o como omitida si no, **para** que mi calendario y mi progreso reflejen lo que realmente pasó.

- **Valor:** un historial veraz sin intervención manual (F7, P2).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-02 y HU-03.
- **Requisitos:** F7, RP5 y CE3.
- **Endpoints:** no tiene uno propio. Se observa en los `GET` que reconcilian (sección 4, convenciones).
- **Entidades:** `scheduled_sessions`, `set_logs` y `enrollments`.
- **Dependencias:** HU-12 o HU-13 para verlo, y HU-15 para el caso `partial`.
- **Criterios:**
  - HU-02, criterios 8–10.
  - **Dado** que la sesión vencida era la última `planned` del programa, **cuando** se cierra, **entonces** el programa aparece terminado (RP6).
- **Casos negativos:** una serie justo antes de medianoche mientras se cierra la sesión → `partial` y la serie se conserva (C1).
- **Pendiente:** ninguno propio. Mantener la reconciliación en los `GET` es un compromiso técnico [Propuesta] de 2.2, no una decisión del Product Owner.

##### E. Historial y progreso

**HU-19 — Consultar el resumen de progreso de mi programa**
> **Como** atleta, **quiero** ver en qué semana estoy y cuántas sesiones he completado, dejado a medias u omitido, **para** valorar mi constancia.

- **Valor:** el reconocimiento del progreso motiva (P5, F8).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-03.
- **Requisitos:** F8 y CE4.
- **Endpoints:** `GET /api/enrollments/{enrollmentId}/progress`.
- **Entidades:** `scheduled_sessions` y `enrollments`.
- **Dependencias:** HU-10 y HU-18, para tener recuentos de sesiones cerradas.
- **Criterios:**
  - HU-03, criterio 6.
  - **Dado** que aún no hay ninguna sesión cerrada, **cuando** abro el progreso, **entonces** la adherencia aparece como "sin datos" y no como 0 %.
- **Casos negativos:** el progreso de otro atleta → `404`.
- **Decisión:** adherencia = `100 × (completed + 0,5 × partial) / (completed + partial + skipped)`, solo sobre las sesiones evaluables; "sin datos" si no hay ninguna (DP-12, DP-13). **Pendiente:** ninguno propio.

**HU-20 — Comparar lo prescrito con lo que realicé**
> **Como** atleta, **quiero** ver, por ejercicio, lo que me pedía el programa frente a lo que hice en cada sesión, **para** detectar avances o estancamientos.

- **Valor:** detectar estancamientos con datos (P4, F8, F9).
- **Prioridad:** Must Have.
- **Alto nivel:** HU-03.
- **Requisitos:** F8 y F9.
- **Endpoints:** `GET /api/enrollments/{enrollmentId}/progress/exercises`.
- **Entidades:** `set_logs`, `template_exercises`, `exercises` y `scheduled_sessions`.
- **Dependencias:** HU-15.
- **Criterios:**
  - HU-03, criterio 7.
  - **Dado** un ejercicio concreto, **cuando** filtro por él, **entonces** veo su evolución en orden de fecha.
- **Casos negativos:** un ejercicio sin registros → estado vacío. Las sesiones `skipped` no aparecen.
- **Decisión:** los ejercicios por tiempo se comparan en segundos, sin convertirlos en repeticiones (DP-11). **Pendiente:** ninguno propio.

**HU-21 — Consultar mis programas anteriores**
> **Como** atleta, **quiero** ver los programas que ya terminé, con su calendario y su progreso, **para** conservar mi historial.

- **Valor:** historial a largo plazo (P5).
- **Prioridad:** Should Have, confirmada por DP-16. No es una funcionalidad propia en F1–F10; se deduce del "historial de sesiones" de P5 y de HU-03 (criterio 8).
- **Alto nivel:** HU-03.
- **Requisitos:** F8 (P5).
- **Endpoints:**
  - `GET /api/enrollments`;
  - `GET /api/enrollments/{enrollmentId}`;
  - `GET /api/enrollments/{enrollmentId}/sessions`;
  - `GET /api/enrollments/{enrollmentId}/progress`.
- **Entidades:** `enrollments`, `programs` y `scheduled_sessions`.
- **Dependencias:** HU-19 y HU-22.
- **Criterios:**
  1. **Dado** varias inscripciones, **cuando** abro el historial, **entonces** las veo de la más reciente a la más antigua, con su estado.
  2. **Dado** una inscripción terminada, **cuando** la abro, **entonces** veo su calendario y su progreso en modo solo lectura.
- **Casos negativos:** la inscripción de otro atleta → `404`.
- **Decisión:** sigue siendo Should. No forma parte del recorrido obligatorio, y los datos y endpoints del historial se conservan (DP-16). **Pendiente:** ninguno propio.

**HU-22 — Ver el resumen al terminar el programa e inscribirme en otro**
> **Como** atleta, **quiero** ver un resumen cuando acabo un programa y poder elegir el siguiente, **para** continuar progresando.

- **Valor:** cierra el ciclo del programa y da continuidad (paso 8 del flujo principal, RP6).
- **Prioridad:** Must Have. Forma parte del flujo principal confirmado (1.3, paso 8).
- **Alto nivel:** HU-03.
- **Requisitos:** F4, F8 y RP6.
- **Endpoints:**
  - `GET /api/enrollments/active`, que devuelve `null`;
  - `GET /api/enrollments/{enrollmentId}/progress`;
  - `POST /api/enrollments`.
- **Entidades:** `enrollments` y `scheduled_sessions`.
- **Dependencias:** HU-17, HU-18 y HU-19.
- **Criterios:**
  1. **Dado** que mi última sesión `planned` se finaliza o se cierra, **cuando** abro la app, **entonces** veo el resumen del programa terminado: recuentos y adherencia.
  2. **Dado** el resumen, **cuando** elijo otro programa, **entonces** puedo activarlo (HU-01, criterio 7).
- **Casos negativos:** si quedan sesiones de hoy o futuras, el programa no se considera terminado y no se puede activar otro (`409`, API-41).
- **Decisiones:** un solo programa activo (DP-07) y abandono fuera del MVP (DP-14). **Pendiente:** ninguno propio.

##### Mejoras posteriores (no bloquean el recorrido principal)

**HU-23 — Ver hitos de reconocimiento**
> **Como** atleta, **quiero** ver hitos sencillos, como mi primera sesión, mi primera semana completa o mi programa terminado, **para** sentir reconocido mi progreso.

- **Valor:** motivación adicional (P5).
- **Prioridad:** Should Have (F10, Deseable).
- **Alto nivel:** HU-03, que lo deja fuera de su alcance.
- **Requisitos:** F10.
- **Endpoints:** **ninguno en la sección 4.** Habría que definirlo en el contrato antes de implementarlo; se calcularía a partir del historial, sin tablas nuevas (3.2).
- **Entidades:** `scheduled_sessions` y `enrollments`.
- **Dependencias:** HU-19 y HU-22.
- **Criterios:** se definirán cuando se especifique. Los ejemplos de hitos vienen de F10.
- **Decisión:** mejora posterior. Sin insignias, recompensas ni notificaciones en el MVP; la historia se conserva (DP-17). **Pendiente:** la definición de cada hito y su endpoint, cuando se planifique.

##### Fuera de alcance del MVP

No se crean historias para lo siguiente, porque está excluido en 1.2 o necesita decisiones o cambios de arquitectura:
- Recomendaciones o generación de programas mediante IA.
- PWA y Capacitor.
- Reabrir o reprogramar sesiones.
- Programas propios y panel de administración.
- Contenido multimedia, funciones sociales, nutrición, *wearables* y pagos.
- Gamificación más allá de F10.
- **Excluido por decisión del Product Owner:**
  - varios programas activos a la vez (DP-07);
  - abandonar o cancelar un programa (DP-14);
  - cambiar los días con un programa activo (DP-06).
- **No están en F1:** cambio de contraseña, verificación del email y eliminación de la cuenta.

##### Resumen del backlog y cobertura de requisitos

| Historia | Título | Prioridad | Alto nivel |
|----------|--------|-----------|------------|
| HU-04 | Crear mi cuenta | Must | Requisito previo |
| HU-05 | Iniciar sesión, mantenerla y cerrarla | Must | Requisito previo |
| HU-06 | Configurar mis días de entrenamiento | Must | HU-01 |
| HU-07 | Revisar y ajustar mi zona horaria | Must | HU-01, HU-02 |
| HU-08 | Explorar el catálogo | Must | HU-01 |
| HU-09 | Detalle del programa y prescripciones | Must | HU-01 |
| HU-10 | Activar un programa | Must | HU-01 |
| HU-11 | Consultar mi programa activo | Must | HU-01 |
| HU-12 | Calendario con estados | Must | HU-01, HU-02 |
| HU-13 | Sesión de hoy o la próxima | Must | HU-02 |
| HU-14 | Detalle de cualquier sesión | Must | HU-02, HU-03 |
| HU-15 | Registrar una serie | Must | HU-02 |
| HU-16 | Corregir o eliminar una serie | Must | HU-02 |
| HU-17 | Finalizar mi sesión | Must | HU-03 |
| HU-18 | Cierre automático visible | Must | HU-02, HU-03 |
| HU-19 | Resumen de progreso | Must | HU-03 |
| HU-20 | Prescrito frente a realizado | Must | HU-03 |
| HU-21 | Programas anteriores | Should (DP-16) | HU-03 |
| HU-22 | Resumen final e inscripción en otro programa | Must | HU-03 |
| HU-23 | Hitos de reconocimiento | Should | — |

| Requisito | Prioridad en la sección 1 | Historias que lo cubren |
|-----------|---------------------------|-------------------------|
| F1 Registro e inicio de sesión | Imprescindible | HU-04, HU-05 |
| F2 Disponibilidad | Imprescindible | HU-06, más la zona horaria de HU-07 |
| F3 Catálogo | Imprescindible | HU-08, HU-09 |
| F4 Inscripción y calendario | Imprescindible | HU-10, HU-11, HU-22 |
| F5 Sesión del día y calendario | Imprescindible | HU-12, HU-13, HU-14 |
| F6 Finalizar sesión | Imprescindible | HU-17 |
| F7 Cierre automático | Imprescindible | HU-18, más la zona horaria de HU-07 |
| F8 Panel de progreso | Imprescindible | HU-19, HU-20, HU-21 |
| F9 Registro de ejecución | Imprescindible | HU-15, HU-16, HU-14 |
| F10 Hitos | Deseable | HU-23 (mejora posterior) |

**Todos los requisitos Imprescindibles (F1–F9) tienen al menos una historia Must Have.** El único Deseable (F10) queda como mejora posterior.

##### Matriz de trazabilidad

| Historia | Requisito | Alto nivel | Endpoints (sección 4) | Entidades (3.2) | Ticket | Prioridad |
|----------|-----------|------------|-----------------------|-----------------|--------|-----------|
| HU-04 | F1 | — | `POST /api/auth/register` | `users` | T-01, T-02, T-03 | Must |
| HU-05 | F1 | — | `POST …/login`, `GET …/me`, `POST …/logout` | `users` | T-01, T-02 | Must |
| HU-06 | F2 | HU-01 | `GET` y `PATCH /api/profile` | `users` | T-01, T-02, T-03 | Must |
| HU-07 | F7 | HU-01, HU-02 | `GET` y `PATCH /api/profile` | `users` | T-01, T-02 | Must |
| HU-08 | F3 | HU-01 | `GET /api/programs` | `programs`, `session_templates` | T-01, T-02, T-03 (*seeds*) | Must |
| HU-09 | F3 | HU-01 | `GET /api/programs/{id}`, `GET …/templates/{id}` | `programs`, `session_templates`, `template_exercises`, `exercises` | T-01, T-02, T-03 | Must |
| HU-10 | F4 | HU-01 | `POST /api/enrollments` | `enrollments`, `scheduled_sessions` | T-01, T-02, T-03 | Must |
| HU-11 | F4, F5 | HU-01 | `GET /api/enrollments/active` | `enrollments`, `programs` | T-01, T-02 | Must |
| HU-12 | F5 | HU-01, HU-02 | `GET /api/enrollments/{id}/sessions` | `scheduled_sessions`, `session_templates` | T-01, T-02 | Must |
| HU-13 | F5 | HU-02 | `GET /api/sessions/today` | `scheduled_sessions`, `template_exercises`, `set_logs` | T-01, T-02 | Must |
| HU-14 | F5, F9 | HU-02, HU-03 | `GET /api/sessions/{id}` | `scheduled_sessions`, `template_exercises`, `set_logs` | T-01, T-02 | Must |
| HU-15 | F9 | HU-02 | `POST /api/sessions/{id}/sets` | `set_logs`, `template_exercises` | T-01, T-02, T-03 | Must |
| HU-16 | F9 | HU-02 | `PATCH` y `DELETE …/sets/{setId}` | `set_logs` | T-01, T-02 | Must |
| HU-17 | F6 | HU-03 | `POST /api/sessions/{id}/complete` | `scheduled_sessions`, `enrollments` | T-01, T-02 | Must |
| HU-18 | F7 | HU-02, HU-03 | Los `GET` que reconcilian | `scheduled_sessions`, `set_logs`, `enrollments` | T-01, T-03 (consultas) | Must |
| HU-19 | F8 | HU-03 | `GET /api/enrollments/{id}/progress` | `scheduled_sessions`, `enrollments` | T-01, T-02, T-03 (consultas) | Must |
| HU-20 | F8, F9 | HU-03 | `GET …/progress/exercises` | `set_logs`, `template_exercises`, `exercises` | T-01, T-02, T-03 (consultas) | Must |
| HU-21 | F8 (P5) | HU-03 | `GET /api/enrollments`, `GET …/{id}`, `GET …/{id}/sessions`, `GET …/{id}/progress` | `enrollments`, `programs`, `scheduled_sessions` | T-01, T-02 | Should (DP-16) |
| HU-22 | F4, F8, RP6 | HU-03 | `GET …/active`, `GET …/progress`, `POST /api/enrollments` | `enrollments`, `scheduled_sessions` | T-01, T-02 | Must |
| HU-23 | F10 | — | Ninguno (por definir) | `scheduled_sessions`, `enrollments` | Ninguno de los actuales | Should |

Los criterios comunes CT-01 a CT-06 corresponden a T-02, en la interfaz, y CT-04 también a T-01, en el *middleware* y la autorización.

##### Incrementos funcionales propuestos

| Incremento | Historias | Capacidad que se puede verificar al terminarlo |
|------------|-----------|------------------------------------------------|
| **I1 · Acceso y perfil** | HU-04, HU-05, HU-06, HU-07 | Un atleta se registra, inicia y cierra sesión, y configura sus días y su zona horaria. Requiere el esquema de `users` (T-03). |
| **I2 · Catálogo** | HU-08, HU-09 | Con las *seeds* provisionales cargadas, el atleta explora los programas y ve su secuencia y sus prescripciones. |
| **I3 · Activación y calendario** | HU-10, HU-11, HU-12, HU-13 | El atleta activa un programa y ve su calendario completo y la sesión de hoy o la próxima. |
| **I4 · Ejecución** | HU-15, HU-16, HU-17, HU-14 | El atleta registra, corrige y borra series y finaliza la sesión de hoy. Las sesiones se pueden consultar en detalle. |
| **I5 · Cierre y fin de programa** | HU-18, HU-22 | Las sesiones vencidas se cierran como `partial` o `skipped`, y al terminar el programa se puede activar otro. |
| **I6 · Progreso y validación E2E** | HU-19, HU-20, HU-21, más CT-01 a CT-06 | Panel de progreso, comparación entre lo prescrito y lo realizado, e historial. Pruebas E2E del flujo completo en los dos perfiles (2.6). |
| *Posterior* | HU-23 | Hitos, cuando se definan su contrato y sus criterios. |

**Relación con el backlog técnico:** la sección 6 adelanta a I3 el núcleo técnico de la reconciliación (DEV-027) y su uso en la activación y en las lecturas (DEV-016 y DEV-017), porque el contrato de la sección 4 lo exige desde que existe la activación. En I3 las sesiones vencidas ya se ven como `skipped`; con series registradas (desde I4), como `partial`. I5 conserva la validación ampliada y la interfaz específica del cierre (HU-18 y HU-22). La capacidad que debe verificarse al cerrar cada incremento no cambia.

**Ajustes respecto al orden propuesto en el prompt:**
- La finalización (HU-17) se adelanta a I4, porque es la única forma de llegar a `completed` y forma parte del **primer recorrido mínimo**.
- El cierre automático (HU-18) va en I5, porque necesita registros (HU-15) para comprobar el caso `partial`.
- El historial (HU-21) pasa a I6, porque reutiliza las vistas de progreso.

**Primer recorrido mínimo de extremo a extremo**, al terminar I4: HU-04 (registro) → HU-06 (días) → HU-08 y HU-10 (elegir y activar) → HU-13 (sesión de hoy) → HU-15 (registrar una serie) → HU-17 (finalizar) → HU-12 (verla `completed` en el calendario). Cubre CE1 y la parte de CE4 sobre el registro. Necesita al menos un programa completo en las *seeds* para el N elegido.

##### Decisiones del Product Owner que afectan al backlog

Todas están **[Confirmada]**. El detalle está en el registro DP-01 a DP-17 de 1.2.

| Decisión confirmada | Historias afectadas |
|---------------------|---------------------|
| DP-07 Un solo programa activo | HU-10, HU-11, HU-13, HU-22 |
| DP-01 Primera sesión al día siguiente de la activación | HU-10 |
| DP-06 Días bloqueados con un programa activo | HU-06 |
| DP-02, DP-04, DP-05: 3 programas de 6 semanas, con repeticiones fijas | HU-08, HU-09, HU-10 |
| DP-03 "Intermedio" como criterio orientativo | HU-08 |
| DP-08 Registro solo en la fecha programada | HU-15, HU-16, HU-17 |
| DP-10 Solo las series prescritas | HU-15 |
| DP-11 Segundos en los ejercicios por tiempo | HU-15, HU-20 |
| DP-09 Finalizar exige al menos una serie | HU-17 |
| DP-12, DP-13 Fórmula de adherencia | HU-19, HU-22 |
| DP-14 Abandonar un programa: fuera del MVP | HU-10, HU-22 |
| DP-15 Sesión de 7 días, sin renovación | HU-05 |
| DP-16 HU-21 sigue siendo Should | HU-21 |
| DP-17 Hitos como mejora posterior | HU-23 |

Queda por definir el **contenido** de los 3 programas (1.2), que afecta a HU-08 y HU-09.

##### Inconsistencias detectadas (no corregidas en otras secciones)

| Punto | Detalle |
|-------|---------|
| Los tickets solo citan HU-01 a HU-03 | **Resuelto:** el backlog técnico de la sección 6 (DEV-001 a DEV-039) relaciona HU-04 a HU-23 con sus tickets. T-01 a T-03 siguen citando solo HU-01 a HU-03, porque son de alto nivel. |
| La zona horaria no aparece en F1 ni en F2 | La sección 1 confirma el cierre según la zona del usuario (F7, RP5), pero ninguna funcionalidad recoge su configuración. Que sea editable es una [Propuesta] de 2.2. HU-07 se asocia a F7. |
| El historial de programas anteriores no tiene funcionalidad propia | P5 menciona el "historial de sesiones" y HU-03 lo incluye, pero F8 no lo detalla. Por eso HU-21 llevaba prioridad *(propuesta)*; el Product Owner la confirmó como Should (DP-16). |
| F10 no tiene endpoint | La sección 4 no define ningún contrato para los hitos. HU-23 no se puede implementar sin ampliarla. |
| Dos niveles de prioridad frente a MoSCoW | La sección 1 usa Imprescindible y Deseable. La equivalencia con Must y Should es una propuesta de este backlog. |
| Límite de tres historias de la plantilla | Las tres historias oficiales se mantienen bajo sus marcadores. El backlog es un apartado complementario y no sustituye a esos marcadores. |

---

## 6. Tickets de Trabajo

> Documenta 3 de los tickets de trabajo principales del desarrollo, uno de backend, uno de frontend, y uno de bases de datos. Da todo el detalle requerido para desarrollar la tarea de inicio a fin teniendo en cuenta las buenas prácticas al respecto.

> **Estado de esta sección:** son los **tres tickets técnicos previstos** para implementar las historias HU-01 a HU-03. Ninguno está terminado: existen el andamiaje técnico de DEV-001 y la migración de `users` de DEV-002 (parte de T-03), sin pruebas de negocio. **Actualizado (2026-12-05, DOC-D3-001):** existen además, como partes de T-01, DEV-003 (base del backend) y DEV-004 (autenticación), los dos terminados, y, como partes de T-02, las bases parciales del frontend de DEV-038, DEV-039, DEV-006 y DEV-007. Tienen pruebas de autenticación y de registro (2.6), pero no hay pruebas de las reglas de negocio del MVP, que todavía no existen. T-01, T-02 y T-03 siguen sin terminar. Las pruebas citadas son **propuestas** de 2.6, 3.2 y la sección 4. La "Definición de terminado" describe condiciones **futuras** para cerrar cada ticket, no condiciones ya cumplidas. Las especificaciones detalladas no se repiten aquí: cada ticket remite a la sección correspondiente.
>
> Los tickets se numeran según la plantilla (backend, frontend, base de datos). El **orden de implementación recomendado** es distinto: T-03 → T-01 → T-02 (ver "Dependencias y orden de implementación").

**Ticket 1**

**T-01 — Backend: API REST, reglas de negocio, seguridad y concurrencia**

**Identificación**
- **Área:** backend (Node.js, Express y TypeScript, en un monolito modular, 2.1).
- **Prioridad:** Imprescindible.
- **Historias:** HU-01, HU-02 y HU-03.
- **Requisitos:** F1–F9. F10 (hitos, deseable) queda fuera.

**Objetivo**
- **Problema:** la SPA necesita una API que sea la **única fuente de verdad** sobre calendario, estados y progreso (2.2), y que aplique las reglas de negocio, la autorización y el protocolo de concurrencia aunque el cliente falle o se manipule.
- **Resultado esperado:** los 22 endpoints de la sección 4 funcionan con el contrato documentado:
  - autenticación con cookie JWT y CSRF;
  - perfil y catálogo;
  - activación con calendario materializado;
  - registro de series;
  - finalización explícita;
  - reconciliación de sesiones vencidas;
  - progreso.

**Alcance**
- **Incluido:**
  - módulos `auth`, `profile`, `programs`, `enrollments`, `sessions` y `progress`, con capas controlador → servicio → repositorio (2.2 y 2.3);
  - dominio puro (`scheduler`, `sessionLifecycle`, `WEEKLY_SEQUENCES` y `Clock`);
  - cadena de *middleware*;
  - formato de errores uniforme.
- **Responsabilidades técnicas:**
  - las transacciones T-activación, T-registro, T-finalizar y T-cierre, siguiendo el protocolo de 2.2;
  - el reloj inyectable;
  - la traducción de los errores SQL (`23505`, `40P01`, `55P03`) a HTTP.
- **Excluido:**
  - cambio de contraseña, porque no está en F1 (riesgo detectado en la sección 4);
  - abandonar un programa;
  - administración del catálogo;
  - `Idempotency-Key`;
  - hitos (F10);
  - la tarea programada opcional de reconciliación (2.2), que no es necesaria para que el sistema funcione correctamente;
  - las alternativas pendientes a la reconciliación en `GET`.

**Tareas técnicas**
1. **Configuración y arranque** (`shared/config`):
   - variables `NODE_ENV`, `APP_ORIGIN` y el secreto JWT de al menos 32 bytes;
   - cookie `session` solo con `NODE_ENV=development` o `test`;
   - con cualquier otro entorno, **negarse a arrancar** si la cookie no es `__Host-session` con `Secure` o si `APP_ORIGIN` no es `https` (2.5 y sección 4);
   - `trust proxy` y `helmet` con HSTS y CSP.
2. **Cadena de *middleware*** en el orden de la sección 4:
   - `X-Request-Id`;
   - CSRF, que comprueba `Origin`, o en su defecto `Sec-Fetch-Site` o `Referer`, más `X-CSRF-Protection`, en todo `POST`, `PUT`, `PATCH` y `DELETE`;
   - regla de cuerpo y tipo de contenido, incluidas las operaciones sin cuerpo;
   - límite de peticiones en `register` y `login`;
   - autenticación con comprobación de `token_version`;
   - validación Zod en modo estricto;
   - manejador central de errores con `{ error: { code, message, details, requestId } }`.
3. **`auth`:**
   - `register`, `login`, `me` y `logout`, con un *hash* de contraseña bcrypt o argon2 (2.5; la elección se hará al implementar) *(resuelto en DEV-004: Argon2id)*;
   - un *hash* de relleno cuando el email no existe, para que el tiempo de respuesta no lo revele;
   - `logout` incrementa `token_version`;
   - el JWT nunca va en el cuerpo de la respuesta.
4. **`profile`:** `GET` y `PATCH /api/profile`, con de 2 a 6 días distintos y una zona IANA válida. **Los días no se pueden cambiar con un programa activo** (DP-06): primero se reconcilia y después, con la fila de `users` bloqueada, se responde `409 AVAILABILITY_LOCKED` si hay una inscripción activa. La zona horaria sigue siendo editable.
5. **`programs`:** lectura del catálogo con los campos derivados `slots`, `weeklySequence` y `compatible`.
6. **Dominio puro:**
   - `WEEKLY_SEQUENCES` para N = 2…6 (tabla de 1.2);
   - `scheduler.generate({ today, weekdays, weeks, sequence, includeActivationDay })` con `includeActivationDay = false`, fijo (DP-01), determinista: `N × semanas` sesiones, hueco `sequence[i mod N]` y `weekNumber = floor(i / N) + 1`;
   - `sessionLifecycle.resolveClosure`;
   - `Clock`, configurable solo con `NODE_ENV=test`.
7. **`enrollments`:** el flujo 1 de 2.2:
   - reconciliación previa en su propia transacción;
   - comprobaciones, con `422` si falta algún dato;
   - `scheduler`;
   - T-activación en una sola transacción;
   - `23505` → `409`, sin reintentar.
8. **`sessions`:**
   - sesión de hoy, detalle y calendario;
   - T-registro para crear, editar y borrar series, con la regla 8 de 3.2 (la prescripción debe pertenecer a la plantilla y la semana de la sesión);
   - T-finalizar, con el orden de comprobación del paso 3 de 2.2;
   - T-cierre en SQL directo, con `READ COMMITTED`, `SELECT … ORDER BY id FOR UPDATE OF s`, la clasificación en una sentencia posterior y el bloqueo de la inscripción;
   - en todas: `SET LOCAL lock_timeout`, reintento acotado de la transacción completa ante `40P01` o `55P03`, y `503`.
9. **Reconciliación en `GET`:** solo en los `GET` que enumera la sección 4, en una transacción corta y separada de la lectura, y con las restricciones de 2.2.
10. **`progress`:** semana actual, recuentos por separado, adherencia con la fórmula de DP-13 sobre las sesiones evaluables de DP-12, y desempeño prescrito frente a realizado, con las consultas de T-03.
11. **Autorización:**
    - cada función de repositorio que toca datos del atleta recibe `userId` como parámetro obligatorio;
    - un recurso ajeno o inexistente responde el mismo `404`.
- **Integraciones:**
  - con T-03: el esquema, las *seeds* y las consultas SQL de reconciliación y progreso;
  - con T-02: el contrato de la sección 4.

**Criterios de aceptación**
1. Los 22 endpoints responden con las rutas, cuerpos, códigos y formato de error de la sección 4.
2. Ningún campo de las respuestas falta en el modelo de 3.2, salvo los marcados como derivados.
3. **Autenticación:**
   - `register` y `login` emiten la cookie con los atributos del entorno;
   - con JWT caducado, con `alg: none`, con la firma alterada o con `token_version` antiguo → `401` (API-07–API-11).
4. **CSRF:**
   - cualquier operación que modifica datos sin `Origin` válido, o sin `Sec-Fetch-Site` o `Referer` válidos, o sin `X-CSRF-Protection` → `403`, sin efectos;
   - un tipo de contenido no JSON en una operación con cuerpo → `415`;
   - un cuerpo no vacío en una operación sin cuerpo → `400` (API-01–API-06, API-43).
5. **Autorización:** todo acceso a recursos de otro usuario responde igual que a un recurso inexistente (`404`) y no modifica nada (API-12–API-14).
6. **Calendario:** para cualquier N entre 2 y 6 y cualquier duración, se generan exactamente `N × semanas` sesiones `planned`, con la secuencia de 1.2, solo en los días elegidos, en orden y empezando el siguiente día elegido **posterior** a la activación, aunque la activación caiga en un día elegido (DP-01). Con 6 semanas (DP-04), `N × 6` sesiones.
7. **Activación:**
   - un solo programa activo (DP-07);
   - reconciliación previa;
   - `422` con datos incompletos;
   - dos activaciones simultáneas → una `201` y otra `409` (API-15–API-17, API-40, API-41).
8. **Series:**
   - registrar, editar o borrar **no** cambia el estado;
   - una sesión que no es de hoy o está en un estado final → `409`;
   - una prescripción de otra plantilla o semana, o una forma de medida que no coincide → `422`;
   - una serie duplicada → `409` sin crear otra fila (API-18–API-21, API-25, API-28–API-31).
9. **Finalización:**
   - una sesión `planned` de hoy con al menos una serie pasa a `completed`, y sin series → `409 NO_SETS_LOGGED` (DP-09);
   - una ya `completed` devuelve `200` sin cambios, de cualquier fecha;
   - `partial`, `skipped` o fuera del día → `409`;
   - al no quedar sesiones `planned`, la inscripción pasa a `finished` (API-22–API-24, API-42).
10. **Cierre:** al vencer la fecha local, la sesión pasa a `partial` con registros y a `skipped` sin ellos. Nunca cambia una `completed` ni la fecha de otra sesión, y la reconciliación es idempotente (CE3, API-32–API-35, API-44).
11. **Concurrencia:** los escenarios C1–C8 de 2.6 producen los resultados esperados, y las invariantes de 2.6 se cumplen al final de cada uno.
12. **Errores:** no se exponen trazas ni SQL. Un fallo de bloqueo que persiste → `503` sin guardar nada (API-36–API-39).

**Pruebas propuestas**
- **Unitarias (Vitest):**
  - `scheduler`: N = 2…6, varias duraciones, inicio a mitad de semana, cambios de mes, de año y de horario;
  - `sessionLifecycle`;
  - `Clock` en `Pacific/Kiritimati` y `Pacific/Pago_Pago`;
  - validadores Zod.
- **Integración y contrato (Vitest y Supertest contra PostgreSQL de pruebas):** la matriz API-01 a API-45 de la sección 4.
- **Concurrencia (dos conexiones `pg`):** C1–C8 con detección de esperas mediante `pg_stat_activity`, API-26, API-27 y API-40.

**Dependencias**
- Requiere el esquema y las *seeds* de T-03 para las pruebas de integración. El dominio puro puede hacerse antes.
- T-02 depende de este ticket para la integración real.
- **Decisiones confirmadas del Product Owner que aplica** (registro de 1.2):
  - DP-07: un solo programa activo;
  - DP-01: excluir el día de activación;
  - DP-06: días bloqueados con un programa activo;
  - DP-08: registro solo en la fecha programada;
  - DP-09: finalizar con al menos una serie;
  - DP-10: solo las series prescritas;
  - DP-11: segundos en los ejercicios por tiempo;
  - DP-12 y DP-13: adherencia;
  - DP-15: 7 días sin renovación.

  Siguen abiertas solo las decisiones técnicas de 1.2: ~~bcrypt o argon2, umbrales~~ y redondeo. *(Resueltos en DEV-004: Argon2id y los umbrales del límite de peticiones.)*

**Definición de terminado** (condiciones para cerrarlo; aún no se cumplen)
- Endpoints, dominio y *middleware* implementados según las tareas 1–11.
- Pruebas unitarias, de integración y contrato, y de concurrencia **ejecutadas con resultado satisfactorio** en CI, incluidas C1–C8.
- Criterios de aceptación 1–12 comprobados.
- Se ha documentado en las secciones 1.4 y 2 cualquier desviación respecto a lo documentado.
- Los cambios se han revisado y fusionado mediante Pull Request.

**Ticket 2**

**T-02 — Frontend: experiencia mobile-first del flujo principal**

**Identificación**
- **Área:** frontend (React, TypeScript y Vite, 2.2). La librería TanStack Query es una [Propuesta].
- **Prioridad:** Imprescindible.
- **Historias:** HU-01, HU-02 y HU-03.
- **Requisitos:** F1–F6, F8 y F9, más la visualización del resultado de F7. Criterios de éxito CE1, CE4 y CE5.

**Objetivo**
- **Problema:** el atleta usa la app desde el móvil, a menudo con una mano y durante el entrenamiento (1.3). Necesita ver qué toca hoy, anotar series y finalizar sin errores ni envíos duplicados.
- **Resultado esperado:** la SPA cubre el flujo principal de 1.3, desde el registro hasta el fin del programa. Consume solo la API de la sección 4 y funciona desde 320 px.

**Alcance**
- **Incluido:**
  - pantallas de registro e inicio de sesión;
  - disponibilidad semanal y zona horaria;
  - catálogo y detalle de los programas;
  - confirmación de la activación;
  - calendario;
  - sesión de hoy, con registro, edición y borrado de series y finalización;
  - progreso, desempeño e historial;
  - cierre de sesión.
- **Responsabilidades:**
  - el cliente HTTP;
  - la gestión de errores por `code`;
  - los estados de carga, vacíos y de error;
  - la protección contra envíos duplicados;
  - la accesibilidad;
  - el diseño adaptable.
- **Excluido:**
  - **decidir estados o calcular fechas**, porque la fuente de verdad es el backend (2.2);
  - PWA, Capacitor y modo sin conexión;
  - **idiomas adicionales al inglés y selector de idioma** (localización). La internacionalización técnica, es decir, la preparación para añadir idiomas, sí forma parte del MVP (DEV-038). *(Antes decía "internacionalización"; se precisó para reflejar la decisión confirmada.)*;
  - hitos (F10).

**Tareas técnicas**
1. **Base** (`app/`): *router*, *providers* y un *layout* mobile-first con la navegación principal confirmada **Today · Program · Progress · Profile**. *Program* incluye el catálogo, el programa activo y el calendario (`docs/design-system.md`, sección 4). La sesión de hoy está a un toque desde el inicio (1.3). *(Antes decía "Hoy, Calendario, Progreso, Perfil"; se actualizó para reflejar la decisión confirmada.)*
2. **Cliente HTTP** (`shared/`):
   - rutas relativas `/api`, con el mismo origen y las cookies del mismo sitio;
   - `X-CSRF-Protection: 1` en todo `POST`, `PUT`, `PATCH` y `DELETE`;
   - `Content-Type: application/json` solo en las operaciones con cuerpo;
   - traducción de `error.code` a mensajes;
   - un `401` lleva al inicio de sesión;
   - un `503` muestra la opción de reintentar.

   El cliente **no** guarda el JWT, porque es `HttpOnly`.
3. **`auth`:**
   - formularios de registro e inicio de sesión;
   - el registro envía `timezone` a partir de `Intl.DateTimeFormat().resolvedOptions().timeZone`;
   - el `INVALID_CREDENTIALS` genérico se muestra sin dar pistas;
   - cerrar sesión.
4. **`profile`:**
   - selector de días, que permite elegir de 2 a 6 y lo indica en la interfaz;
   - zona horaria detectada y editable;
   - con un programa activo, el selector de días aparece **desactivado** y explica por qué (DP-06), y el `409 AVAILABILITY_LOCKED` se trata igualmente. La zona sigue siendo editable.
5. **`programs`:**
   - listado y detalle, con nivel, objetivo, duración, la secuencia según los días del usuario (`weeklySequence`) y si es compatible;
   - confirmación de la activación;
   - tratamiento de `409` (vuelve a consultar el programa activo) y de `422` (perfil incompleto o programa incompatible).
6. **`calendar`:** lista de sesiones con su fecha local y su estado. Los cuatro estados se distinguen **con texto e icono, no solo con color**.
7. **`session`, la sesión de hoy:**
   - prescripción de la semana;
   - formulario por serie, con repeticiones o segundos según `measurement` y un `setNumber` **derivado de la posición** de la serie en pantalla;
   - edición y borrado;
   - botón "Finalizar" con confirmación, **desactivado hasta que haya al menos una serie** (DP-09), con el `409 NO_SETS_LOGGED` tratado igualmente;
   - acciones desactivadas cuando `canLog` es `false`;
   - mensaje claro de que registrar no finaliza la sesión.
8. **`progress`:**
   - semana actual sobre el total;
   - recuentos `completed`, `partial` y `skipped` por separado;
   - adherencia;
   - prescrito frente a realizado por ejercicio;
   - historial de inscripciones;
   - resumen al terminar el programa.
9. **Envíos duplicados y reintentos**, según la política de la sección 4:
   - botón desactivado mientras la petición está en curso;
   - sin reintentos automáticos de `POST`;
   - tras un fallo de red o un `409 SET_ALREADY_EXISTS`, se consulta `GET /api/sessions/{id}` antes de decidir;
   - con `SESSION_NOT_OPEN` o `SESSION_NOT_TODAY`, se refresca la vista.
10. **Fechas:** `scheduledDate` y `today` se muestran tal como llegan (`YYYY-MM-DD`), **sin convertirlas** con la zona del navegador (3.2).
- **Integraciones:** con el contrato de la sección 4 y con T-01. Hasta que T-01 esté listo, se puede avanzar con datos simulados que sigan el contrato.

**Criterios de aceptación**
1. Un usuario nuevo completa, sin ayuda, el registro, la disponibilidad, la elección del programa, la activación y la consulta de su primera sesión (CE1).
2. El flujo principal funciona con anchos desde **320 px** sin desplazamiento horizontal, en Chromium y WebKit en móvil y escritorio (CE5).
3. **Accesibilidad:**
   - todos los controles tienen etiqueta accesible;
   - los objetivos táctiles miden al menos 44 × 44 px;
   - se puede usar con teclado y el foco es visible;
   - los errores se anuncian con `aria-live`;
   - el contraste mínimo es el de WCAG 2.1 AA [Propuesta];
   - los estados no dependen solo del color.
4. **Validaciones de la interfaz:** días de 2 a 6 sin repetir y valores numéricos no negativos. Los errores `400` y `422` del servidor se muestran junto al campo correspondiente. Las validaciones de la interfaz **no sustituyen** a las del backend.
5. **Sin envíos duplicados:**
   - un doble toque en "Guardar serie" o "Finalizar" envía una sola petición;
   - tras un fallo de red simulado, la interfaz consulta la sesión y no crea series duplicadas.
6. **Registrar no finaliza:** después de registrar, la sesión sigue `planned` y el botón "Finalizar" sigue visible.
7. **Sesiones cerradas:** las `completed`, `partial` y `skipped` se muestran de forma distinta y no permiten registrar, editar ni finalizar.
8. El progreso muestra los tres recuentos por separado y la semana actual, y coincide con la respuesta de la API.
9. Toda petición muestra un estado de carga y, si falla, un error comprensible con la opción de reintentar si procede. Cada lista tiene un estado vacío, por ejemplo cuando no hay programa activo o no hay sesión hoy.
10. El JWT no es accesible desde JavaScript, y ninguna petición que modifica datos sale sin `X-CSRF-Protection`.

**Pruebas propuestas**
- **Componentes (React Testing Library):**
  - formulario de series según `measurement`;
  - desactivación del botón durante el envío;
  - cómo se muestran los cuatro estados;
  - `canLog` igual a `false`;
  - selector de días;
  - tratamiento de errores por `code`.
- **E2E (Playwright):** el flujo principal con *viewport* de 320 px y de escritorio, en Chromium y WebKit, en **dos perfiles** (2.6 y la tabla de diferencias de la sección 4):
  - desarrollo, con reloj controlado para el cierre a medianoche;
  - similar a producción, con `__Host-session`, HTTPS y CSP.
- **Manual:** Safari en un iOS real (2.6) y comprobación de la accesibilidad con un lector de pantalla.

**Dependencias**
- Requiere T-01 para la integración, y T-03 (a través de T-01) para tener datos de catálogo.
- Puede empezar antes, con datos simulados que sigan la sección 4.
- **Decisiones confirmadas que aplica** (1.2):
  - **DP-13:** la adherencia se muestra en %, o como "sin datos";
  - **DP-10:** tantas filas como `targetSets`;
  - **DP-11:** un campo de segundos en los ejercicios por tiempo;
  - **DP-06:** el selector de días se bloquea;
  - **DP-07:** una sola sesión de hoy;
  - **DP-09:** "Finalizar" requiere al menos una serie.

  **Pendiente:** el contenido de los 3 programas, que afecta a los textos del catálogo.

**Definición de terminado** (condiciones para cerrarlo; aún no se cumplen)
- Pantallas y cliente HTTP implementados según las tareas 1–10.
- Pruebas de componentes y E2E, en los dos perfiles, **ejecutadas con resultado satisfactorio**.
- Prueba manual en Safari de iOS documentada en 2.6.
- Criterios 1–10 comprobados.
- Capturas o vídeo del flujo añadidos a 1.3.
- Revisado y fusionado mediante Pull Request.

**Ticket 3**

**T-03 — Base de datos: esquema, integridad, *seeds* y consultas**

**Identificación**
- **Área:** base de datos (PostgreSQL 13 o superior, por `gen_random_uuid()`; Prisma para migraciones y *seeds*, con SQL manual donde Prisma no llegue, 2.1 y 3.2).
- **Prioridad:** Imprescindible.
- **Historias:** HU-01, HU-02 y HU-03.
- **Requisitos:** F1–F9 en la parte de persistencia. F3 en el catálogo.

**Objetivo**
- **Problema:** las reglas de integridad que SQL sí puede garantizar deben estar en la base de datos como segunda línea de defensa (2.5). El catálogo tiene que cargarse de forma reproducible. Las consultas de reconciliación y progreso tienen que estar disponibles y su rendimiento, comprobado.
- **Resultado esperado:** el esquema de 3.1 y 3.2 está creado por migraciones, con todas sus restricciones e índices. Hay *seeds* idempotentes con contenido provisional y pruebas que demuestran que las restricciones funcionan.

**Alcance**
- **Incluido:**
  - las **ocho tablas** de 3.2 (`users`, `programs`, `session_templates`, `exercises`, `template_exercises`, `enrollments`, `scheduled_sessions` y `set_logs`), con sus columnas y tipos;
  - las restricciones;
  - los índices;
  - PostgreSQL local con `docker-compose` (2.4);
  - las *seeds*;
  - las consultas SQL de T-cierre y de progreso;
  - la revisión con `EXPLAIN ANALYZE`.
- **Excluido:**
  - tablas, columnas, *triggers* o mecanismos automáticos de versionado que no estén en 3.2;
  - el *trigger* de refuerzo de 2.2, que es opcional;
  - la tabla de idempotencia;
  - el contenido definitivo de los 3 programas, que todavía no está definido (1.2).

**Tareas técnicas**
1. **Esquema Prisma** con las ocho tablas, nombres en `snake_case`, PK `uuid` con `gen_random_uuid()`, `ON DELETE RESTRICT` en todas las claves foráneas, y las claves foráneas compuestas de 3.2:
   - `(enrollment_id, program_id)`;
   - `(session_template_id, program_id)`;
   - `(exercise_id, measurement)`;
   - `(template_exercise_id, measurement)`.
2. **SQL manual en la migración** para lo que Prisma no exprese:
   - los `CHECK`: estados, huecos, medidas, rangos, días de la semana, email normalizado, y coherencia del estado con `completed_at`/`closed_at` y con `finished_at`;
   - los índices parciales `ux_enrollments_one_active` (DP-07), `ix_sessions_planned_due` e `ix_sessions_planned_date` (este último solo si se activa la tarea opcional).
3. **Índices** de 3.2:
   - los `UNIQUE` del calendario `(enrollment_id, sequence_index)` y `(enrollment_id, scheduled_date)`;
   - el `UNIQUE` de las series `(session_id, template_exercise_id, set_number)`;
   - los `UNIQUE` del catálogo `(program_id, slot)` y `(session_template_id, week_number, position)`;
   - los destinos de las claves foráneas compuestas;
   - `ix_enrollments_user` y los índices de claves foráneas (`exercise_id`, `template_exercise_id`, `session_template_id`).
4. **Comprobación de las migraciones:** revisar cada migración generada después de la primera, para que no elimine ni deje fuera los objetos añadidos a mano (riesgo de 3.2).
5. ***Seeds* reproducibles:**
   - *upsert* por `code` en `programs` y `exercises`;
   - contenido **provisional**, marcado como tal;
   - **los 3 programas iniciales** (DP-02), cada uno con `duration_weeks = 6` (DP-04), una plantilla por hueco de las secuencias que admita y prescripciones con repeticiones **fijas** (DP-05) o segundos para todas las semanas;
   - un validador de las *seeds* que compruebe que cada programa está completo y que las formas de medida coinciden (regla 7 de 3.2).
6. **Inmutabilidad del catálogo** (3.2): la regla de proceso se aplica en la revisión de cada PR que toque las *seeds*. Un programa con inscripciones no se modifica, y un cambio de contenido crea un programa con otro `code`. **Sin** comprobaciones automáticas ni versionado, como fija 3.2.
7. **Consultas SQL:**
   - las sentencias de T-cierre: bloquear candidatas con `ORDER BY id FOR UPDATE OF s`, clasificar en una sentencia posterior con `EXISTS`, y bloquear y actualizar las inscripciones;
   - la comprobación de que no quedan sesiones `planned`;
   - las consultas de progreso: recuentos por estado, semana actual y desempeño prescrito frente a realizado.

   T-01 las usa desde sus repositorios.
8. **`EXPLAIN ANALYZE`** sobre PostgreSQL real con un volumen representativo, para:
   - el `SELECT … FOR UPDATE` de candidatas;
   - los `NOT EXISTS` y el `EXISTS` de clasificación;
   - las consultas de progreso.

   Se registra si usan `ix_sessions_planned_due` y el `UNIQUE` de `set_logs`, y se comprueba que `LockRows` está sobre `Sort` (C8). Si no los usan y el coste es relevante, se revisan los índices o las consultas (3.2).
- **Integraciones:**
  - con T-01: los repositorios y las pruebas de integración;
  - con CI: un PostgreSQL de servicio (2.4).

**Criterios de aceptación**
1. Las migraciones crean, sobre una base vacía, las ocho tablas con las columnas, tipos, `NULL`/`NOT NULL` y valores por defecto de 3.2, sin tablas ni columnas adicionales.
2. **Restricciones rechazadas por la base de datos** (se comprueba con inserciones directas):
   - un estado fuera de los cuatro;
   - `completed` con `closed_at`;
   - `partial` sin `closed_at`;
   - `finished` sin `finished_at`;
   - un hueco desconocido;
   - menos de 2 o más de 6 días, o días fuera de 0–6;
   - un email sin normalizar;
   - repeticiones negativas;
   - una serie con `reps` y `duration_seconds` a la vez.
3. **Consistencia de las claves foráneas compuestas:**
   - se rechaza una sesión con una plantilla de otro programa;
   - se rechaza una prescripción o una serie con una forma de medida distinta de la de su ejercicio.
4. **Unicidad:**
   - una segunda inscripción `active` del mismo usuario → `23505` (DP-07);
   - se rechazan las sesiones duplicadas por orden o por fecha en una inscripción;
   - se rechaza una serie duplicada `(session, prescripción, set_number)`.
5. **`ON DELETE RESTRICT`:** no se puede borrar un usuario, un programa, una plantilla, una prescripción ni una sesión que tengan filas dependientes.
6. Ejecutar las *seeds* dos veces deja la base en el mismo estado, sin duplicados. El validador detecta un programa sin plantilla para algún hueco, o sin prescripción para alguna semana.
7. Las consultas de T-cierre clasifican correctamente: `partial` con registros, `skipped` sin ellos. Una segunda ejecución no modifica ninguna fila.
8. Los resultados de `EXPLAIN ANALYZE` de la tarea 8 están **registrados**, con el plan obtenido y sin presuponerlo.

**Pruebas propuestas**
- **Integración contra PostgreSQL de pruebas:**
  - una prueba por cada restricción de los criterios 2–5, incluido el test de 3.2 que comprueba que existen los objetos añadidos con SQL manual;
  - la prueba de 3.2 de una prescripción de otra plantilla o semana, en la parte de base de datos: la clave foránea compuesta no la detecta, y eso documenta por qué T-01 la valida en la transacción;
  - la idempotencia de las *seeds*.
- **Concurrencia:**
  - C8 (orden efectivo de bloqueos);
  - la parte de base de datos de API-15 y API-40, con dos inserciones `active` simultáneas y la espera en el índice parcial.
- **Rendimiento:** `EXPLAIN ANALYZE` de la tarea 8. No es una prueba de aprobado o suspenso, sino una evidencia que se documenta.

**Dependencias**
- **Primer ticket que se implementa:** T-01 y T-02 dependen del esquema y de las *seeds*.
- **Decisiones que afectan al ticket:**
  - **confirmadas:**
    - DP-07: el índice único se mantiene;
    - DP-02 y DP-04: 3 programas de 6 semanas;
    - DP-05: repeticiones fijas, sin cambios en el esquema;
    - DP-11: se mantiene `duration_seconds`;
  - **pendiente:** el contenido de los 3 programas y los números de días que admite cada uno (1.2);
  - **técnica:** la política de versionado del catálogo, más allá de la regla de proceso.

**Definición de terminado** (condiciones para cerrarlo; aún no se cumplen)
- Migraciones y *seeds* implementadas.
- Pruebas de integración de las restricciones y de idempotencia de las *seeds* **ejecutadas con resultado satisfactorio** en CI.
- Los resultados de `EXPLAIN ANALYZE` documentados en 3.2.
- Las instrucciones de instalación, migración y *seed* documentadas en 1.4.
- Criterios 1–8 comprobados.
- Revisado y fusionado mediante Pull Request.

#### Trazabilidad

| Ticket | Historias | Requisitos | Componentes | Pruebas |
|--------|-----------|------------|-------------|---------|
| T-01 Backend | HU-01, HU-02, HU-03 | F1–F9; RP1–RP6; CE2, CE3, CE4 | Módulos `auth`, `profile`, `programs`, `enrollments`, `sessions`, `progress`; dominio (`scheduler`, `sessionLifecycle`, `Clock`); *middleware*; T-activación, T-registro, T-finalizar, T-cierre | Unitarias del dominio; API-01–API-45; C1–C8 |
| T-02 Frontend | HU-01, HU-02, HU-03 | F1–F6, F8, F9; visualización de F7; CE1, CE4, CE5 | SPA: `app`, `shared` (cliente HTTP) y las *features* `auth`, `profile`, `programs`, `calendar`, `session`, `progress` (2.3) | Componentes (RTL); E2E en dos perfiles con 320 px; Safari en iOS manual |
| T-03 Base de datos | HU-01, HU-02, HU-03 | Persistencia de F1–F9; F3 (catálogo); RP4–RP6 | PostgreSQL; esquema y migraciones de Prisma con SQL manual; *seeds*; consultas de T-cierre y de progreso | Integración de las restricciones; idempotencia de las *seeds*; C8; parte de base de datos de API-15 y API-40; `EXPLAIN ANALYZE` |

#### Dependencias y orden de implementación

1. **T-03 primero:** sin esquema, restricciones ni *seeds*, no se pueden ejecutar las pruebas de integración ni de concurrencia de T-01, y el catálogo está vacío.
2. **T-01 después.** Su dominio puro (`scheduler`, `sessionLifecycle`) no depende de la base de datos y puede empezar en paralelo con T-03.
3. **T-02 al final.** Las pantallas pueden adelantarse con datos simulados que sigan la sección 4, pero los criterios de aceptación y las pruebas E2E necesitan T-01 y T-03 integrados.

Las decisiones del Product Owner que afectan a cada ticket figuran en su apartado "Dependencias". Están todas **confirmadas** (DP-01 a DP-17, en 1.2). Solo siguen abiertos el contenido de los 3 programas, necesario para cerrar T-03 (DEV-010), y algunas decisiones técnicas.

#### Backlog técnico ampliado del MVP

> **Qué es este apartado.** Descompone los tickets de alto nivel T-01, T-02 y T-03, que se mantienen tal cual, en tickets pequeños y verificables. Están organizados por los incrementos I1–I6 de la sección 5.
> - Es un **plan [Propuesta]**. ~~Solo DEV-001 está terminado (PR #3, fusionado). Los demás tickets no están empezados y las pruebas citadas son propuestas.~~ **Actualizado (2026-12-05, DOC-D3-001), según la auditoría de la Entrega 3:** de los 39 tickets, **4 están terminados** (DEV-001 a DEV-004), **5 son parciales** (DEV-006, DEV-007, DEV-037, DEV-038 y DEV-039) y **30 no están empezados**. El avance de DEV-037 es solo documental: el borrador de 1.4. Las pruebas de los tickets sin empezar son propuestas. Inventario completo en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §3.
> - **Paquetes auxiliares de la Entrega 3** (no son tickets DEV y **no cambian el inventario**: siguen 4 terminados, 5 parciales y 30 sin empezar): CHORE-D3-001, DOC-D3-001, HARNESS-001, HARNESS-002, CHORE-D3-003 y QA-D3-001, **cerrados técnicamente**; **DOC-D3-002**, el cierre documental del arnés y de QA-D3-001, **implementado en local y pendiente** de publicación, CI, revisión independiente y merge; SEC-002, CHORE-D3-002 y CHORE-D3-004, deuda aceptada **abierta**. Detalle en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §15.
> - No añade entidades, endpoints ni funcionalidades a lo documentado en las secciones 1–5.
> - No incluye estimaciones de esfuerzo.
>
> Cada ticket remite a las secciones del README en lugar de repetir sus especificaciones.

**Definición de terminado común** (condiciones futuras para cerrar cualquier ticket DEV; aún no se cumple ninguna):
1. El alcance del ticket está implementado.
2. Sus pruebas se han **ejecutado con resultado satisfactorio** en CI, y las suites de los tickets anteriores siguen pasando.
3. Sus criterios de aceptación se han comprobado.
4. Cualquier desviación respecto al README está documentada en la sección afectada.
5. Los cambios se han revisado y fusionado mediante Pull Request.

Cada ticket añade solo lo que le es propio.

**Calidad en cada incremento:**
- Cada ticket de backend incluye sus pruebas de integración y contrato (API-xx), contra un PostgreSQL real.
- Cada ticket de frontend incluye sus pruebas de componentes y cumple los criterios comunes CT-01 a CT-06 de la sección 5.
- Los tickets de pruebas (DEV-026, DEV-029 y DEV-035) **no concentran** la calidad al final: integran y amplían lo que ya existe.

##### I1 — Acceso y perfil

**DEV-001 — Estructura del repositorio, herramientas y CI**
- **Incremento:** I1 (base de todos).
- **Área:** integración.
- **Prioridad:** Must.
- **Historias:** todas (habilitante).
- **Objetivo:** que todos los tickets posteriores puedan compilar, probarse y revisarse.
- **Alcance:**
  - estructura `frontend/`, `backend/` y `e2e/` de 2.3, con TypeScript, *lint* y Vitest;
  - `docker-compose` con PostgreSQL 13 o superior (2.4);
  - GitHub Actions con *lint*, comprobación de tipos y pruebas, más un PostgreSQL de servicio.
- **Depende de:** nada.
- **Criterios:** un PR de prueba ejecuta *lint*, comprobación de tipos y una prueba de ejemplo de cada paquete contra PostgreSQL en CI, y el resultado se ve en el PR.
- **Pruebas:** la propia ejecución de CI.
- **Terminado:** además de la común, el arranque local está documentado en un borrador de 1.4.
- **Pendiente:** la plataforma PaaS (2.4), que no lo bloquea.
- **Estado:** **terminado.** Fusionado en `main` mediante el PR #3 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/3), con la CI en verde en el PR, en `workflow_dispatch` (con E2E) y en `main` (2.6 y sección 7). Decisiones técnicas aprobadas para este ticket: `pg` directo (Prisma en DEV-002), npm *workspaces*, Node 24, PostgreSQL 17, sin Prettier, *smoke* de Playwright solo en Chromium y `GET /api/health` público con `503 TEMPORARILY_UNAVAILABLE`.

**DEV-002 — Migración de `users`**
- **Incremento:** I1.
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-04, HU-05, HU-06 y HU-07.
- **Objetivo:** persistir las cuentas con las restricciones de 3.2.
- **Alcance:**
  - la tabla `users` con PK `uuid`, `email` único y normalizado, `token_version`, `timezone` y `available_weekdays`, con los `CHECK` de cardinalidad y rango;
  - SQL manual en la migración para lo que Prisma no exprese.
- **Depende de:** DEV-001.
- **Criterios:**
  - se rechazan con un error de restricción: un email sin normalizar, 1 o 7 días, días fuera de 0–6 y un `token_version` negativo;
  - un email duplicado se rechaza.
- **Pruebas:**
  - integración de cada restricción (T-03, criterio 2);
  - un test de que existen los objetos añadidos con SQL manual (3.2).
- **Pendiente:** ninguno.
- **Estado:** **terminado.** Fusionado en `main` mediante el PR #5 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/5), con la CI en verde en el PR y en `main` (2.6 y sección 7). Decisiones técnicas aprobadas para este ticket:
  - Prisma 7.10.1 (`prisma`, `@prisma/client` y `@prisma/adapter-pg`, versiones exactas), con `prisma.config.ts` y el cliente generado en `backend/src/generated/prisma`;
  - D1: `available_weekdays` sigue nullable; Prisma lo lee como `[]` y los repositorios de DEV-004 y DEV-005 lo convertirán en `null` (3.2). Una prueba canario vigila ese comportamiento;
  - D2: `updated_at` con `@updatedAt`; un `UPDATE` en SQL directo lo fija a mano;
  - D3: factoría `createPrisma(pool)` sobre el pool de `pg`, sin conectarla todavía a las rutas;
  - D4: pruebas de integración en una base `calicoach_test` (`TEST_DATABASE_URL`) con salvaguardas contra la base de desarrollo, también en CI;
  - D5: nombres explícitos en las restricciones del SQL manual; el UNIQUE de `email` se comprueba en `pg_index`, porque Prisma lo crea como índice único;
  - D6: reglas de migración en `CLAUDE.md` (sección 8); la *skill* `prisma-migration` queda para después de DEV-002;
  - *override* de `effect` 3.22.1 para corregir GHSA-7589-6fvf-x4pw en el CLI de Prisma (2.6).

**DEV-003 — Base del backend: configuración, *middleware* y errores**
- **Incremento:** I1.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** CT-04, habilitante para HU-04 a HU-22.
- **Objetivo:** la cadena común de seguridad y errores (T-01, tareas 1–2).
- **Alcance:**
  - configuración con arranque seguro, que se niega a arrancar fuera de `development` o `test` sin `__Host-session`, `Secure` y `https`;
  - `Clock` inyectable, configurable solo con `NODE_ENV=test`;
  - `helmet`, `X-Request-Id`, CSRF, regla de cuerpo y tipo de contenido, Zod estricto y manejador de errores uniforme;
  - `404` en JSON;
  - servir el *build* de la SPA.
- **Depende de:** DEV-001.
- **Criterios:**
  - sin `Origin` válido o sin `X-CSRF-Protection` → `403`;
  - tipo de contenido no JSON → `415`;
  - cuerpo en una operación sin cuerpo → `400`;
  - errores con el formato `{ error: { code, message, requestId } }`, sin trazas en producción;
  - el arranque inseguro en producción falla.
- **Pruebas:**
  - API-01–API-06 y API-36–API-38 sobre rutas de prueba;
  - unitarias de configuración.
- **Pendiente:** ninguno.
- **Estado:** **terminado.** Fusionado en `main` mediante el PR #7 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/7), con la CI en verde en el PR, en `workflow_dispatch` (con E2E 6/6) y en `main` (2.6 y sección 7). Decisiones técnicas aprobadas para este ticket:
  - D1: `helmet` 8.3.0 y `zod` 4.6.7, versiones exactas y sujetas a `npm audit`; sin `cors`;
  - D2: `APP_ORIGIN` obligatorio fuera de `development`/`test`, `https` y sin ruta ni credenciales en producción; `http://localhost:5173` por defecto en `development`/`test`;
  - D3: cookie fija por entorno, sin variables para cambiarla: `session` sin `Secure` en `development`/`test` y `__Host-session` con `Secure` en producción; la cookie no se emite todavía (DEV-004). Una primera versión admitía `SESSION_COOKIE_NAME` y `SESSION_COOKIE_SECURE` en desarrollo; el autor pidió quitarlas en la revisión;
  - D4: `NODE_ENV` obligatorio y limitado a `development`, `test` y `production`, fijado de forma explícita en los scripts y en la CI;
  - D5: `Clock` solo por inyección programática, sin variables ni endpoints de control del reloj;
  - D6: rutas de prueba inyectadas solo desde los tests; API-06 (*login CSRF*) se cubre en DEV-004;
  - D7: cuerpos JSON de 16 KB como máximo, con `413`;
  - D8: CSP estricta sin `'unsafe-inline'`; los estilos de la vista de diagnóstico pasan a CSS; sin HSTS ni `upgrade-insecure-requests` en `development`/`test`; comprobación automatizada con el proyecto E2E `spa-build`;
  - D9: Express sirve `frontend/dist` con *fallback* a `index.html`, sin interceptar `/api` ni ocultar recursos estáticos inexistentes;
  - D10: `X-Request-Id` siempre nuevo, ignorando el del cliente;
  - D11: `trust proxy` desactivado hasta DEV-036, sin variables nuevas.

**DEV-004 — Autenticación: registro, inicio, sesión actual y cierre**
- **Incremento:** I1.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-04 y HU-05.
- **Objetivo:** F1 según la sección 4.
- **Alcance:**
  - `register`, `login`, `me` y `logout`;
  - *hash* bcrypt o argon2 (**Argon2id**, decisión D1 de este ticket), con un *hash* de relleno cuando el usuario no existe;
  - JWT HS256 en cookie, con algoritmo fijo y comprobación de `token_version`;
  - `logout` incrementa `token_version`;
  - límite de peticiones en `register` y `login`;
  - `requireAuth` para el resto de rutas.
- **Depende de:** DEV-002 y DEV-003.
- **Criterios:**
  - los criterios de HU-04 y HU-05;
  - el JWT nunca va en el cuerpo de la respuesta;
  - el `401` de `login` es idéntico para un email inexistente y para una contraseña incorrecta.
- **Pruebas:** API-07–API-11 y CSRF en `login` y `logout` (API-06, API-43).
- **Decisión:** la sesión dura 7 días absolutos, sin renovación automática (DP-15).
- **Pendiente (técnico):** ~~la longitud mínima de la contraseña y bcrypt o argon2~~ resuelto (D1 y D2).
- **Estado:** **terminado.** Fusionado en `main` mediante el PR #9 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/9), con la CI en verde en el PR, en `workflow_dispatch` (con E2E 6/6) y en `main` (2.6 y sección 7). Decisiones técnicas aprobadas por el autor:
  - D1: Argon2id con la librería `argon2` (m = 19 456 KiB, t = 2, p = 1), verificación con la librería y *hash* de relleno para emails inexistentes;
  - D2: contraseñas de 12 a 128 caracteres, sin reglas de composición ni recortes, con Zod estricto;
  - D3: JWT HS256 con `jose`, claims `sub`, `ver`, `iat` y `exp`, 7 días y el `Clock` inyectable;
  - D4: `JWT_SECRET` obligatorio en producción (32 bytes como mínimo, sin valores de desarrollo ni de ejemplo); valor fijo solo en `development` y `test`;
  - D5: cookie con la librería `cookie`, con la configuración fija de DEV-003 y `Max-Age=604800`; sin `cookie-parser` ni un *parser* propio;
  - D6: `express-rate-limit` en memoria: `login` 10 cada 15 minutos y `register` 5 cada hora por IP, contando todos los intentos, con contadores por endpoint y sin `trust proxy`;
  - D7: zonas IANA reconocidas por `Intl`, incluida `UTC`, guardadas tal cual; desfases rechazados;
  - D8: módulo `backend/src/modules/auth/` con rutas, controlador, servicio, repositorio y esquemas, reutilizando las primitivas de DEV-003;
  - D9: el mismo `401 INVALID_CREDENTIALS` (código, mensaje y estructura) para email inexistente y contraseña incorrecta; solo cambia `requestId`;
  - D10: `register` y `login` sustituyen la cookie anterior sin tenerla en cuenta.
- **Limitaciones conocidas** (siguen abiertas):
  - el límite de peticiones vive en memoria y usa la IP del socket: no sirve detrás de un *proxy* ni con varias instancias, y se reinicia con el proceso (DEV-036);
  - por el orden de la sección 4, el limitador no cuenta las peticiones que el CSRF o la regla de cuerpo rechazan antes que él;
  - el `409` del registro permite saber si un email tiene cuenta (riesgo aceptado);
  - la comprobación de `JWT_SECRET` en producción es heurística: no mide la entropía real;
  - `argon2` es una dependencia nativa, con binarios precompilados;
  - el *override* de `effect` sigue activo, pendiente de su ticket de mantenimiento (2.6).

**DEV-005 — API de perfil: disponibilidad y zona horaria**
- **Incremento:** I1.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-06 y HU-07.
- **Objetivo:** `GET` y `PATCH /api/profile`.
- **Alcance:**
  - validación de 2 a 6 días distintos y de una zona IANA, y actualización parcial;
  - transacción con la fila de `users` bloqueada (`FOR UPDATE`), preparada para el bloqueo de días de DP-06.

  **La comprobación de que no hay un programa activo** (reconciliación previa y `409 AVAILABILITY_LOCKED`) se conecta en I3, en DEV-016, cuando existen las inscripciones (DEV-014) y la reconciliación (DEV-027). En I1 nadie puede tener un programa activo, así que no hay ningún periodo de incoherencia.
- **Depende de:** DEV-004.
- **Criterios:** los criterios de HU-06 y HU-07, con `400` para valores no válidos. Con un programa activo, cambiar los días → `409 AVAILABILITY_LOCKED`; se comprueba en I3 con API-46.
- **Pruebas:**
  - integración de la validación, incluido API-37 con días repetidos;
  - acceso sin sesión → `401`.
- **Decisión:** los días no se pueden cambiar con un programa activo, y la zona horaria sí (DP-06). **Pendiente:** ninguno.
- **Estado (2026-12-13):** **terminado técnicamente.** Fusionado en `main` mediante el PR #28 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/28): base `7530b37`, head `00d953c` y *merge commit* `605a996`, con la CI en verde en la PR y en `main` (2.6 y sección 7). La revisión independiente inspeccionó el diff y los metadatos de GitHub sin ejecutar las pruebas; no fue una *review* formal de GitHub ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §17). Es el piloto del arnés (D3-04, HA8) y se reanuda con la decisión D3-10 del Product Owner ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §16). Decisiones técnicas aprobadas (Prompt 47):
  - D1-A: `SET LOCAL lock_timeout = '5s'` en la transacción; `55P03` y `40P01` → `503 TEMPORARILY_UNAVAILABLE` saneado, sin reintento (el reintento común es de DEV-021). Prisma 7.10.1 los envuelve en `P2010` con el SQLSTATE en `meta.driverAdapterError.cause.originalCode`; el repositorio lo busca sin depender de esa ruta;
  - D2-A: la validación de zonas IANA pasa sin cambios a `backend/src/shared/validation/time-zone.ts`, y `auth.schemas.ts` la reexporta;
  - D3-A: los días se guardan y se devuelven en orden ascendente; los repetidos se rechazan, no se deduplican;
  - D4-A: D3-10 y estas decisiones se registran como adiciones fechadas, sin reescribir la base histórica.
- **Implementación:** módulo `backend/src/modules/profile/` (rutas, controlador, servicio, repositorio y esquemas), montado en `/api/profile` por `createApp` con el `profileRepository` que crea `server.ts`. Orden de la sección 4: CSRF → cuerpo (`jsonBody`) → `requireAuth` → Zod estricto → servicio, con `Cache-Control: no-store`. `PATCH` exige al menos un campo y conserva los omitidos; bloquea la fila con `SELECT … FOR UPDATE` parametrizado antes del `update` de Prisma, que mantiene `updated_at`. `GET` no escribe.
- **Limitaciones conocidas:**
  - el `409 AVAILABILITY_LOCKED`, la reconciliación previa y API-46 siguen en DEV-016; hasta entonces el `FOR UPDATE` solo ordena los `PATCH` simultáneos;
  - `GET /api/profile` no reconcilia (API-45 la prevé desde DEV-016 y DEV-027);
  - un fallo de bloqueo responde `503` sin reintento hasta DEV-021;
  - si el usuario desaparece entre `requireAuth` y la consulta, la respuesta es `401 UNAUTHENTICATED`;
  - D5 (aceptada): `profileRepository` es opcional en `createApp`; sin él, `/api/profile` no se monta y responde 404. El servidor siempre lo inyecta;
  - D6 (aceptada): si Prisma no obtiene una conexión del pool a tiempo para la transacción (`maxWait`), la respuesta es un `500` genérico, no un `503`; se evaluará en DEV-021.

**DEV-038 — Infraestructura de internacionalización (`en`)**
- **Incremento:** I1. Va antes de DEV-006, aunque su número es posterior: los identificadores no se renumeran.
- **Área:** frontend.
- **Prioridad:** Must. Decisión [Confirmada]: interfaz solo en inglés, preparada para otros idiomas.
- **Historias:** CT-02 y CT-06. Afecta a todos los textos de HU-04 a HU-22.
- **Objetivo:** que ninguna pantalla tenga textos visibles escritos directamente en el código y que los formatos regionales estén centralizados (`docs/design-system.md`, sección 8).
- **Alcance:**
  - configuración de `i18next` y `react-i18next` [Propuesta], con idioma y respaldo `en`;
  - **sin** detector ni selector de idioma, y con `lang="en"` en el documento;
  - catálogo inicial en inglés, organizado por funcionalidad: `common`, `auth`, `profile`, `programs`, `calendar`, `session`, `progress` y `errors`;
  - claves `errors.<CODE>` para los códigos de error de la sección 4, con un mensaje genérico de respaldo;
  - claves `session.status.<valor>` para la etiqueta de cada estado;
  - utilidades de formato con `Intl`:
    - fechas de calendario (`YYYY-MM-DD`) **sin conversión de zona horaria** (CT-06);
    - instantes, con la zona horaria del perfil;
    - números;
  - la configuración regional de formato, separada del idioma y de la zona horaria;
  - **no** se traducen los valores que son contrato: estados, huecos, medidas, códigos de error, campos de la API, `code` del catálogo y zonas IANA.
- **Depende de:** DEV-001.
- **Criterios:**
  1. Un componente que usa una clave inexistente hace fallar una prueba.
  2. Ninguna pantalla muestra textos literales fuera del catálogo. Se comprueba con una prueba o una regla de *lint* [Propuesta].
  3. Una fecha `2026-11-20` se muestra como el 20 con el navegador en UTC−11 y en UTC+14.
  4. Un `error.code` desconocido muestra el mensaje genérico.
  5. Los valores de la API, como `planned`, llegan sin cambios al estado de la aplicación y solo se traduce su etiqueta.
- **Pruebas:**
  - unitarias de las utilidades de formato con zonas extremas;
  - una prueba de que el catálogo en inglés contiene todas las claves que usan los componentes;
  - componentes (RTL) con el proveedor de i18n.
- **Pendiente:**
  - la estrategia para traducir el contenido almacenado de programas y ejercicios, una decisión futura que no cambia el esquema (`docs/design-system.md`, sección 8.5);
  - ~~las librerías son una [Propuesta]~~ confirmadas en DEV-038 parcial: `i18next` 27.1.1 y `react-i18next` 18.0.1.
- **Estado:** **parcial** (Entrega 2). La parte implementada está fusionada en `main` mediante el PR #11 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/11), con la CI en verde en el PR, en `workflow_dispatch` (con E2E 6/6) y en `main` (2.6 y sección 7). **No está terminado:** por decisión del autor, la Entrega 2 implementa solo la parte que necesita el registro y el ticket sigue abierto hasta completar su alcance. Verificación local en 2.6.
  - **Implementado:**
    - `i18next` y `react-i18next` con `en` como idioma y respaldo, sin detector, selector, *backend* HTTP ni `localStorage`; recursos empaquetados e inicialización síncrona; fábrica `createI18n()` e `I18nProvider` (`frontend/src/i18n/`);
    - catálogos `common`, `auth` (solo un marcador) y `errors` en `frontend/src/locales/en/`;
    - `errors.<CODE>` para los códigos de `POST /api/auth/register` y los transversales (`UNAUTHENTICATED` y `NOT_FOUND`), con el mensaje genérico `errors.unknown` (criterio 4) y `translateErrorCode`;
    - criterio 1: claves tipadas desde los JSON (`typecheck`) y detector de claves faltantes que hace fallar las pruebas;
    - criterio 2, en su parte automatizable: regla de ESLint contra textos en JSX y en `aria-label`, `placeholder`, `title` y `alt`. No detecta textos guardados en variables, que se revisan en cada PR.
  - **Pendiente para completar DEV-038:**
    - catálogos `profile`, `programs`, `calendar`, `session` y `progress`, y `session.status.<valor>`;
    - claves `errors.<CODE>` del resto de la matriz de la sección 4, con los tickets que los usen;
    - utilidades de formato con `Intl` (fechas de calendario sin conversión de zona, instantes con la zona del perfil y números) y la configuración regional de formato separada (criterio 3);
    - el criterio 5, cuando una pantalla muestre valores de la API;
    - migrar o retirar la vista de diagnóstico, que queda fuera de la regla de *lint* por la decisión D7 de DEV-001 (DEV-039 o DEV-006).
  - **Decisiones técnicas aprobadas por el autor:**
    - D1: `i18next` 27.1.1 y `react-i18next` 18.0.1;
    - D2: recursos empaquetados e inicialización síncrona, sin detector ni *backend* HTTP;
    - D3: claves faltantes en cuatro capas: tipos, fallo en las pruebas, aviso en desarrollo sin interrumpir la interfaz y *lint*;
    - D4: regla nativa `no-restricted-syntax`, sin dependencias nuevas;
    - D5: solo los códigos de error del registro y los transversales;
    - D6: la vista de diagnóstico no cambia y queda fuera de la regla;
    - D7: textos en inglés revisados en el diff;
    - D8: librerías confirmadas en 2.2 y en `docs/design-system.md`;
    - D9: Prompt 23 en el hueco 2.3, Prompt 3, de `prompts.md`.

- **Actualización (2026-12-13, Prompts 54 y 55):** DEV-006 añade al catálogo `common` las claves `nav.label` y `nav.today`. **D-4:** las utilidades de formato de fechas (criterio 3) se hacen aquí con su primer consumidor real; ya no forman parte de DEV-006. **Sigue parcial.**
- **Actualización (2026-12-13, Prompt 58):** DEV-008 añade el catálogo `profile` (registrado en `i18n/resources.ts`, con su prueba), la clave `nav.profile` en `common` y el código `AVAILABILITY_LOCKED` en `errors`. Siguen pendientes las fechas (D-4) y los catálogos de las pantallas futuras. **Sigue parcial.**
- **Actualización (2026-12-14, Prompt 62; en local):** DEV-007 añade al catálogo `auth` los textos de *Sign in* (`signIn`), *Sign out* (`signOut`) y los enlaces entre *Sign in* y *Sign up*, y a `errors` el código `INVALID_CREDENTIALS` con un mensaje genérico. No hay catálogos nuevos ni cambios en `i18n/resources.ts`. Siguen pendientes las fechas (D-4) y los catálogos de las pantallas futuras. **Sigue parcial.**
**DEV-039 — Sistema de diseño y componentes base**
- **Incremento:** I1. Va antes de DEV-006.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** CT-01, CT-03 y CT-05. Es la base visual de HU-04 a HU-22.
- **Objetivo:** aplicar la identidad confirmada (*Performance / Athletic*, fondo azul-negro, acentos violetas, tarjetas con bordes discretos) con los tokens y componentes de `docs/design-system.md`, secciones 2 a 7.
- **Alcance:**
  - tokens como variables CSS: color, tipografía, espaciado, radios y `touch-min`;
  - **componentes necesarios en I1:**
    - `AppShell`, y `BottomNav`/`NavRail` con **Today · Program · Progress · Profile**, oculta sin sesión;
    - `TopBar`, `Card`, `Button` (con `loading` y `disabled`), `IconButton`, `TextField`;
    - `WeekdaySelector`, `TimezoneSelect`;
    - `InlineAlert`/`Toast`, `Skeleton`/`Spinner`, `EmptyState`, `ErrorState`, `ConfirmDialog`, `StatusBadge`;
  - el resto del inventario (`Stepper`, `SetRow`, `ExerciseCard`, `ProgressBar`, `StatTile`) se añade, con los mismos tokens, en el ticket de pantalla que lo necesite por primera vez;
  - estados `default`, `pressed`, `focus-visible`, `disabled`, `loading` y `error`;
  - `prefers-reduced-motion` y áreas seguras;
  - **ningún** elemento de funciones futuras: suscripciones, planes, IA, vídeo, Skills ni Library.
- **Depende de:** DEV-001 y DEV-038, porque las etiquetas de los componentes son claves de traducción.
- **Criterios:**
  1. Sin desplazamiento horizontal a 320 px. Barra inferior hasta 1023 px y rail lateral a partir de 1024 px.
  2. Todos los objetivos táctiles miden al menos 44 × 44 px.
  3. Contraste de los tokens: al menos 4,5:1 para el texto y 3:1 para los bordes de los controles, según la tabla de `docs/design-system.md`. El borde decorativo no delimita controles.
  4. Foco visible y `aria-current` en la pestaña activa.
  5. `ConfirmDialog` atrapa el foco y lo devuelve al cerrarse.
  6. `Button` en estado `loading` no permite un segundo envío.
  7. `StatusBadge` muestra icono y texto para cada uno de los cuatro estados.
  8. Ningún componente tiene textos literales.
- **Pruebas:**
  - componentes (RTL) de cada componente en sus estados, con sus roles y nombres accesibles;
  - comprobación automática de accesibilidad con una herramienta como axe [Propuesta: sería una dependencia nueva de desarrollo];
  - revisión visual a 320, 768 y 1024 px.
- **Pendiente:** la comparación exacta con el mockup de referencia, que no está en el repositorio. Los valores de los tokens pueden cambiar tras esa comparación sin cambiar los componentes.
- **Estado:** **parcial** (Entrega 2). La parte implementada está fusionada en `main` mediante el PR #13 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/13), con la CI en verde en el PR, en `workflow_dispatch` (con E2E 6/6) y en `main` (2.6 y sección 7). **No está terminado:** por decisión del autor, la Entrega 2 implementa solo lo que necesita el registro y el ticket sigue abierto hasta completar su alcance. Verificación local en 2.6.
  - **Implementado:**
    - tokens de color, espaciado, radios, bordes, foco, `touch-min` y tipografía en `frontend/src/shared/styles/tokens.css`, con los valores de `docs/design-system.md`; solo tema oscuro, con `color-scheme: dark`;
    - estilos globales (`global.css`): *box-sizing*, fondo y texto, tipografía base, foco visible con `color-focus`, `prefers-reduced-motion` y textos largos que no desbordan;
    - `Card` (variante `raised`), `Button` (`primary` y `secondary`, con `disabled` y `loading`), `TextField` (etiqueta, ayuda y error asociados) e `InlineAlert` (`error` e `info`) en `frontend/src/shared/ui/`;
    - criterio 3 (contraste de los tokens), con una prueba automática; criterio 6 (`loading` no permite un segundo envío); criterio 8 (sin textos literales); criterio 2 en CSS (44 px en `Button` y `TextField`), aún sin medir en un navegador.
  - **Pendiente para completar DEV-039:**
    - `AppShell`, `BottomNav`/`NavRail`, `TopBar` y las áreas seguras, con los criterios 1 y 4 (DEV-006);
    - `IconButton`, `WeekdaySelector` y `TimezoneSelect` (el respaldo manual de la zona horaria se decide en DEV-007, L8);
    - `Toast`, `Skeleton`/`Spinner`, `EmptyState`, `ErrorState`, `ConfirmDialog` (criterio 5) y `StatusBadge` (criterio 7), y las variantes `ghost` y `danger` de `Button`;
    - la medición en navegador de los 44 px y de los 320 px (E2E de DEV-007), axe y la revisión visual a 320, 768 y 1024 px;
    - la comparación con el mockup, que puede cambiar los valores de los tokens. El contraste del botón primario sobre `surface-raised` está resuelto con un borde `border-control`.
  - **Decisiones técnicas aprobadas por el autor:**
    - L1: alcance parcial con los cuatro componentes y el resto diferido;
    - L2: `--color-on-primary` `#FFFFFF`, separación de 2 px del anillo de foco y estado deshabilitado con `surface-raised`, `text-disabled` y `border-control`, como [Propuesta];
    - L3: solo tema oscuro;
    - L4: CSS normal con prefijo `cc-` y estados por atributos ARIA;
    - L5: errores de campo sin `role="alert"`, con un resumen en `InlineAlert`;
    - L6: `DiagnosticsPage` sin cambios y con su excepción de *lint* hasta DEV-006; hereda el tema global;
    - L7: sin axe ni dependencias nuevas;
    - L8: `TimezoneSelect`, diferido a DEV-007;
    - L9: el Prompt 24 y los siguientes, en una sección nueva de `prompts.md`.
  - **Corrección de contraste pedida por el autor antes de publicar:** el fondo `primary` daba 2,78:1 sobre `surface-raised`; el botón primario lleva ahora un borde `border-control`, que supera 3:1 sobre los tres fondos, sin cambiar `#7C3AED` ni el texto blanco.
  - **Ajustes de la implementación:** en `loading`, `Button` conserva el foco y no ejecuta `onClick` ni envía el formulario (no sustituye al bloqueo de peticiones duplicadas de DEV-007); `TextField` conserva el `aria-describedby` del consumidor; el contraste se prueba con las combinaciones reales.

- **Actualización (2026-12-13, Prompts 54 y 55; en local, pendiente de PR):** DEV-006 añade `AppShell` (áreas seguras; contenido de hasta 640 px desde 768 px y de hasta 720 px junto al rail), `TopBar`, `BottomNav` (barra inferior hasta 1023 px y rail lateral desde 1024 px, con el mismo marcado; `aria-current` en la pestaña activa, indicada también con fondo, borde y subrayado), `ErrorState` y `Spinner` (sin giro con `prefers-reduced-motion`), con sus pruebas RTL. Criterios 1 y 4 comprobados en el navegador (320, 1023 y 1024 px, foco y `aria-current`). **Siguen pendientes:** `Skeleton` y `EmptyState` (sin consumidor), `IconButton`, `WeekdaySelector` y `TimezoneSelect` (DEV-008), `Toast`, `ConfirmDialog`, `StatusBadge`, las variantes `ghost` y `danger`, axe y la revisión visual. Storybook y el piloto visual, después de DEV-008 (D-6). **Sigue parcial.**
- **Actualización (2026-12-13, Prompt 58; en local):** DEV-008 añade `WeekdaySelector` y `TimezoneSelect` en `features/profile/` (su único consumidor; se moverán a `shared/ui/` si aparece otro). Siguen pendientes `Skeleton`, `EmptyState`, `IconButton`, `Toast`, `ConfirmDialog`, `StatusBadge`, las variantes `ghost` y `danger`, axe, la revisión visual y Storybook (D-6). **Sigue parcial.**
- **Actualización (2026-12-14, Prompt 62; en local):** DEV-007 no añade componentes a `shared/ui/`: reutiliza `Card`, `Button` (también `secondary`, en *Sign out*), `TextField`, `InlineAlert`, `ErrorState` y `Spinner`. Añade, en `features/auth/AuthPage.css`, el estilo del enlace entre *Sign in* y *Sign up* (`color-accent`, que la tabla de tokens reserva a los enlaces, subrayado y 44 × 44 px como mínimo) y el de *Sign out*. Siguen pendientes los mismos componentes y comprobaciones (D-6). **Sigue parcial.**
**DEV-006 — Base del frontend: estructura de la app, cliente HTTP y componentes comunes**
- **Incremento:** I1.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** CT-01 a CT-06, habilitante.
- **Objetivo:** T-02, tareas 1–2.
- **Alcance:**
  - *router*, con el `AppShell` y la navegación de DEV-039;
  - cliente HTTP que envía `X-CSRF-Protection`, usa JSON solo cuando hay cuerpo, traduce `error.code` con las claves `errors.*` de DEV-038, redirige ante un `401` y ofrece reintentar ante un `503`;
  - conexión de los componentes de carga, error y vacío de DEV-039 con el estado de las peticiones;
  - conexión del estado `loading` del `Button` de DEV-039 con las peticiones en curso;
  - uso de las utilidades de formato de fecha de DEV-038, sin conversión de zona horaria.
- **Depende de:** DEV-001, DEV-038 (configuración y catálogo `common`/`errors`) y DEV-039 (`AppShell`, navegación y estados). Puede avanzar con datos simulados de la sección 4.
- **Criterios:**
  - ninguna petición que modifica datos sale sin la cabecera CSRF;
  - un doble clic sobre un botón protegido envía una sola petición;
  - sin desplazamiento horizontal a 320 px.
- **Pruebas:** componentes (RTL) del cliente HTTP, del botón protegido y de los estados de carga y error.
- **Pendiente:** TanStack Query es una [Propuesta] (2.2), diferida en DEV-006 parcial (M7).
- **Estado:** **parcial** (Entrega 2). La parte implementada está fusionada en `main` mediante el PR #15 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/15), con la CI en verde en el PR, en `workflow_dispatch` (con E2E 6/6) y en `main` (2.6 y sección 7). **No está terminado:** por decisión del autor, la Entrega 2 implementa solo lo que necesita el registro y el ticket sigue abierto hasta completar su alcance. Verificación local en 2.6.
  - **Implementado:**
    - React Router en modo declarativo (`frontend/src/app/AppRoutes.tsx`): `/diagnostics` muestra la vista de DEV-001; `/` redirige **temporalmente** a `/diagnostics` y cualquier otra ruta a `/`. `/signup` no se registra todavía (DEV-007). No hay páginas de relleno;
    - cliente HTTP `apiRequest` (`frontend/src/shared/api/client.ts`) sobre `fetch`: solo rutas relativas bajo `/api/`, `credentials: 'same-origin'`, `Accept: application/json`, `X-CSRF-Protection: 1` en `POST`, `PUT`, `PATCH` y `DELETE` (criterio 1), `Content-Type` solo con cuerpo, sin fijar `Origin`, `204` sin cuerpo y comprobación ligera de la forma de las respuestas. Los errores se lanzan como `ApiError` (`http`, `network`, `invalid-response` o `aborted`) con `status`, `code`, `requestId`, `invalidFields` y `Retry-After`, **sin** el `message` del servidor. El cliente HTTP solo expone identificadores de campos inválidos. Los mensajes visibles se obtienen de los catálogos i18n del frontend; nunca de `details.fields[].message` ni de `error.message` del backend. (Corrección pedida por el autor antes de publicar: la primera versión guardaba `details.fields[].message` en `fields`.);
    - `getMe()` y `PublicUser` (`frontend/src/features/auth/`);
    - `SessionProvider` y `useSession()` con los estados `loading`, `authenticated`, `unauthenticated` (solo con `401 UNAUTHENTICATED`) y `unavailable` (cualquier otro error, también de red o una respuesta no válida); `restore()`, `signedIn(user)` y `signedOut()`; `AbortController` y número de generación contra respuestas obsoletas; sin `localStorage` ni lectura de *cookies*. **No está montado en las rutas activas:** se conecta en DEV-007.
  - **Pendiente para completar DEV-006:**
    - el *router* con `AppShell` y la navegación (DEV-039 pendiente), y el criterio 3 (320 px);
    - la redirección ante un `401` en rutas protegidas, el reintento ante un `503` con `ErrorState`, y conectar carga, error y vacío con los componentes de DEV-039;
    - conectar el `loading` de `Button` con la petición en curso y el doble clic (criterio 2, con la pantalla de DEV-007);
    - el formato de fechas de DEV-038, pendiente;
    - TanStack Query, si se adopta.
  - **Para DEV-007:**
    - conectar el `SessionProvider`, registrar `/signup` y definir qué hace `/` con y sin sesión;
    - la política de E2E ante el `401` esperado de `/api/auth/me` (M5): la prueba de CSP abrirá `/diagnostics` y el E2E de registro tolerará **solo** ese `401`, porque Chromium lo registra como error de consola;
    - el E2E de registro debe ejecutarse automáticamente en la CI de cada PR, lo que exige cambiar el job de E2E (hoy solo corre con `workflow_dispatch` y no aplica migraciones).
  - **Decisiones técnicas aprobadas por el autor:**
    - M1: `/` redirige temporalmente a `/diagnostics` y el `SessionProvider` se conecta en DEV-007;
    - M2: cuatro estados de sesión, con `unavailable`;
    - M3: `credentials: 'same-origin'`;
    - M4: `react-router` 8.5.1;
    - M5: tolerancia del `401` de `/me` en E2E, en DEV-007;
    - M6: errores como `ApiError`;
    - M7: TanStack Query, diferido;
    - M8: Prompt 25 en la sección de implementación de la Entrega 2.
  - **Ajustes de la implementación:** solo `401` con código `UNAUTHENTICATED` produce `unauthenticated`, cualquier otro error produce `unavailable` y una petición abortada no cambia el estado; el `SessionProvider` no se monta todavía en las rutas activas. `checkHealth` de DEV-001 sigue usando `fetch` directamente, como excepción documentada.

- **Actualización (2026-12-13, Prompts 53 a 55): completado en local, pendiente de PR, CI, revisión y merge.** Rama `feature/dev-006-completion` desde `2f414b5`; la rama `feature/dev-006-frontend-foundation` es la histórica del PR #15 y no se toca.
  - **Implementado:**
    - rutas (`app/AppRoutes.tsx`): `/signup` fuera de la estructura con sesión; las rutas protegidas, dentro de `RequireSession` (nuevo) y de `AppShell`. Nada protegido se monta en `loading` ni en `unavailable`; sin sesión → `/signup` hasta que exista *Sign in* (D-3). `/diagnostics` sigue fuera de la sesión;
    - caducidad durante el uso: `useAuthenticatedRequest` (`features/auth/session.ts`) envuelve las peticiones autenticadas de las pantallas; solo un `401 UNAUTHENTICATED` cierra la sesión, y solo si la época de la sesión (la generación de `SessionProvider`) no ha cambiado desde que empezó la petición y la sesión se confirmó en ella. Así, una respuesta antigua no invalida una sesión más nueva, varios `401` dan una sola transición, una restauración en curso no se aborta y nada cambia tras desmontar. No se usa para `/me` ni para `login` (`INVALID_CREDENTIALS` no es una caducidad). El error se vuelve a lanzar, sin reintentos ni repeticiones;
    - estados: `SessionStatus` usa `Spinner` (carga) y `ErrorState` (`unavailable`, con reintento manual de `/me`, una lectura);
    - el cliente HTTP no cambia: CSRF, `Content-Type`, `credentials` y `ApiError` siguen igual.
  - **Criterios:** 1 (CSRF) se mantiene, con las pruebas del cliente sin cambios; 2 (doble clic) sigue cubierto en el registro, y se repetirá en las escrituras de DEV-008 y DEV-007; 3 (320 px) comprobado en el navegador a 320, 1023 y 1024 px. Redirección ante un `401`: comprobada en RTL; en el navegador, con DEV-008 (D-7; 2.6). Reintento ante un `503`: en la restauración de la sesión.
  - **Decisiones aprobadas por el Product Owner (Prompt 54, tras el análisis del Prompt 53):**
    - D-1: un ticket por incremento, en el orden DEV-006 → DEV-008 → DEV-007; cada uno completa las piezas de DEV-038 y DEV-039 que usa;
    - D-2: navegación progresiva: solo *Today* (la vista provisional P1) en DEV-006; *Profile* con DEV-008; *Program* y *Progress* con sus pantallas. Sin rutas vacías ni pantallas falsas; el diseño final de cuatro pestañas no cambia;
    - D-3: `/` sin sesión irá a `/signin` cuando exista S-02 (DEV-007); hasta entonces, `/signup`;
    - D-3b: no se cambia el límite de registros; DEV-006 no añade registros al E2E, DEV-008 puede añadir un recorrido (5 de 5) y DEV-007 lo amplía sin registros nuevos;
    - D-4: el formato de fechas pasa a DEV-038, con su primer consumidor real; no impide cerrar DEV-006;
    - D-5: ver DEV-008; D-6: Storybook y el piloto visual (Módulo 12) después de DEV-008, con aprobación aparte de sus dependencias;
    - decisiones menores, para tickets posteriores: días de lunes a domingo (valores 1–6 y 0), confirmación de guardado con `InlineAlert` y cerrar sesión sin diálogo de confirmación;
    - D-7 (Prompt 56): CA5 se acepta en DEV-006 con RTL; la caducidad durante el uso en el navegador pasa a ser un criterio obligatorio de DEV-008;
    - D-8 (Prompt 56): el marcador `<HOME>` en las dos sustituciones del literal publicado del Prompt 51 (`prompts.md`).
  - **Fuera de DEV-006:** `Skeleton` y `EmptyState` (sin consumidor; siguen en DEV-039), el formato de fechas (D-4), TanStack Query (M7) y el inicio y cierre de sesión (DEV-007).
- **Actualización (2026-12-13, Prompt 58; D-9): terminado técnicamente.** PR #30 (`feature/dev-006-completion` → `main`), base `2f414b58c2c243f40d8ac2fa68cf40089df2e2f0` y head `7ed2f6298e897ae0de1572a06084f229e981e121`; CI de la PR [49117600617](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49117600617), `pull_request`: 856/856. *Merge commit* `d0a2a5bacaa4940e32a7741e7c0fc8c4a698ef20` (2026-12-13T13:57:19Z), con padres la base y el head en ese orden y el árbol del head (`8fdddac5e8e51a92529c2302643161eff628d905`); CI de `main` [49118381913](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49118381913), `push`: 843/843 ejecutadas, E2E omitido por diseño.
  - **Evidencia:** la revisión independiente (ChatGPT) comprobó los metadatos de GitHub, los dos jobs, el manifiesto de 30 archivos y el diff de los cuatro archivos centrales, sin ejecutar pruebas ni recalcular *hashes* ni ser una *review* formal de GitHub. Claude comprobó en local y en GitHub los padres, el árbol, el diff, los recuentos de los logs y la integridad documental.
  - **Transferencias:** CA5 se acepta con RTL (D-7) y su E2E en el navegador pasa a DEV-008; CA2 (envío único) se comprueba de nuevo en las escrituras de DEV-008 y DEV-007.
**DEV-007 — Pantallas de registro, inicio y cierre de sesión**
- **Incremento:** I1.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-04 y HU-05.
- **Objetivo:** el acceso completo desde la interfaz.
- **Alcance:**
  - formularios de registro, que envía `timezone` del navegador, y de inicio de sesión;
  - cerrar sesión;
  - restaurar la sesión con `GET /api/auth/me`;
  - mensajes para `409`, `401` y `429`.
- **Depende de:** DEV-006, DEV-004 (o los datos simulados), DEV-038 (catálogo `auth`) y DEV-039 (`TextField`, `Button` e `InlineAlert`).
- **Criterios:** los criterios de HU-04 y HU-05, y CT-01 a CT-03.
- **Pruebas:** componentes de los formularios (validación y errores por `code`).
- **Pendiente:** ninguno.
- **Estado:** **parcial** (Entrega 2). La parte implementada está fusionada en `main` mediante el PR #17 (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/17), con el *merge commit* `6568928`; la CI del PR pasó con el E2E automático 13/13, y la de `main` también (2.6 y sección 7). **No está terminado:** por decisión del autor, la Entrega 2 implementa el registro y la restauración de la sesión; el inicio y el cierre de sesión quedan pendientes. Verificación local en 2.6.
  - **Implementado:**
    - S-01, registro (`frontend/src/features/auth/SignUpPage.tsx`): email, contraseña (de 12 a 128 caracteres, sin confirmación ni botón para mostrarla) y la zona del navegador, mostrada como información. Validación local igual que el backend, que sigue siendo la autoridad; errores junto al campo con un resumen y foco en el primero; un solo envío aunque haya doble clic o Enter repetido; textos de `auth.json` y errores de la API con `translateErrorCode`, nunca con `error.message` ni `details.fields[].message`;
    - zona horaria: si la detectada no es válida, `<select>` nativo con `Intl.supportedValuesOf('timeZone')` y `UTC`, sin zona elegida de antemano; sin esa función, un campo de texto validado. Nunca se envía una zona no válida, y un `400` sobre la zona permite corregirla;
    - errores: `400` por campo, `409` en el email, `429` en minutos redondeados hacia arriba y el resto por `code`. Tras un error de red o una respuesta no válida se consulta `GET /api/auth/me`: con `200` se entra, con `401` se conserva el formulario y, si también falla, el resultado se muestra como incierto con un botón para volver a comprobar. Nunca se repite el registro automáticamente ni se vacía el formulario;
    - S-03 y rutas: el `SessionProvider` se monta en `/` y `/signup` (`SessionBoundary`); sin sesión, `/` → `/signup`; con sesión, `/signup` → `/`, que muestra una **vista provisional** con el email, excepción temporal a `docs/design-system.md` §9 hasta *Today* (S-06); `unavailable` muestra un mensaje y un reintento; `/diagnostics` no consulta la sesión; al recargar, `/me` la restaura;
    - E2E real del registro en `spa-build`, sobre la base aislada `calicoach_e2e`, y ejecución automática del E2E en la CI de cada PR.
  - **Pendiente para completar DEV-007:**
    - S-02, inicio de sesión, con el mensaje genérico de `401` (HU-05, criterio 2);
    - cerrar sesión y volver a la pantalla de acceso (HU-05, criterio 3);
    - volver a la pantalla de acceso cuando la sesión caduca durante el uso (HU-05, criterio 4);
    - el destino definitivo con sesión, en lugar de la vista provisional (*Today*, S-06).
  - **Decisiones aprobadas por el autor:**
    - de producto: P1, vista provisional con el email como excepción temporal; P2, zona detectada visible; P3, espera del `429` en minutos; P4, sin confirmación de contraseña ni botón para mostrarla; P5, textos revisados en el diff; P6, DEV-007 parcial;
    - técnicas: T1, base `calicoach_e2e` con salvaguardas; T2, `pg` y `@types/pg` en `e2e`; T3, E2E en cada PR y con `workflow_dispatch`, no en `push` a `main`; T4, el *smoke* y la CSP en `/diagnostics` con las respuestas de error esperadas declaradas por escenario; T5, el E2E de registro en `spa-build`, sin reutilizar servidores; T6, `<select>` nativo con texto como respaldo; T7, el patrón de email de Zod; T8, `GET /me` tras un error de red; T9, `/signup` con sesión → `/`; T10, el Prompt 26 tras el 25.
  - **Ajustes de la implementación (A1–A5, definidos por el autor en su revisión):**
    - A1, aislamiento real de `calicoach_e2e`: `current_database()` tras conectar, servidores de E2E que nunca se reutilizan y fallo claro si un puerto está ocupado (Playwright aborta con `… is already used`);
    - A2, límite de peticiones: sin provocar un `429` real; el `429` se prueba con *mocks* en RTL y la espera se redondea hacia arriba en minutos. Cada ejecución del E2E hace 4 registros (máximo 5 por hora y proceso), y cada escenario comprueba cuántos;
    - A3, recuperación tras un error de red: `GET /api/auth/me`; con `200` se restaura la sesión, con `401` se conserva el formulario y, si `/me` falla, el resultado se muestra como incierto y solo se puede repetir `/me`; nunca se reenvía `POST /register`;
    - A4, validación local: el backend sigue siendo la autoridad; pruebas de límites y Unicode; el patrón de email es una copia literal del de Zod 4.6.7, para no rechazar emails que Zod acepta;
    - A5, política de E2E: las respuestas de error esperadas se declaran por método, ruta y estado; ningún error inesperado se silencia; se comprueban la CSP, los 320 px y los objetivos táctiles de 44 px.

- **Actualización (2026-12-13, Prompts 53 a 55):** orden aprobado DEV-006 → DEV-008 → DEV-007 (D-1). DEV-006 deja hecho, en local, el mecanismo común de caducidad (HU-05, criterio 4) y las rutas protegidas. D-3: con S-02, `/` sin sesión irá a `/signin`, con enlace a *Sign up*. D-3b: el E2E amplía el recorrido de DEV-008 sin registros nuevos. Cerrar sesión, sin diálogo de confirmación (decisión menor), irá en S-05. **Sigue parcial.**
- **Actualización (2026-12-13, Prompt 58):** DEV-008 deja hecho el recorrido E2E del perfil con un registro (5 de 5); DEV-007 lo amplía con el inicio y el cierre de sesión **sin registros nuevos** (D-3b). La pantalla de perfil no tiene todavía el botón *Sign out*: llega con DEV-007. **Sin empezar.**
- **Actualización (2026-12-14, Prompt 62): implementado en local, pendiente de PR, CI, revisión y merge.** Rama `feature/dev-007-authentication-ui` desde `5116815`.
  - **Implementado:**
    - S-02, *Sign in* (`features/auth/SignInPage.tsx`, ruta `/signin` con `SignInRoute`): email y contraseña (`autocomplete` `username` y `current-password`), validación local igual a `loginBodySchema` (email como en el registro; contraseña obligatoria y de 128 caracteres como máximo, **sin** el mínimo de 12 del registro), `POST /api/auth/login` con el cliente HTTP (CSRF) y, con `200`, `signedIn(user)` con el usuario de la respuesta y paso a `/`;
    - `401 INVALID_CREDENTIALS`: el mismo mensaje genérico ("Incorrect email or password.") tanto si el email no existe como si la contraseña es incorrecta, sin marcar campos ni consultar `/me`; no es una caducidad (no pasa por `useAuthenticatedRequest`). `400` junto al campo; `429` con la espera en minutos redondeados hacia arriba (P3), o el código traducido sin `Retry-After`; `403`, `5xx` y otros, por `code`, con el botón disponible para volver a intentarlo a mano;
    - tras un fallo de red o una respuesta no válida, una consulta a `GET /api/auth/me` (A3): `200` entra, `401` conserva el formulario y, si `/me` también falla, el resultado se muestra como incierto con "Check again", que solo repite `/me`. El inicio de sesión **nunca** se repite automáticamente;
    - envío único (`useRef` y `loading`): doble clic, Enter repetido y clics mientras está en curso;
    - **D-3:** sin sesión, `/`, las rutas protegidas y las desconocidas llevan a `/signin`, que enlaza con `/signup` (y al revés); con sesión, `/signin` lleva a `/`, la vista provisional P1 hasta *Today* (DEV-019). También es el destino cuando la sesión caduca durante el uso y tras cerrar sesión;
    - *Sign out* en S-05 (`features/auth/SignOutSection.tsx`, debajo del perfil y disponible aunque el perfil no cargue), sin diálogo de confirmación: `POST /api/auth/logout` sin cuerpo y con CSRF; con `204` (o `401 UNAUTHENTICATED`) la sesión pasa a `unauthenticated` y `RequireSession` lleva a *Sign in*: desaparecen la navegación y el contenido protegido, también con "atrás" o al recargar. Envío único; nunca se repite automáticamente;
    - **cierre dudoso (decisión del Product Owner en el Prompt 62):** con un fallo de red, `5xx` o una respuesta no válida, una sola consulta a `GET /api/auth/me`: `401` → sesión cerrada; `200` → sigue abierta y se avisa ("We could not sign you out. Try again."); si `/me` también falla, se avisa de que no se pudo confirmar. En los dos casos se puede volver a pulsar *Sign out* (`logout` es idempotente). Mientras el cierre está en curso o sin confirmar, el guardado del perfil está bloqueado (`saveLocked`), sin tocar el borrador ni la conciliación de DEV-008. Un `403` (u otro `4xx`) muestra el código traducido y no bloquea;
    - carreras: el cierre solo se aplica si la sesión sigue en la misma época que al pulsar (`useSessionEpoch`, la misma guarda que la caducidad de DEV-006): una respuesta tardía no cierra una sesión iniciada después, y un `401` de `logout` más otro de una lectura protegida dan una sola transición.
  - **Criterios:** HU-05, criterios 1 (inicio y restauración al recargar), 2 (mensaje genérico idéntico), 3 (cierre, vuelta a *Sign in* y cookie revocada en el servidor) y 4 (caducidad durante el uso → *Sign in*); HU-04 sin cambios (registro, `409` y `429`); CT-01 (320, 1023 y 1024 px, sin desplazamiento horizontal), CT-02 (carga, mensajes por `code`, reintento) y CT-03 (etiquetas, foco, errores asociados, 44 px). Comprobados en local (2.6), con el E2E real.
  - **Corrección del cierre de sesión (Prompts 63 y 64; D-20 y D-22):** el Prompt 63 encontró, antes de publicar, que el estado de *Sign out* vivía en la pantalla y se perdía al navegar *Profile* → *Today* → *Profile*: se liberaba *Save*, desaparecía el aviso de duda y se podía enviar un segundo `logout` con el primero en curso. Ahora el `SessionProvider` es el único dueño de toda la operación (`useSignOut()` en `session.ts`): estado (`idle` con el aviso del último intento, `pending` también durante la conciliación con `/me`, y `uncertain`), guarda síncrona, `POST` y conciliación, con la identidad de la operación y la época de la sesión. Al cambiar la época (inicio o cierre de sesión, caducidad o restauración) vuelve a `idle`, y lo que responda una operación antigua ya no cambia nada. `ProfileRoute` calcula `saveLocked` con `signOutBlocksWrites`. No se bloquea la navegación ni se guarda nada en el navegador; recargar la página reinicia el estado (no lo pide el contrato). Las guardas son de la SPA: no cancelan lo que el servidor ya haya hecho.
  - **D-23 (observación aceptada):** si la respuesta de `login` llega después de salir de *Sign in*, la petición ya se ha cancelado al desmontar y no cambia nada; si llegó antes, se adopta la sesión que el servidor ya creó. Comprobado con un `fetch` que respeta la cancelación (diagnóstico temporal); queda la incertidumbre de que el servidor procese un `login` cuya respuesta se cancela, con la cookie ya puesta.
  - **Fuera de DEV-007:** *Today* (S-06, DEV-019), que sustituirá la vista provisional P1; la recuperación de contraseña (fuera del MVP); la actualización del usuario de la sesión tras guardar el perfil (D-13); Storybook, axe y la revisión visual (D-6).
**DEV-008 — Pantalla de perfil: días y zona horaria**
- **Incremento:** I1.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-06 y HU-07.
- **Objetivo:** configurar la disponibilidad y la zona horaria.
- **Alcance:**
  - selector de días que impide guardar menos de 2 o más de 6;
  - zona detectada y editable;
  - con un programa activo, el selector de días aparece **desactivado** y explica por qué (DP-06), y el `409 AVAILABILITY_LOCKED` se trata igualmente. Ese estado se conecta cuando existe `GET /api/enrollments/active` (DEV-017, I3);
  - aviso de que cambiar la zona horaria con un programa activo no recalcula fechas.
- **Depende de:** DEV-006, DEV-005, DEV-038 (catálogo `profile`) y DEV-039 (`WeekdaySelector` y `TimezoneSelect`).
- **Criterios:** los criterios de HU-06 y HU-07, y CT-01 a CT-03. Los errores `400` del servidor aparecen junto al campo.
- **Pruebas:** componentes del selector y de los avisos.
- **Decisión:** DP-06. **Pendiente:** ninguno.
- **Actualización (2026-12-13, Prompts 53 a 55):** es el siguiente ticket tras DEV-006 (D-1). La pestaña *Profile* aparece con esta pantalla (D-2). **D-5:** en I1 incluye el tratamiento del `409 AVAILABILITY_LOCKED`, probado con *mocks*; el selector desactivado con un programa activo y el aviso de HU-07, criterio 3, pasan a DEV-017, y el `409` del backend sigue en DEV-016. Decisiones menores: días de lunes a domingo (1–6 y 0) y confirmación de guardado con `InlineAlert`. E2E: puede añadir un recorrido con un registro (5 de 5, D-3b). Será el primer consumidor real de `useAuthenticatedRequest`. **Criterio obligatorio añadido (D-7, Prompt 56):** un E2E en el navegador demuestra que un `401 UNAUTHENTICATED` en `GET /api/profile` durante el uso lleva a la pantalla de acceso (CA5 de DEV-006, aceptado en RTL). **Sin empezar.**
- **Actualización (2026-12-13, Prompt 58): implementado en local, pendiente de PR, CI, revisión y merge.** Rama `feature/dev-008-profile-ui` desde `d0a2a5b`.
  - **Implementado:**
    - ruta protegida `/profile` dentro de `RequireSession` y `AppShell`, con la pestaña *Profile* (navegación progresiva: *Today* y *Profile*; D-2) y el título de la barra superior según la ruta;
    - `features/profile/`: `api.ts` (`GET` y `PATCH /api/profile`, con `parse` propio), `profileForm.ts` (las reglas del backend: de 2 a 6 días distintos y zona IANA), `WeekdaySelector` (casillas de lunes a domingo, valores 1–6 y 0, 44 px) y `TimezoneSelect` (las zonas del navegador, con la guardada siempre incluida y campo de texto si no hay lista), y `ProfilePage`;
    - las dos llamadas pasan por `useAuthenticatedRequest` (DEV-006): un `401 UNAUTHENTICATED` lleva a `/signup`; ningún otro error cierra la sesión;
    - el borrador va separado del perfil confirmado; el `PATCH` solo lleva los campos que cambian y la pantalla muestra la respuesta del servidor, con la confirmación en `InlineAlert`;
    - envío único (`useRef` y `loading`); los `400` van junto al campo de `error.invalidFields`; el `409 AVAILABILITY_LOCKED` (D-5), junto a los días, con el borrador intacto;
    - **escritura dudosa** (red, `5xx` o respuesta no válida): no se repite; se bloquea otro guardado hasta consultar el perfil guardado con `GET`, que dice si ya contiene los cambios. Lo editado mientras tanto se conserva y, si esa consulta falla, la duda sigue visible con un reintento manual;
    - las respuestas que llegan tras salir de la pantalla se descartan;
    - catálogo `profile` (DEV-038), `nav.profile` en `common` y `AVAILABILITY_LOCKED` en `errors`.
  - **Criterios:** HU-06, criterios 1 (2 a 6 días; 1 o 7 rechazados en local y por el backend) y 2 (aviso si no hay días); HU-07, criterios 1 (zona guardada visible) y 2 (zona IANA editable y guardada); CT-01 (320, 1023 y 1024 px), CT-02 (carga, mensajes por `error.code`, reintento de la lectura) y CT-03 (etiquetas, foco, errores asociados, 44 px), comprobados en local (2.6). D-7: el E2E real de la caducidad durante el uso pasa en local.
  - **Fuera de DEV-008:** HU-06, criterio 3, y HU-07, criterio 3 (selector desactivado y aviso de la zona con un programa activo; DEV-017, D-5); el `409` real (DEV-016); *Sign out* en S-05 (DEV-007).
  - **Desviaciones:** `WeekdaySelector` y `TimezoneSelect` viven en `features/profile/`, no en `shared/ui/`, porque solo tienen este consumidor; reutilizan `listTimeZones` e `isIanaTimeZone` de `features/auth/timeZones.ts` y la hoja `TimeZoneField.css` sin cambiarlas. El registro de `profile` en `frontend/src/i18n/resources.ts` lo autorizó el Product Owner en el Prompt 58. El usuario de la sesión (`GET /api/auth/me`) no se actualiza al guardar el perfil: la pantalla de perfil siempre lee el suyo del servidor.
  - **Decisiones del Product Owner (Prompt 59):** D-10, el registro de `profile` en `i18n/resources.ts` (solo la importación y el registro, con su prueba); D-11, estabilizar la prueba intermitente de DEV-006 antes de publicar (2.6); D-12, conservar la guarda de respuestas tardías aunque no sea observable tras desmontar; D-13, los días y la zona del usuario de la sesión pueden quedar desactualizados tras guardar el perfil, y se resuelve en DEV-019 o con el primer consumidor real (hoy ninguna pantalla los lee: *Today* solo usa el email); D-14, `WeekdaySelector` y `TimezoneSelect` se quedan en `features/profile/`.
  - **Conciliación de una escritura dudosa:** comprueba si el perfil guardado ya contiene los campos enviados; que coincida no prueba que se aplicara esa petición concreta (puede venir de otra pestaña o de otro guardado).
- **Actualización (2026-12-14, Prompts 60 y 61; D-17): terminado técnicamente.** PR #31 (`feature/dev-008-profile-ui` → `main`), base `d0a2a5bacaa4940e32a7741e7c0fc8c4a698ef20` y dos commits: `95ae5c18c93dd914ab39be18599a5da147eb3992` (Prompt 59) y `cf603f6445dcab1b7f71f4652b6c98142253de2d` (Prompt 60). CI de la PR: [49125649822](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49125649822) (911/911) y, sobre el head final, [49128598575](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49128598575) (914/914), `pull_request`, intento 1, con el E2E. *Merge commit* `51168150cd2ac3c4bcb889583afb739ff943fd93` (2026-12-14T08:27:37Z), con padres la base y el head en ese orden y el árbol del head (`10defcd902e0d87188f354057896ee6e24badbe9`); 26 archivos, +1991 −28. CI de `main` [49244327496](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49244327496), `push`: 900/900 ejecutadas, E2E omitido por diseño.
  - **Prompt 60:** lo editado mientras un guardado está en curso ya no se pierde (`settledDraft`); D-15, el texto de `reconciledSaved` es "Your saved profile already has these changes."; D-16, sin el aviso normal de guardado mientras queden cambios sin guardar. Evidencia en 2.6.
  - **Observación abierta (no resuelta):** al conciliar una escritura dudosa, si el usuario ya había editado se conserva todo el borrador, así que los campos que no tocó pueden no adoptar los valores canónicos del servidor. No se pierden datos; queda como seguimiento explícito.
  - **Siguen:** D-12 (guarda de respuestas tardías sin prueba observable), D-13 (usuario de la sesión sin refrescar), DEV-016 y DEV-017 (programa activo), SEC-002, CHORE-D3-004, la protección de `main` y la consolidación de pruebas (D3-07), todos aplazados.

##### I2 — Catálogo

**DEV-009 — Migraciones del catálogo**
- **Incremento:** I2.
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-08 y HU-09.
- **Objetivo:** `programs`, `session_templates`, `exercises` y `template_exercises` según 3.2.
- **Alcance:**
  - `code` únicos;
  - `CHECK` de `slot`, `measurement` y la forma de medida de la prescripción;
  - `UNIQUE (program_id, slot)` y `(session_template_id, week_number, position)`;
  - FK compuesta `(exercise_id, measurement)`;
  - los destinos `UNIQUE (id, program_id)` y `(id, measurement)`;
  - `ON DELETE RESTRICT` e índice sobre `exercise_id`.
- **Depende de:** DEV-002, por la cadena de migraciones.
- **Criterios:**
  - se rechaza una prescripción con una forma de medida distinta de la de su ejercicio;
  - se rechaza un hueco desconocido;
  - se rechazan los duplicados por hueco o posición;
  - no se puede borrar un ejercicio que se usa.
- **Pruebas:** integración de cada restricción (T-03, criterios 2–5).
- **Decisión:** repeticiones fijas (DP-05). El esquema de 3.2 no cambia. **Pendiente:** ninguno.

**DEV-010 — *Seeds* provisionales y validador del catálogo**
- **Incremento:** I2.
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-08 y HU-09.
- **Objetivo:** un catálogo reproducible que permita recorrer el MVP.
- **Alcance:**
  - *upsert* por `code`;
  - los **3 programas iniciales** (DP-02), de **6 semanas** (`duration_weeks = 6`, DP-04), cada uno con una plantilla por hueco de las secuencias que admita y prescripciones fijas (DP-05) para todas las semanas. Mientras no se defina su contenido, contenido **provisional y marcado como tal**;
  - un validador de completitud y de las formas de medida (regla 7 de 3.2);
  - la regla de inmutabilidad del catálogo, aplicada **en la revisión del PR**, sin comprobación automática (3.2).
- **Depende de:** DEV-009.
- **Criterios:**
  - ejecutar las *seeds* dos veces no cambia nada;
  - el validador detecta un programa al que le falta un hueco o una semana, y que el catálogo no tiene exactamente 3 programas.
- **Pruebas:** idempotencia de las *seeds* y casos del validador.
- **Pendiente:** el **contenido** de los 3 programas (nombres, objetivos, ejercicios y prescripciones) y qué números de días admite cada uno (1.2). Es necesario para cerrar este ticket.

**DEV-011 — Dominio: secuencias semanales y compatibilidad**
- **Incremento:** I2.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-09 y HU-10.
- **Objetivo:** `WEEKLY_SEQUENCES` para N = 2…6 (tabla de 1.2) y una función pura de compatibilidad entre un programa y N.
- **Alcance:** solo dominio puro, sin entrada ni salida.
- **Depende de:** DEV-001. Se puede hacer en paralelo con la base de datos.
- **Criterios:** la secuencia de cada N coincide exactamente con la de 1.2. Un programa al que le falta un hueco de la secuencia es incompatible.
- **Pruebas:** unitarias con tablas para N = 2…6.
- **Pendiente:** ninguno.

**DEV-012 — API del catálogo**
- **Incremento:** I2.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-08 y HU-09.
- **Objetivo:** `GET /api/programs`, `GET /api/programs/{programId}` y `GET …/templates/{templateId}?week=`.
- **Alcance:** los campos derivados `slots`, `weeklySequence` y `compatible`. Una plantilla que no pertenece al programa → `404`.
- **Depende de:** DEV-004, DEV-010 y DEV-011.
- **Criterios:**
  - las respuestas siguen la sección 4;
  - `weeklySequence` es `null` sin disponibilidad configurada;
  - la prescripción se filtra por `week`.
- **Pruebas:**
  - contrato de las tres rutas;
  - `400` con un `week` no válido;
  - `401` sin sesión.
- **Pendiente:** ninguno.

**DEV-013 — Pantallas del catálogo y del detalle del programa**
- **Incremento:** I2.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-08 y HU-09.
- **Objetivo:** explorar los programas y sus prescripciones por semana.
- **Alcance:**
  - listado con nivel, objetivo, duración y compatibilidad;
  - detalle con la secuencia del usuario;
  - vista de plantilla por semana;
  - estado vacío.
- **Depende de:** DEV-006 y DEV-012.
- **Criterios:** los criterios de HU-08 y HU-09, y CT-01 a CT-03.
- **Pruebas:** componentes del listado, del detalle y de la indicación de compatibilidad.
- **Pendiente:** el contenido de los 3 programas, que afecta a los textos. Nivel descriptivo según DP-03, sin bloquear el acceso.

##### I3 — Activación y calendario

> **Orden dentro de I3:** DEV-014 → DEV-020 → DEV-021 → DEV-027 → DEV-016 → DEV-017 → DEV-018 y DEV-019, con DEV-015 en paralelo. DEV-020, DEV-021 y DEV-027 se han adelantado desde I4 e I5, porque la activación reconcilia antes de comprobar si hay un programa activo, y los `GET` de inscripciones y sesiones antes de leer (sección 4). Los identificadores no se renumeran, para no romper las referencias.

**DEV-014 — Migraciones de `enrollments` y `scheduled_sessions`**
- **Incremento:** I3.
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-10, HU-11 y HU-12.
- **Objetivo:** las inscripciones y el calendario materializado según 3.2.
- **Alcance:**
  - `CHECK` de estados y de coherencia entre el estado y los instantes (`completed_at`, `closed_at`, `finished_at`);
  - FK compuestas `(enrollment_id, program_id)` y `(session_template_id, program_id)`;
  - `UNIQUE (enrollment_id, sequence_index)` y `(enrollment_id, scheduled_date)`;
  - los índices parciales `ux_enrollments_one_active` (DP-07) e `ix_sessions_planned_due`;
  - `ix_enrollments_user`.
- **Depende de:** DEV-009.
- **Criterios:** se rechazan una segunda inscripción `active` (`23505`), una sesión con una plantilla de otro programa, combinaciones de estado e instantes que no son coherentes, y una fecha u orden duplicados.
- **Pruebas:**
  - integración de cada restricción;
  - un test de que existen los índices parciales.
- **Decisión:** un solo programa activo (DP-07). **Pendiente:** ninguno.

**DEV-015 — Dominio: `scheduler.generate`**
- **Incremento:** I3.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-10.
- **Objetivo:** generar el calendario de forma determinista (RP1–RP4, CE2).
- **Alcance:**
  - función pura que produce `N × semanas` sesiones con el hueco `sequence[i mod N]`, `weekNumber = floor(i / N) + 1` y fechas solo en los días elegidos;
  - inicio en el siguiente día elegido **posterior** a `today` (zona del perfil): el día de activación queda excluido aunque sea un día elegido (`includeActivationDay = false`, fijo; DP-01).
- **Depende de:** DEV-011. Se puede hacer en paralelo con DEV-014.
- **Criterios:** se cumple CE2 para cualquier N entre 2 y 6 y cualquier duración, incluido el ejemplo de HU-01, criterio 3.
- **Pruebas:** unitarias de 2.6 (inicio a mitad de semana, cambios de mes, de año y de horario, las dos políticas).
- **Decisión:** DP-01 y DP-04 (`N × 6` sesiones en los programas iniciales). **Pendiente:** ninguno.

**DEV-020 — Migración de `set_logs`**
- **Incremento:** I3, adelantado desde I4. La clasificación de T-cierre (DEV-027) consulta `set_logs` con `EXISTS`, así que la tabla debe existir antes de la primera activación que reconcilie. La escritura de series sigue llegando en I4 (DEV-022).
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-15, HU-16 y HU-10 (indirectamente, por la reconciliación previa).
- **Objetivo:** el registro real según 3.2.
- **Alcance:**
  - FK a la sesión;
  - FK compuesta `(template_exercise_id, measurement)`;
  - `CHECK` de la forma de medida y de valores no negativos;
  - `UNIQUE (session_id, template_exercise_id, set_number)`;
  - índice sobre `template_exercise_id`.
- **Depende de:** DEV-014.
- **Criterios:** se rechazan una forma de medida distinta de la de la prescripción, `reps` y `duration_seconds` a la vez, valores negativos y una terna duplicada.
- **Pruebas:**
  - integración de cada restricción;
  - la parte de base de datos de la prueba de 3.2: la FK compuesta **no** detecta una prescripción de otra plantilla con la misma forma de medida.
- **Decisión:** segundos en los ejercicios por tiempo (DP-11). **Pendiente:** ninguno.

**DEV-021 — Infraestructura transaccional del protocolo de bloqueo**
- **Incremento:** I3, adelantado desde I4. Es un **riesgo temprano**.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-10, HU-15, HU-16, HU-17 y HU-18.
- **Objetivo:** las piezas comunes de 2.2 para T-cierre, T-registro y T-finalizar, y `lock_timeout` con reintento para T-activación.
- **Alcance:**
  - transacción `READ COMMITTED` explícita con `SET LOCAL lock_timeout`;
  - bloqueo de la sesión con propietario (`SELECT … JOIN enrollments … FOR UPDATE OF s`) en SQL directo;
  - `now` tomado **después** del bloqueo, en T-registro y T-finalizar;
  - reintento acotado de la transacción completa ante `40P01` o `55P03` (2 veces), y `503`;
  - sin reintento si se pierde la conexión durante el `COMMIT`.
- **Regla de dependencia:** **ninguna escritura sobre `scheduled_sessions`, `set_logs` o el estado de `enrollments` se implementa sin este ticket.**
  - Dependen de él DEV-027 (T-cierre), DEV-022 (T-registro), DEV-023 (T-finalizar) y DEV-016 (T-activación).
  - T-activación solo inserta filas nuevas y no bloquea sesiones (2.2), pero usa el mismo `lock_timeout`, porque puede esperar en el índice único parcial (API-40).
- **Depende de:** DEV-014 y DEV-003.
- **Criterios:**
  - un `lock_timeout` forzado → `503` sin datos guardados (API-39);
  - un *deadlock* simulado se reintenta y, si persiste, `503`.
- **Pruebas:**
  - unitarias de la política de reintento;
  - integración con un bloqueo forzado entre dos conexiones.
- **Pendiente:** ninguno.

**DEV-027 — Reconciliación mínima: `sessionLifecycle` y T-cierre por usuario**
- **Incremento:** I3, adelantado desde I5. Es el **prerrequisito mínimo** de la activación (sección 4 y paso 2 del flujo 1 de 2.2).
- **Área:** backend y base de datos.
- **Prioridad:** Must.
- **Historias:** HU-10, HU-18 y HU-22.
- **Objetivo:** `reconcile(userId, now)` según T-cierre (2.2), completo y correcto para un usuario.
- **Alcance mínimo** (no se puede recortar más sin romper las reglas):
  - `sessionLifecycle.resolveClosure`, como función pura;
  - SQL directo:
    - `now` tomado **antes**;
    - bloqueo de las candidatas con `ORDER BY id FOR UPDATE OF s`;
    - una sentencia posterior que clasifica `partial` o `skipped` con `EXISTS` sobre `set_logs`;
    - bloqueo de las inscripciones activas y paso a `finished` en otra sentencia;
  - la transacción de DEV-021.

  Recortar cualquiera de esos pasos rompería una regla:
  - sin el bloqueo, una sesión con actividad podría cerrarse como `skipped`;
  - sin la clasificación, no se distinguiría `partial` de `skipped`;
  - sin el paso a `finished`, la activación respondería un `409` erróneo.
- **Lo usan desde I3:** la activación (DEV-016) y los `GET` de inscripciones y sesiones (DEV-017).
- **Queda en I5:** las pruebas ampliadas de zona horaria y de los `GET` (DEV-028), C3, C8 y la comprobación con `EXPLAIN` (DEV-029), y la revisión con `EXPLAIN ANALYZE` (DEV-031, I6).
- **Depende de:** DEV-020 y DEV-021.
- **Criterios:**
  - HU-02, criterios 8 y 9;
  - es idempotente: una segunda ejecución no cambia ninguna fila y `closed_at` no cambia;
  - una `completed` nunca cambia;
  - la inscripción pasa a `finished` solo si no le quedan sesiones `planned`;
  - la sentencia SQL y la función pura coinciden.
- **Pruebas:**
  - unitarias de `resolveClosure`;
  - integración con un `Clock` fijo: `partial`, insertando registros directamente en la base de datos, porque la API de series llega en I4; `skipped`; `completed` sin cambios; idempotencia; y `finished` / sigue `active`.
- **Pendiente:** ninguno. La reconciliación en los `GET` es un compromiso técnico [Propuesta] de 2.2 y se conecta en I3 (DEV-017).

**DEV-016 — Servicio de activación transaccional**
- **Incremento:** I3.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-10.
- **Objetivo:** `POST /api/enrollments` (flujo 1 de 2.2).
- **Alcance:**
  - **reconciliación previa** con `reconcile(userId, now)` (DEV-027), en su propia transacción y **antes** de comprobar si hay un programa activo. No da por hecho que la inscripción anterior termine: solo pasa a `finished` si no le quedan sesiones `planned`;
  - comprobaciones previas, con `422 PROFILE_INCOMPLETE`, `PROGRAM_NOT_FOUND` o `PROGRAM_INCOMPATIBLE`;
  - el `scheduler`;
  - T-activación en una sola transacción, con el `lock_timeout` y el reintento de DEV-021;
  - `23505` → `409` sin reintentar.
- **Depende de:** DEV-005, DEV-012, DEV-014, DEV-015, DEV-021 y DEV-027.
- **Criterios:**
  - los criterios de HU-01, 3–8. El perfil se copia en `enrollments.weekdays` y `duration_weeks`;
  - una inscripción vencida se cierra antes de activar otra;
  - una con sesiones de hoy o futuras aún `planned` sigue activa → `409`.
- **Pruebas:**
  - API-15 (dos activaciones simultáneas), API-16, API-17, API-41 y API-46 (días bloqueados);
  - API-40 se ejecuta en I5 (DEV-029), porque necesita T-finalizar (DEV-023).
- **Además (DP-06):** conecta en `PATCH /api/profile` (DEV-005) el bloqueo de días: reconciliación previa, fila de `users` bloqueada y `409 AVAILABILITY_LOCKED` con un programa activo. T-activación también bloquea la fila de `users` (2.2, "Carreras en la activación"). Prueba: API-46.
- **Decisiones:** DP-07, DP-01 y DP-06. **Pendiente:** ninguno.

**DEV-017 — API de lectura: inscripciones, calendario y sesiones**
- **Incremento:** I3.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-11, HU-12, HU-13, HU-14 y HU-21 (en parte).
- **Objetivo:** las lecturas de la sección 4:
  - `GET /api/enrollments`, `/active` y `/{id}`;
  - `GET …/{id}/sessions`;
  - `GET /api/sessions/today` y `/{id}`.
- **Alcance:**
  - autorización a través de `enrollments.user_id`;
  - `canLog` calculado con `Clock` y la zona horaria;
  - la prescripción de la semana de cada sesión;
  - `Cache-Control: no-store`;
  - **reconciliación mínima en estos `GET`**, adelantada desde I5: antes de leer, `reconcile(userId, now)` (DEV-027) en una transacción propia y corta, ya confirmada cuando empieza la lectura; `503` si falla el bloqueo tras el reintento acotado; solo para el usuario autenticado y sin usar datos de la petición (restricciones de 2.2).
- **Depende de:** DEV-014, DEV-004 y DEV-027.
- **Nota (2026-12-13, D-5):** cuando exista `GET /api/enrollments/active`, se conectan en la pantalla de perfil (DEV-008) el selector de días desactivado con un programa activo (DP-06) y el aviso de HU-07, criterio 3.
- **Criterios:**
  - las respuestas siguen la sección 4;
  - una sesión vencida aparece `partial` o `skipped` en la primera lectura posterior al final de su fecha local. En I3 solo puede ser `skipped`, porque las series llegan en I4;
  - `GET /active` devuelve `null` sin inscripción activa;
  - un recurso de otro usuario → `404` igual que uno inexistente.
- **Pruebas:**
  - contrato de las rutas;
  - API-12 (acceso cruzado);
  - `canLog` con un reloj fijo antes y después de medianoche en la zona del usuario.
- **Decisión:** un solo programa activo (DP-07), así que hay una sola sesión "de hoy". **Pendiente:** ninguno.

**DEV-018 — Pantallas de activación, programa activo y calendario**
- **Incremento:** I3.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-10, HU-11 y HU-12.
- **Objetivo:** confirmar la activación y ver el plan.
- **Alcance:**
  - confirmación con la fecha de inicio y el total de sesiones;
  - `409` tratado como "volver a consultar" y `422` con su mensaje;
  - vista del programa activo;
  - calendario con los cuatro estados distinguibles por texto e icono.
- **Depende de:** DEV-013, DEV-016 y DEV-017.
- **Criterios:** los criterios de HU-10 a HU-12, y CT-01 a CT-06.
- **Pruebas:** componentes de la confirmación, del tratamiento de `409` y `422`, y de cómo se muestran los cuatro estados.
- **Decisión:** DP-07. **Pendiente:** ninguno.

**DEV-019 — Pantalla "Hoy" en modo lectura**
- **Incremento:** I3.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-13.
- **Objetivo:** la sesión de hoy o la próxima, con la prescripción de su semana.
- **Alcance:**
  - acceso a un toque desde el inicio;
  - estados "sin programa", "sin sesión hoy" y "sesión completada";
  - sin acciones de registro, que llegan en DEV-025.
- **Depende de:** DEV-006 y DEV-017.
- **Criterios:** HU-02, criterio 1, más los criterios de HU-13, y CT-01 a CT-03.
- **Pruebas:** componentes de los distintos estados de la pantalla.
- **Pendiente:** ninguno.

##### I4 — Ejecución

DEV-020 y DEV-021 se han adelantado a I3 (ver allí): la reconciliación previa a la activación las necesita.

**DEV-022 — Registro, edición y borrado de series (T-registro)**
- **Incremento:** I4.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-15 y HU-16.
- **Objetivo:** `POST /api/sessions/{id}/sets`, y `PATCH` y `DELETE …/sets/{setId}`.
- **Alcance:**
  - **desde el primer día**, las validaciones de estado y de fecha local: `planned` y de hoy; si no, `409 SESSION_NOT_OPEN` o `SESSION_NOT_TODAY`;
  - la prescripción debe ser de la plantilla **y** la semana de la sesión (`422 PRESCRIPTION_MISMATCH`, regla 8 de 3.2);
  - `MEASUREMENT_MISMATCH`;
  - `SET_NUMBER_OUT_OF_RANGE`: solo las series prescritas (DP-10);
  - `23505` → `409 SET_ALREADY_EXISTS` con `details.existingSet`;
  - **nunca** cambia el estado de la sesión.
- **Depende de:** DEV-017, DEV-020 y DEV-021.
- **Criterios:** los criterios de HU-15 y HU-16, y HU-02, criterios 2–7.
- **Pruebas:**
  - API-13, API-14, API-18–API-21, API-25, API-28–API-31;
  - la prueba de integración de 3.2 con una prescripción de otra plantilla o semana.
- **Decisiones:**
  - DP-08: solo en la fecha programada;
  - DP-10: solo las series prescritas;
  - DP-11: segundos o repeticiones según `measurement`, sin convertir.
- **Pendiente:** ninguno.

**DEV-023 — Finalización explícita (T-finalizar)**
- **Incremento:** I4.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-17 y HU-22 (en parte).
- **Objetivo:** `POST /api/sessions/{id}/complete` con el orden del paso 3 de T-finalizar (2.2).
- **Alcance:**
  - primero `404`;
  - si está `completed` → `200` sin escribir, de cualquier fecha;
  - si está `partial` o `skipped` → `409`;
  - si está `planned` y no es de hoy → `409`;
  - si está `planned`, es de hoy y no tiene ninguna serie → `409 NO_SETS_LOGGED` (DP-09), con la sesión bloqueada;
  - después, el bloqueo de la inscripción y el paso a `finished` si no quedan sesiones `planned`.
- **Depende de:** DEV-020, DEV-021 y DEV-017.
- **Criterios:** HU-03, criterios 1–5, y HU-17.
- **Pruebas:** API-21–API-24, API-42, API-43 (operación sin cuerpo) y API-47 (sin series).
- **Decisión:** finalizar exige al menos una serie (DP-09). **Pendiente:** ninguno.

**DEV-024 — Vista del detalle de una sesión**
- **Incremento:** I4.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-14.
- **Objetivo:** ver la prescripción y la ejecución de cualquier sesión.
- **Alcance:** solo lectura para las sesiones futuras, `completed`, `partial` y `skipped`. Se accede desde el calendario.
- **Depende de:** DEV-018.
- **Criterios:** los criterios de HU-14, y CT-01 a CT-03.
- **Pruebas:** componentes en cada estado.
- **Pendiente:** ninguno.

**DEV-025 — Pantalla de ejecución: series y finalización**
- **Incremento:** I4.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-15, HU-16 y HU-17.
- **Objetivo:** T-02, tareas 7 y 9.
- **Alcance:**
  - formulario por serie, con repeticiones o segundos según `measurement` y `setNumber` según la posición;
  - edición y borrado;
  - "Finalizar" con confirmación, **desactivado hasta que haya al menos una serie** (DP-09);
  - tantas filas como `targetSets` (DP-10);
  - acciones desactivadas cuando `canLog` es `false`;
  - política de reintentos de la sección 4: consultar la sesión tras un fallo de red o un `409`, y no reintentar automáticamente los `POST`.
- **Depende de:** DEV-019, DEV-022 y DEV-023.
- **Criterios:**
  - los criterios de HU-15 a HU-17;
  - T-02, criterios 5–7;
  - CT-05: un doble toque produce una sola petición.
- **Pruebas:** componentes del formulario según la forma de medida, del bloqueo durante el envío, de la consulta tras un `409` simulado y de la confirmación de finalizar.
- **Decisiones:** DP-09, DP-10 y DP-11 (campo de segundos en los ejercicios `time`). **Pendiente:** ninguno.

**DEV-026 — E2E del primer recorrido mínimo**
- **Incremento:** cierre de I4.
- **Área:** pruebas.
- **Prioridad:** Must.
- **Historias:** HU-04, HU-06, HU-08, HU-10, HU-13, HU-15, HU-17 y HU-12.
- **Objetivo:** validar de extremo a extremo el recorrido mínimo de la sección 5.
- **Alcance:** Playwright en el perfil de desarrollo, con *viewport* de 320 px y de escritorio, en Chromium y WebKit, sobre las *seeds* provisionales.
- **Depende de:** DEV-007, DEV-008, DEV-013, DEV-018, DEV-019 y DEV-025.
- **Criterios:** registro → días → activación → sesión de hoy → una serie → finalizar → `completed` en el calendario, sin errores y sin desplazamiento horizontal (CE1, CE5).
- **Pruebas:** el propio E2E, que se mantiene en CI o se ejecuta antes de cada entrega (2.4).
- **Pendiente:** ninguno.

##### I5 — Reconciliación y cierre

El núcleo de la reconciliación (DEV-027) y su uso en la activación y en los `GET` (DEV-016 y DEV-017) se han adelantado a I3 (ver allí). En I5 quedan las pruebas ampliadas, el refuerzo de los `GET` (DEV-028) y la suite de concurrencia (DEV-029), que no bloquean I3.

**DEV-028 — Validación ampliada de la reconciliación en los `GET`**
- **Incremento:** I5.
- **Área:** pruebas y backend.
- **Prioridad:** Must.
- **Historias:** HU-11, HU-12, HU-13 y HU-18.
- **Objetivo:** ampliar las pruebas y reforzar la reconciliación que ya hacen desde I3 la activación (DEV-016) y los `GET` de inscripciones y sesiones (DEV-017). Ninguna de estas tareas bloquea I3.
- **Alcance:**
  - comprobar que se cumplen las cinco restricciones de "Reconciliación en peticiones `GET`" (2.2) en todos los `GET` de la lista de la sección 4, incluidos los de progreso cuando lleguen (DEV-032);
  - casos de zona horaria y de medianoche con series registradas (`partial`), que solo se pueden probar desde I4;
  - las optimizaciones que resulten de la revisión con `EXPLAIN ANALYZE` (DEV-031), si las hay.
- **Depende de:** DEV-017, DEV-022 y DEV-027.
- **Criterios:**
  - con series registradas, la sesión vencida aparece `partial` en la primera lectura;
  - dos lecturas simultáneas producen el mismo resultado;
  - los `GET` de autenticación, perfil y catálogo no escriben nada (API-45).
- **Pruebas:**
  - API-32–API-35: zonas horarias extremas, medianoche local, cambio de zona y cambio de horario;
  - API-44 y API-45.
- **Pendiente:** las alternativas para no escribir en los `GET` siguen [Pendiente] y no forman parte de este ticket.

**DEV-029 — Suite de concurrencia sobre PostgreSQL real**
- **Incremento:** I5.
- **Área:** pruebas.
- **Prioridad:** Must.
- **Historias:** HU-15, HU-17, HU-18 y HU-10.
- **Objetivo:** demostrar el protocolo de 2.2.
- **Alcance:**
  - dos conexiones `pg`;
  - detección de esperas con `pg_stat_activity`, sin esperas fijas;
  - *hooks* de pausa en los repositorios;
  - escenarios C1–C8 (incluidos los casos de C4), API-26, API-27 y API-40;
  - las invariantes de 2.6 al final de cada escenario;
  - la comprobación con `EXPLAIN` de que, en T-cierre, `LockRows` está por encima de `Sort` (parte de C8; se ha trasladado desde DEV-027).
- **Depende de:** DEV-016, DEV-022, DEV-023 y DEV-027.
- **Criterios:** cada escenario da el resultado esperado de 2.6, y C7 falla si se quita el bloqueo de la inscripción.
- **Pruebas:** la propia suite, ejecutada en CI.
- **Pendiente:** ninguno.

**DEV-030 — Interfaz del cierre y del fin de programa**
- **Incremento:** I5.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-18 y HU-22.
- **Objetivo:** mostrar el resultado del cierre y el resumen al terminar el programa.
- **Alcance:**
  - las sesiones `partial` y `skipped` aparecen como tales en el calendario y en "Hoy";
  - pantalla de resumen al terminar, con acceso al catálogo para activar otro programa;
  - un `409` de activación se trata como "volver a consultar".
- **Depende de:** DEV-018, DEV-019 y DEV-023. La reconciliación en los `GET` ya está en DEV-017.
- **Criterios:** los criterios de HU-18 y HU-22, y CT-01 a CT-03.
- **Pruebas:** componentes del resumen y de los estados de cierre.
- **Decisiones:** adherencia según DP-13, o "sin datos"; sin abandono (DP-14). **Pendiente:** ninguno.

##### I6 — Progreso y validación

**DEV-031 — Consultas de progreso y revisión con `EXPLAIN ANALYZE`**
- **Incremento:** I6.
- **Área:** base de datos.
- **Prioridad:** Must.
- **Historias:** HU-19 y HU-20.
- **Objetivo:** T-03, tareas 7 y 8.
- **Alcance:**
  - SQL de los recuentos por estado, de la semana actual y del desempeño prescrito frente a realizado;
  - `EXPLAIN ANALYZE` con un volumen representativo de estas consultas y de las de T-cierre (DEV-027), registrando el plan obtenido.
- **Depende de:** DEV-020 y DEV-027.
- **Criterios:**
  - las consultas dan los resultados esperados sobre datos de prueba conocidos;
  - los planes quedan documentados en 3.2 sin presuponerlos (T-03, criterio 8).
- **Pruebas:** integración de las consultas con datos fijos.
- **Decisión:** DP-12 y DP-13: `completed` vale 1, `partial` 0,5 y `skipped` 0, solo sobre sesiones evaluables. **Pendiente:** ninguno.

**DEV-032 — API de progreso**
- **Incremento:** I6.
- **Área:** backend.
- **Prioridad:** Must.
- **Historias:** HU-19, HU-20 y HU-22.
- **Objetivo:** `GET …/progress` y `GET …/progress/exercises`.
- **Alcance:**
  - recuentos por separado;
  - `adherence` en %: `100 × (completed + 0,5 × partial) / (completed + partial + skipped)`, o `null` si no hay sesiones evaluables (DP-12, DP-13);
  - filtro `exerciseId`;
  - las sesiones `partial` se incluyen con sus registros;
  - reconciliación previa, con el mismo mecanismo que DEV-017.
- **Depende de:** DEV-017, DEV-027 y DEV-031.
- **Criterios:**
  - HU-03, criterios 6 y 7, y los criterios de HU-19 y HU-20;
  - el progreso de otro usuario → `404`.
- **Pruebas:** contrato de las dos rutas y API-12 sobre el progreso.
- **Pendiente (técnico):** el redondeo, propuesto a un decimal.

**DEV-033 — Pantallas de progreso y desempeño**
- **Incremento:** I6.
- **Área:** frontend.
- **Prioridad:** Must.
- **Historias:** HU-19 y HU-20.
- **Objetivo:** el panel de progreso (F8).
- **Alcance:**
  - semana actual sobre el total;
  - recuentos `completed`, `partial` y `skipped` por separado;
  - adherencia, presentada **sin darla por definitiva** y como "sin datos" cuando es `null`;
  - comparación por ejercicio y filtro.
- **Depende de:** DEV-032.
- **Criterios:** los criterios de HU-19 y HU-20, T-02 criterio 8, y CT-01 a CT-03.
- **Pruebas:** componentes de los recuentos, de la adherencia `null` y de la comparación.
- **Decisión:** DP-13. Se muestra en %, o como "No data yet" si es `null`. **Pendiente:** ninguno.

**DEV-034 — Historial de programas anteriores**
- **Incremento:** I6.
- **Área:** frontend.
- **Prioridad:** Should (DP-16).
- **Historias:** HU-21.
- **Objetivo:** consultar las inscripciones `finished`, con su calendario y su progreso.
- **Alcance:** listado desde la más reciente y detalle en modo solo lectura, reutilizando DEV-018, DEV-024 y DEV-033.
- **Depende de:** DEV-033.
- **Criterios:** los criterios de HU-21, y CT-01 a CT-03.
- **Pruebas:** componentes del listado.
- **Decisión:** Should (DP-16). No forma parte del recorrido obligatorio, y los datos y endpoints se conservan. **Pendiente:** ninguno.

**DEV-035 — E2E completo, diseño adaptable, accesibilidad y perfil similar a producción**
- **Incremento:** I6.
- **Área:** pruebas.
- **Prioridad:** Must.
- **Historias:** HU-04 a HU-22, y CT-01 a CT-06.
- **Objetivo:** validar el MVP completo.
- **Alcance:**
  - amplía DEV-026 con edición y borrado de series, cierre a medianoche (con reloj controlado, en el perfil de desarrollo), progreso y fin de programa;
  - **perfil similar a producción**, con `__Host-session`, HTTPS y CSP (tabla de diferencias de la sección 4);
  - 320 px y escritorio, en Chromium y WebKit;
  - comprobación manual en Safari de iOS y con un lector de pantalla (2.6).
- **Depende de:** DEV-026, DEV-030, DEV-033 y DEV-036 (para el perfil similar a producción en el entorno desplegado).
- **Criterios:**
  - el flujo principal de 1.3 se completa en los dos perfiles;
  - no hay errores de CSP;
  - se cumplen CE1, CE4 y CE5.
- **Pruebas:** la propia suite, y el registro de la prueba manual en 2.6.
- **Pendiente:** ninguno.

**DEV-036 — Despliegue en PaaS**
- **Incremento:** I6. Es **adelantable**: un despliegue del esqueleto tras I1 permite validar pronto la cookie `__Host-`, HTTPS y `trust proxy`.
- **Área:** integración.
- **Prioridad:** Must (CE6).
- **Historias:** todas (CE6).
- **Objetivo:** la aplicación accesible mediante una URL (2.4).
- **Alcance:**
  - un único servicio web con Express, la API y la SPA, y PostgreSQL gestionado;
  - migraciones en el paso de *release*;
  - secretos en variables de entorno;
  - `APP_ORIGIN` en `https`;
  - comprobar el dominio frente a la *Public Suffix List* (2.5).
- **Depende de:** DEV-001 y DEV-003.
- **Criterios:**
  - la URL responde por HTTPS;
  - el servidor arranca solo con la configuración segura;
  - la URL figura en 0.4, aunque esa sección se completa fuera de este backlog.
- **Pruebas:** una comprobación manual del entorno desplegado (`trust proxy` y límite de peticiones), y DEV-035 contra ese entorno.
- **Pendiente:** la plataforma PaaS y el dominio propio, que es una decisión técnica abierta en 2.4.

**DEV-037 — Documentación de instalación y cierre del README**
- **Incremento:** I6.
- **Área:** integración.
- **Prioridad:** Must.
- **Historias:** todas.
- **Objetivo:** que el proyecto se pueda reproducir (1.4).
- **Alcance:**
  - instrucciones de instalación, migración, *seeds* y ejecución de las pruebas en 1.4;
  - registrar en 2.6 y 3.2 los resultados reales de las pruebas y de `EXPLAIN`;
  - capturas del flujo en 1.3.
- **Depende de:** DEV-035 y DEV-036.
- **Criterios:** una persona sin contexto previo levanta el proyecto en local siguiendo 1.4, y los resultados documentados coinciden con los de CI.
- **Pruebas:** una ejecución en limpio de las instrucciones de 1.4.
- **Pendiente:** ninguno.
- **Estado:** **parcial, solo documental** (auditoría de la Entrega 3, 2026-12-05). Existe el borrador de 1.4, ampliado ticket a ticket y con la versión exacta de Node de CHORE-D3-001. Faltan las *seeds*, las credenciales de prueba, los pasos de verificación finales, las capturas del flujo y los resultados reales del resto de tickets. No se cerrará hasta tener DEV-035 y DEV-036.

##### Mejora posterior: sin ticket en el MVP inicial

- **HU-23 (hitos, F10)** no tiene ticket. Antes habría que definir su contrato en la sección 4 y sus criterios. No exige trabajo obligatorio en el MVP inicial.
- **Opcionales de 2.2:** la tarea programada de reconciliación y el *trigger* de refuerzo no tienen ticket, porque la corrección del sistema no depende de ellos.

##### Tickets por incremento y área

| Incremento | Base de datos | Backend | Frontend | Pruebas o integración |
|------------|---------------|---------|----------|------------------------|
| I1 · Acceso y perfil | DEV-002 | DEV-003, DEV-004, DEV-005 | DEV-038, DEV-039, DEV-006, DEV-007, DEV-008 | DEV-001 |
| I2 · Catálogo | DEV-009, DEV-010 | DEV-011, DEV-012 | DEV-013 | — |
| I3 · Activación y calendario | DEV-014, DEV-020 (adelantado), DEV-027 (compartido) | DEV-015, DEV-021 (adelantado), DEV-027 (adelantado), DEV-016, DEV-017 | DEV-018, DEV-019 | — |
| I4 · Ejecución | — | DEV-022, DEV-023 | DEV-024, DEV-025 | DEV-026 |
| I5 · Reconciliación y cierre | — | — | DEV-030 | DEV-028, DEV-029 |
| I6 · Progreso y validación | DEV-031 | DEV-032 | DEV-033, DEV-034 | DEV-035, DEV-036, DEV-037 |

##### Trazabilidad entre historias y tickets

| Historia | Tickets DEV | Ticket de alto nivel |
|----------|-------------|----------------------|
| HU-04 | 002, 003, 004, 007, 038, 039 | T-01, T-02, T-03 |
| HU-05 | 004, 006, 007, 038, 039 | T-01, T-02 |
| HU-06 | 002, 005, 008, 016, 038, 039 | T-01, T-02, T-03 |
| HU-07 | 005, 008, 038, 039 | T-01, T-02 |
| HU-08 | 009, 010, 012, 013 | T-01, T-02, T-03 |
| HU-09 | 009, 010, 011, 012, 013 | T-01, T-02, T-03 |
| HU-10 | 011, 014, 015, 016, 018, 020, 021, 027 | T-01, T-02, T-03 |
| HU-11 | 017, 018, 027, 028 | T-01, T-02 |
| HU-12 | 014, 017, 018, 027, 028 | T-01, T-02, T-03 |
| HU-13 | 017, 019, 027, 028 | T-01, T-02 |
| HU-14 | 017, 024 | T-01, T-02 |
| HU-15 | 020, 021, 022, 025, 029 | T-01, T-02, T-03 |
| HU-16 | 020, 022, 025 | T-01, T-02, T-03 |
| HU-17 | 021, 023, 025, 029 | T-01, T-02 |
| HU-18 | 020, 021, 027, 028, 029, 030 | T-01, T-02, T-03 |
| HU-19 | 031, 032, 033 | T-01, T-02, T-03 |
| HU-20 | 031, 032, 033 | T-01, T-02, T-03 |
| HU-21 | 017, 032, 034 | T-01, T-02 |
| HU-22 | 023, 027, 030, 032 | T-01, T-02 |
| HU-23 | Ninguno (mejora posterior) | — |
| CT-01 a CT-06 | 003 (CT-04), 038 (CT-02, CT-06), 039 (CT-01, CT-03, CT-05), 006, todos los de frontend, 026, 035 | T-01, T-02 |
| CE6 (URL) y 1.4 | 036, 037 | Ninguno: es un hueco de T-01–T-03 |

##### Estrategia de calidad por tipo de prueba

| Tipo | Dónde se incorpora |
|------|--------------------|
| Unitarias (Vitest) | DEV-003 (configuración), DEV-011 y DEV-015 (dominio), DEV-021 (reintento), DEV-027 (`resolveClosure`), DEV-038 (formatos y catálogo sin claves que falten) |
| Integración con PostgreSQL real | Restricciones en DEV-002, DEV-009, DEV-014 y DEV-020. Servicios en cada ticket de backend. Consultas en DEV-031 |
| Contrato API (Supertest) | Cada ticket de backend con sus API-xx: DEV-003–DEV-005, DEV-012, DEV-016, DEV-017, DEV-022, DEV-023, DEV-028 y DEV-032 |
| Autenticación, autorización y CSRF | DEV-003 y DEV-004 (API-01–API-11, API-43), y acceso cruzado (API-12–API-14) en DEV-017, DEV-022 y DEV-032 |
| Concurrencia y transacciones | DEV-021 (I3), API-15 en DEV-016 (I3), API-19 en DEV-022 (I4), y la suite DEV-029 (C1–C8, `EXPLAIN` de C8, API-26, API-27 y API-40) |
| Manejo de errores | DEV-003 (formato, `404`, `500`), DEV-021 (`503`) y DEV-006 (presentación por `code`) |
| Componentes (RTL) | Cada ticket de frontend: DEV-038, DEV-039 (con una comprobación de accesibilidad), DEV-006–DEV-008, DEV-013, DEV-018, DEV-019, DEV-024, DEV-025, DEV-030, DEV-033 y DEV-034 |
| E2E y diseño adaptable desde 320 px | DEV-026 al cerrar I4 y DEV-035 en I6. CT-01 se comprueba en cada ticket de frontend |

##### Dependencias, paralelismo y orden recomendado

**Tickets bloqueantes:**
- **DEV-001**, base de todos;
- **DEV-003**, cadena de seguridad;
- las migraciones DEV-002 → DEV-009 → DEV-014 → DEV-020, en cadena, ya **todas antes de terminar I3**;
- **DEV-021**, de la que dependen **todas** las escrituras sobre sesiones, registros o estado de inscripciones: DEV-016, DEV-022, DEV-023 y DEV-027;
- **DEV-027**, de la que dependen la activación (DEV-016), la reconciliación en los `GET` (DEV-017), el cierre y el progreso;
- **DEV-038 y DEV-039**, base de todas las pantallas: DEV-006 depende de ellos, y el resto de tickets de frontend dependen de DEV-006.

**Se pueden hacer en paralelo:**
- el dominio puro (DEV-011, DEV-015) con las migraciones;
- la base del frontend (DEV-006) y sus pantallas, con datos simulados de la sección 4, con el backend del mismo incremento;
- DEV-036 (despliegue del esqueleto) en cuanto existan DEV-001 y DEV-003.

**Dependencias que obligan a adelantar trabajo:**
- **Validaciones de estado y fecha local:** forman parte de DEV-022 y DEV-023 desde el primer día (I4). Antes de I5, una sesión vencida sigue `planned` en la base de datos, pero se rechaza cualquier escritura sobre ella con `409 SESSION_NOT_TODAY` y se muestra con `canLog = false`.
- **Activación con reconciliación previa:** la sección 4 exige reconciliar antes de comprobar si hay un programa activo. Por eso **DEV-020, DEV-021 y DEV-027 se adelantan a I3**, y DEV-016 depende de ellos. El mínimo imprescindible es T-cierre completo para un usuario: bloqueo de las candidatas, clasificación `partial`/`skipped` en una sentencia posterior y paso a `finished` (ver DEV-027). API-17 y API-41 se ejecutan ya en I3.
- **Reconciliación en los `GET` desde I3:** en cuanto existe T-cierre (DEV-027), los `GET` de inscripciones y sesiones (DEV-017) reconcilian antes de leer, como exige el contrato de la sección 4. Así, I3 e I4 nunca muestran como `planned` una sesión vencida.
- **Lo que se queda en I5:** las pruebas ampliadas y el refuerzo de los `GET` (DEV-028), la suite de concurrencia con C3, C8 y `EXPLAIN` (DEV-029) y la interfaz del cierre (DEV-030). La revisión con `EXPLAIN ANALYZE` está en DEV-031 (I6).
- **El protocolo de concurrencia** es el riesgo técnico mayor. Al adelantar DEV-021 y DEV-027 a I3, C2, C3 y C8 se pueden probar desde I3, y C1 y C5 en cuanto exista DEV-022 (I4). La suite completa se consolida en DEV-029.

**Orden recomendado:**
1. I1: DEV-001 → DEV-002 y DEV-003 → DEV-004 → DEV-005; DEV-038 → DEV-039 → DEV-006 → DEV-007 y DEV-008.
2. I2: DEV-009 → DEV-010; DEV-011; DEV-012 → DEV-013.
3. I3: DEV-014 → DEV-020 → DEV-021 → DEV-027 → DEV-016 → DEV-017 → DEV-018 y DEV-019. DEV-015 va en paralelo y es necesario antes de DEV-016.
4. I4: DEV-022 → DEV-023; DEV-024 → DEV-025 → **DEV-026**.
5. I5: DEV-028 → DEV-029; DEV-030.
6. I6: DEV-031 → DEV-032 → DEV-033 → DEV-034; DEV-036 → DEV-035 → DEV-037.

**Primer recorrido de extremo a extremo:** **DEV-026**, al cerrar I4. Corresponde al recorrido mínimo de la sección 5:
- registro → días → catálogo y activación → sesión de hoy → una serie → finalizar → `completed` en el calendario;
- requiere DEV-001–DEV-023, DEV-025, DEV-027, DEV-038 y DEV-039. DEV-024 no es imprescindible para el recorrido;
- requiere al menos un programa completo en las *seeds* para el N elegido.

**Riesgos que conviene resolver pronto:**
- **Protocolo de bloqueo y concurrencia:** DEV-021, DEV-027 y DEV-029.
- **Objetos de base de datos añadidos con SQL manual**, que Prisma podría eliminar: los tests de existencia de DEV-002, DEV-014 y DEV-020.
- **Cookie `__Host-`, HTTPS, *Public Suffix List* y `trust proxy`**, que solo se ven al desplegar: adelantar DEV-036.
- **Fechas `date` mal convertidas** por Prisma o por el navegador: DEV-017 y CT-06.
- **Contenido real de los programas sin definir:** las *seeds* de DEV-010 son provisionales.

**Decisiones del Product Owner que afectan a los tickets.** Todas están **confirmadas** (DP-01 a DP-17, en 1.2):

| Decisión | Tickets |
|----------|---------|
| DP-07 Un solo programa activo | DEV-014, DEV-016, DEV-017, DEV-018 |
| DP-01 Primera sesión al día siguiente de la activación | DEV-015, DEV-016 |
| DP-06 Días bloqueados con un programa activo | DEV-005, DEV-008, DEV-016 |
| DP-02, DP-04, DP-05: 3 programas de 6 semanas, con repeticiones fijas | DEV-009, DEV-010, DEV-013 |
| DP-10 Solo las series prescritas | DEV-022, DEV-025 |
| DP-11 Segundos en los ejercicios por tiempo | DEV-020, DEV-022, DEV-025 |
| DP-09 Finalizar exige al menos una serie | DEV-023, DEV-025 |
| DP-12, DP-13 Adherencia | DEV-030, DEV-031, DEV-032, DEV-033 |
| DP-15 Sesión de 7 días | DEV-004 |
| DP-16 HU-21 Should | DEV-034 |

**Lo que sigue abierto**, sin decisiones DP:

| Tema | Tickets |
|------|---------|
| Contenido de los 3 programas y números de días que admite cada uno (insumo del Product Owner, 1.2) | DEV-010, DEV-013 |
| Plataforma PaaS y dominio (decisión técnica, 2.4) | DEV-036 |
| Comparación con el mockup de referencia, que no está en el repositorio | DEV-039 |
| ~~bcrypt o argon2 y longitud mínima de la contraseña (técnico)~~ Resuelto en DEV-004: Argon2id y de 12 a 128 caracteres | DEV-004 |
| Estrategia para traducir el contenido almacenado (decisión futura) | DEV-038 |

**Huecos detectados respecto a T-01–T-03** (documentados, no corregidos):
- El **despliegue** (CE6, 2.4) y la **documentación de instalación** (1.4) no forman parte del alcance de ninguno de los tres tickets originales; T-01 y T-03 solo citan 1.4 en su definición de terminado. Los cubren DEV-036 y DEV-037.
- T-01 agrupa en un solo ticket lo que aquí son 15 tickets de backend: confirma el riesgo de tamaño ya señalado.
- **Diferencias con los incrementos de la sección 5** (sin corregir allí):
  - la sección 5 sitúa el cierre automático (HU-18) en I5. Aquí se ve desde I3 en la activación y en los `GET` (DEV-016, DEV-017 y DEV-027), con `skipped` en I3 y también `partial` desde I4. I5 conserva la validación ampliada (DEV-028 y DEV-029) y la interfaz específica del cierre (DEV-030);
  - la navegación de T-02 (tarea 1) y su exclusión de la "internacionalización" **se han corregido en T-02** para reflejar las decisiones confirmadas: **Today · Program · Progress · Profile**, y excluir solo los idiomas adicionales (DEV-038 y DEV-039). Su identificador y su alcance funcional no cambian.

##### Plan de las tres entregas académicas [Propuesta]

> **Qué es este apartado.** Organiza el backlog anterior en las tres entregas del proyecto, **sin añadir tickets ni cambiar su orden**. No incluye fechas ni porcentajes de avance.
>
> ~~**[Pendiente de verificación]:** las instrucciones oficiales de las entregas de AI4Devs **no están en el repositorio**. Los objetivos de cada entrega son los de trabajo fijados por el autor, y no se ha comprobado que cumplan los requisitos oficiales: contenido exigido, formato, rama o Pull Request de entrega y fechas.~~
>
> **Actualizado en el cierre de la Entrega 2:** el Product Owner aportó el 2026-11-27 el resumen de los requisitos oficiales, en el texto del prompt de cierre documental (Prompt 27 de `prompts.md`), y aprobó incorporarlo aquí:
> - **Entrega 1, documentación técnica (sin código):** configuración inicial de `readme.md` y `prompts.md`, con la ficha del proyecto, la descripción general (objetivo y funcionalidades), la arquitectura (diagrama y componentes), el modelo de datos, la especificación de la API, las historias de usuario, los tickets de backend, frontend y base de datos, el *stack* tecnológico y el registro inicial de prompts.
> - **Entrega 2, código funcional:** archivos actualizados, *scaffolds* conectados y el flujo principal parcialmente operativo, con al menos una funcionalidad real de extremo a extremo. Incluye todo lo de la Entrega 1.
> - **Entrega 3:** de 3 a 5 funcionalidades completas, pruebas y evidencia de funcionamiento, credenciales de prueba y pasos de verificación.
>
> Los objetivos de este plan siguen siendo los de trabajo del autor. ~~El formato de entrega, la rama o Pull Request de entrega y las fechas no constan en el repositorio.~~
>
> **Actualizado (2026-12-05, DOC-D3-001):** la fecha límite oficial de la entrega final es el **11 de febrero de 2027**, y la rama final será **`final-project-GeraGalindo`**. Según la decisión D3-09, `main` sigue siendo la rama de integración, y la rama final se creará desde `main` al cerrar la entrega; **todavía no existe**. Los requisitos oficiales de la Entrega 3 y su estado están al final de este apartado.

**Entrega 1: documentación y diseño.** Objetivo: una especificación coherente y trazable del MVP.

| Evidencia prevista | Dónde está | Estado en el repositorio (actualizado al cierre de la Entrega 2) |
|--------------------|------------|--------------------------|
| Producto y funcionalidades | Sección 1: F1–F10, capacidades principales, RP1–RP6 y registro DP-01 a DP-17 | Documentado. 1.3 tiene la captura de S-01 (Entrega 2); faltan las del resto del flujo y el vídeo, que necesitan más funcionalidades |
| Arquitectura técnica | Sección 2 | Documentada como [Propuesta]. Implementados el backend de DEV-001 a DEV-004 y, de forma parcial, el frontend de DEV-038, DEV-039, DEV-006 y DEV-007; el resto, no (ver el estado de la sección 2) |
| Modelo de datos | Sección 3 | Documentado. Existen el esquema de Prisma y la migración de `users` (DEV-002); las demás tablas y las *seeds* (DEV-010), no |
| Especificación de la API | Sección 4, con OpenAPI de los endpoints principales | Documentada. Implementados `GET /api/health` y los cuatro endpoints de autenticación (DEV-004) |
| Historias de usuario | Sección 5: HU-01 a HU-03 y backlog HU-04 a HU-23 | Documentadas. HU-04 (registro) implementada en backend y frontend; HU-05 solo en el backend |
| Tickets de desarrollo | Sección 6: T-01 a T-03 y DEV-001 a DEV-039 | Documentados. Terminados: DEV-001 a DEV-004. **Parciales:** DEV-038, DEV-039, DEV-006 y DEV-007. Los demás, sin empezar |
| Prompts y decisiones humanas | `prompts.md` y registro DP de 1.2 | Documentados hasta el Prompt 27 (cierre documental de la Entrega 2). El Prompt 17 sigue como referencia pendiente de registrar |
| Sistema de diseño | `docs/design-system.md` | Documentado. Los tokens están implementados (DEV-039, parcial) y el Product Owner aprobó visualmente el tema oscuro y la paleta en local (1.4); falta la comparación con el mockup |

Los documentos existen en `main` (Pull Request #1, ya fusionada). **No se ha verificado su entrega formal.** La ficha de la sección 0 se completó en el cierre de la Entrega 2 con los datos confirmados: el nombre del autor, el repositorio público y que todavía no hay URL desplegada.

**Entrega 2: primer flujo funcional.** Objetivo: demostrar una integración real entre frontend, backend y base de datos. Flujo propuesto: **registro de usuario desde la interfaz (HU-04, pantalla S-01), validación en la API (`POST /api/auth/register`) y persistencia en PostgreSQL (`users`)**.

- **Coherencia con el backlog:** el flujo es coherente con I1 y no depende de ningún ticket de I2 o posteriores. Cubre HU-04, no todo I1: el perfil (DEV-005 y DEV-008) y el cierre de sesión de HU-05 no son necesarios para este flujo.
- **Tickets necesarios:** DEV-001, DEV-002, DEV-003, DEV-004, DEV-038, DEV-039, DEV-006 y DEV-007.
- **Dependencias técnicas,** según el orden recomendado:
  - backend: DEV-001 → DEV-002 y DEV-003 → DEV-004;
  - frontend: DEV-001 → DEV-038 → DEV-039 → DEV-006 → DEV-007;
  - DEV-007 puede empezar con datos simulados, pero la demostración exige DEV-004 real.
- **Pruebas de integración previstas en esos tickets** (al planificar no existía ninguna; ya están escritas y se ejecutan en local y en la CI de cada PR, con los resultados en 2.6):
  - restricciones de `users` contra PostgreSQL: email normalizado y único (DEV-002);
  - cadena de seguridad: API-01–API-06 y API-36–API-38 (DEV-003);
  - autenticación: API-07–API-11, API-43 y los criterios de HU-04, con `409` por email duplicado y `400` por datos no válidos (DEV-004);
  - componentes del formulario de registro (DEV-007) y CI con PostgreSQL de servicio (DEV-001).
- **Evidencias necesarias para demostrar el flujo:**
  - las Pull Requests de esos tickets, con la ejecución de CI visible (sección 7);
  - los resultados reales de las pruebas de integración contra PostgreSQL;
  - una demostración del registro desde la interfaz que muestre la fila creada en `users`, con la contraseña solo como *hash*;
  - el borrador de 1.4 con el arranque local (definición de terminado de DEV-001) y el registro de los prompts.
- **Huecos detectados** (no se corrigen aquí):
  - ~~**[Pendiente de decisión]:** ningún ticket prevé una prueba automatizada que recorra interfaz → API → base de datos antes de DEV-026~~ **Resuelto en DEV-007 (parcial):** el autor decidió adelantar un E2E real del registro que se ejecuta en la CI de cada PR (`e2e/tests/spa-build.signup.spec.ts`), con la fila comprobada en `calicoach_e2e`. Integrado en `main` con el PR #17, cuyo E2E automático pasó 13/13;
  - ~~el criterio 3 de HU-04 necesita la longitud mínima de la contraseña, una decisión técnica abierta de DEV-004 (1.2)~~ resuelto en DEV-004: de 12 a 128 caracteres;
  - el flujo no necesita un despliegue. DEV-036 se puede adelantar; el resumen de los requisitos oficiales de la Entrega 2 no menciona un despliegue (ver la nota del principio de este apartado).
- **Estado al cierre de la Entrega 2:**
  - **flujo implementado:** registro desde S-01 → `POST /api/auth/register` → fila en `users` → sesión → restauración al recargar, integrado en `main` con el PR #17. DEV-001 a DEV-004 están terminados; DEV-038, DEV-039, DEV-006 y DEV-007 siguen **parciales**, con lo pendiente en sus tickets (en DEV-007: inicio de sesión, cierre de sesión, caducidad y *Today*);
  - **PR con CI visible:** #3 a #18 (sección 7), con el E2E automático en cada `pull_request` desde el PR #17;
  - **resultados de integración contra PostgreSQL:** 2.6;
  - **demostración:** automatizada en el E2E, que comprueba la fila en `calicoach_e2e` con la contraseña solo como *hash*; manual, por el Product Owner, del registro, de la vista con sesión y de su restauración al recargar, con la captura de S-01 en 1.3. La fila en `users` no se ha consultado a mano; la guía de 1.4 explica cómo hacerlo;
  - **1.4 y prompts:** 1.4 incluye la puesta en marcha, la validación manual y la guía de comprobación; los prompts de implementación están registrados hasta el Prompt 26, y el cierre documental en el Prompt 27.

**Entrega 3: MVP integrado.** Objetivo: el recorrido principal del usuario con las historias Must implementadas y verificadas.

| Evidencia prevista | Incrementos y tickets | Criterios de la sección 1 |
|--------------------|-----------------------|---------------------------|
| Aplicación funcional | I1–I6: todas las historias Must (HU-04 a HU-20 y HU-22) | CE1–CE4 |
| Flujos principales integrados | DEV-026 (recorrido mínimo, I4) y DEV-035 (flujo completo de 1.3, I6) | CE1, CE4 |
| Pruebas automatizadas | "Estrategia de calidad por tipo de prueba": unitarias, integración y contrato (API-01–API-47), y concurrencia (DEV-029, C1–C8) | CE2, CE3 |
| Diseño adaptable y accesibilidad | CT-01 a CT-06, DEV-039 y DEV-035: 320 px y escritorio, Chromium y WebKit, y prueba manual en Safari de iOS y con lector de pantalla | CE5 |
| Despliegue | DEV-036, con la URL en 0.4 | CE6 |
| Documentación y prompts actualizados | DEV-037 (1.3, 1.4 y resultados reales en 2.6 y 3.2), sección 7 y `prompts.md` | — |

- **Fuera del recorrido obligatorio:** HU-21 (Should, DP-16; DEV-034) y HU-23 (F10, mejora posterior, DP-17).
- **Requisito previo de producto:** el contenido de los 3 programas debe estar definido antes de cerrar DEV-010 (1.2). Sin él, la Entrega 3 solo podría mostrar contenido provisional.

**Requisitos oficiales de la entrega final (Entrega 3).** Estado según la auditoría de la base (2026-12-05, `c18642f`). Ninguno se marca como cumplido sin evidencia. La matriz completa, con lo que falta para cada uno, está en [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §9.

*Revisado el 2026-12-06 sobre `c348c4d`:* ningún estado cambia. HARNESS-002 y QA-D3-001 mejoran el proceso y la fidelidad del E2E, pero no añaden funcionalidad (§15 del mismo documento).

| Requisito oficial | Estado |
|-------------------|--------|
| De 3 a 5 funcionalidades principales completamente operativas, **sin reducir** las cinco capacidades del MVP (1.2) | NOT SATISFIED: solo la capacidad 1 está, y en parte |
| Pruebas unitarias de la lógica clave | PARTIAL: autenticación y configuración; falta el dominio de negocio |
| Pruebas de integración (API y base de datos) | PARTIAL: infraestructura sobre PostgreSQL real; faltan los servicios de negocio |
| Al menos un E2E del recorrido principal completo | NOT SATISFIED: solo existe el E2E del registro |
| Aplicación desplegada | NOT SATISFIED: sin despliegue (0.4); la validación se adelanta (D3-06) |
| Evidencia de funcionamiento (URL, vídeo de 2–3 minutos o credenciales con pasos de verificación) | NOT SATISFIED |
| Instrucciones de instalación (1.4) | PARTIAL: borrador de DEV-037 |
| Datos semilla y credenciales de prueba | NOT SATISFIED: sin *seeds* (DEV-010) ni usuario de demostración |
| `.env.example` sin secretos reales | SATISFIED en la base auditada; revisar las variables de producción con DEV-036 |
| Documentación del flujo de IA (`prompts.md`) | PARTIAL: faltan la síntesis de herramientas y modelos y los 3–5 *workflows* representativos |
| Rama `final-project-GeraGalindo` y fecha límite (11-02-2027) | NOT SATISFIED: la rama se crea al final (D3-09) |

---

## 7. Pull Requests

> Documenta 3 de las Pull Requests realizadas durante la ejecución del proyecto

> **Estado de esta sección:** documenta **todas** las Pull Requests del repositorio en orden cronológico, sin limitarse a tres. Cada una se añade al índice y con su propia ficha, siempre con evidencia verificable en GitHub. En cada ficha se separan tres tipos de evidencia: **pruebas locales** (ejecutadas en la máquina del autor), **GitHub Actions** (ejecuciones de CI con enlace) y **revisión humana** (lo que el autor revisó o decidió).

#### Índice de Pull Requests

| # | Título | Tipo | Rama → base | Fusionada | Merge | CI |
|---|--------|------|-------------|-----------|-------|----|
| [#1](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/1) | `docs: consolidate Cali Coach MVP product decisions` | Documentación | `docs/consolidate-mvp-decisions` → `main` | 2026-11-18 | `f2616d1` | No existía |
| [#2](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/2) | `docs: prepare Cali Coach academic delivery 1` | Documentación (Entrega 1) | `feature/entrega-1-GeraGalindo` → `main` | 2026-11-20 | `bad3f88` | No existía |
| [#3](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/3) | `feat: initialize Cali Coach scaffolding and Claude harness (DEV-001)` | Implementación (Entrega 2) | `feature/dev-001-scaffolding` → `main` | 2026-11-22 | `4a885e9` | En verde |
| [#4](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/4) | `docs: record DEV-001 closure and pull request history` | Documentación (cierre de DEV-001) | `docs/dev-001-closure` → `main` | 2026-11-22 | `bdc273a` | En verde |
| [#5](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/5) | `feat: add users persistence with Prisma 7 (DEV-002)` | Implementación (Entrega 2) | `feature/dev-002-users-persistence` → `main` | 2026-11-26 | `44e228f` | En verde |
| [#6](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/6) | `docs: record DEV-002 closure and PR #5 evidence` | Documentación (cierre de DEV-002) | `docs/dev-002-closure` → `main` | 2026-11-26 | `fc95091` | En verde |
| [#7](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/7) | `feat: establish backend security foundation (DEV-003)` | Implementación (Entrega 2) | `feature/dev-003-backend-foundation` → `main` | 2026-11-26 | `f5b5e56` | En verde |
| [#8](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/8) | `docs: record DEV-003 closure and PR #7 evidence` | Documentación (cierre de DEV-003) | `docs/dev-003-closure` → `main` | 2026-11-27 | `bf95b10` | En verde |
| [#9](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/9) | `feat: add authentication with register, login, me and logout (DEV-004)` | Implementación (Entrega 2) | `feature/dev-004-authentication` → `main` | 2026-11-27 | `4525dc5` | En verde |
| [#10](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/10) | `docs: close DEV-004 and record PR #8/#9 evidence` | Documentación (cierre de DEV-004) | `docs/dev-004-closure` → `main` | 2026-11-27 | `9936fcc` | En verde |
| [#11](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/11) | `feat: add partial i18n foundation (DEV-038)` | Implementación (Entrega 2, DEV-038 parcial) | `feature/dev-038-i18n-foundation` → `main` | 2026-11-27 | `79d8d4c` | En verde |
| [#12](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/12) | `docs: record DEV-038 partial closure and PR #10/#11 evidence` | Documentación (cierre de DEV-038 parcial) | `docs/dev-038-partial-closure` → `main` | 2026-11-27 | `3d1ec29` | En verde |
| [#13](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/13) | `feat: add partial design system foundation (DEV-039)` | Implementación (Entrega 2, DEV-039 parcial) | `feature/dev-039-design-foundation` → `main` | 2026-11-27 | `af52d36` | En verde |
| [#14](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/14) | `docs: record DEV-039 partial merge and CI evidence` | Documentación (cierre de DEV-039 parcial) | `docs/dev-039-partial-closure` → `main` | 2026-11-27 | `0945315` | En verde |
| [#15](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/15) | `feat: DEV-006 partial HTTP client, session and routing` | Implementación (Entrega 2, DEV-006 parcial) | `feature/dev-006-frontend-foundation` → `main` | 2026-11-27 | `05794c7` | En verde |
| [#16](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/16) | `docs: DEV-006 partial closure and PR history` | Documentación (cierre de DEV-006 parcial) | `docs/dev-006-partial-closure` → `main` | 2026-11-27 | `facfad9` | En verde |
| [#17](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/17) | `feat: DEV-007 partial signup and session restoration` | Implementación (Entrega 2, DEV-007 parcial) | `feature/dev-007-signup-flow` → `main` | 2026-11-27 | `6568928` | En verde |
| [#18](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/18) | `docs: DEV-007 partial closure` | Documentación (cierre de DEV-007 parcial) | `docs/dev-007-partial-closure` → `main` | 2026-11-27 | `b15b0dc` | En verde |
| [#19](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/19) | `docs: Entrega 2 documentation closure` | Documentación (cierre de la Entrega 2) | `docs/entrega-2-closure` → `main` | 2026-11-27 | `3e478b6` | En verde |
| [#20](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/20) | `test: QA-M11-001 — Strengthen regression testing baseline` | Calidad (QA-M11-001) | `test/m11-quality-baseline` → `main` | 2026-12-04 | `cc5683d` | En verde (la primera ejecución falló en `npm audit`) |
| [#21](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/21) | `fix(deps): update cross-spawn to 7.1.2 (SEC-001)` | Mantenimiento (SEC-001) | `chore/cross-spawn-audit` → `main` | 2026-12-04 | `57c0826` | En verde |
| [#22](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/22) | `docs: close QA-M11-001 and document CI results (DOC-M11-001)` | Documentación (cierre del Módulo 11) | `docs/qa-m11-001-closure` → `main` | 2026-12-04 | `c18642f` | En verde |
| [#23](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/23) | `chore(ci): pin Node 24 and update action runtimes (CHORE-D3-001)` | Mantenimiento (CHORE-D3-001, Entrega 3) | `chore/d3-ci-maintenance` → `main` | 2026-12-05 | `1f964e5` | En verde |
| [#24](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/24) | `docs: close Entrega 3 baseline preparation (DOC-D3-001)` | Documentación (DOC-D3-001, Entrega 3) | `docs/d3-baseline-closure` → `main` | 2026-12-05 | `c459747` | En verde |
| [#25](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/25) | `chore: implement minimum viable development harness (HARNESS-002)` | Arnés de desarrollo (HARNESS-002, Entrega 3) | `chore/harness-002-mvh` → `main` | 2026-12-06 | `816ea56` | En verde (el E2E del primer intento falló; QA-D3-001) |
| [#26](https://github.com/GeraGalindo/AI4Devs-finalproject/pull/26) | `fix(e2e): ensure production SPA build fidelity (QA-D3-001)` | Calidad (QA-D3-001, Entrega 3) | `test/qa-d3-001-spa-build-production` → `main` | 2026-12-06 | `c348c4d` | En verde |

Todas se fusionaron con *merge commit*, que es la estrategia habitual del repositorio. La PR #21 se fusionó **antes** que la #20, aunque tenga un número mayor.

**CI de PR frente a CI de `main`:** en las fichas se separan las dos. La CI de una PR ejecuta también Playwright. La de un *push* a `main` lo omite por diseño (`ci.yml` solo lo ejecuta en *pull requests* o a mano), así que su total no incluye esas 13 pruebas.

**Plantilla para nuevas Pull Requests:** número y título; rama; ticket o entrega; commits; contenido; pruebas locales; GitHub Actions; revisión humana; pendientes.

**Pull Request 1**

**#1 — `docs: consolidate Cali Coach MVP product decisions`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/1)

- **Rama:** `docs/consolidate-mvp-decisions` → `main`. Un commit (`e8368d1`). Creada el 2026-11-18 y fusionada ese mismo día con *merge commit* (`f2616d1`).
- **Propósito:** consolidar la documentación del MVP antes de DEV-001. Es solo documental, sin código ni pruebas ejecutables.
- **Contenido:**
  - DP-01 a DP-17 marcadas como [Confirmada] en 1.2 y aplicadas en las secciones 1–6;
  - `docs/design-system.md`, que es nuevo;
  - el mapa de prompts y el Anexo de `prompts.md`, con el Prompt 16. El Prompt 17 queda como referencia pendiente.
- **Tamaño:** 3 archivos, +7365 y −50 líneas.
- **Pruebas locales:** no aplica (sin código). La descripción del PR recoge sus validaciones documentales.
- **GitHub Actions:** no existía la CI; ningún *check* asociado.
- **Revisión humana:** la fusionó el autor. GitHub no registra revisiones ni comentarios.

**Pull Request 2**

**#2 — `docs: prepare Cali Coach academic delivery 1`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/2)

- **Rama:** `feature/entrega-1-GeraGalindo` → `main`. Un commit (`ac5a392`). Creada el 2026-11-20 y fusionada ese mismo día con *merge commit* (`bad3f88`).
- **Propósito:** preparar la **Entrega 1** de AI4Devs. Es solo documental.
- **Contenido:**
  - la agrupación de F1–F9 en cinco capacidades (1.2);
  - el plan de las tres entregas (sección 6);
  - la corrección de referencias obsoletas;
  - el registro del Prompt 18 en el Anexo de `prompts.md`.
- **Tamaño:** 2 archivos, +318 y −12 líneas.
- **Pruebas locales:** no aplica (sin código). La descripción del PR recoge sus validaciones documentales.
- **GitHub Actions:** no existía la CI; ningún *check* asociado.
- **Revisión humana:** la fusionó el autor. GitHub no registra revisiones ni comentarios. La revisión humana del Prompt 18 sigue pendiente en `prompts.md`.

**Pull Request 3**

**#3 — `feat: initialize Cali Coach scaffolding and Claude harness (DEV-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/3)

- **Rama:** `feature/dev-001-scaffolding` → `main`. Un commit (`de54a70`). Creada y fusionada el 2026-11-22 con *merge commit* (`4a885e9`). El merge se hizo con `--match-head-commit`, para que fallara si la rama había cambiado después de la revisión.
- **Propósito:** DEV-001 (sección 6), el primer incremento técnico de la Entrega 2. Sin funcionalidades de negocio.
- **Contenido:**
  - npm *workspaces* `backend`, `frontend` y `e2e`, con TypeScript y ESLint;
  - PostgreSQL 17 con `docker-compose`;
  - `GET /api/health` (sección 4) y la vista técnica de diagnóstico;
  - pruebas unitarias, de componentes, de integración y E2E;
  - GitHub Actions y `CLAUDE.md`.
- **Tamaño:** 43 archivos.
- **Pruebas locales** (2026-11-22, detalle en 2.6):
  - lint, tipos y *build* sin errores;
  - backend 5/5 y frontend 5/5;
  - integración 2/2;
  - E2E 1/1;
  - pruebas manuales de `200`, `503` y `502`.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45019867500](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45019867500) | `pull_request` | Lint, tipos, tests (backend 5/5 y frontend 5/5), integración con PostgreSQL 17 (2/2) y *build*: en verde. E2E omitido por diseño |
| [45019946259](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45019946259) | `workflow_dispatch` | Las mismas comprobaciones más el *smoke* E2E en Chromium (1/1): en verde |
| [45020562284](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45020562284) | `push` a `main` tras el merge `4a885e9` | Lint, tipos, tests, integración y *build*: en verde |

- **Avisos no bloqueantes:**
  - `actions/checkout@v4` y `actions/setup-node@v4` están pensadas para Node 20, que está obsoleto, y GitHub las ejecuta forzadas en Node 24;
  - hay avisos de obsolescencia (`DEP0040`, `DEP0169`) que vienen de dependencias de terceros.
- **Revisión humana:** el autor aprobó los resultados locales, autorizó el commit, el push y el PR, y autorizó el merge después de revisar la CI. Lo fusionó desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). No pidió cambios de código. GitHub no registra revisiones ni comentarios.

**Pull Request 4**

**#4 — `docs: record DEV-001 closure and pull request history`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/4)

- **Rama:** `docs/dev-001-closure` → `main`. Dos commits (`4a5b800` y `bbd732d`). Creada y fusionada el 2026-11-22 con *merge commit* (`bdc273a`).
- **Propósito:** cerrar la documentación de DEV-001 después del merge del PR #3. Es solo documental.
- **Contenido:**
  - la evidencia de CI del PR #3 en 2.4, 2.6 y la sección 6 (DEV-001 "terminado");
  - esta sección 7 reescrita con todas las Pull Requests en orden cronológico;
  - la revisión humana del Prompt 19 en `prompts.md`. Los Prompts 17 y 18 siguen pendientes.
- **Tamaño:** 2 archivos, +83 y −13 líneas.
- **Pruebas locales:** no aplica (sin código).
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45021390354](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45021390354) | `pull_request` (`bbd732d`) | En verde |
| [45021678347](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45021678347) | `push` a `main` tras el merge `bdc273a` | En verde |

- **Revisión humana:** el autor revisó el PR, aprobó su contenido y autorizó el merge. Lo fusionó desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 5**

**#5 — `feat: add users persistence with Prisma 7 (DEV-002)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/5)

- **Rama:** `feature/dev-002-users-persistence` → `main`. Un commit (`0adbbdc`). Creada y fusionada el 2026-11-26 con *merge commit* (`44e228f`). El merge se hizo con `--match-head-commit`, para que fallara si la rama había cambiado después de la revisión.
- **Propósito:** DEV-002 (sección 6), la persistencia de `users`. Sin endpoints ni funcionalidades de negocio.
- **Contenido:**
  - Prisma 7.10.1 con `prisma.config.ts` y el cliente generado en `postinstall`;
  - la migración `20261126175055_create_users`, con SQL manual para los tres `CHECK` con nombre (3.2);
  - la factoría `createPrisma(pool)`, todavía sin usar en las rutas;
  - pruebas de integración en `calicoach_test`, con salvaguardas frente a la base de desarrollo;
  - CI con auditoría de seguridad, migraciones, *drift*, salvaguarda y fila centinela;
  - el *override* de `effect` 3.22.1 (GHSA-7589-6fvf-x4pw) y sus limitaciones (2.6);
  - `CLAUDE.md` (sección 8, migraciones), el README y el Prompt 20.
- **Tamaño:** 24 archivos, +2638 y −40 líneas (incluye `package-lock.json`).
- **Pruebas locales** (2026-11-26, detalle en 2.6):
  - `npm ci` desde cero, lint, tipos y *build* sin errores;
  - backend 5/5 y frontend 5/5;
  - integración 36/36 (2 de DEV-001 y 34 nuevas);
  - E2E 1/1;
  - migración desde cero, *drift* 0, `CHECK` en `pg_constraint`, `users_email_key` en `pg_index`, aislamiento con fila centinela y `npm audit --audit-level=high` sin vulnerabilidades.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45876701111](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45876701111) | `pull_request` (`0adbbdc`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (5/5 y 5/5), migraciones y estado, *drift* sin diferencias, salvaguarda que rechaza la base de desarrollo, integración en `calicoach_test` (36/36), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [45877301836](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45877301836) | `push` a `main` tras el merge `44e228f` | Las mismas comprobaciones: en verde |

- **Revisión humana:** el autor revisó los resultados por etapas (B1, B2/B3 y una revisión de reproducibilidad del *lockfile*), eligió la alternativa A para el *override* de `effect`, autorizó el commit, el push y el PR y, tras revisar la CI, autorizó el merge. Lo fusionó desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 6**

**#6 — `docs: record DEV-002 closure and PR #5 evidence`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/6)

- **Rama:** `docs/dev-002-closure` → `main`. Un commit (`574e73e`). Creada y fusionada el 2026-11-26 con *merge commit* (`fc95091`).
- **Propósito:** cerrar la documentación de DEV-002 después del merge del PR #5. Es solo documental.
- **Contenido:**
  - el PR #5 en esta sección 7 (índice y ficha);
  - DEV-002 "terminado" en la sección 6, y la CI de DEV-002 en verde en 2.4 y 2.6;
  - la aprobación final, la evidencia de CI y el cierre en el Prompt 20 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos, +40 y −5 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45879456609](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45879456609) | `pull_request` (`574e73e`) | En verde. E2E omitido por diseño |
| [45879963777](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45879963777) | `push` a `main` tras el merge `fc95091` | En verde |

- **Revisión humana:** el autor aprobó el diff documental antes del commit y autorizó publicar el PR. **El merge lo hizo el autor manualmente en GitHub** (`merged_by`: el autor), no desde la sesión de Claude Code. GitHub no registra revisiones ni comentarios.

**Pull Request 7**

**#7 — `feat: establish backend security foundation (DEV-003)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/7)

- **Rama:** `feature/dev-003-backend-foundation` → `main`. Un commit (`b8887cd`). Creada y fusionada el 2026-11-26 con *merge commit* (`f5b5e56`). El merge se hizo con `--match-head-commit`, después de comprobar que el commit era el mismo que habían validado la CI del PR y el E2E manual.
- **Propósito:** DEV-003 (sección 6), la base común de seguridad y errores del backend. Sin endpoints de negocio.
- **Contenido:**
  - configuración con arranque seguro (`NODE_ENV` obligatorio, `APP_ORIGIN` validado y cookie fija por entorno) y `Clock` inyectable;
  - la cadena de controles de la sección 4: `X-Request-Id`, `helmet` con CSP estricta, CSRF, reglas de cuerpo y tipo de contenido, Zod, `404` en JSON y manejador de errores sin trazas;
  - el servicio del *build* de la SPA, con la vista de diagnóstico en CSS;
  - pruebas de configuración, `Clock` y contrato (API-01–05 y API-36–38), y el proyecto E2E `spa-build`;
  - `helmet` 8.3.0 y `zod` 4.6.7; `NODE_ENV` explícito en la CI;
  - `CLAUDE.md`, el README (incluida la ficha del PR #6) y el Prompt 21.
- **Tamaño:** 30 archivos, +1570 y −57 líneas.
- **Pruebas locales** (2026-11-26, detalle en 2.6):
  - `npm ci` desde cero, lint, tipos y *build* sin errores;
  - backend 100/100 y frontend 5/5;
  - integración 36/36 en `calicoach_test`;
  - E2E 6/6 (el *smoke* de DEV-001 y 5 pruebas de la SPA real con la CSP);
  - arranque inseguro del servidor compilado rechazado, y `npm audit --audit-level=high` sin vulnerabilidades.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45883952528](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45883952528) | `pull_request` (`b8887cd`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (100/100 y 5/5), migraciones, *drift*, salvaguarda, integración (36/36), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [45884075772](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45884075772) | `workflow_dispatch` con E2E sobre `b8887cd` | Las mismas comprobaciones más el E2E en Chromium: 6/6 (*smoke* de DEV-001 y las 5 pruebas de `spa-build`): en verde |
| [45885000728](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45885000728) | `push` a `main` tras el merge `f5b5e56` | Las mismas comprobaciones que en el PR: en verde |

- **Revisión humana:** el autor revisó el análisis y las decisiones D1–D11, aprobó la implementación provisionalmente y pidió tres ajustes antes del commit (la cookie sin variables, la CSP con una prueba automatizada y la nota sobre los scripts con `NODE_ENV=…`). Después autorizó el commit, el push, el PR y el E2E manual, y, tras revisar la CI, autorizó el merge. Lo fusionó desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 8**

**#8 — `docs: record DEV-003 closure and PR #7 evidence`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/8)

- **Rama:** `docs/dev-003-closure` → `main`. Un commit (`90bd46a`). Creada y fusionada el 2026-11-27 con *merge commit* (`bf95b10`).
- **Propósito:** cerrar la documentación de DEV-003 después del merge del PR #7. Es solo documental.
- **Contenido:**
  - el PR #7 en esta sección 7 (índice y ficha);
  - DEV-003 "terminado" en la sección 6, y la CI de DEV-003 en verde en 2.6;
  - la aprobación final, la evidencia de CI y el cierre en el Prompt 21 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos, +41 y −4 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45964322965](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45964322965) | `pull_request` (`90bd46a`) | En verde. E2E omitido por diseño |
| [45965749772](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45965749772) | `push` a `main` tras el merge `bf95b10` | En verde |

- **Revisión humana:** el autor aprobó el diff documental antes del commit y autorizó publicar el PR. **El merge lo hizo el autor manualmente en GitHub** (`merged_by`: el autor), no desde la sesión de Claude Code. GitHub no registra revisiones ni comentarios.

**Pull Request 9**

**#9 — `feat: add authentication with register, login, me and logout (DEV-004)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/9)

- **Rama:** `feature/dev-004-authentication` → `main`. Un commit (`89674bc`, `89674bcdc44f9391d3838d20ce39005d9f5de0bf`). Creada y fusionada el 2026-11-27 con *merge commit* (`4525dc5`, `4525dc56360a81634d9cbcd9eb3be15be9650548`). El merge se hizo con `--match-head-commit 89674bc`, después de comprobar que el commit era el mismo que habían validado la CI del PR y el E2E manual.
- **Propósito:** DEV-004 (sección 6), la autenticación del backend (HU-04 y HU-05) según las decisiones D1–D10.
- **Contenido:**
  - `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` y `POST /api/auth/logout` en `src/modules/auth/` (rutas, controlador, servicio, repositorio y esquemas);
  - Argon2id con *hash* de relleno, JWT HS256 con `jose` solo en la cookie, revocación por `token_version` y `requireAuth`;
  - `JWT_SECRET` obligatorio y comprobado en producción; límite de peticiones en `register` y `login`; zonas IANA sin desfases;
  - pruebas unitarias, de contrato y de integración con PostgreSQL (API-06–API-11 y la parte de `logout` de API-43);
  - `argon2` 0.45.2, `jose` 6.2.17, `express-rate-limit` 8.7.4 y `cookie` 2.0.2, con versión exacta;
  - `CLAUDE.md`, el README y el Prompt 22.
- **Tamaño:** 36 archivos, +2789 y −54 líneas.
- **Pruebas locales** (2026-11-27, detalle en 2.6):
  - `npm ci`, lint, tipos y *build* sin errores;
  - backend 201/201 (101 nuevas) y frontend 5/5;
  - integración 104/104 (68 nuevas) en `calicoach_test`, con la base de desarrollo sin tocar;
  - E2E 6/6 con `CI=1`;
  - siete pruebas de mutación manuales detectadas; arranque inseguro del servidor compilado rechazado (sin `JWT_SECRET`, de desarrollo, corto o de ejemplo), y `npm audit --audit-level=high` sin vulnerabilidades.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45982582015](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45982582015) | `pull_request` (`89674bc`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (201/201 y 5/5), migraciones, *drift*, salvaguarda, integración (104/104), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [45983125193](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45983125193) | `workflow_dispatch` con E2E sobre `89674bc` | Las mismas comprobaciones más el E2E en Chromium: 6/6 (*smoke* de DEV-001 y las 5 pruebas de `spa-build`): en verde |
| [45985439338](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45985439338) | `push` a `main` tras el merge `4525dc5` | Las mismas comprobaciones que en el PR (201/201, 5/5 y 104/104): en verde |

- **Revisión humana:** el autor revisó el análisis técnico y aprobó las decisiones D1–D10 antes de la implementación. Revisó el informe local y autorizó el commit, el push y el PR; después autorizó el E2E manual y, tras revisar la CI, el merge. Lo fusionó desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Pendientes:** las limitaciones de la sección 6 (DEV-004): límite de peticiones en memoria y por IP (DEV-036), peticiones rechazadas antes del limitador sin contar, enumeración por el `409`, comprobación heurística de `JWT_SECRET`, `argon2` nativo y *override* de `effect`.

**Pull Request 10**

**#10 — `docs: close DEV-004 and record PR #8/#9 evidence`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/10)

- **Rama:** `docs/dev-004-closure` → `main`. Un commit (`1566989`). Creada y fusionada el 2026-11-27 con *merge commit* (`9936fcc`). El merge se hizo con `--match-head-commit 1566989`.
- **Propósito:** cerrar la documentación de DEV-004 después del merge del PR #9. Es solo documental.
- **Contenido:**
  - DEV-004 "terminado" en la sección 6, con sus limitaciones abiertas, y la CI de DEV-004 en verde en 2.6;
  - los PR #8 y #9 en esta sección 7 (índice y fichas);
  - la revisión humana, la publicación, la CI, el merge y el cierre en el Prompt 22 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos, +86 y −8 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45989394190](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45989394190) | `pull_request` (`1566989`) | En verde: auditoría (0 vulnerabilidades), tests (201/201 y 5/5) e integración (104/104). E2E omitido por diseño |
| [45990003521](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45990003521) | `push` a `main` tras el merge `9936fcc` | En verde |

- **Revisión humana:** el autor revisó el diff documental, aprobó incluir las fichas de los PR #8 y #9, y autorizó el commit, el push y el PR. Después autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 11**

**#11 — `feat: add partial i18n foundation (DEV-038)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/11)

- **Rama:** `feature/dev-038-i18n-foundation` → `main`. Un commit (`7fef8ca`, `7fef8ca13631bd207fb8e08e6a3f1386958eaa31`). Creada y fusionada el 2026-11-27 con *merge commit* (`79d8d4c`, `79d8d4c9ad6a9573f7272dcd5c909e4d12602b58`). El merge se hizo con `--match-head-commit 7fef8ca`, después de comprobar que el commit era el mismo que habían validado la CI del PR y el E2E manual.
- **Propósito:** DEV-038 (sección 6), **solo la parte que necesita el registro de la Entrega 2**. El ticket sigue **parcial**: su descripción lo indica con "DEV-038 STATUS: PARTIAL — NOT COMPLETED".
- **Contenido:**
  - `i18next` 27.1.1 y `react-i18next` 18.0.1, con inglés fijo, recursos empaquetados e inicialización síncrona; la fábrica `createI18n()` e `I18nProvider`;
  - los catálogos `common`, `auth` (solo un marcador) y `errors`, con claves tipadas desde los JSON y `translateErrorCode` con mensaje genérico;
  - el detector de claves faltantes en las pruebas y la regla de ESLint contra textos en JSX, con la excepción de la vista de diagnóstico (D7 de DEV-001);
  - 36 pruebas nuevas del frontend;
  - `CLAUDE.md`, el README, `docs/design-system.md` y el Prompt 23.
- **Tamaño:** 23 archivos (14 nuevos y 9 modificados), +1144 y −7 líneas.
- **Pruebas locales** (2026-11-27, detalle en 2.6):
  - `npm ci`, lint, tipos, *build* y `git diff --check` sin errores;
  - backend 201/201 y frontend 41/41 (36 nuevas; las 5 de diagnóstico sin cambios);
  - integración 104/104;
  - E2E 6/6 con `CI=1`, incluidas las 4 pruebas de la CSP;
  - `npm audit --audit-level=high` sin vulnerabilidades; el JS del *build* pasa de 221,40 kB a 272,14 kB (de 69,33 a 85,36 kB gzip).
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45994498785](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45994498785) | `pull_request` (`7fef8ca`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (201/201 y 41/41), migraciones, *drift*, salvaguarda, integración (104/104), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [45994674766](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45994674766) | `workflow_dispatch` con E2E sobre `7fef8ca` | Las mismas comprobaciones más el E2E en Chromium: 6/6 (*smoke* de DEV-001 y las 5 pruebas de `spa-build`, 4 de ellas de la CSP): en verde |
| [45995796937](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45995796937) | `push` a `main` tras el merge `79d8d4c` | Las mismas comprobaciones que en el PR (201/201, 41/41 y 104/104): en verde |

- **Revisión humana:** el autor eligió el enfoque de la Entrega 2 (cuatro PR secuenciales con tickets parciales), revisó el análisis técnico y aprobó D1–D9 antes de la implementación. Revisó el informe local y autorizó el commit, el push, el PR y el E2E manual, pidiendo conservar la lista de códigos de error del contrato de registro como comprobación de requisitos. Tras revisar la CI, autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Pendientes:** DEV-038 no está terminado. Falta lo indicado en su ticket (sección 6): los catálogos `profile`, `programs`, `calendar`, `session` y `progress`, `session.status.*`, el resto de los códigos de error, las utilidades de formato con `Intl` (criterio 3), el criterio 5 y la vista de diagnóstico. Limitaciones: la regla de ESLint no detecta textos guardados en variables, e `i18next` 27 es una versión mayor reciente.

**Pull Request 12**

**#12 — `docs: record DEV-038 partial closure and PR #10/#11 evidence`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/12)

- **Rama:** `docs/dev-038-partial-closure` → `main`. Un commit (`c3924ca`). Creada y fusionada el 2026-11-27 con *merge commit* (`3d1ec29`). El merge se hizo con `--match-head-commit c3924ca`.
- **Propósito:** registrar la evidencia del PR #11 después de su merge. Es solo documental, y DEV-038 sigue **parcial**.
- **Contenido:**
  - los resultados de GitHub Actions de DEV-038 en 2.6 y en su ticket (sección 6), conservando su estado parcial y lo pendiente;
  - los PR #10 y #11 en esta sección 7 (índice y fichas);
  - la revisión humana, la publicación, la CI y el merge en el Prompt 23 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos, +73 y −4 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [45997544779](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45997544779) | `pull_request` (`c3924ca`) | En verde: auditoría (0 vulnerabilidades), tests (201/201 y 41/41) e integración (104/104). E2E omitido por diseño |
| [45998054817](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/45998054817) | `push` a `main` tras el merge `3d1ec29` | En verde |

- **Revisión humana:** el autor revisó el diff documental, aprobó incluir las fichas de los PR #10 y #11, y autorizó el commit, el push y el PR. Después autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 13**

**#13 — `feat: add partial design system foundation (DEV-039)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/13)

- **Rama:** `feature/dev-039-design-foundation` → `main`. Un commit (`3302d87`, `3302d87b3769c89bb3d9e2eb14bf888edffbec86`). Creada el 2026-11-27 y fusionada ese mismo día, a las 13:05:50 UTC, con *merge commit* (`af52d36`, `af52d36c576e3b122a317dd05de5a477a5bcccdb`). El merge se hizo con `--match-head-commit 3302d87`, después de comprobar que el commit era el mismo que habían validado la CI del PR y el E2E manual.
- **Propósito:** DEV-039 (sección 6), **solo lo que necesita el registro de la Entrega 2**. El ticket sigue **parcial**: su descripción lo indica con "DEV-039 STATUS: PARTIAL — NOT COMPLETED".
- **Contenido:**
  - tokens del tema oscuro (`tokens.css`) con los valores de `docs/design-system.md`, y estilos globales con foco visible y `prefers-reduced-motion`;
  - `Card`, `Button` (`primary` y `secondary`, con `disabled` y `loading`), `TextField` e `InlineAlert` en `frontend/src/shared/ui/`, con los textos por props;
  - el borde `border-control` del botón primario, que corrige su contraste sobre `surface-raised` (de 2,78:1 a 3,38:1 en el borde);
  - 53 pruebas nuevas del frontend, incluido el contraste calculado desde el CSS real;
  - `CLAUDE.md`, el README, `docs/design-system.md` y el Prompt 24, en la sección nueva de `prompts.md`.
- **Tamaño:** 24 archivos (18 nuevos y 6 modificados), +1650 y −3 líneas. Sin dependencias nuevas.
- **Pruebas locales** (2026-11-27, detalle en 2.6):
  - lint, tipos, *build* y `git diff --check` sin errores;
  - backend 201/201 y frontend 94/94 (53 nuevas; las 41 anteriores sin cambios);
  - integración 104/104;
  - E2E 6/6 con `CI=1`, incluidas las 4 pruebas de la CSP;
  - `npm audit --audit-level=high` sin vulnerabilidades; el JS del *build* no cambia y el CSS pasa de 0,09 kB a 2,14 kB.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46002169027](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46002169027) | `pull_request` (`3302d87`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (201/201 y 94/94), migraciones, *drift*, salvaguarda, integración (104/104), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [46002362163](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46002362163) | `workflow_dispatch` con E2E sobre `3302d87` | Las mismas comprobaciones más el E2E en Chromium: 6/6 (*smoke* de DEV-001 y las 5 pruebas de `spa-build`, 4 de ellas de la CSP): en verde |
| [46004162469](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46004162469) | `push` a `main` tras el merge `af52d36` | Las mismas comprobaciones que en el PR (201/201, 94/94 y 104/104): en verde |

- **Revisión humana:** el autor revisó el análisis técnico y aprobó L1–L9 antes de la implementación. Al revisar el informe local pidió corregir, antes de publicar, el contraste del fondo primario sobre `surface-raised` con un borde visible, sin cambiar el color ni el texto. Aprobó la corrección y autorizó el commit, el push, el PR y el E2E manual. Tras revisar la CI, autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Pendientes:** DEV-039 no está terminado. Falta lo indicado en su ticket (sección 6): la navegación (`AppShell`, `BottomNav`/`NavRail` y `TopBar`), `IconButton`, `WeekdaySelector`, `TimezoneSelect`, `Toast`, `Skeleton`, `EmptyState`, `ErrorState`, `ConfirmDialog`, `StatusBadge`, las variantes `ghost` y `danger`, axe, la revisión visual y la comparación con el mockup. Para DEV-007: medir en el navegador los 44 px, los 320 px y el foco; bloquear las peticiones duplicadas; el respaldo manual de la zona horaria; y cubrir con el E2E de la CSP el CSS de los componentes, que aún no entra en el *build* porque ninguna pantalla los usa.

**Pull Request 14**

**#14 — `docs: record DEV-039 partial merge and CI evidence`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/14)

- **Rama:** `docs/dev-039-partial-closure` → `main`. Un commit (`e01e357`). Creada y fusionada el 2026-11-27 con *merge commit* (`0945315`). El merge se hizo con `--match-head-commit e01e357`.
- **Propósito:** registrar la evidencia del PR #13 después de su merge. Es solo documental, y DEV-039 sigue **parcial**.
- **Contenido:**
  - los resultados de GitHub Actions de DEV-039 en 2.6 y en su ticket (sección 6), conservando su estado parcial y lo pendiente;
  - los PR #12 y #13 en esta sección 7 (índice y fichas);
  - la revisión humana, la corrección de contraste, la publicación, la CI y el merge en el Prompt 24 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos, +72 y −4 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46004877528](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46004877528) | `pull_request` (`e01e357`) | En verde: auditoría (0 vulnerabilidades), tests (201/201 y 94/94) e integración (104/104). E2E omitido por diseño |
| [46005414687](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46005414687) | `push` a `main` tras el merge `0945315` | En verde |

- **Revisión humana:** el autor revisó el diff documental, aprobó conservar la ficha del PR #12 y autorizó el commit, el push y el PR. Después autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 15**

**#15 — `feat: DEV-006 partial HTTP client, session and routing`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/15)

- **Rama:** `feature/dev-006-frontend-foundation` → `main`. Un commit (`201ded5`, `201ded5f1508e383d551e7c44f5be5c330a4390e`, "feat: add DEV-006 partial frontend routing and session foundation"). Creada el 2026-11-27 y fusionada ese mismo día, a las 13:42:32 UTC, con *merge commit* (`05794c7`, `05794c7e19c55ce7c18b1cc07ef2bf4fe651f29d`). El merge se hizo con `--match-head-commit 201ded5`, después de comprobar que el commit era el mismo que habían validado la CI del PR y el E2E manual; el árbol del merge es idéntico al de `201ded5`.
- **Propósito:** DEV-006 (sección 6), **solo la infraestructura que necesita el registro de la Entrega 2**. El ticket sigue **parcial**: su descripción lo indica con "DEV-006 STATUS: PARTIAL — NOT COMPLETED".
- **Contenido:**
  - `react-router` 8.5.1 en modo declarativo: `/diagnostics`, `/` como redirección temporal a `/diagnostics` y `*` → `/`. `/signup` no se registra todavía;
  - el cliente HTTP `apiRequest` con CSRF, `credentials: 'same-origin'`, `Content-Type` solo con cuerpo y errores normalizados en `ApiError`, que solo expone `invalidFields` y ningún texto del servidor;
  - `getMe()`, `PublicUser` y el `SessionProvider` con los estados `loading`, `authenticated`, `unauthenticated` y `unavailable`, sin montar en las rutas activas;
  - 86 pruebas nuevas del frontend;
  - `CLAUDE.md`, el README y el Prompt 25.
- **Tamaño:** 16 archivos (10 nuevos y 6 modificados), +1631 y −15 líneas. Una dependencia nueva: `react-router` 8.5.1.
- **Pruebas locales** (2026-11-27, detalle en 2.6):
  - `npm ci`, lint, tipos, *build* y `git diff --check` sin errores;
  - backend 201/201 y frontend 180/180 (86 nuevas; las 94 anteriores sin cambios);
  - integración 104/104;
  - E2E 6/6 con `CI=1`, sin cambiar sus archivos, incluidas las 4 pruebas de la CSP;
  - `npm audit --audit-level=high` sin vulnerabilidades; doce mutaciones temporales detectadas; el JS del *build* pasa de 272,14 kB a 309,05 kB por React Router.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46008523664](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46008523664) | `pull_request` (`201ded5`) | Auditoría (0 vulnerabilidades), lint, tipos, tests (201/201 y 180/180), migraciones, *drift*, salvaguarda, integración (104/104), fila centinela intacta y *build*: en verde. E2E omitido por diseño |
| [46008736203](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46008736203) | `workflow_dispatch` con E2E sobre `201ded5` | Las mismas comprobaciones más el E2E en Chromium: 6/6 (*smoke* de DEV-001 y las 5 pruebas de `spa-build`, 4 de ellas de la CSP), con `/` y `/today` redirigidos a `/diagnostics`: en verde |
| [46009443145](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46009443145) | `push` a `main` tras el merge `05794c7` | Las mismas comprobaciones que en el PR (201/201, 180/180 y 104/104): en verde |

- **Revisión humana:** el autor revisó el análisis técnico y aprobó M1–M8 con dos ajustes (solo `401 UNAUTHENTICATED` significa "sin sesión"; el `SessionProvider` no se monta todavía). Tras aprobar la implementación, la revisión de seguridad previa al commit detectó que `ApiError.fields` guardaba los mensajes técnicos de `details.fields[].message`; la IA se detuvo, el autor aprobó la corrección (`invalidFields` con solo los identificadores) y autorizó el commit, el push, el PR y el E2E manual. Tras revisar la CI, autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Pendientes:** DEV-006 no está terminado. Falta lo indicado en su ticket (sección 6): `AppShell` y la navegación, la redirección ante un `401` en rutas protegidas, el reintento ante un `503` con `ErrorState`, conectar el `loading` de `Button` con la petición (criterio 2), los 320 px (criterio 3), el formato de fechas y TanStack Query si se adopta. Para DEV-007: montar el `SessionProvider`, registrar `/signup`, definir `/` con y sin sesión, aplicar la política de E2E ante el `401` de `/api/auth/me` (M5) y ejecutar el E2E de registro automáticamente en la CI de cada PR, que hoy exige cambiar el job de E2E.

**Pull Request 16**

**#16 — `docs: DEV-006 partial closure and PR history`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/16)

- **Rama:** `docs/dev-006-partial-closure` → `main`. Un commit (`abdcafc`, `abdcafc7fd8d0dde99898113f6b2162a2426737b`). Creada y fusionada el 2026-11-27, a las 13:50:36 UTC, con *merge commit* (`facfad9`, `facfad9d372fecf36db355c979cecaf4855ec8e3`). El merge se hizo con `--match-head-commit abdcafc`.
- **Propósito:** registrar la evidencia del PR #15 después de su merge. Es solo documental, y DEV-006 sigue **parcial**.
- **Contenido:**
  - los resultados de GitHub Actions de DEV-006 en 2.6 y en su ticket (sección 6), conservando su estado parcial, lo pendiente y la corrección de `invalidFields`;
  - los PR #14 y #15 en esta sección 7 (índice y fichas);
  - la revisión humana, la corrección de seguridad, la publicación, la CI y el merge en el Prompt 25 de `prompts.md`. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos (`readme.md` y `prompts.md`), +72 y −4 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46010255255](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46010255255) | `pull_request` (`abdcafc`) | En verde: auditoría (0 vulnerabilidades), tests (201/201 y 180/180) e integración (104/104). E2E omitido por diseño |
| [46010607573](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46010607573) | `push` a `main` tras el merge `facfad9` | En verde |

- **Revisión humana:** el autor revisó el diff documental y autorizó el commit, el push y el PR. Después autorizó el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 17**

**#17 — `feat: DEV-007 partial signup and session restoration`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/17)

- **Rama:** `feature/dev-007-signup-flow` → `main`. Un commit (`b7e5dfe`, `b7e5dfed17292a5bd12c4d4dd883adc352d10aaa`, "feat: DEV-007 partial end-to-end signup flow"). Creada el 2026-11-27 y fusionada ese mismo día, a las 14:28:27 UTC, con *merge commit* (`6568928`, `656892810345fc6e720bcbbf3d3033f9538b747f`). El merge se hizo con `--match-head-commit b7e5dfe`, después de comprobar que el commit era el mismo que había validado la CI del PR, E2E incluido; el árbol del merge es idéntico al de `b7e5dfe`.
- **Propósito:** DEV-007 (sección 6), **la funcionalidad de la Entrega 2**: registro de extremo a extremo, React → `POST /api/auth/register` (Express) → PostgreSQL → sesión → restauración al recargar. El ticket sigue **parcial**: su descripción lo indica con "DEV-007 STATUS: PARTIAL — NOT COMPLETED".
- **Contenido:**
  - S-01 (registro) con validación local igual que el backend, errores traducidos, un solo envío y recuperación tras un error de red sin repetir el registro; zona del navegador con selección manual de respaldo;
  - S-03: el `SessionProvider` montado en `/` y `/signup`, la vista provisional con el email y `/diagnostics` fuera de la sesión;
  - la base aislada `calicoach_e2e` (salvaguardas, `current_database()`, migraciones y servidores propios sin reutilizar), el E2E real del registro con la fila comprobada en PostgreSQL y el job de E2E en cada `pull_request`;
  - `pg` y `@types/pg` en `e2e`; `CLAUDE.md`, el README, `docs/design-system.md` y el Prompt 26.
- **Tamaño:** 36 archivos (19 nuevos y 17 modificados), +2405 y −124 líneas. Sin cambios en el backend, el esquema ni las migraciones.
- **Pruebas locales** (2026-11-27, detalle en 2.6):
  - `npm ci`, lint, tipos, *build* y `git diff --check` sin errores;
  - backend 201/201, frontend 270/270 (90 nuevas) y salvaguardas de E2E 12/12;
  - integración 104/104;
  - E2E 13/13 sobre `calicoach_e2e`, en cuatro ejecuciones completas; `calicoach` y `calicoach_test` sin cambios;
  - `npm audit --audit-level=high` sin vulnerabilidades.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46015766897](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46015766897) | `pull_request` (`b7e5dfe`) | Job de comprobaciones: auditoría (0 vulnerabilidades), lint, tipos, tests (201/201, 270/270 y 12/12), migraciones, *drift*, salvaguarda, integración (104/104), fila centinela intacta y *build*. **Job de E2E, lanzado automáticamente por el PR:** preparación de `calicoach_e2e`, Playwright 13/13 (*smoke* 1, CSP 9 y registro 3) y base de desarrollo sin tablas. En verde |
| [46016247640](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46016247640) | `push` a `main` tras el merge `6568928` | Las mismas comprobaciones que en el PR (201/201, 270/270, 12/12 y 104/104): en verde. El E2E no corre en `push` a `main` (T3), porque el árbol fusionado es el que ya validó el PR |

- **Revisión humana:** el autor revisó el análisis técnico y aprobó P1–P6 y T1–T10. Antes de publicar pidió comprobar la implementación contra sus definiciones de A1–A5 y la estabilidad del E2E frente al límite de peticiones: la implementación ya las cumplía, se corrigió la documentación de A1–A5 y se añadieron contadores de registros por escenario y `retries: 0`. Después autorizó el commit, el push y el PR y, tras revisar la CI, el merge, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Pendientes:** DEV-007 no está terminado: falta S-02 (inicio de sesión), cerrar sesión, volver a la pantalla de acceso cuando la sesión caduca y el destino definitivo con sesión (*Today*, S-06). Riesgos: el E2E usa 4 de los 5 registros por hora y proceso del límite; el patrón de email copiado de Zod podría desincronizarse; sin cierre de sesión, la sesión dura 7 días en ese navegador; `calicoach_e2e` acumula usuarios entre ejecuciones locales.

**Pull Request 18**

**#18 — `docs: DEV-007 partial closure`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/18)

- **Rama:** `docs/dev-007-partial-closure` → `main`. Un commit (`feff073`, `feff073b96eb22e5039b7a63ccdc93f2afaceebf`, "docs: close DEV-007 partial implementation record"). Creada y fusionada el 2026-11-27, a las 14:35:51 UTC, con *merge commit* (`b15b0dc`, `b15b0dc94c2d00b9d575adb4610e512cc3707c76`).
- **Propósito:** registrar la evidencia del PR #17 después de su merge. Es solo documental, y DEV-007 sigue **parcial**: su descripción lo indica con "DEV-007 STATUS: PARTIAL — NOT COMPLETED".
- **Contenido:**
  - los resultados de GitHub Actions de DEV-007 en 2.6, con el E2E automático 13/13, y la funcionalidad de registro como integrada en `main`;
  - el estado de DEV-007 en su ticket (sección 6) y la nota del hueco de E2E de la Entrega 2, que apuntan al PR #17;
  - los PR #16 y #17 en esta sección 7 (índice y fichas);
  - el registro histórico del Prompt 26 en `prompts.md`, sin cambiar los textos literales. Los Prompts 16–18 no cambian.
- **Tamaño:** 2 archivos (`readme.md` y `prompts.md`), +66 y −5 líneas.
- **Pruebas locales:** no aplica (sin código). `git diff --check` sin errores.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46017113326](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46017113326) | `pull_request` (`feff073`) | Job de comprobaciones: auditoría (0 vulnerabilidades), tests (201/201, 270/270 y 12/12), integración (104/104) y *build*. **Job de E2E, lanzado automáticamente por el PR:** Playwright 13/13. En verde |
| [46017365437](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46017365437) | `push` a `main` tras el merge `b15b0dc` | Job de comprobaciones en verde; el E2E no corre en `push` a `main` (T3) |

- **Revisión humana:** el autor revisó el diff documental y autorizó el commit, el push, el PR y el merge condicionado a la CI en verde, que se hizo desde la sesión de Claude Code con su autorización explícita (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.

**Pull Request 19**

**#19 — `docs: Entrega 2 documentation closure`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/19)

- **Rama:** `docs/entrega-2-closure` → `main`. Un commit (`095149f`, "docs: close AI4Devs delivery 2 documentation"). Creada y fusionada el 2026-11-27, a las 16:32:21 UTC, con *merge commit* (`3e478b6`, `3e478b60885a6f6aabb3621281e48057f97284c4`). Ese *merge commit* es la punta de la rama protegida `feature/entrega-2-GeraGalindo`.
- **Propósito:** el cierre documental de la Entrega 2 (Prompt 27 de `prompts.md`).
- **Tamaño:** 3 archivos, +569 y −21 líneas.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [46034253587](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46034253587) | `pull_request` (`095149f`) | Auditoría (0 vulnerabilidades), backend 201/201, frontend 270/270, salvaguardas de E2E 12/12, integración 104/104 y Playwright 13/13. En verde |
| [46034466078](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/46034466078) | `push` a `main` tras el merge `3e478b6` | Job de comprobaciones en verde; E2E omitido por diseño. Los recuentos no se han extraído: los registros de esta ejecución ya no están disponibles en GitHub |

- **Revisión humana:** según el Prompt 27, el autor revisó la auditoría y la preparación del cierre y aprobó sus ajustes. El merge lo registra GitHub con `merged_by`: el autor. GitHub no registra revisiones ni comentarios.

**Pull Request 20**

**#20 — `test: QA-M11-001 — Strengthen regression testing baseline`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/20)

- **Rama:** `test/m11-quality-baseline` → `main`. Cuatro commits: `f1875bd` (pruebas), `0ed43e5` (documentación de QA-M11-001), `ce5277d` (incorporación de `origin/main`, con SEC-001) y `3ef01b7` (cierre de SEC-001 en la documentación). Fusionada el 2026-12-04, a las 16:06:09 UTC, con *merge commit* (`cc5683d`, `cc5683df2e6423327002a6faeb989e26cd8cf72b`).
- **Propósito:** QA-M11-001, el fortalecimiento de la suite de pruebas del Módulo 11, sin funcionalidad nueva (2.6 y [`docs/qa-m11-001.md`](docs/qa-m11-001.md)). Prompt 28.
- **Tamaño:** 15 archivos, +1601 y −26 líneas.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47364683561](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47364683561) | `pull_request` (`0ed43e5`) | **Falló** en `npm audit --audit-level=high` por avisos nuevos de `cross-spawn`, ajenos al incremento. El E2E pasó. Se resolvió con SEC-001 (PR #21) |
| [47371486598](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47371486598) | `pull_request` (`3ef01b7`) | Auditoría (0 vulnerabilidades), backend 268/268, frontend 337/337, salvaguardas 12/12, integración 143/143 y Playwright 13/13: **773/773**. En verde |
| [47372181408](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47372181408) | `push` a `main` tras el merge `cc5683d` | Backend 268/268, frontend 337/337, salvaguardas 12/12 e integración 143/143: 760/760 ejecutadas. E2E omitido por diseño. En verde |

- **Revisión humana:** según los Prompts 28 y 30, el autor aprobó el incremento y autorizó el merge con *merge commit*, sin *squash* ni *rebase*, conservando la rama remota. GitHub no registra revisiones ni comentarios.

**Pull Request 21**

**#21 — `fix(deps): update cross-spawn to 7.1.2 (SEC-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/21)

- **Rama:** `chore/cross-spawn-audit` → `main`. Dos commits: `04a3118` (solo `package-lock.json`) y `fd5b39a` (documentación de SEC-001). Fusionada el 2026-12-04, a las 15:55:35 UTC, con *merge commit* (`57c0826`, `57c0826d8fe592aaf11ac5a002ea2c768123ed85`), **antes** que la PR #20.
- **Propósito:** SEC-001, la actualización de `cross-spawn` a 7.1.2 que desbloqueó `npm audit` en la CI. Prompt 29.
- **Tamaño:** 3 archivos, +227 y −3 líneas.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47368766222](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47368766222) | `pull_request` (`fd5b39a`) | Auditoría (0 vulnerabilidades), backend 201/201, frontend 270/270, salvaguardas 12/12, integración 104/104 y Playwright 13/13. En verde |
| [47370215623](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47370215623) | `push` a `main` tras el merge `57c0826` | Job de comprobaciones en verde; E2E omitido por diseño. Los recuentos no se han extraído: los registros de esta ejecución ya no están disponibles en GitHub |

- **Revisión humana:** según el seguimiento del Prompt 29, el autor aprobó la implementación y autorizó el merge. GitHub no registra revisiones ni comentarios.

**Pull Request 22**

**#22 — `docs: close QA-M11-001 and document CI results (DOC-M11-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/22)

- **Rama:** `docs/qa-m11-001-closure` → `main`. Dos commits: `d835b1e` (edición del autor en 0.1) y `b9dd178` (cierre de QA-M11-001). Fusionada el 2026-12-04, a las 16:21:33 UTC, con *merge commit* (`c18642f`, `c18642f175e491ce5100c7d762a024b778fc6cbe`). Es la base auditada al empezar la Entrega 3.
- **Propósito:** el cierre documental del Módulo 11, con los resultados de CI de QA-M11-001 y SEC-001. Prompt 30.
- **Tamaño:** 3 archivos, +339 y −10 líneas.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47374469246](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47374469246) | `pull_request` (`b9dd178`) | Auditoría (0 vulnerabilidades), backend 268/268, frontend 337/337, salvaguardas 12/12, integración 143/143 y Playwright 13/13. En verde |
| [47375037528](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47375037528) | `push` a `main` tras el merge `c18642f` | Backend 268/268, frontend 337/337, salvaguardas 12/12 e integración 143/143: 760/760 ejecutadas. E2E omitido por diseño. En verde, con el aviso de que las acciones usaban Node 20 |

- **Revisión humana:** el registro del Prompt 30 termina con la publicación pendiente de la aprobación del autor. GitHub registra el merge con `merged_by`: el autor y no registra revisiones ni comentarios. `prompts.md` no documenta más detalles de esa revisión.

**Pull Request 23**

**#23 — `chore(ci): pin Node 24 and update action runtimes (CHORE-D3-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/23)

- **Rama:** `chore/d3-ci-maintenance` → `main`, desde la base `c18642f`. Un commit (`cd77e4c`, `cd77e4c267a29abac9a535971dbb401fb591ce49`). Creada el 2026-12-05 y fusionada ese mismo día, a las 09:16:17 UTC, con *merge commit* (`1f964e5`, `1f964e5127b2edab1ab57b7a8bb632fe7e0bb9be`). El merge se hizo con `--match-head-commit cd77e4c`. Sus padres son `c18642f` y `cd77e4c`, y su árbol es idéntico al de `cd77e4c`.
- **Propósito:** CHORE-D3-001 (decisión D3-02), el mantenimiento mínimo de la CI: Node 24.22.3 exacto en `.nvmrc` y las acciones de GitHub con runtime interno `node24` (2.4 y 2.6). Prompts 34 y 35.
- **Tamaño:** 2 archivos (`.nvmrc` y `.github/workflows/ci.yml`), +6 y −6 líneas.
- **Pruebas locales** (2026-12-05, Node 24.22.3): 773/773 (backend 268, frontend 337, salvaguardas 12, integración 143 y Playwright 13); `npm audit` con 1 vulnerabilidad baja y ninguna alta ni crítica.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47496060784](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47496060784) | `pull_request` (`cd77e4c`) | Node v24.22.3 y npm 11.19.1. Backend 268/268, frontend 337/337, salvaguardas 12/12, integración 143/143 y Playwright 13/13: **773/773**. Auditoría: 1 baja (`minimatch`, SEC-002), ninguna alta ni crítica. Contrato de zonas en verde y diagnóstico solo informativo. Sin avisos de Node 20. En verde |
| [47503381434](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47503381434) | `push` a `main` tras el merge `1f964e5` | Backend 268/268, frontend 337/337, salvaguardas 12/12 e integración 143/143: **760/760 ejecutadas**. Playwright omitido por diseño. La misma auditoría y el mismo resultado de zonas. En verde |

- **Revisión humana:** una revisión técnica independiente con ChatGPT (GPT-6.2) comprobó en GitHub los metadatos de la PR, el diff, los SHA de base y de cabeza, el resultado de la CI, el número de archivos y el alcance aprobado, sin defectos bloqueantes. Después, el Product Owner aprobó B1–B5 y autorizó el merge limitado a la cabeza revisada (Prompt 35). El merge se hizo desde la sesión de Claude Code con esa autorización (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Deuda aceptada:** SEC-002, CHORE-D3-002, CHORE-D3-003 y CHORE-D3-004 ([`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) §11). La subida real de artefactos no se ha comprobado.

**Pull Request 24**

**#24 — `docs: close Entrega 3 baseline preparation (DOC-D3-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/24)

- **Rama:** `docs/d3-baseline-closure` → `main`, desde la base `1f964e5` (`1f964e5127b2edab1ab57b7a8bb632fe7e0bb9be`). Un commit (`7fd26c0`, `7fd26c02ab59edfcc13e63ca5fc035be3091a757`). Creada el 2026-12-05 a las 09:44:29 UTC y fusionada ese mismo día a las 11:59:41 UTC, con *merge commit* (`c459747`, `c45974720c2c65d8d9b4efad51abec1a4fcc4186`) y `--match-head-commit 7fd26c0`. Sus padres son `1f964e5` y `7fd26c0`, y su árbol es idéntico al de `7fd26c0`.
- **Propósito:** DOC-D3-001 (decisión D3-03), el cierre documental de la auditoría de la Entrega 3: correcciones D1–D10 y D2b, documentación del runtime y de CHORE-D3-001, el documento de base [`docs/entrega-3-baseline.md`](docs/entrega-3-baseline.md) y el registro de los Prompts 31–36. Prompts 36 y 37.
- **Tamaño:** 5 archivos (`readme.md`, `CLAUDE.md`, `docs/design-system.md`, `docs/entrega-3-baseline.md` y `prompts.md`), +3436 y −19 líneas.
- **Pruebas locales:** solo validación documental (alcance de 5 archivos, `git diff --check`, enlaces y anclajes, *hashes* de los textos literales, privacidad). Las suites de la aplicación no se ejecutaron en local, porque el cambio es solo documental; las cubrió la CI.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47505793767](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47505793767) | `pull_request` (`7fd26c0`) | Node v24.22.3 y npm 11.19.1. Backend 268/268, frontend 337/337, salvaguardas 12/12, integración 143/143 y Playwright 13/13: **773/773**. Auditoría: 1 baja (SEC-002), ninguna alta ni crítica. Contrato de zonas en verde y diagnóstico solo informativo. Sin avisos de Node 20. En verde |
| [47517267501](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47517267501) | `push` a `main` tras el merge `c459747` | Backend 268/268, frontend 337/337, salvaguardas 12/12 e integración 143/143: **760/760 ejecutadas**. Playwright omitido por diseño. La misma auditoría y el mismo resultado de zonas; salvaguardas de bases en verde. En verde |

- **Revisión humana:** una revisión técnica independiente con ChatGPT (GPT-6.2) comprobó los metadatos de la PR, el diff y el estado de la CI de la PR, con el veredicto «APPROVED — Non-blocking findings» (R24-01 y R24-02). Los recuentos detallados de pruebas y la verificación de los *hashes* de la sesión privada son evidencia aportada por Claude Code: ChatGPT no los ejecutó ni los recalculó. Después, el Product Owner aprobó C1–C5 y autorizó el merge limitado al head revisado (Prompt 37). El merge se hizo desde la sesión de Claude Code con esa autorización (`merged_by`: el autor). GitHub no registra revisiones ni comentarios.
- **Hallazgos aplazados:** R24-01 y R24-02 se corrigieron después, en HARNESS-002 (`docs/entrega-3-baseline.md` §14). La deuda aceptada (SEC-002 y CHORE-D3-002 a CHORE-D3-004) sigue sin cambios.

**Pull Request 25**

**#25 — `chore: implement minimum viable development harness (HARNESS-002)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/25)

- **Rama:** `chore/harness-002-mvh` → `main`, desde la base `c459747` (`c45974720c2c65d8d9b4efad51abec1a4fcc4186`). Dos commits: `a061b83` (implementación) y `41274fc` (`41274fca590f05f33d0537b24345ab048620a9b4`, correcciones R25-01 a R25-04). Creada el 2026-12-06 a las 11:13:44 UTC y fusionada ese mismo día a las 12:03:31 UTC, con *merge commit* (`816ea56`, `816ea5653bf0e219616a43294912093a01f97725`) y `--match-head-commit 41274fc`. Sus padres son `c459747` y `41274fc`, y su árbol es idéntico al de `41274fc`.
- **Propósito:** HARNESS-002, el arnés mínimo de desarrollo: cuatro skills de proyecto de invocación solo manual (`ticket-analysis`, `ticket-implementation`, `pr-preparation` y `controlled-merge`), los perfiles de validación de `CLAUDE.md` §11 y el cierre documental de DOC-D3-001. No es funcionalidad del producto. Prompts 39, 40, 40-A, 41 y 41-A.
- **Tamaño:** 8 archivos (las cuatro skills nuevas, `CLAUDE.md`, `prompts.md`, `readme.md` y `docs/entrega-3-baseline.md`), +1343 y −12 líneas.
- **Pruebas locales:** validación del arnés en repositorios desechables, con `gh` simulado: 39 ejecuciones aisladas de Claude Code (30 en el Prompt 39 y 9 en el 40), por unos 6,99 USD equivalentes según la herramienta, que no son un cargo confirmado. Las suites de la aplicación no se ejecutaron en local porque no cambia código; las cubrió la CI.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47642678371](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47642678371) | `pull_request` (`a061b83`) | 773/773, con Playwright 13/13. En verde |
| [47644513034](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47644513034), intento 1 | `pull_request` (`41274fc`) | Comprobaciones en verde; E2E **en rojo**: 772/773, con dos `401` de `/api/auth/me` en `spa-build.signup.spec.ts:40`. `upload-artifact@v6` subió el informe (CHORE-D3-003) |
| [47644513034](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47644513034), intento 2 | Reintento único autorizado del job fallido (HC3) | E2E en verde. Resultado combinado de la run: **773/773**. En verde |
| [47647117390](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47647117390) | `push` a `main` tras el merge `816ea56` | **760/760 ejecutadas**; Playwright omitido por diseño. En verde |

- **Revisión humana:** la revisión independiente con ChatGPT (GPT-6.2) encontró R25-01 a R25-04, corregidos en `41274fc` (decisiones HB1–HB6), y aprobó el head final con hallazgos no bloqueantes. El Product Owner aprobó HC1–HC6 (investigación y reintento único) y HD1–HD6, con el merge limitado al head revisado. El Prompt 41 paró sin fusionar porque la skill no se invocó de forma manual; el merge se hizo en el 41-A con la invocación correcta. GitHub no registra revisiones ni comentarios.

**Pull Request 26**

**#26 — `fix(e2e): ensure production SPA build fidelity (QA-D3-001)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/26)

- **Rama:** `test/qa-d3-001-spa-build-production` → `main`, desde la base `816ea56` (`816ea5653bf0e219616a43294912093a01f97725`). Un commit (`47bd4d7`, `47bd4d7b1e0b4ea9f13d6edfa52cb8421622bf9c`). Creada el 2026-12-06 a las 12:34:34 UTC y fusionada ese mismo día a las 12:43:14 UTC, con *merge commit* (`c348c4d`, `c348c4deb2a2f246197cdf711b49298e3085cc63`) y `--match-head-commit 47bd4d7`. Sus padres son `816ea56` y `47bd4d7`, y su árbol es idéntico al de `47bd4d7`. La rama de origen se conserva.
- **Propósito:** QA-D3-001, la fidelidad del *build* de producción en el E2E `spa-build` y una salvaguarda contra las consultas de sesión duplicadas (2.6). Prompts 42–45.
- **Tamaño:** 2 archivos (`e2e/playwright.config.ts` y `e2e/tests/spa-build.csp.spec.ts`), +18 y −3 líneas.
- **Pruebas locales** (Prompt 43, Node 24.22.3): experimento E1 (4 ejecuciones en desarrollo, incluida la validación negativa, y 3 en producción) y 773/773 en la validación funcional completa; base de desarrollo intacta.
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [47650047354](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650047354) | `pull_request` (`47bd4d7`) | Node v24.22.3 y npm 11.19.1. Backend 268/268, frontend 337/337, salvaguardas 12/12, integración 143/143 y Playwright 13/13: **773/773**. Auditoría: 1 baja (SEC-002). Contrato de zonas en verde y diagnóstico solo informativo. En verde, sin reintentos |
| [47650856327](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/47650856327) | `push` a `main` tras el merge `c348c4d` | **760/760 ejecutadas**; Playwright omitido por diseño. Migraciones sin deriva y salvaguardas de bases en verde. En verde |

- **Revisión humana:** la revisión independiente con ChatGPT (GPT-6.2) dio «APPROVED — NON-BLOCKING FINDINGS». El Product Owner aceptó las observaciones como no bloqueantes y autorizó el merge limitado al head revisado (HH1–HH7). GitHub no registra revisiones ni comentarios.
- **Observaciones resueltas en la documentación** (el cuerpo de la PR no se ha editado): **R26-01**, la introducción de la PR presenta con demasiada certeza la causa del incidente original: el mecanismo se confirmó, pero el fallo intermitente no se reprodujo; **R26-02**, el cuerpo de la PR dice que AC10 estaba pendiente porque se escribió antes de la CI; AC10 se cumplió con la run 47650047354 sobre el head exacto.

**Pull Request 28**

**#28 — `feat(profile): profile API with availability and time zone (DEV-005)`** (https://github.com/GeraGalindo/AI4Devs-finalproject/pull/28)

- **Rama:** `feature/dev-005-profile-api` → `main`, desde la base `7530b37` (`7530b37ac356d5c3fd0bfe142e18baf36b9049fb`). Un commit (`00d953c`, `00d953c9c64cd80e0b4f38c807e42fa3ee806b02`). Creada el 2026-12-13 a las 11:09:30 UTC y fusionada ese mismo día a las 11:26:36 UTC, con *merge commit* (`605a996`, `605a9962dcfaaabe4dddbf923341ca0fa269a4b1`) y `--match-head-commit 00d953c`. Sus padres son `7530b37` y `00d953c`, y su árbol es idéntico al de `00d953c` (`d07dbc0`). La rama de origen se conserva (D9).
- **Propósito:** DEV-005, la API de perfil (`GET` y `PATCH /api/profile`, HU-06 y HU-07) con las decisiones D1-A a D4-A, y piloto del arnés (HA8). Prompts 47–49.
- **Tamaño:** 17 archivos (módulo `profile`, validación de zonas compartida, conexión en `app.ts` y `server.ts`, pruebas unitarias y de integración, `readme.md`, `prompts.md` y `docs/entrega-3-baseline.md`), +1236 y −29 líneas.
- **Pruebas locales** (Prompts 47 y 48, Node 24.22.3): backend 297/297, frontend 337/337, salvaguardas 12/12 e integración 169/169; *lint*, tipos y *build* sin errores; concurrencia estable en 5 ejecuciones y mutaciones temporales detectadas (2.6).
- **GitHub Actions:**

| Ejecución | Evento | Resultado |
|-----------|--------|-----------|
| [49102159860](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49102159860) | `pull_request` (`00d953c`), intento 1 | Node v24.22.3 y PostgreSQL 17.12. Backend 297/297, frontend 337/337, salvaguardas 12/12, integración 169/169 y Playwright 13/13: **828/828**. Auditoría: 1 baja (SEC-002). Contrato de zonas en verde y diagnóstico solo informativo. En verde, sin reintentos |
| [49103774995](https://github.com/GeraGalindo/AI4Devs-finalproject/actions/runs/49103774995) | `push` a `main` tras el merge `605a996`, intento 1 | **815/815 ejecutadas**; Playwright omitido por diseño. Migraciones sin deriva y salvaguardas de bases en verde. En verde, sin reintentos |

- **Revisión humana:** ChatGPT inspeccionó el diff de producción y las pruebas de integración y concurrencia, y después consultó los metadatos de la PR, de los commits y de las dos runs. No ejecutó las pruebas y **no es una *review* formal de GitHub**. Los padres y el árbol del merge se verificaron en GitHub y en local en los Prompts 49 y 50. El Product Owner aceptó D5 y D6 como limitaciones y autorizó el merge limitado al head revisado. GitHub no registra revisiones ni comentarios.
