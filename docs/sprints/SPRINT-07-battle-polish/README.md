# SPRINT-07: Боевая полировка L1DDER (безопасный `sync`, разделение словарей, гигиена правил/скиллов, похудение контекста и простое объяснение фич)

| Поле паспорта спринта | Значение |
|-----------------------|----------|
| **ID спринта** | `SPRINT-07` |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../ideas.md#idea-009) |
| **Позиция в Роадмапе** | [`docs/roadmap.md`](../../roadmap.md) (`1 (CURRENT)`) |
| **Статус спринта** | `📋 запланирована` |
| **Дата открытия / закрытия** | 2026-12-13 / — |

---

## 1. Цель спринта

Защитить проекты на `L1DDER` от тихого затирания локальных правок ядра и случайного даунгрейда при `sync`/обновлении (`.l1dder-manifest.json`, `*.l1dder-new`, `--dry-run`, замок от даунгрейда, честный `skillsOnly`), развести словарь методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменный словарь проекта (`GLOSSARY.md`) с автомиграцией, навести гигиену в `retro`/Doctor/правилах/скиллах (`Ask Before Commit`, `DO NOT EDIT`, `Doctor additions`, `prototype/UI.md`, `requirements.md` → `🚧 реализация`), сократить `alwaysApply`-контекст `20-workflow.mdc` и закрепить правило начинать обсуждение каждой фичи простым языком («проблема → решение»).

---

## 2. Критерии готовности спринта (Sprint DoD)

Спринт `SPRINT-07` может быть переведён в `✅ реализована` только после закрытия всех задач, включая финальную `TASK-07.99`:

| # | Критерий | Способ проверки |
|---|----------|-----------------|
| 1 | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), защита от даунгрейда, честный вывод версии, фикс `skillsOnly` и заголовки `DO NOT EDIT` | `tests/safe-sync.test.ts`, `tests/cli.test.ts` (`make test`) |
| 2 | Разделение словарей (`l1dder/METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`), автомиграция пользовательских разделов, `doctor`, `/l1-onboard`, `sync-site-docs.mjs` и 0 ссылок на `l1dder/GLOSSARY.md` в ядре | `tests/glossary-split.test.ts`, `make test-e2e`, `make doctor` |
| 3 | Похудение `20-workflow.mdc` (< 110 строк), гигиена `10/30/Doctor/retro`, `Ask Before Commit`, правило простого объяснения «проблема → решение», `prototype/UI.md`, `requirements.md` → `🚧 реализация` и `npx l1dder@latest sync` на RU и EN | `tests/workflow-hygiene.test.ts`, `make ci` |
| 4 | **Doctor Checklist & E2E (`TASK-07.99`):** `make ci` + `make site-gate` + сквозные E2E-сценарии в CLI-песочницах и живой прогон в `playground/` без ошибок | `make ci` + `make site-gate` + E2E-прогон агентом |
| 5 | **Living Docs Sync (`TASK-07.99`):** обновлены `docs/concept/`, `docs/specs/FEAT-008-battle-polish/`, `l1dder/rules/` и сверена заготовка `breaking` + `agent` | Проверка `git diff` по документации и правилам |
| 6 | **Human UAT (`TASK-07.99`):** ручное тестирование пройдено и подтверждено человеком («ок») | Явный апрув человека в задаче `TASK-07.99` |

---

## 3. Таблица задач спринта (`TASK-07.MM` ↔ `FEAT-008.MM`)

| ID задачи спринта | ID шага спеки | Название задачи | Тип | Статус | Plan | Summary |
|:-----------------:|:-------------:|-----------------|:---:|--------|------|---------|
| `TASK-07.01` | `FEAT-008.01` | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда, честный вывод версии, фикс `skillsOnly` и заголовки `DO NOT EDIT` в `src/agents.ts` | `feat` | 📋 запланирована | — | — |
| `TASK-07.02` | `FEAT-008.02` | Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`), автомиграция в CLI, `doctor`, `/l1-onboard`, `sync-site-docs.mjs` и обновление всех ссылок (RU/EN) | `feat` | 📋 запланирована | — | — |
| `TASK-07.03` | `FEAT-008.03` | Похудение `20-workflow.mdc`, гигиена `10-conventions.mdc`, `30-tech-stack.mdc` (`Doctor additions`), `doctor-checklist-template.md`, `retro/SKILL.md` и `npx l1dder@latest sync` (RU/EN) | `feat` | 📋 запланирована | — | — |
| `TASK-07.04` | `FEAT-008.04` | Гигиена скиллов (`Ask Before Commit`, правило простого объяснения «проблема → решение» в `/l1-feature`/`spec-template.md`/`/l1-idea`, опция `prototype/UI.md`, `requirements.md` → `🚧 реализация` в `/l1-task`), обновление гайдов/сайта и сверка заготовки `breaking`/`agent` | `feat` | 📋 запланирована | — | — |
| `TASK-07.99` | `FEAT-008.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)* | `chore` | 📋 запланирована | — | — |

---

## 4. Сквозные E2E-сценарии приёмки (`Doctor E2E`)

> Утверждаются на `⛔ СТОП №1` (в `/l1-sprint` до начала кода, либо в `/l1-task` при открытии `TASK-07.99`). Шаблон: `l1dder/templates/tasks/doctor-e2e-scenarios-template.md`.

*(Ожидает утверждения на `⛔ СТОП №1` при запуске `/l1-sprint`.)*

---

## 5. Итог спринта (заполняется после закрытия `TASK-07.99`)

- **Что поставлено по `FEAT-008` (`IDEA-009`):** —
- **Обновления в долгосрочной доке (`concept` / `rules` / `specs`):** —
- **Новые идеи / техдолг, вынесенные в `docs/ideas.md` или `docs/backlog.md`:** —
