# Preview privado de Cali Coach (CHORE-PREVIEW-001)

Empaquetado para un *preview* privado con datos ficticios en un único host (D-25 a D-43). Este directorio **no despliega nada por sí mismo**: cada arranque persistente, la publicación con Tailscale Serve (D-28) y la de Cloudflare (D-29) necesitan su propia autorización.

## Piezas

| Pieza | Qué es |
|---|---|
| `Dockerfile` (raíz) | Imagen *multi-stage* con Node 24.22.3 fijado por *digest*. Etapas: `build` (`npm ci` desde el *lockfile*, `prisma generate` y *build* de backend y frontend), `migrate` (Prisma CLI para `migrate deploy`) y `runtime` (dependencias de producción del backend, `backend/dist` y `frontend/dist`, usuario `node`) |
| `.dockerignore` (raíz) | Excluye en cualquier carpeta `.git`, `.env*`, claves y certificados, `node_modules`, `dist`, volcados, `backups`, logs e informes, y además `deploy/` |
| `compose.yml` | `db` (PostgreSQL 17, sin puertos, solo en la red interna `db`), `api` (Express con la SPA y `/api` en el mismo origen, `NODE_ENV=production`, publicada solo en `127.0.0.1`) y `migrate` (tarea puntual del perfil `tools`). Exige los secretos y las imágenes (`:?`) |
| `.env.example` | Plantilla con los secretos y las imágenes **vacíos**: tal cual no arranca |

**Redes:**
- `db` es `internal: true`: sin salida a Internet y sin acceso desde fuera. Solo están `db`, `api` y `migrate`.
- `app` lleva la API publicada en loopback. Una futura red de `cloudflared` se conectaría a `app`, nunca a `db`.

## Convenciones de los bloques

- Cada bloque empieza con un identificador (`# [secrets]`, `# [init]`…) y se ejecuta tal cual en `bash`, desde una shell **sin `set -x`**, para que los secretos no aparezcan en la traza.
- Los bloques que pueden abortar van en un *subshell* `( set -eu; … )`: un fallo detiene el bloque sin cerrar tu terminal, y el bloque siguiente **no** se ejecuta si lo encadenas con `&&`.
- Compose se ejecuta con `env -i`, para que una variable exportada en la shell no tape un valor vacío del archivo.
- Con Docker instalado como snap, los directorios tienen que estar bajo `HOME` y no ser ocultos, porque `/tmp` no es visible.

```sh
# [vars] Variables de la sesión (sin secretos). Ajusta REPO_DIR y ORIGIN.
REPO=GeraGalindo/AI4Devs-finalproject
REPO_DIR="$HOME/<ruta del clon del repositorio>"
PROJECT=calicoach-preview
SECRETS="$HOME/cali-coach-preview-secrets"
BACKUPS="$HOME/cali-coach-preview-backups"
ENVF="$SECRETS/preview.env"
ORIGIN='https://<hostname definitivo>'
P="env -i PATH=$PATH HOME=$HOME docker compose -p $PROJECT -f $REPO_DIR/deploy/preview/compose.yml --env-file $ENVF"
```

## Secretos (D-38, D-42)

El bloque genera **todos** los secretos, independientes y de alta entropía, en un archivo `0600` dentro de un directorio `0700`, fuera del repositorio y del contexto de Docker.
- **No sobrescribe:** si el directorio ya existe, falla.
- **Contraseñas:** las de PostgreSQL son hexadecimales (64 caracteres), así que no necesitan codificarse en la URL ni escaparse en SQL. Si alguna vez se usa otro alfabeto, hay que codificarla con *percent-encoding* en `DATABASE_URL`.
- **Exposición:** los valores no pasan por la línea de comandos de ningún proceso: se asignan a variables de la shell y se escriben con un *here-document*.

