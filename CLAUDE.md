<!-- l1dder:begin -->
# Методология проекта: L1DDER (`l1dder/`)

Этот проект работает по Spec-Driven & Roadmap-Gated методологии **L1DDER**. Все правила, шаблоны, манифест скиллов (`l1dder/skills.json`) и скиллы находятся в папке `l1dder/`.

## Железные правила для любого ИИ-агента (Cursor, Claude Code, Codex и др.)
1. **Roadmap Gate:** Запрещено брать в работу (`/l1-sprint` или `/l1-task`) фичу или задачу, которая не стоит на строке `1 (CURRENT)` в `docs/roadmap.md` (исключения: `/l1-hotfix` для срочного бага, `/l1-chore` для правок самого проекта, которые не меняют продукт, и `/l1-fast` для небольшой фичи — вызывает строго только человек, агенту по своей инициативе запускать запрещено, и только когда позиция `1 (CURRENT)` пуста).
2. **Правило двух СТОПов:** В `/l1-sprint` (путь по умолчанию после `/l1-planning`) две остановки на спринт: утверждение сквозных E2E-сценариев (`⛔ СТОП №1`) и финальная приёмка Human UAT (`⛔ СТОП №2`), а задачи `TASK-NN.01..K` идут автономно с полными `plan.md`/`summary.md`. В `/l1-task` («на ручнике») две остановки на каждой задаче: после `plan.md` и после DoD. В `/l1-fast` обе остановки в чате: до кода и после всех проверок.
3. **Сквозная цепочка ID (`ID Passport`):** Каждый документ хранит все родительские ID: `IDEA-NNN` (`docs/ideas.md`) → `FEAT-NNN` (`docs/backlog.md` + `docs/specs/FEAT-NNN-<slug>/`) → `SPRINT-NN` (`docs/roadmap.md` + `docs/sprints/SPRINT-NN-<slug>/`) → `TASK-NN.MM` (и обязательный финал спринта `TASK-NN.99` Doctor Checklist).

## Управляющие слэш-команды (при вызове `/l1-*` или `$l1-*` читай соответствующий `SKILL.md`)
- `/l1-onboard` (`$l1-onboard`) → `l1dder/skills/l1-onboard/SKILL.md` (старт проекта по этапам: концепт в `docs/concept/`, затем стек в `30-tech-stack.mdc` и `l1dder/skills.json`)
- `/l1-idea` (`$l1-idea`) → `l1dder/skills/l1-idea/SKILL.md` (брейншторм идеи и запись `IDEA-NNN` в `docs/ideas.md`)
- `/l1-feature` (`$l1-feature`) → `l1dder/skills/l1-feature/SKILL.md` (спека `docs/specs/FEAT-NNN-<slug>/` и нарезка в `docs/backlog.md`)
- `/l1-planning` (`$l1-planning`) → `l1dder/skills/l1-planning/SKILL.md` (планирование `docs/roadmap.md`, создание `SPRINT-NN` и отклонение текущего спринта с откатом)
- `/l1-sprint` (`$l1-sprint`) → `l1dder/skills/l1-sprint/SKILL.md` (путь по умолчанию после `/l1-planning`: автономный прогон всего `SPRINT-NN` от утверждения E2E-сценариев до Human UAT на `TASK-NN.99`)
- `/l1-task` (`$l1-task`) → `l1dder/skills/l1-task/SKILL.md` (режим «на ручнике»: пошаговое выполнение одной задачи `TASK-NN.MM` и финального `TASK-NN.99` Doctor Checklist)
- `/l1-hotfix` (`$l1-hotfix`) → `l1dder/skills/l1-hotfix/SKILL.md` (срочный багфикс `RED → GREEN` и запись `HOTFIX-NNN`)
- `/l1-chore` (`$l1-chore`) → `l1dder/skills/l1-chore/SKILL.md` (правки самого проекта, а не продукта: правила git, CI, библиотеки, `Makefile`, правила агента; запись `CHORE-NNN`)
- `/l1-fast` (`$l1-fast`) → `l1dder/skills/l1-fast/SKILL.md` (вызывает строго человек, агенту запрещено: небольшая фича продукта без начатого спринта — две остановки «ок», полная проверка до приёмки, документы с пометкой `режим: /l1-fast` после кода)
- `/l1-evo` (`$l1-evo`) → `l1dder/skills/l1-evo/SKILL.md` (эволюция методологии и обновление `HANDOFF.md`)

## Обновление фреймворка и скиллов по просьбе пользователя
- Если пользователь просит **«обнови l1dder»** (весь фреймворк): запусти `npx l1dder@latest update`. Если CLI остановится из-за `BREAKING CHANGES`, покажи список ломающих изменений пользователю, дождись его «да» / «ок» и только после этого запусти `npx l1dder@latest update --yes`. После обновления обязательно выполни шаги из блока «🤖 Инструкция для ИИ-агента после обновления» в выводе CLI и сообщи пользователю, что сделано.
- Если пользователь просит **«обнови только скиллы l1dder»**: запусти `npx l1dder@latest update --skills` и так же выполни блок 🤖 из вывода.
- Если пользователь просит добавить сторонний скилл: запусти `npx l1dder skills add <owner/repo> --skill <name>`.

## Обязательные правила и манифест скиллов
- `l1dder/skills.json` — манифест скиллов (`l1dder`, `core`: `ponytail` + `mattpocock/skills`, и `stack`)
- `l1dder/rules/00-methodology.mdc` — стандарт сквозных ID и структура `docs/`
- `l1dder/rules/10-conventions.mdc` — дисциплина кода (`ponytail`, `codebase-design`, `tdd`, `diagnosing-bugs`)
- `l1dder/rules/20-workflow.mdc` — пошаговые алгоритмы цепочек и статусы
- `l1dder/rules/30-tech-stack.mdc` — технологический стек проекта и команды `Makefile`
- `l1dder/rules/40-skills-router.mdc` — маршрутизатор скиллов
<!-- l1dder:end -->
