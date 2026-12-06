---
name: controlled-merge
description: Merge controlado de una PR revisada de Cali Coach, fijado al head exacto y solo con autorización explícita del Product Owner ligada al repositorio, la PR, la base y el head; después verifica la CI de main y, si se autoriza, sincroniza main en local por fast-forward. Solo se ejecuta cuando el usuario la invoca de forma explícita.
argument-hint: "repo=<owner/repo> pr=<número> base=<SHA completo> head=<SHA completo> archivos=<alcance revisado> revision=<evidencia ligada al head> autorización=<texto del PO> ci=<política esperada> criterios=<ref> excepciones=<aceptadas> sincronizar=<sí|no>"
disable-model-invocation: true
---

# controlled-merge — merge fijado al head y verificación posterior

Procedimiento reutilizable para fusionar **una** PR ya revisada. Invocarlo no da permiso: hace falta la autorización explícita y vigente del Product Owner, escrita en el mensaje de la tarea y ligada al repositorio, a la PR y a los SHA completos de base y head.

Argumentos recibidos: `$ARGUMENTS`

## 1. Autoridad y evidencia

Orden de autoridad (R38-01):

1. Restricciones de la plataforma y de seguridad.
2. Decisiones aprobadas por el Product Owner y su autorización explícita vigente.
3. Política del repositorio y especificaciones.
4. Este procedimiento y los parámetros de la tarea.

- Si la autorización contradice una decisión o la política, para.
- Lo que muestran Git, GitHub y la CI es evidencia de hechos.
- Esta skill no es una barrera de seguridad, y el repositorio puede no tener protección de rama: no afirmes que existe si no la has observado.

## 2. Entradas

**Obligatorias:**
- el repositorio y el número de la PR;
- los SHA completos de base y head aprobados;
- el alcance de archivos revisado;
- la evidencia de la revisión independiente, ligada a ese head;
- la autorización vigente de merge del PO, ligada al repositorio, la PR, el head y la base;
- la política de CI esperada (qué jobs corren y cuáles se omiten por diseño);
- los criterios de aceptación;
- las excepciones aceptadas;
- la elección explícita de sincronizar o no `main` en local.

Si falta alguna entrada o es ambigua, por ejemplo un SHA abreviado o una autorización que no nombra el head, **para sin fusionar**. Las entradas no se deducen de conversaciones anteriores.

## 3. Efectos permitidos

- **Un** merge con *merge commit*, fijado al head:

  ```bash
  gh pr merge <PR> --repo <repo> --merge --match-head-commit <head completo>
  ```
- Si se ha autorizado, `git fetch --no-prune origin` y el *fast-forward* de `main` en local.

**Prohibido:**
- `--admin`, `--auto`, `--squash`, `--rebase`, `--delete-branch` y `--force`;
- reescribir el historial;
- fusionar otra PR o con otro head;
- cambiar los ajustes;
- revertir sin aprobación;
- empezar el siguiente ticket.

## 4. Comprobaciones previas (justo antes del merge)

1. La PR está `OPEN`, no es borrador y se puede fusionar (`gh pr view <PR> --json state,isDraft,mergeable,mergeStateStatus,headRefOid,baseRefName,commits,files,additions,deletions`). La base de la API (`gh api repos/<repo>/pulls/<PR> --jq .base.sha`) y la `main` remota (`git ls-remote origin refs/heads/main`) coinciden con la base aprobada.
2. El head remoto es igual al head aprobado; los archivos y el diff son iguales al alcance revisado.
3. La revisión independiente corresponde a ese head exacto.
4. **CI obligatoria en verde sobre el head exacto:** `gh run list --commit <head>`. Comprueba los jobs, los omitidos que espera la política y los logs. Que esté pendiente, falle o no esté disponible bloquea el merge.
5. Las ramas de entrega y la rama final, según `CLAUDE.md` §6. Tampoco puede haber cambios locales inesperados (`git status --porcelain=v1 --untracked-files=all` y `git stash list`).
6. Los ajustes permiten *merge commit* y no borran la rama de origen (`gh api repos/<repo> --jq '{allow_merge_commit,delete_branch_on_merge}'`). `gh pr merge --help` tiene que admitir `--match-head-commit`.
7. La versión de la skill: el commit que la carga, `git log -1 --format=%H -- .claude/skills/controlled-merge/SKILL.md` y si hay cambios locales.

Vuelve a comprobar los puntos 1, 2 y 4 **inmediatamente** antes de ejecutar el merge.

## 5. Procedimiento

1. Ejecuta el merge de §3.
   - `--match-head-commit` fija el head, pero **no fija la base de forma atómica**: queda una carrera residual que se resuelve verificando después.
2. **Si el resultado es ambiguo** (error, tiempo agotado o salida inesperada), consulta el estado remoto (`gh pr view <PR> --json state,mergeCommit`) antes de cualquier otra acción. **Nunca repitas el comando a ciegas.**
3. **Verificación del merge:**
   - el SHA real del merge y su fecha;
   - padres = base aprobada + head aprobado (`git log -1 --format=%P <merge>`);
   - árbol del merge = árbol del head (`git rev-parse <merge>^{tree}` y `<head>^{tree}`);
   - diff neto respecto a la base = el alcance revisado;
   - sin commits ajenos (`git rev-list <base>..<merge>`);
   - la rama de origen se conserva.
4. **CI de `main` sobre el SHA exacto del merge:**
   - el run del `push`, con su evento, rama, SHA, conclusión y jobs;
   - los recuentos reales de pruebas;
   - las omisiones intencionadas que marca la política;
   - *runtime*, auditoría, contrato de zonas (bloqueante) frente al diagnóstico (informativo) y salvaguardas.

   No uses totales históricos como valores esperados.
5. **Si la CI de `main` falla o sigue pendiente**, no declares el cierre ni reviertas nada sin aprobación: informa y para.
6. **Solo si la sincronización está autorizada y la CI ha pasado:**
   - árbol limpio;
   - `git fetch --no-prune origin`;
   - `origin/main` es igual al SHA verificado;
   - `git merge-base --is-ancestor main origin/main`;
   - `git switch main`;
   - `git merge --ff-only origin/main`.

   Después comprueba el estado limpio, las ramas protegidas y la rama de origen.

## 6. Condiciones de parada

Para e informa si:
- falta la autorización o es ambigua;
- han cambiado la base o el head;
- hay archivos inesperados o la revisión no coincide;
- la CI falla, sigue pendiente, no está disponible o no corresponde al head;
- el resultado del merge es ambiguo;
- la CI de `main` falla;
- `main` ha avanzado de forma inesperada.

## 7. Informe (en español)

1. Comprobaciones previas (esperado frente a real).
2. Versión de la skill.
3. El comando de merge, el SHA real, la fecha, los padres, el árbol y el diff.
4. La CI de `main`: run, SHA, jobs, recuentos y omisiones.
5. La sincronización, con el estado antes y después.
6. Criterios con el estado PASS, FAIL, UNVERIFIED o PENDING.
7. Estado final.
8. Limitaciones y decisiones pendientes.

## 8. Entrega

Para. No empieces el siguiente ticket: espera a la verificación independiente del cierre y a la autorización del Product Owner.
