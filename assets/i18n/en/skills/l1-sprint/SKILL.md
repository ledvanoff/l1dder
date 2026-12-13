---
name: l1-sprint
description: "Default path after /l1-planning — autonomously executes the entire active sprint SPRINT-NN at 1 (CURRENT) from end-to-end E2E scenario approval (STOP #1) through every task TASK-NN.01..K (with full plan.md, summary.md, TDD, ponytail, make ci, and per-task commits) and Blocks 1-3 of TASK-NN.99 (two-axis code-review, audit, green end-to-end E2E re-run, Living Docs Sync, retro), stopping at Human UAT (STOP #2) before cascading sprint closure. Use when the user invokes /l1-sprint."
---

# L1DDER — Autonomous Sprint Execution (`/l1-sprint`)

> **MODEL INSTRUCTION (HARD STOPS):** Autonomy applies **strictly between `⛔ STOP #1` and `⛔ STOP #2`** (inside Step 3 and Blocks 1–3 of Step 4). You MUST **end your turn and wait for an explicit `"ok"` from the human** at:
> - `⛔ STOP #1` — before writing code (skipped **only** when resuming after an interruption with E2E scenarios already saved in `SPRINT README.md` and the sprint already `🚧 in-progress`);
> - `⛔ STOP #2` (Human UAT) — **ALWAYS, including when resuming after an interruption**. Proceeding to Step 5 (writing `summary.md` for `TASK-NN.99`, marking the sprint `✅ realized`, or committing sprint closure) in the same turn without an explicit human `"ok"` is **STRICTLY FORBIDDEN**.

## What this command is for

`/l1-sprint` is the **recommended default path after `/l1-planning`**, once a sprint is planned from a spec and sits at position `1 (CURRENT)` in `docs/roadmap.md`.

The human steps in only where human judgement matters most:
1. At the start (`⛔ STOP #1`), approve the **end-to-end E2E acceptance scenarios** (what must work across screens/seams with concrete numbers).
2. The agent then **autonomously** executes every sprint task `TASK-NN.01 .. TASK-NN.K` (writing full `plan.md` and `summary.md`, following `tdd`, `ponytail`, `make ci`, `ponytail-review`, and committing each task) plus Blocks 1–3 of the final `TASK-NN.99` (two-axis `code-review`, audit, end-to-end E2E fixing defects until a green re-run, Living Docs Sync, `retro`).
3. At the finish (`⛔ STOP #2` — Human UAT), the human reviews the automated E2E results and accepts the finished sprint.

If you want manual step-by-step control over every single task (with two stops per task), use **`/l1-task`**. You can switch between `/l1-sprint` and `/l1-task` at any point.

---

## STEP 1: Verify `Roadmap Gate` and Gather Sprint Context

1. Read `docs/roadmap.md` and `docs/backlog.md`.
2. Inspect row **`1 (CURRENT)`** in `2. Delivery Queue` of `docs/roadmap.md` and extract all 3 parent IDs: `SPRINT-NN`, `FEAT-NNN`, `IDEA-NNN`.
3. **`Roadmap Gate` check:**
   - If position `1 (CURRENT)` is empty or the user requests a sprint outside `1 (CURRENT)` — **stop, do not modify any file**, and explain that `/l1-sprint` runs only on the `1 (CURRENT)` sprint (suggest scheduling via `/l1-planning`).
   - If `1 (CURRENT)` holds an `/l1-fast` reservation — do not modify any file; suggest continuing via `/l1-fast` or rejecting via `/l1-planning`.
4. Read `docs/sprints/SPRINT-NN-<slug>/README.md`, the entire spec `docs/specs/FEAT-NNN-<slug>/{requirements,design,tasks}.md`, `l1dder/rules/30-tech-stack.mdc`, and the relevant skills from `l1dder/rules/40-skills-router.mdc`.
5. List the sprint tasks: regular tasks `TASK-NN.01 .. TASK-NN.K` and the final `TASK-NN.99`.

---

## STEP 2: Approve End-to-End E2E Acceptance Scenarios (`⛔ STOP #1`)

1. Check whether `docs/sprints/SPRINT-NN-<slug>/README.md` already has an approved End-to-End E2E scenarios section:
   - **If no scenarios exist yet:** design **3–5 maximally autonomous end-to-end E2E scenarios** using `l1dder/templates/tasks/doctor-e2e-scenarios-template.md` (multi-screen / multi-seam user journeys with concrete numbers and facts, test data prefixed with `E2E-`).
   - **Resuming after an interruption (if scenarios are already saved in `README.md` and the sprint is already `🚧 in-progress` or at least one task is `✅ realized` / `🚧 in-progress`):** inspect `git status` and `git log -n 10 --oneline`, **do not ask for a second `⛔ STOP #1`** — state briefly which task you are resuming and what is in `git status`, and go straight to Step 3.
