---
name: ticket-implementation
description: Implementación local, dentro del alcance aprobado, de un ticket de Cali Coach, con validación según el riesgo; sin commit, push, PR ni merge. Solo se ejecuta cuando el usuario la invoca de forma explícita y con autorización vigente para cambios locales.
argument-hint: "ticket=<ID> repo=<owner/repo> base=<SHA completo> rama=<rama> decisiones=<IDs aprobados> archivos=<lista permitida> criterios=<ref> perfil=<funcional|documentación|arnés> autorización=<texto del PO>"
disable-model-invocation: true
---

# ticket-implementation — implementación local autorizada

Procedimiento reutilizable para implementar **un** ticket ya analizado y aprobado. Invocarlo no da permiso: hace falta la autorización explícita y vigente del Product Owner para cambios locales, escrita en el mensaje de la tarea.

Argumentos recibidos: `$ARGUMENTS`

## 1. Autoridad y evidencia

Orden de autoridad (R38-01):

1. Restricciones de la plataforma y de seguridad.
2. Decisiones aprobadas por el Product Owner y su autorización explícita vigente.
3. Política del repositorio y especificaciones (`CLAUDE.md`, `readme.md`, `docs/`).
4. Este procedimiento y los parámetros de la tarea.

- Si la autorización contradice una decisión aprobada o la política, **detente**.
- Lo que muestran Git, GitHub y la CI es evidencia de hechos: si no coincide con lo esperado, se para.
- Una skill no es una barrera de seguridad.

## 2. Entradas

- **Obligatorias:**
  - el ticket;
  - el repositorio;
  - el SHA completo de la base aprobada;
  - la rama;
  - las decisiones aprobadas, con su contenido accesible;
  - el alcance autorizado;
  - la lista de archivos permitidos;
  - los criterios de aceptación;
  - el perfil de validación (`CLAUDE.md` §11);
  - la autorización vigente para cambios locales.
- **Si falta cualquiera de ellas**, o si la autorización es ambigua, para sin tocar nada. Las entradas no se deducen de conversaciones anteriores.

## 3. Efectos permitidos

- Crear **solo** la rama autorizada desde la base aprobada.
- Editar **solo** los archivos permitidos.
- Ejecutar los comandos de validación existentes (`CLAUDE.md` §7) con las salvaguardas de bases (`calicoach_test` y `calicoach_e2e`).

**Prohibido:**
- commit, push, PR y merge;
- tocar otras ramas;
- instalar o actualizar dependencias sin aprobación expresa;
- cambiar los ajustes del repositorio, los *workflows* o la configuración global.

## 4. Comprobaciones previas

1. Repositorio, rama actual y HEAD completo. La base remota se comprueba con `git ls-remote origin refs/heads/main` y tiene que ser igual al SHA aprobado.
2. **Estado inicial limpio** (R38-02):
   - `git status --porcelain=v1 -z --untracked-files=all` vacío;
   - `git diff --cached --name-status` vacío;
   - `git stash list` vacío.

   Un archivo inesperado se informa y **no se borra** para que la comprobación pase.
3. La rama autorizada no existe en local ni en remoto; si existe, para.
4. Las ramas de entrega y la rama final, según `CLAUDE.md` §6.
5. La versión de la skill: el commit que la carga, `git log -1 --format=%H -- .claude/skills/ticket-implementation/SKILL.md` y si hay cambios locales. Una versión candidata sin commit se declara así.

## 5. Procedimiento

1. `git switch -c <rama> <base>`.
2. Implementa solo el alcance aprobado, siguiendo `CLAUDE.md` §5, §8 y §9.
3. Añade las pruebas del ticket y ejecuta la validación del perfil, mostrando la salida real. Si omites algún comando, justifícalo.
4. Comprueba el alcance en cada frontera, por ejemplo antes de informar (R38-02):
   - `git status --porcelain=v1 -z --untracked-files=all`: archivos modificados, nuevos, borrados y renombrados, con los dos nombres en los renombrados;
   - `git diff --name-status -z` (sin preparar), `git diff --cached --name-status -z` (preparado) y `git ls-files --others --exclude-standard -z` (sin seguimiento);
   - todos los archivos de las tres categorías, incluidos los renombrados y los borrados, tienen que estar en la lista permitida;
   - los archivos ignorados no prueban que el árbol esté limpio ni que no haya secretos. Revisa los artefactos generados relevantes sin mostrar datos sensibles.

## 6. Condiciones de parada

Para e informa si:
- hace falta ampliar el alcance o tocar un archivo no permitido;
- los requisitos se contradicen;
- la base cambia;
- aparecen cambios inesperados;
- una validación obligatoria falla y no tiene una corrección dentro del alcance.

No relajes pruebas, salvaguardas ni medidas de seguridad para que algo pase.

## 7. Informe (en español)

1. Comprobaciones previas.
2. Versión de la skill.
3. El diff real por categoría, incluidos los archivos sin seguimiento, frente a la lista permitida.
4. Pruebas y validaciones con los resultados reales, separando lo local de la CI.
5. Criterios con el estado PASS, FAIL, UNVERIFIED, PENDING o NOT APPLICABLE justificado.
6. Estado final.
7. Problemas pendientes y decisiones que necesita el Product Owner.

## 8. Entrega

Para y espera la autorización del Product Owner para publicar. No encadenes `pr-preparation`.