```sh
# [secrets]
( set -eu
  umask 077
  case "$ORIGIN" in *'<'*|*'>'*|*/) echo "ORIGIN sin rellenar o con barra final" >&2; exit 1 ;; https://?*) ;; *) echo "ORIGIN tiene que ser https" >&2; exit 1 ;; esac
  mkdir -m 0700 "$SECRETS"
  ADMIN_PW=$(openssl rand -hex 32)
  APP_PW=$(openssl rand -hex 32)
  JWT=$(openssl rand -base64 48 | tr -d '\n')
  cat > "$ENVF" <<EOF
COMPOSE_PROJECT_NAME=$PROJECT
PREVIEW_API_IMAGE=
PREVIEW_MIGRATE_IMAGE=
PREVIEW_HTTP_PORT=38080
APP_ORIGIN=$ORIGIN
POSTGRES_ADMIN_USER=calicoach_preview_admin
POSTGRES_ADMIN_PASSWORD=$ADMIN_PW
APP_DB_PASSWORD=$APP_PW
DATABASE_URL=postgresql://calicoach_preview:$APP_PW@db:5432/calicoach_preview
JWT_SECRET=$JWT
EOF
  chmod 0600 "$ENVF"
)
```

**Límites:**
- `config.ts` rechaza los valores vacíos, cortos, poco variados o de ejemplo conocidos, pero **no** reconoce un valor ya publicado. Por eso los secretos se generan siempre con este bloque y nunca se copian de otro sitio.
- El entorno de un contenedor y los archivos `0600` los pueden leer root y quien administre Docker en el host (`docker inspect`, `docker exec`). No es un almacén de secretos fuerte.

## Release: imágenes asociadas a un SHA (D-30, D-40)

El *release* se construye **solo** desde un SHA completo de `main` con la CI del `push` en verde, en un *checkout* nuevo y desacoplado (`git worktree --detach`), nunca desde el árbol de desarrollo. La etiqueta `org.opencontainers.image.revision` registra el SHA en las dos imágenes. El ID local de una imagen **no** es un *digest* de registro, y el *build* no es reproducible bit a bit.

```sh
# [release-verify] Solo lecturas en GitHub. SHA = el SHA completo del release.
SHA='<sha completo de 40 caracteres>'
( set -eu
  printf '%s' "$SHA" | grep -Eqx '[0-9a-f]{40}' || { echo "SHA no válido: hacen falta 40 caracteres hex" >&2; exit 1; }
  [ "$(gh api "repos/$REPO/commits/$SHA" --jq .sha 2>/dev/null)" = "$SHA" ] || { echo "El SHA no existe en $REPO" >&2; exit 1; }
  case "$(gh api "repos/$REPO/compare/$SHA...main" --jq .status)" in identical|ahead) ;; *) echo "El SHA no está en main" >&2; exit 1 ;; esac
  ok=$(gh run list --repo "$REPO" --commit "$SHA" --event push --branch main --json conclusion --jq '[.[] | select(.conclusion == "success")] | length')
  bad=$(gh run list --repo "$REPO" --commit "$SHA" --event push --branch main --json conclusion --jq '[.[] | select(.conclusion != "success")] | length')
  [ "$ok" -ge 1 ] && [ "$bad" -eq 0 ] || { echo "La CI del push a main sobre el SHA no está en verde" >&2; exit 1; }
  echo "SHA verificado: $SHA"
)
```

```sh
# [release-checkout] Checkout nuevo del SHA (necesita el commit en el clon: git -C "$REPO_DIR" fetch origin main).
git -C "$REPO_DIR" cat-file -e "$SHA^{commit}" && WT=$(mktemp -d "$HOME/cali-coach-release-XXXXXX") && git -C "$REPO_DIR" worktree add --detach "$WT" "$SHA"
```

