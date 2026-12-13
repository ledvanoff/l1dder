# TASK-08.02: `assets/skills-core/` в `src/assets.ts`, `scripts/sync-upstream-skills.mjs`, `make skills-sync` и тесты `Seam 3` — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.02` |
| **ID шага спеки** | `FEAT-009.02` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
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

**Цель:** научить `loadLanguageAssets()` (`src/assets.ts`) подмешивать общую папку `assets/skills-core/` для обоих языков без дублирования, создать скрипт `scripts/sync-upstream-skills.mjs` (`syncUpstreamSkills`, `verifyUpstreamLock`), конфиг `assets/upstream-skills.json`, цель `make skills-sync` в `Makefile` и покрыть скрипт офлайн-тестами `Seam 3` (`tests/sync-upstream-skills.test.ts`).

**Фильтр `ponytail`:**
- **Что переиспользуем:** встроенные `node:fs`, `node:path`, `node:crypto`, глобальный `fetch`, `walkDirectory` в `src/assets.ts`.
- **От чего намеренно отказываемся:** сторонних библиотек для работы с GitHub, `.patch`-движков, сетевых вызовов внутри `make ci` / `npm test`.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 3` (`tests/sync-upstream-skills.test.ts`: `syncUpstreamSkills`, `verifyUpstreamLock`, `loadLanguageAssets`).

---

## 2. Состав работ

- [ ] Шаг 1: В `src/assets.ts` добавить загрузку `assets/skills-core/` (если папка существует) в `loadLanguageAssets(lang, rootDir)` с префиксом `skills/` и fail-fast проверкой отсутствия дубля `relativePath` между `assets/i18n/{lang}/` и `assets/skills-core/`.
- [ ] Шаг 2: Создать `scripts/sync-upstream-skills.mjs` с экспортами `syncUpstreamSkills(options)` и `verifyUpstreamLock(options)` + CLI (`--latest`, `--check`), скачивающий `skills/<name>/**` по GitHub git-tree API + raw URL (исключая `agents/`), чистящий устаревшие файлы и пишущий отсортированный `assets/upstream-skills.json`.
- [ ] Шаг 3: Добавить базовый `assets/upstream-skills.json` (2 источника, 13 скиллов) и цель `skills-sync` в `Makefile` (поддерживает `make skills-sync` и `make skills-sync LATEST=1`).
- [ ] Шаг 4: Написать `tests/sync-upstream-skills.test.ts` (`Seam 3`) с мок-фетчером (офлайн): загрузка вложенных файлов, пропуск `agents/`, удаление устаревшего файла, `--latest`, `verifyUpstreamLock` (чистый + 1-байтовый mismatch + лишний/пропущенный файл), и тест подмешивания `assets/skills-core/` в `src/assets.ts`.
- [ ] Шаг 5: Прогнать `make ci && make site-gate`, записать `summary.md`, обновить 4 трекера и закоммитить.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | `Seam 3` зелёный (офлайн, 0 сетевых вызовов) | `npx vitest run tests/sync-upstream-skills.test.ts` |
| 2 | `make ci && make site-gate` зелёные | `make ci && make site-gate` |
