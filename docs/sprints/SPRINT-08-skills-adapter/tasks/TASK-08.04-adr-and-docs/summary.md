# Summary: TASK-08.04 — `ADR-0003`, обновление `concept/`, `30-tech-stack.mdc` и гайдов/сайта

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.04` |
| **ID шага спеки** | `FEAT-009.04` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `docs/adrs/ADR-0003-skills-adapter-layer.md` — оформлено архитектурное решение об адаптерном слое (`## L1DDER Skill Adapter` + `assets/skills-core/` + `assets/upstream-skills.json` + `make skills-sync`) с закреплёнными 40-символьными SHA; `ADR-0001` помечен `🔁 Superseded by ADR-0003` *(отклонение от плана: `ADR-0002` уже был занят решением по откату спринта в `FEAT-006`)*.
- `docs/concept/architecture.md` и `docs/concept/data-model.md` — отражены `assets/skills-core/`, `## L1DDER Skill Adapter` и лок-файл `assets/upstream-skills.json` (заодно устранён дубль §§4–5 в `data-model.md`).
- `l1dder/rules/30-tech-stack.mdc` (и копии агентов) — добавлены `assets/skills-core/`, `assets/upstream-skills.json`, `scripts/sync-upstream-skills.mjs` и `make skills-sync`.
- `site/agents-cli.md` и `site/en/agents-cli.md` — описан блок `## L1DDER Skill Adapter` и сохранность адаптации L1DDER при `npx l1dder skills update --remote`.

---

## 2. Итог прохождения DoD

| # | Критерий | Результат |
|---|----------|:---------:|
| 1 | `make ci && make site-gate` (446 тестов, сайт 18 страниц, `doctor` 3/3) | ✅ |

---

## 3. Обязательный чек-лист синхронизации трекеров (Exit Gate)

- [x] `docs/sprints/SPRINT-08-skills-adapter/README.md` (`TASK-08.04` → `✅ реализована`)
- [x] `docs/specs/FEAT-009-skills-adapter/tasks.md` (`[x]` у `FEAT-009.04`)
- [x] `docs/backlog.md` (`TASK-08.04` → `✅ реализована`)
- [x] `docs/roadmap.md` (`4/4 (+ TASK-08.99)`)
