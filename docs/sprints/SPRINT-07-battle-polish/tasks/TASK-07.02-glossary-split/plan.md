# TASK-07.02: Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`) и автомиграция — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.02` |
| **ID шага спеки** | `FEAT-008.02` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `feat` |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `codebase-design`, `domain-modeling`, `tdd`, `ponytail-review` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** развести словарь методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменный словарь проекта (корневой `GLOSSARY.md`), реализовать автомиграцию пользовательских `##`-разделов в `src/installer.ts` (с поддержкой `--dry-run` и отчётом в `src/cli.ts`), обновить `doctor`, `/l1-onboard`, `scripts/sync-site-docs.mjs` и все ссылки в `assets/i18n/{ru,en}/`.

**Фильтр `ponytail`:**
- **Что переиспользуем:** встроенный `runProjectSync()` в `src/installer.ts`, существующий `SyncOutcome.glossaryMigrated`, `scripts/sync-site-docs.mjs` (URL `/glossary` и `/en/glossary` сохраняются без изменения `seo.mts`).
- **От чего намеренно отказываемся:** отдельного файла-мигратора, сложного AST-парсера Markdown (достаточно чистого разбора по `## `-заголовкам с нормализацией).
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 2` (`tests/glossary-split.test.ts`: `runProjectSync`, `runProjectDoctor`, `runCli`, инвариант ссылок по `assets/i18n/{ru,en}/`).

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1: Переименовать `assets/i18n/{ru,en}/GLOSSARY.md` → `assets/i18n/{ru,en}/METHODOLOGY-GLOSSARY.md` и добавить определение разделения словарей («Словарь методологии» vs доменный словарь проекта `GLOSSARY.md`).
- [ ] Шаг 2: Реализовать автомиграцию `<rootDir>/GLOSSARY.md` в `src/installer.ts` (только при `!skillsOnly`, с уважением `dryRun`, переносом нестандартных `##`-разделов в корневой `GLOSSARY.md` без дублей и удалением старого файла + ключа из манифеста), вывод результата миграции в `src/cli.ts` и обновление `runProjectDoctor()` (`METHODOLOGY-GLOSSARY.md` required + `warn` при наличии старого `<rootDir>/GLOSSARY.md`).
- [ ] Шаг 3: Обновить `scripts/sync-site-docs.mjs` (`METHODOLOGY-GLOSSARY.md` → `glossary.md`), `/l1-onboard` (создание корневого `GLOSSARY.md` по `GLOSSARY-FORMAT.md`) и исправить все ссылки на словари во всех файлах `assets/i18n/{ru,en}/` и в тестах.
- [ ] Шаг 4: Написать `tests/glossary-split.test.ts` (`Seam 2`), прогнать `make ci` + `make site-gate` и `ponytail-review`.
- [ ] Шаг 5: Записать `summary.md`, обновить 4 трекера и закоммитить задачу.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Все сценарии `Seam 2` (init, миграция без/с пользовательскими секциями, `--dry-run`, `doctor`, 0 ссылок на `l1dder/GLOSSARY.md`) зелёные | `npx vitest run tests/glossary-split.test.ts` |
| 2 | Сборка сайта сохраняет `/glossary` и `/en/glossary` и проходит гейт | `make ci && make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем:**
- `assets/i18n/{ru,en}/METHODOLOGY-GLOSSARY.md` (вместо `GLOSSARY.md`)
- `src/installer.ts`, `src/cli.ts`, `scripts/sync-site-docs.mjs`
- Ссылки на `GLOSSARY.md` / `METHODOLOGY-GLOSSARY.md` в `assets/i18n/{ru,en}/**` (включая `l1-onboard/SKILL.md`, `10-conventions.mdc`, `40-skills-router.mdc`, `doctor-checklist-template.md`, `l1-idea`, `l1-task`, `l1-evo`, `README.md`, `domain-modeling`, `evolution/*`)
- `tests/glossary-split.test.ts` и затронутые существующие тесты (`tests/cli.test.ts`, `tests/sprint-skill.test.ts`, и др.)
- Перегенерируемые сборкой `l1dder/`, `site/`, папки агентов

**НЕ трогаем:**
- Похудение `20-workflow.mdc` и `Doctor additions` (`TASK-07.03`), `Ask Before Commit` / plain-language framing (`TASK-07.04`), `assets/releases.json`.
