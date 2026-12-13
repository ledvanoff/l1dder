# TASK-08.01: Блок `## L1DDER Skill Adapter` в `src/agents.ts` и тесты `Seam 1` — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.01` |
| **ID шага спеки** | `FEAT-009.01` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `feat` |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `codebase-design`, `tdd`, `ponytail-review` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** добавить компактный блок `## L1DDER Skill Adapter` (RU/EN с подстановкой `rootDir`) в `buildEntryPointSummary()` (`src/agents.ts`), чтобы все 7 ИИ-агентов автоматически получали маппинг путей L1DDER поверх немодифицированных внешних скиллов, перенести проверку `retro target` из `workflow-hygiene.test.ts` на наш адаптер и покрыть `Seam 1` в `tests/skills-adapter.test.ts`.

**Фильтр `ponytail`:**
- **Что переиспользуем:** `buildEntryPointSummary()` и `renderAgentFilesMap()` в `src/agents.ts`.
- **От чего намеренно отказываемся:** отдельных модулей-обёрток; одного 10-строчного блока внутри `buildEntryPointSummary` достаточно для всех 7 агентов.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 1` (`tests/skills-adapter.test.ts`: `buildEntryPointSummary`, `renderAgentFilesMap`).

---

## 2. Состав работ

- [ ] Шаг 1: Добавить в `buildEntryPointSummary(lang, rootDir)` (`src/agents.ts`) блок `## L1DDER Skill Adapter` на RU и EN (~10 строк, все 7 маппингов: `Tracker`, `Specs`, `Domain Glossary`, `ADRs`, `Standards`, `Retro target`, `Debt scan` с подстановкой `${rootDir}`).
- [ ] Шаг 2: Создать `tests/skills-adapter.test.ts` (`Seam 1`) — проверить RU/EN, кастомный `rootDir` и попадание адаптера во все 6 входных файлов 7 агентов (`AGENTS.md`, `CLAUDE.md`, `.windsurf/rules/l1dder.md`, `.github/copilot-instructions.md`, `.clinerules/l1dder.md`, `.roo/rules/l1dder.md`).
- [ ] Шаг 3: В `tests/workflow-hygiene.test.ts` перенести проверку `retro` с прозы внешнего `retro/SKILL.md` на наш собственный `buildEntryPointSummary` (чтобы `TASK-08.03` мог заменить `retro/SKILL.md` оригиналом с GitHub без ручных правок).
- [ ] Шаг 4: Прогнать `make ci && make site-gate`, проверить догфудинг-файлы (`AGENTS.md`, `CLAUDE.md`), записать `summary.md`, обновить 4 трекера и закоммитить.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | `Seam 1` зелёный (RU/EN, custom `rootDir`, все 7 агентов) | `npx vitest run tests/skills-adapter.test.ts` |
| 2 | `make ci && make site-gate` зелёные (0 ошибок) | `make ci && make site-gate` |
