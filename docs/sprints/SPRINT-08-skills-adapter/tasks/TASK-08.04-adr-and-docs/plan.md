# TASK-08.04: `ADR-0002`, обновление `concept/`, `30-tech-stack.mdc` и гайдов/сайта — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.04` |
| **ID шага спеки** | `FEAT-009.04` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `docs` |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `domain-modeling`, `writing-for-agents` |

---

## 1. Цель задачи и фильтр `ponytail`

**Цель:** зафиксировать архитектурное решение об адаптерном слое в `ADR-0002` (заменяя `ADR-0001`), актуализировать долгосрочную документацию (`docs/concept/architecture.md`, `docs/concept/data-model.md`, `l1dder/rules/30-tech-stack.mdc`) и страницы сайта (`site/{,en/}agents-cli.md`) про `L1DDER Skill Adapter`, `make skills-sync` и безопасный `npx l1dder skills update --remote`.

---

## 2. Состав работ

- [ ] Шаг 1: Создать `docs/adrs/ADR-0002-skills-adapter-layer.md` (по шаблону `l1dder/templates/adrs/`) и пометить `docs/adrs/ADR-0001-bundled-skills-merge.md` как `Superseded by ADR-0002`.
- [ ] Шаг 2: Обновить `docs/concept/architecture.md`, `docs/concept/data-model.md` и `l1dder/rules/30-tech-stack.mdc` (описание `assets/skills-core/`, `assets/upstream-skills.json`, `scripts/sync-upstream-skills.mjs`, `make skills-sync` и `## L1DDER Skill Adapter`).
- [ ] Шаг 3: В `site/agents-cli.md` и `site/en/agents-cli.md` добавить короткое пояснение про `## L1DDER Skill Adapter` и что `npx l1dder skills update --remote` сохраняет адаптацию L1DDER.
- [ ] Шаг 4: Прогнать `make ci && make site-gate`, записать `summary.md`, обновить 4 трекера и закоммитить.