```sh
# [release-build] Aborta, sin construir, si el checkout no es exactamente el SHA o no está limpio.
( set -eu
  [ -n "${WT:-}" ] && [ -d "$WT" ] || { echo "Falta el checkout (WT)" >&2; exit 1; }
  [ "$(git -C "$WT" rev-parse HEAD)" = "$SHA" ] || { echo "El checkout no está en el SHA" >&2; exit 1; }
  [ -z "$(git -C "$WT" status --porcelain=v1 --untracked-files=all --ignored)" ] || { echo "Checkout con cambios o archivos sin seguimiento o ignorados" >&2; exit 1; }
  docker build --target runtime --label "org.opencontainers.image.revision=$SHA" -t "cali-coach-preview:$SHA" "$WT"
  docker build --target migrate --label "org.opencontainers.image.revision=$SHA" -t "cali-coach-preview-migrate:$SHA" "$WT"
  for i in "cali-coach-preview:$SHA" "cali-coach-preview-migrate:$SHA"; do
    [ "$(docker image inspect "$i" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}')" = "$SHA" ] || { echo "Revisión incorrecta en $i" >&2; exit 1; }
  done
  umask 077
  { date -u +%Y-%m-%dT%H:%M:%SZ; echo "sha=$SHA"
    for i in "cali-coach-preview:$SHA" "cali-coach-preview-migrate:$SHA"; do docker image inspect "$i" --format "$i id={{.Id}}"; done
    grep -m1 '^ARG NODE_IMAGE=' "$WT/Dockerfile"; grep -m1 'image: postgres' "$WT/deploy/preview/compose.yml"
  } >> "$SECRETS/releases.log"
  echo "Release construido y registrado en releases.log"
)
```

```sh
# [release-cleanup] Borra el checkout temporal (las imágenes se conservan).
git -C "$REPO_DIR" worktree remove "$WT" && unset WT
```

```sh
# [release-use] Apunta el entorno a las imágenes del SHA, solo si existen con esa revisión.
( set -eu
  for i in "cali-coach-preview:$SHA" "cali-coach-preview-migrate:$SHA"; do
    [ "$(docker image inspect "$i" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}')" = "$SHA" ] || { echo "Falta $i" >&2; exit 1; }
  done
  sed -i -e "s|^PREVIEW_API_IMAGE=.*|PREVIEW_API_IMAGE=cali-coach-preview:$SHA|" -e "s|^PREVIEW_MIGRATE_IMAGE=.*|PREVIEW_MIGRATE_IMAGE=cali-coach-preview-migrate:$SHA|" "$ENVF"
)
```

## Inicialización desde un volumen vacío (D-27, D-42, D-43)

`POSTGRES_USER` es el superusuario de inicialización y **no** se usa en la aplicación. El bloque `[init]` crea o verifica el rol `calicoach_preview` y su base, y se puede **volver a ejecutar** sin peligro:

| Estado encontrado | Qué hace |
|---|---|
| No hay rol ni base | Crea el rol, sin superusuario, `CREATEDB`, `CREATEROLE`, replicación ni `BYPASSRLS`, y le pone la contraseña en **una sola transacción**. Después crea la base y revoca `PUBLIC` |
| Hay rol pero no base (fallo entre los dos pasos) | **No** cambia la contraseña del rol. Comprueba sus atributos, crea la base y revoca `PUBLIC` |
| Hay rol y base | No recrea ni borra nada. Comprueba atributos, propietario y permisos, y vuelve a aplicar el `REVOKE` |
| Base sin rol, rol con atributos distintos o base de otro propietario | **Se detiene** sin tocar nada: revisa el catálogo a mano |
| `PUBLIC` conserva `CONNECT` incluso después del `REVOKE` | **Se detiene** |

La contraseña llega a `psql` por la **entrada estándar**, dentro del SQL; no aparece en la línea de comandos del host ni del contenedor. `ALTER ROLE` no queda en el log porque `log_statement` es `none` por defecto; si fallara la transacción, `ON_ERROR_STOP` corta antes de enviar la contraseña. Que el rol autentica con `DATABASE_URL` lo confirma después `migrate status`. Si falla, **no** se cambia la contraseña automáticamente: hay que investigarlo.

```sh
# [db-up]
$P up -d --wait db
```

