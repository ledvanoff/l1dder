# Summary: TASK-08.01 — Блок `## L1DDER Skill Adapter` в `src/agents.ts` и тесты `Seam 1`

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.01` |
| **ID шага спеки** | `FEAT-009.01` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `src/agents.ts` — в `buildEntryPointSummary(lang, rootDir)` добавлен 9-строчный блок `## L1DDER Skill Adapter` на RU и EN с подстановкой `${rootDir}` и 7 маппингами (`Tracker`, `Specs`, `Domain Glossary`, `ADRs`, `Standards`, `Retro target`, `Debt scan`).
- `tests/skills-adapter.test.ts` — 6 тестов `Seam 1` (RU/EN, кастомный `rootDir = ".l1dder"` без утечки `l1dder/`, раскладка во все 6 входных файлов 7 агентов).
- `tests/workflow-hygiene.test.ts` — проверка `retro target` перенесена с прозы внешнего `retro/SKILL.md` на `buildEntryPointSummary`.
- `AGENTS.md`, `CLAUDE.md` — пересобраны догфудинг-синком.

---

## 2. Итог прохождения DoD

| # | Критерий | Результат |
|---|----------|:---------:|
| 1 | `tests/skills-adapter.test.ts` (6/6) | ✅ |
| 2 | `make ci && make site-gate` (435/435 тестов, сайт 18 страниц, `doctor` 3/3) | ✅ |

---

## 3. Обязательный чек-лист синхронизации трекеров (Exit Gate)

- [x] `docs/sprints/SPRINT-08-skills-adapter/README.md` (`TASK-08.01` → `✅ реализована`)
- [x] `docs/specs/FEAT-009-skills-adapter/tasks.md` (`[x]` у `FEAT-009.01`)
- [x] `docs/backlog.md` (`TASK-08.01` → `✅ реализована`)
- [x] `docs/roadmap.md` (`1/4 (+ TASK-08.99)`)
