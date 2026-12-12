# End-to-End Acceptance Scenarios (`Doctor E2E`)

> **MODEL INSTRUCTION:** Design **3–5 end-to-end scenarios** based on the User Stories in `docs/specs/FEAT-NNN-<slug>/requirements.md` and actual changes of `SPRINT-NN`.
> Each scenario is a **chain of user actions across multiple screens / CLI commands / API seams** verifying **concrete numbers and observable facts** at every step (not isolated single-screen spot checks).
> - In `/l1-sprint`, the table is approved at `⛔ STOP #1` and saved in `docs/sprints/SPRINT-NN-<slug>/README.md`.
> - In `/l1-task` (Branch B `TASK-NN.99`), the table is included in `plan.md` at `⛔ STOP #1` (unless already approved in `SPRINT README.md`).

---

## 1. Scenario Authoring Rules

1. **End-to-end chain:** create → consume on another screen/seam → mutate state → verify totals both without reload and after reload.
2. **Concrete numbers and facts:** never write "works fine" — specify exact checks (`count = 2`, `HTTP 401`, `0 console errors`, `status changed to In Progress`, `archived item removed from dropdowns`).
3. **Test data isolation:** prefix every created entity with **`E2E-`**; writing into external master systems requires explicit human `"ok"`; list all created `E2E-` records for cleanup after UAT.
4. **Login / 2FA / captcha guard:** if the environment hits a sign-in wall — **stop and ask the human to sign in**; never guess passwords or build workarounds.
5. **Environment tooling:** pick the browser/CLI runner defined in `l1dder/rules/30-tech-stack.mdc`.

---

## 2. Scenarios Table (Template with Examples)

| ID | Name | User Action Chain (screens / seams in order) | What to Verify at Each Step (concrete numbers & facts) | Covers |
|:--:|------|----------------------------------------------|--------------------------------------------------------|:------:|
| E1 | Core user journey (UI) | Create entity `E2E-Project` → navigate to a related screen without reload → perform core action → reload page (`F5`) → check summary screen/report | `E2E-Project` appears in dropdowns without reload; totals match across both screens (e.g., `2` and `2`); state persists after `F5`; `0` console errors and `0` `4xx/5xx` network errors | US-1, US-2 |
| E2 | Edge states & guards | Archive/pause `E2E-Project` → attempt a blocked action → toggle `Active \| Archived` filter → restore | Blocked action is hidden or disabled with a clear reason; direct API call returns `409`/`400`; hidden under `Active`, visible under `Archived` | US-2, US-3 |
| E3 | API / CLI / integration seam | Invoke public command or endpoint (`dry-run` / preview → real execution → read result → unauthenticated call) | `dry-run` writes nothing; real run creates exactly `1` record; change is reflected in main UI; unauthenticated call returns `401` | US-4 |