```sh
# [init]
( set -eu
  ADMIN=$(sed -n 's/^POSTGRES_ADMIN_USER=//p' "$ENVF")
  APP_PW=$(sed -n 's/^APP_DB_PASSWORD=//p' "$ENVF")
  printf '%s' "$APP_PW" | grep -Eqx '[0-9a-f]{64}' || { echo "APP_DB_PASSWORD tiene que ser hex de 64 caracteres" >&2; exit 1; }
  [ "$(sed -n 's/^DATABASE_URL=//p' "$ENVF")" = "postgresql://calicoach_preview:$APP_PW@db:5432/calicoach_preview" ] || { echo "DATABASE_URL no coincide con APP_DB_PASSWORD" >&2; exit 1; }
  SQL="$P exec -T db psql -X -v ON_ERROR_STOP=1 -q -At -U $ADMIN -d postgres"
  state=$($SQL -c "select concat((select count(*) from pg_roles where rolname = 'calicoach_preview'), ' ', (select count(*) from pg_database where datname = 'calicoach_preview'))")
  case "$state" in
    '0 0') printf "BEGIN;\nCREATE ROLE calicoach_preview LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;\nALTER ROLE calicoach_preview PASSWORD '%s';\nCOMMIT;\n" "$APP_PW" | $SQL ;;
    '1 0'|'1 1') echo "El rol ya existe: no se cambia su contraseña" ;;
    *) echo "Estado inesperado (rol base = $state): revisa el catálogo; no se toca nada" >&2; exit 1 ;;
  esac
  attrs=$($SQL -c "select concat(rolsuper::int, rolcreatedb::int, rolcreaterole::int, rolreplication::int, rolbypassrls::int, rolcanlogin::int) from pg_roles where rolname = 'calicoach_preview'")
  [ "$attrs" = 000001 ] || { echo "Atributos inesperados del rol ($attrs): no se toca nada" >&2; exit 1; }
  [ "$state" = '1 1' ] || $SQL -c "CREATE DATABASE calicoach_preview OWNER calicoach_preview"
  owner=$($SQL -c "select pg_get_userbyid(datdba) from pg_database where datname = 'calicoach_preview'")
  [ "$owner" = calicoach_preview ] || { echo "Propietario inesperado de la base ($owner): no se toca nada" >&2; exit 1; }
  $SQL -c "REVOKE ALL ON DATABASE calicoach_preview FROM PUBLIC"
  [ "$($SQL -c "select has_database_privilege('public', 'calicoach_preview', 'CONNECT')::int")" = 0 ] || { echo "PUBLIC conserva CONNECT" >&2; exit 1; }
  echo "Rol y base verificados"
)
```

## Migrar y arrancar

La migración se ejecuta aparte, **nunca al arrancar la API**, y siempre después de una copia de seguridad (ver más abajo) si la base ya tiene datos.

```sh
# [migrate]
( set -eu
  $P --profile tools run --rm migrate
  $P --profile tools run --rm migrate npx --no-install prisma migrate status
)
```

```sh
# [api-up]
$P up -d --wait api
```

`/api/health` responde `200` con la base disponible y `503 TEMPORARILY_UNAVAILABLE` sin ella. La imagen trae su propio `HEALTHCHECK`.

## Copias de seguridad y restauración (D-32)

**Copia:**
- `pg_dump -Fc` diario y **antes de cada migración o vuelta atrás**, en un directorio `0700` fuera del repositorio, con archivos `0600`;
- propuesta de retención: 7 diarias y 4 semanales;
- no hay tareas programadas: instalarlas necesita su propia autorización;
- una copia en el mismo disco **no protege** contra la pérdida del disco.

```sh
# [backup]
( set -eu
  umask 077
  mkdir -p -m 0700 "$BACKUPS"
  ADMIN=$(sed -n 's/^POSTGRES_ADMIN_USER=//p' "$ENVF")
  F="$BACKUPS/calicoach_preview-$(date -u +%Y%m%dT%H%M%SZ).dump"
  $P exec -T db pg_dump -U "$ADMIN" -d calicoach_preview -Fc --no-owner > "$F"
  [ -s "$F" ] || { echo "Copia vacía" >&2; exit 1; }
  echo "Copia: $F"
)
```

