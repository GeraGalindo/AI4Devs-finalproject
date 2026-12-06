---
name: controlled-merge
description: Merge controlado de una PR revisada de Cali Coach, fijado al head exacto y solo con autorización explícita del Product Owner ligada al repositorio, la PR, la base y el head; verifica el merge real en GitHub antes de usar objetos locales, comprueba la CI de main y, solo si se autoriza, sincroniza main en local por fast-forward. Solo se ejecuta cuando el usuario la invoca de forma explícita.
argument-hint: "repo=<owner/repo> pr=<número> rama=<rama de la PR> base=<SHA completo> head=<SHA completo> archivos=<alcance revisado> revision=<evidencia ligada al head> autorización=<texto del PO> ci=<política esperada> criterios=<ref> excepciones=<aceptadas> sincronizar=<sí|no>"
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
- el repositorio (`owner/repo`) y el número de la PR;
- la rama de la PR, que tiene que estar en el mismo repositorio;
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

- **Un** merge con *merge commit*, fijado al head y limitado al repositorio verificado:

  ```bash
  gh pr merge <PR> --repo <owner/repo> --merge --match-head-commit <head completo>
  ```
- Solo si `sincronizar=sí` y la CI de `main` ha pasado, `git fetch --no-prune origin` y el *fast-forward* de `main` en local.

**Prohibido:**
- `--admin`, `--auto`, `--squash`, `--rebase`, `--delete-branch` y `--force`;
- reescribir el historial;
- fusionar otra PR o con otro head;
- cambiar los ajustes;
- revertir sin aprobación;
- un segundo merge para «arreglar» una discrepancia;
- empezar el siguiente ticket.

**Todas las consultas y mutaciones de GitHub** llevan `--repo <owner/repo>` o la ruta `repos/<owner/repo>/…` del repositorio verificado.

## 4. Comprobaciones previas

1. **Identidad del repositorio** (R25-03). Ningún dato de identidad puede ser ambiguo ni contradictorio; si lo es, **para sin mutar nada**.
   - **Raíz local:** `git rev-parse --show-toplevel`.
   - **Origen:** `git remote get-url origin` (*fetch*) y `git remote get-url --push origin` (*push*).
   - **Normalización:** las formas legítimas se reducen a `owner/repo`:
     - `git@github.com:owner/repo(.git)`;
     - `ssh://git@github.com/owner/repo(.git)`;
     - `https://github.com/owner/repo(.git)`.

     Si la URL lleva usuario o *token*, no lo muestres.
   - **Comparación:** las dos URLs tienen que coincidir con el `repo` recibido. Cualquier otro host, otro propietario, un destino de *push* distinto, varios remotos equivalentes o una URL que no se pueda normalizar son motivo de parada.
   - **La PR:** `gh api repos/<owner/repo>/pulls/<PR> --jq '{base: .base.repo.full_name, head: .head.repo.full_name, ref: .head.ref}'`. Tiene que dar `base` = `head` = `repo` (no puede venir de un *fork*) y `ref` = la rama recibida.
2. **Estado de la PR:**
   - `gh pr view <PR> --repo <owner/repo> --json state,isDraft,mergeable,mergeStateStatus,headRefOid,baseRefName,commits,files,additions,deletions`: tiene que estar `OPEN`, no ser borrador y poder fusionarse;
   - la base de la API (`.base.sha`) y la `main` remota (`git ls-remote origin refs/heads/main`) coinciden con la base aprobada.
3. El head remoto es igual al head aprobado; los archivos y el diff son iguales al alcance revisado.
4. La revisión independiente corresponde a ese head exacto.
5. **CI obligatoria en verde sobre el head exacto:** `gh run list --repo <owner/repo> --commit <head>`. Comprueba los jobs, los omitidos que espera la política y los logs. Que esté pendiente, falle o no esté disponible bloquea el merge.
6. Las ramas de entrega y la rama final, según `CLAUDE.md` §6. Tampoco puede haber cambios locales inesperados (`git status --porcelain=v1 --untracked-files=all` y `git stash list`).
7. Los ajustes permiten *merge commit* y no borran la rama de origen (`gh api repos/<owner/repo> --jq '{allow_merge_commit,delete_branch_on_merge}'`). `gh pr merge --help` tiene que admitir `--match-head-commit`.
8. La versión de la skill: el commit que la carga, `git log -1 --format=%H -- .claude/skills/controlled-merge/SKILL.md` y si hay cambios locales.

**Inmediatamente antes del merge**, vuelve a comprobar la identidad (1), la base y el head (2 y 3) y la CI (5).

## 5. Procedimiento