2. Show the `SPRINT-NN` kickoff summary in chat: the list of tasks to execute autonomously (`TASK-NN.01..K` + `TASK-NN.99`) and the end-to-end E2E scenarios table.
3. ⛔ **STOP #1:** Ask: *"Approve these end-to-end E2E scenarios and start autonomous execution of `SPRINT-NN` (ok / edits)?"* — and wait for the answer. Do not change project files before `"ok"`. This "ok" also approves autonomous commits of tasks `TASK-NN.01..K` (**Ask Before Commit**): stage only explicit paths (`git add <paths>`). Commands `git add .`, `git add -A`, and `git commit -a` are forbidden, unless `l1dder/rules/30-tech-stack.mdc` defines a different commit policy.
4. Right after `"ok"`, save the approved E2E scenarios table into `docs/sprints/SPRINT-NN-<slug>/README.md`, add ``| **Mode** | `/l1-sprint` |`` to the sprint passport, and mark `SPRINT-NN` and `FEAT-NNN` as `🚧 in-progress` (`SPRINT README.md`, `docs/backlog.md`, `docs/roadmap.md`, `docs/specs/FEAT-NNN-<slug>/requirements.md`).

---

## STEP 3: Autonomously Execute Tasks `TASK-NN.01 .. TASK-NN.K`

Walk through every regular sprint task in order, **without stopping between tasks**:

1. **Resumability after an interruption:**
   - if a task already has status `✅ realized` — skip it and move to the next one;
   - if a task was interrupted in status `🚧 in-progress` — read its existing `plan.md`, check `git status` and `git diff`, and **finish the remaining work** (without rewriting completed code from scratch), then run `make ci`, write `summary.md`, sync trackers, and commit.
2. For each pending task `TASK-NN.MM`, run the full engineering loop with no shortcuts:
   - **Full `plan.md`:** create `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.MM-<slug>/plan.md` from `l1dder/templates/tasks/plan-template.md` with all 5 passport IDs, ``| **Mode** | `/l1-sprint` |``, the `ponytail` filter, and `Pre-agreed Test Seams`.
   - **Mark in-progress:** set `TASK-NN.MM` to `🚧 in-progress` in `SPRINT README.md` and `docs/backlog.md`.
   - **Implement (`ponytail` + `codebase-design` + `tdd`):** edit strictly within Scope using vertical `tdd` slices (`1 public seam → 1 RED test → minimal GREEN code`) and `Edit → Sanitize → Verify`.
   - **Self-check:** run `make ci` (0 errors) and review your diff against `l1dder/skills/ponytail-review/SKILL.md`.
   - **Full `summary.md`:** create `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.MM-<slug>/summary.md` from `l1dder/templates/tasks/summary-template.md` with all 5 passport IDs and ``| **Mode** | `/l1-sprint` |``.
   - **Sync 4 trackers:** mark `TASK-NN.MM` as `✅ realized` in `SPRINT README.md`, `[x]` in `docs/specs/FEAT-NNN-<slug>/tasks.md`, `✅ realized` in `docs/backlog.md`, and increment progress in `docs/roadmap.md`.
   - **Commit the task:** commit this task's files by explicit paths only (`git add <paths>` + `git commit -m "<type>(<scope>): <description> (TASK-NN.MM)"`), as approved at `⛔ STOP #1`. Commands `git add .`, `git add -A`, and `git commit -a` are forbidden. This records incremental progress and supports a safe resume or sprint rollback.
3. **When to stop early (unplanned stop):**
   - an unresolved product decision appears that is not answered by the spec `FEAT-NNN`;
   - human action is required (login/sign-in form, 2FA, captcha, external credential/access);
   - an environment/build blocker cannot be resolved after reasonable diagnosis.
   Otherwise, resolve engineering questions autonomously using the spec, codebase, and rules.

---

## STEP 4: Autonomously Run Blocks 1–3 of `TASK-NN.99` (`Doctor Checklist`) and STOP (`⛔ STOP #2`)

As soon as all regular tasks are closed, proceed directly to `TASK-NN.99`:

1. Create `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/plan.md` from `l1dder/templates/tasks/doctor-checklist-template.md` with all 5 passport IDs and ``| **Mode** | `/l1-sprint` |``.
2. **Block 1 (Code & Repo Doctor + Two-Axis `code-review`):**
   - `make ci` — 0 errors; every warning is either fixed or recorded in tech debt;
   - run the project checks from `Doctor additions` in `l1dder/rules/30-tech-stack.mdc`;
   - two-axis `code-review` across the full sprint diff (Axis 1 `Standards` + `ponytail-audit`; Axis 2 `Spec` against every criterion in `requirements.md`);
   - `ponytail-debt` — harvest all `shortcut:` markers and resolve any `[no-trigger]`.
3. **Block 2 (Agent End-to-End E2E Verification):**
   - run `make test-e2e` (if present) and rebuild the environment with fresh code;
   - execute **every approved end-to-end scenario** from `SPRINT README.md` verifying concrete numbers and facts (prefix test data with `E2E-`; if you hit a login/2FA wall, stop and ask the human to sign in — never guess passwords);
   - log every ❌ in "Found Defects" in `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/plan.md`, fix via `diagnosing-bugs` (`RED → GREEN`), run `make ci`, rebuild, and **re-run all affected scenarios end-to-end until green strictly before Human UAT**.