**Comprobar la restauración** siempre en una base **desechable distinta**, nunca sobre la de origen:

```sh
# [restore-check] DUMP = ruta de la copia que se quiere comprobar.
( set -eu
  ADMIN=$(sed -n 's/^POSTGRES_ADMIN_USER=//p' "$ENVF")
  SQL="$P exec -T db psql -X -v ON_ERROR_STOP=1 -q -At -U $ADMIN"
  $SQL -d postgres -c "CREATE DATABASE calicoach_preview_restore_check OWNER calicoach_preview"
  $P exec -T db pg_restore -U "$ADMIN" -d calicoach_preview_restore_check --no-owner --role=calicoach_preview --exit-on-error < "$DUMP"
  $SQL -d calicoach_preview_restore_check -c "select 'users=' || count(*) from users" -c "select 'migrations=' || count(*) from _prisma_migrations where finished_at is not null and rolled_back_at is null" -c "select 'checks=' || count(*) from pg_constraint where conrelid = 'users'::regclass and contype = 'c'" -c "select 'owner=' || tableowner from pg_tables where tablename = 'users'"
  $SQL -d postgres -c "DROP DATABASE calicoach_preview_restore_check"
)
```

Restaurar **sobre** la base del *preview* pierde los datos posteriores a la copia y exige la autorización expresa del Product Owner, con la pérdida evaluada. Este README no lo automatiza.

## Actualización

1. `[release-verify]`, `[release-checkout]`, `[release-build]` y `[release-cleanup]` con el SHA nuevo.
2. Anotar el SHA y las imágenes en uso (`releases.log` y `PREVIEW_*_IMAGE` en `$ENVF`).
3. `[backup]`.
4. `[release-use]` con el SHA nuevo y `[migrate]`.
5. `[api-up]` y las comprobaciones de producción (más abajo).

## Vuelta atrás y esquema (D-41)

Volver a la imagen anterior solo es seguro si el esquema actual es **el mismo** que espera esa imagen. Que coincidan los nombres de las migraciones no basta. El bloque `[rollback]` compara:
- las migraciones aplicadas en `_prisma_migrations` (nombre, *checksum* y estado);
- las migraciones de la imagen `migrate` anterior (nombre y SHA-256 de `migration.sql`, que es el *checksum* que guarda Prisma).

Permite la vuelta atrás **solo** si los dos conjuntos son idénticos y no hay ninguna migración fallida, a medias o revertida. En cualquier otro caso (una migración nueva, compatibilidad desconocida, *drift* de *checksum* o un estado inconsistente) **se detiene** y pide una decisión con evidencia de compatibilidad real.
- No revierte migraciones ni restaura copias.
- La comprobación y el cambio de imagen están en **el mismo bloque**: si la comprobación falla, el bloque termina antes de la copia y del cambio, aunque su salida se filtre o se encadene con otros comandos.
- Con `DRY_RUN=1` solo comprueba.

