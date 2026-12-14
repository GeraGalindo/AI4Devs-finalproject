# syntax=docker/dockerfile:1
#
# Imagen del preview privado de Cali Coach (CHORE-PREVIEW-001; D-26). Multi-stage:
# - build:   npm ci desde el lockfile, prisma generate y build de backend y frontend;
# - migrate: herramientas de Prisma para `prisma migrate deploy`, que se ejecuta aparte y a mano
#            (nunca al arrancar la API);
# - runtime: solo dependencias de producción del backend, los artefactos compilados con la
#            estructura del monorepo (backend/dist sirve frontend/dist) y usuario sin privilegios.
# No recibe secretos: DATABASE_URL, JWT_SECRET y APP_ORIGIN llegan en tiempo de ejecución.

# Node 24.22.3 (.nvmrc), Debian bookworm slim (glibc: binario precompilado de argon2), fijado por digest.
ARG NODE_IMAGE=node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530

FROM ${NODE_IMAGE} AS build
WORKDIR /app
ENV CI=true
COPY package.json package-lock.json .npmrc ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY e2e/package.json e2e/
COPY backend/prisma backend/prisma
COPY backend/prisma.config.ts backend/
# `prisma generate` (postinstall) deduce de los tsconfig la extensión de las importaciones del
# cliente generado (.js con NodeNext). Sin ellos generaría `.ts` y node no arrancaría.
COPY tsconfig.base.json ./
COPY backend/tsconfig.json backend/tsconfig.build.json backend/
# Instala también las devDependencies (TypeScript, Vite, Prisma CLI) y ejecuta `prisma generate`.
RUN npm ci --no-audit --no-fund
# `tsc -b` del frontend también comprueba los tipos de las pruebas, que importan estos casos.
COPY test-fixtures test-fixtures
COPY backend backend
COPY frontend frontend
# NODE_ENV=production en el build de Vite (bundle de producción); no afecta al runtime.
RUN NODE_ENV=production npm run build

# Herramientas de migración: Prisma CLI con el esquema y las migraciones versionadas.
FROM build AS migrate
WORKDIR /app/backend
USER node
CMD ["npx", "--no-install", "prisma", "migrate", "deploy"]

# Dependencias de producción del backend, sin scripts (el cliente de Prisma ya está compilado en
# backend/dist/generated). argon2 trae su binario precompilado (prebuilds/linux-x64).
FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY e2e/package.json e2e/
RUN npm ci --omit=dev --workspace backend --include-workspace-root=false --ignore-scripts --no-audit --no-fund

FROM ${NODE_IMAGE} AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000
COPY --from=prod-deps --chown=root:root /app/node_modules ./node_modules
# El lockfile anida algunas versiones en el workspace (p. ej. cookie 2.x frente a la 0.7 de Express).
COPY --from=prod-deps --chown=root:root /app/backend/node_modules ./backend/node_modules
COPY --from=prod-deps --chown=root:root /app/package.json ./package.json
COPY --from=build --chown=root:root /app/backend/package.json ./backend/package.json
COPY --from=build --chown=root:root /app/backend/dist ./backend/dist
COPY --from=build --chown=root:root /app/frontend/dist ./frontend/dist
# Los archivos son de root y de solo lectura para el proceso; la API corre como `node`.
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then((r)=>process.exit(r.status===200?0:1),()=>process.exit(1))"]
CMD ["node", "backend/dist/server.js"]
