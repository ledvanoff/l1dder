# TASK-08.03: Живой `make skills-sync LATEST=1`, удаление дублей из `i18n` и аудит 7 агентов (`Seam 2`) — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.03` |
| **ID шага спеки** | `FEAT-009.03` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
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

**Цель:** подтянуть 13 внешних скиллов verbatim со свежих коммитов `DietrichGebert/ponytail` и `mattpocock/skills` через `make skills-sync LATEST=1` в `assets/skills-core/`, удалить дубли из `assets/i18n/{ru,en}/skills/` и жёстко доказать в `tests/bundled-skills.test.ts` (`Seam 2`), что все 23 скилла имеют валидный YAML frontmatter, 0 битых ссылок, 100% совпадение `sha256` и корректно раскладываются во все 7 сред (`Cursor`, `Claude Code`, `Codex`, `OpenCode`, `Windsurf`, `Copilot`, `Cline`).

**Фильтр `ponytail`:**
- **Что переиспользуем:** `scripts/sync-upstream-skills.mjs` (`verifyUpstreamLock`), `parseFrontmatter` и `renderAgentFilesMap` из `src/agents.ts`.
- **От чего намеренно отказываемся:** ручных правок или регулярок по прозе 13 внешних скиллов.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 2` (`tests/bundled-skills.test.ts`).

---

## 2. Состав работ

- [ ] Шаг 1: Запустить `make skills-sync LATEST=1` и проверить `assets/upstream-skills.json` и `assets/skills-core/`.
- [ ] Шаг 2: Удалить 13 дублей внешних скиллов из `assets/i18n/ru/skills/` и `assets/i18n/en/skills/` (оставить только 10 `l1-*` скиллов в каждом языке).
- [ ] Шаг 3: Проверить YAML frontmatter и companion-файлы всех 13 свежескачанных скиллов (особенно 4 `ponytail*` скилла из `skills/*/SKILL.md`) на совместимость с парсером `src/agents.ts` и всеми 7 средами.
- [ ] Шаг 4: Расширить `tests/bundled-skills.test.ts` (`Seam 2`: `verifyUpstreamLock`, 10 `l1-*` в `i18n`, валидный frontmatter `name` + `description` у всех 23 скиллов, 0 битых ссылок, раскладка по всем 7 агентам) и обновить старые тесты, если они обращались к удалённым дублям в `assets/i18n/`.
- [ ] Шаг 5: Прогнать `make ci && make site-gate`, записать `summary.md`, обновить 4 трекера и закоммитить.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | `Seam 2` зелёный (офлайн `sha256`, 0 дублей, валидный frontmatter 23/23, раскладка 7/7 агентов) | `npx vitest run tests/bundled-skills.test.ts` |
| 2 | `make ci && make site-gate` зелёные (0 ошибок) | `make ci && make site-gate` |