```sh
# [rollback] PREV_SHA = SHA del release anterior (sus imágenes tienen que existir en local). DRY_RUN=1: solo comprueba.
( set -eu
  for i in "cali-coach-preview:$PREV_SHA" "cali-coach-preview-migrate:$PREV_SHA"; do
    [ "$(docker image inspect "$i" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}')" = "$PREV_SHA" ] || { echo "Falta la imagen anterior $i" >&2; exit 1; }
  done
  ADMIN=$(sed -n 's/^POSTGRES_ADMIN_USER=//p' "$ENVF")
  SQL="$P exec -T db psql -X -v ON_ERROR_STOP=1 -q -At -U $ADMIN -d calicoach_preview"
  applied=$($SQL -c "select concat_ws(' ', migration_name, checksum, (finished_at is not null)::int, (rolled_back_at is null)::int) from _prisma_migrations order by migration_name")
  bad=$(printf '%s\n' "$applied" | awk 'NF && ($3 != 1 || $4 != 1)' | wc -l)
  [ "$bad" -eq 0 ] || { echo "Estado inconsistente en _prisma_migrations ($bad filas fallidas, a medias o revertidas): no se vuelve atrás" >&2; exit 1; }
  current=$(printf '%s\n' "$applied" | awk 'NF {print $1, $2}' | sort)
  previous=$(docker run --rm --network none --entrypoint sh "cali-coach-preview-migrate:$PREV_SHA" -c 'cd prisma/migrations && for d in */; do d=${d%/}; [ -f "$d/migration.sql" ] && printf "%s %s\n" "$d" "$(sha256sum "$d/migration.sql" | cut -d" " -f1)"; done' | sort)
  if [ "$current" != "$previous" ]; then
    echo "El esquema aplicado NO coincide con la imagen anterior: no se vuelve atrás sin decisión del Product Owner" >&2
    echo "Aplicadas (nombre checksum):" >&2; printf '%s\n' "$current" >&2
    echo "Imagen anterior (nombre sha256):" >&2; printf '%s\n' "$previous" >&2
    exit 1
  fi
  echo "Esquema idéntico al de la imagen anterior: vuelta atrás permitida"
  [ "${DRY_RUN:-0}" = 1 ] && exit 0
  umask 077
  mkdir -p -m 0700 "$BACKUPS"
  F="$BACKUPS/calicoach_preview-pre-rollback-$(date -u +%Y%m%dT%H%M%SZ).dump"
  $P exec -T db pg_dump -U "$ADMIN" -d calicoach_preview -Fc --no-owner > "$F"
  [ -s "$F" ] || { echo "Copia vacía" >&2; exit 1; }
  sed -i -e "s|^PREVIEW_API_IMAGE=.*|PREVIEW_API_IMAGE=cali-coach-preview:$PREV_SHA|" -e "s|^PREVIEW_MIGRATE_IMAGE=.*|PREVIEW_MIGRATE_IMAGE=cali-coach-preview-migrate:$PREV_SHA|" "$ENVF"
  $P up -d --wait api
  echo "API en la imagen de $PREV_SHA; copia previa en $F"
)
```

Después, repite las comprobaciones de producción y verifica los datos, por ejemplo el número de usuarios antes y después.

## Comprobaciones de producción (resumen)

Lista mínima tras cada actualización o vuelta atrás, a través del origen HTTPS definitivo y **sin excepciones TLS** (D-36):
- CSP sin `'unsafe-inline'` y HSTS presentes;
- `Set-Cookie: __Host-session` con `Secure`, `HttpOnly`, `SameSite=Lax`, `Path=/` y sin `Domain`;
- una petición mutante sin `X-CSRF-Protection` o con un `Origin` ajeno recibe `403 CSRF_REJECTED`;
- `/api/<inexistente>` devuelve JSON `404`, no HTML;
- el registro, el perfil, *Sign out* y *Sign in* funcionan;
- `ss -ltn` no muestra el puerto de PostgreSQL y la API solo aparece en `127.0.0.1`.

## Limitaciones conocidas

- **`no-new-privileges` (D-35):** no se usa. Con Docker instalado como snap, AppArmor impide entonces cualquier `exec` del contenedor ("operation not permitted"), también el de `node`. Las medidas de endurecimiento son `cap_drop: [ALL]`, `read_only` y `tmpfs` en `api` y `migrate`. `db` usa el *entrypoint* oficial, que cambia de usuario.
- **Límites de peticiones compartidos (D-31):** sin `trust proxy`, todo el tráfico que llega por un *proxy* comparte la misma IP, así que los 5 registros por hora y los 10 inicios de sesión cada 15 minutos son globales. No es apto para un uso público sin DEV-036.
- **La CI no construye Docker (D-37):** el empaquetado se valida en local antes de cada *release*.
- **Imagen de `runtime`:** incluye `prisma` y `typescript` porque el *lockfile* los marca como *peer* de `@prisma/client`. No se usan en tiempo de ejecución.
- **Sin probar:** la recuperación del host tras un reinicio y la publicación real con Tailscale Serve (HTTPS y ACL).