1. **Merge.** Ejecuta el comando de §3.
   - `--match-head-commit` fija el head, pero **no fija la base de forma atómica**: queda una carrera residual que se resuelve verificando después.
2. **Si el resultado es ambiguo** (error, tiempo agotado o salida inesperada), consulta el estado remoto (`gh pr view <PR> --repo <owner/repo> --json state,mergeCommit,mergedAt`) antes de cualquier otra acción. **Nunca repitas el comando a ciegas.**
3. **Verificación remota del merge** (R25-02). Se hace primero en GitHub, sin `fetch` y sin suponer que el objeto del merge existe en local:
   - **El merge real:** `gh pr view <PR> --repo <owner/repo> --json state,mergedAt,mergeCommit` tiene que dar `MERGED`, con el SHA y la fecha. No lo confundas con el *merge commit* de prueba que GitHub calcula antes del merge.
   - **Padres, en orden** (base aprobada y head aprobado) y **árbol:** `gh api repos/<owner/repo>/commits/<merge> --jq '{sha, parents: [.parents[].sha], tree: .commit.tree.sha}'`.
   - **Árbol del head aprobado:** `gh api repos/<owner/repo>/commits/<head> --jq .commit.tree.sha`. Tiene que ser igual al del merge.
   - **Diff neto y commits:** `gh api --paginate repos/<owner/repo>/compare/<base>...<merge>`.
     - Los archivos tienen que ser el alcance revisado.
     - Los commits tienen que ser exactamente los de la PR más el merge, sin ningún commit ajeno.
     - Si la respuesta puede estar incompleta, completa la evidencia (`gh api --paginate repos/<owner/repo>/pulls/<PR>/commits` y `…/pulls/<PR>/files`).
   - **`main` remota:** `git ls-remote origin refs/heads/main` tiene que dar el SHA del merge.
   - **Rama de origen conservada:** `gh api repos/<owner/repo>/branches/<rama> --jq .commit.sha` tiene que dar el head aprobado.

   Si falta evidencia esencial o no es coherente, **para**: no declares el cierre, no hagas `fetch`, no sincronices y no reviertas. Una discrepancia posterior al merge se informa; nunca provoca otro merge.
4. **CI de `main` sobre el SHA exacto del merge:**
   - `gh run list --repo <owner/repo> --commit <merge>`: el run del `push`, con su evento, rama, SHA, conclusión y jobs;
   - los recuentos reales de pruebas;
   - las omisiones intencionadas que marca la política;
   - *runtime*, auditoría, contrato de zonas (bloqueante) frente al diagnóstico (informativo) y salvaguardas.

   No uses totales históricos como valores esperados. Si la CI falla o sigue pendiente, no declares el cierre ni reviertas nada sin aprobación: informa y para.
5. **Sincronización:**
   - **Si `sincronizar=no`:** termina con la verificación remota, sin `fetch` y sin mover ninguna referencia local.
   - **Si `sincronizar=sí` y la CI ha pasado:**
     1. comprueba que el árbol está limpio;
     2. `git fetch --no-prune origin`;
     3. vuelve a comprobar en local que el objeto del merge existe (`git cat-file -e <merge>^{commit}`), que su árbol y sus padres coinciden con la evidencia remota y que `origin/main` es igual al SHA verificado;
     4. `git merge-base --is-ancestor main origin/main`;
     5. `git switch main` y `git merge --ff-only origin/main`.

     Después comprueba el estado limpio, las ramas protegidas y la rama de origen.

## 6. Condiciones de parada

Para e informa, sin hacer ninguna mutación nueva, si:
- falta la autorización o es ambigua;
- la identidad del repositorio, del origen o de la PR no coincide o es ambigua;
- han cambiado la base o el head;
- hay archivos inesperados o la revisión no coincide;
- la CI falla, sigue pendiente, no está disponible o no corresponde al head;
- el resultado del merge es ambiguo y la consulta no lo aclara;
- falta evidencia remota del merge o no es coherente;
- la CI de `main` falla;
- `main` ha avanzado de forma inesperada.

## 7. Informe (en español)

1. Comprobaciones previas (esperado frente a real), incluida la identidad.
2. Versión de la skill.
3. El comando de merge y la evidencia remota: SHA real, fecha, padres, árboles, diff, commits y rama de origen.
4. La CI de `main`: run, SHA, jobs, recuentos y omisiones.
5. La sincronización: si estaba autorizada y el estado antes y después.
6. Criterios con el estado PASS, FAIL, UNVERIFIED o PENDING.
7. Estado final.
8. Limitaciones y decisiones pendientes.

## 8. Entrega

Para. No empieces el siguiente ticket: espera a la verificación independiente del cierre y a la autorización del Product Owner.
