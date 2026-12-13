# FEAT-009: Адаптерный слой для встроенных скиллов (`L1DDER Skill Adapter`) — Декомпозиция на шаги (`FEAT-009.MM`)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-009` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-007`](../../ideas.md#idea-007) |
| **Запись в Бэклоге** | [`docs/backlog.md#feat-009`](../../backlog.md#feat-009) |

> **ПРАВИЛО НУМЕРАЦИИ ШАГОВ:**
> 1. На этапе `/l1-feature` каждый шаг получает стабильный ID внутри фичи: `FEAT-009.01`, `FEAT-009.02`, ...
> 2. **Последним шагом каждого спринта обязательно идёт гигиеническая задача с кодом `.99` (`FEAT-009.99`).**
> 3. На этапе `/l1-planning`, когда фича ставится в спринт `SPRINT-NN`, каждому шагу `FEAT-009.MM` ставится в соответствие задача спринта `TASK-NN.MM`.

## Кандидат спринта 1 (`SPRINT-??` — номер получит в `/l1-planning`): Адаптерный слой `L1DDER Skill Adapter`, `assets/skills-core/` и `make skills-sync`

**Цель спринта:** вынести адаптацию L1DDER для 13 внешних скиллов в единый компактный блок `## L1DDER Skill Adapter` в `src/agents.ts` (работающий во всех 7 агентах), перевести 13 внешних скиллов в единую папку `assets/skills-core/` без ручных правок с лок-файлом `assets/upstream-skills.json` и командой `make skills-sync`, гарантировать 100% подхват скиллов во всех 7 средах и зафиксировать решение в `ADR-0002`.

| Статус | ID шага спеки | ID задачи спринта (`SPRINT-NN`) | Тип | Название задачи | Ключевые артефакты |
|:------:|:-------------:|:-------------------------------:|:---:|-----------------|--------------------|
| [ ] | `FEAT-009.01` | — *(до `/l1-planning`)* | `feat` | Блок `## L1DDER Skill Adapter` в `src/agents.ts` (`buildEntryPointSummary` RU/EN) + перенос проверок `retro` из `workflow-hygiene.test.ts` + тесты `Seam 1` (`tests/skills-adapter.test.ts`) | `src/agents.ts`, `tests/skills-adapter.test.ts`, `tests/workflow-hygiene.test.ts` |
| [ ] | `FEAT-009.02` | — *(до `/l1-planning`)* | `feat` | Поддержка общей папки `assets/skills-core/` в `src/assets.ts`, скрипт `scripts/sync-upstream-skills.mjs`, лок-файл `assets/upstream-skills.json`, цель `make skills-sync` и тесты `Seam 3` | `src/assets.ts`, `scripts/sync-upstream-skills.mjs`, `assets/upstream-skills.json`, `Makefile`, `tests/sync-upstream-skills.test.ts` |
| [ ] | `FEAT-009.03` | — *(до `/l1-planning`)* | `feat` | Прогон `make skills-sync` на свежих коммитах `DietrichGebert/ponytail` и `mattpocock/skills`, удаление дублей из `assets/i18n/{ru,en}/skills/`, аудит frontmatter и раскладки по всем 7 агентам (`tests/bundled-skills.test.ts`, `Seam 2`) | `assets/skills-core/**`, `assets/upstream-skills.json`, `assets/i18n/{ru,en}/skills/`, `tests/bundled-skills.test.ts` |
| [ ] | `FEAT-009.04` | — *(до `/l1-planning`)* | `docs` | `ADR-0002` (supersedes `ADR-0001`), обновление `docs/concept/architecture.md`, `l1dder/rules/30-tech-stack.mdc`, гайдов/сайта (`skills update --remote`) и сверка заготовки релиза | `docs/adrs/ADR-0002-skills-adapter-layer.md`, `docs/adrs/ADR-0001-bundled-skills-merge.md`, `docs/concept/architecture.md`, `l1dder/rules/30-tech-stack.mdc`, `site/{,en/}agents-cli.md` |
| [ ] | `FEAT-009.99` | — *(до `/l1-planning`)* | `chore` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная финальная задача)*: сквозной E2E-прогон (7 агентов, офлайн-страж sha256, `make skills-sync` и живой прогон `/code-review`, `/retro`, `/ponytail-debt` в песочнице с проверкой чтения адаптера) | `docs/concept/`, `docs/specs/FEAT-009-skills-adapter/`, тесты |