4. **Block 3 (Living Docs Sync + `retro`):**
   - audit and update `docs/concept/*`, `docs/specs/FEAT-NNN-<slug>/{requirements,design,tasks}.md`, and `docs/adrs/`;
   - **Retro (`retro`):** project rules go only in `l1dder/rules/30-tech-stack.mdc` and `l1dder/rules/40-skills-router.mdc`, then `npx l1dder@latest sync`. Methodology changes go only through `/l1-evo`.
5. **Block 4 (Report & Human UAT):** present a complete summary in chat:
   - completed tasks `TASK-NN.01..K` with links to `plan.md`/`summary.md` and commits;
   - two-axis `code-review`, `ponytail-audit`, `ponytail-debt`, synced docs, and `retro` findings;
   - automated end-to-end E2E results per scenario and the "Found Defects" table (what the agent found and already fixed);
   - a concise step-by-step Human UAT checklist;
   - 2-line `ponytail` footer: **Ponytail skipped** and **Risk**.
6. ⛔ **STOP #2 — END YOUR TURN HERE (DO NOT PROCEED TO STEP 5 IN THIS REPLY!):** Ask: *"Autonomous execution of `SPRINT-NN` and automated E2E are complete. Please test using the steps above and reply 'ok' to close the sprint (or share feedback)."* That "ok", together with Human UAT, confirms the final `TASK-NN.99` commit (**Ask Before Commit**: only `git add <paths>`, never `git add .`, `git add -A`, or `git commit -a`). **Immediately end your response** without creating `summary.md` for `TASK-NN.99` or closing the sprint until the human explicitly replies `"ok"`.
7. **Triage human UAT feedback (if feedback arrives instead of `"ok"`):**
   - **Defect** (broken or diverges from spec/expectation) → log in "Found Defects", fix here (`RED → GREEN`), run `make ci`, re-run E2E until green, and return to `⛔ STOP #2`;
   - **New capability** (not in the spec) → do not implement in `TASK-NN.99`; ask the human whether to append to a related idea or create a new one via `/l1-idea`.

---

## STEP 5: Cascading Closure of Sprint, Feature, and Idea (ONLY after `"ok"` at `⛔ STOP #2`)

Update all **6 files** strictly in order:
1. **File 1 (`summary.md`):** create `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/summary.md` with all 5 passport IDs and ``| **Mode** | `/l1-sprint` |``.
2. **File 2 (`docs/sprints/SPRINT-NN-<slug>/README.md`):** mark `TASK-NN.99` and `SPRINT-NN` as `✅ realized` and fill in the Sprint Outcome section (section 5 in the template).
3. **File 3 (`docs/specs/FEAT-NNN-<slug>/tasks.md` & `requirements.md`):** mark `[x]` on `FEAT-NNN.99`; if all sprints of `FEAT-NNN` are done, set `requirements.md` status to `✅ realized`.
4. **File 4 (`docs/backlog.md`):** mark `TASK-NN.99` and `SPRINT-NN` as `✅ realized`; if all sprints of `FEAT-NNN` are closed, set `FEAT-NNN` to `✅ realized`.
5. **File 5 (`docs/roadmap.md`):** move `SPRINT-NN` from `Delivery Queue` to "4. Completed Sprints", promote the next sprint to `1 (CURRENT)`, and update Active Pointer and Change History.
6. **File 6 (`docs/ideas.md`):** if all features linked to parent `IDEA-NNN` are closed, set `IDEA-NNN` status to `✅ realized`.
7. Run `make ci` and `npx l1dder doctor`. The final close commit for `TASK-NN.99` (`chore(sprint): close TASK-NN.99 and SPRINT-NN`) is already confirmed by the "ok" at `⛔ STOP #2` (**Ask Before Commit**): stage only explicit paths (`git add <paths>`). Commands `git add .`, `git add -A`, and `git commit -a` are forbidden, unless `l1dder/rules/30-tech-stack.mdc` defines a different commit policy.

---

## STEP 6: Self-Check Before Replying (Exit Gate)

- [ ] 1. `SPRINT-NN` was at `1 (CURRENT)` in `docs/roadmap.md`, and E2E scenarios were approved at `⛔ STOP #1` and saved in `SPRINT README.md`?
- [ ] 2. Every task `TASK-NN.01..K` has full `plan.md` and `summary.md` with `Mode | /l1-sprint`, passed `make ci`, and was committed?
- [ ] 3. `TASK-NN.99` completed Blocks 1–3, logged and closed all found defects with a green E2E re-run before `⛔ STOP #2`?
- [ ] 4. Human replied `"ok"` on Human UAT, all 6 files were updated, and `make ci` + `doctor` are green?
