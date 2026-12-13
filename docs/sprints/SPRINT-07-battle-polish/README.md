# SPRINT-07: Боевая полировка L1DDER (безопасный `sync`, разделение словарей, гигиена правил/скиллов, похудение контекста и простое объяснение фич)

| Поле паспорта спринта | Значение |
|-----------------------|----------|
| **ID спринта** | `SPRINT-07` |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../ideas.md#idea-009) |
| **Позиция в Роадмапе** | [`docs/roadmap.md`](../../roadmap.md) (`1 (CURRENT)`) |
| **Режим** | `/l1-sprint` |
| **Статус спринта** | `✅ реализована` |
| **Дата открытия / закрытия** | 2026-12-13 / 2026-12-13 |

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
| `TASK-07.01` | `FEAT-008.01` | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда, честный вывод версии, фикс `skillsOnly` и заголовки `DO NOT EDIT` в `src/agents.ts` | `feat` | ✅ реализована | [plan](tasks/TASK-07.01-safe-sync-cli/plan.md) | [summary](tasks/TASK-07.01-safe-sync-cli/summary.md) |
| `TASK-07.02` | `FEAT-008.02` | Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`), автомиграция в CLI, `doctor`, `/l1-onboard`, `sync-site-docs.mjs` и обновление всех ссылок (RU/EN) | `feat` | ✅ реализована | [plan](tasks/TASK-07.02-glossary-split/plan.md) | [summary](tasks/TASK-07.02-glossary-split/summary.md) |
| `TASK-07.03` | `FEAT-008.03` | Похудение `20-workflow.mdc`, гигиена `10-conventions.mdc`, `30-tech-stack.mdc` (`Doctor additions`), `doctor-checklist-template.md`, `retro/SKILL.md` и `npx l1dder@latest sync` (RU/EN) | `feat` | ✅ реализована | [plan](tasks/TASK-07.03-rules-retro-hygiene/plan.md) | [summary](tasks/TASK-07.03-rules-retro-hygiene/summary.md) |
| `TASK-07.04` | `FEAT-008.04` | Гигиена скиллов (`Ask Before Commit`, правило простого объяснения «проблема → решение» в `/l1-feature`/`spec-template.md`/`/l1-idea`, опция `prototype/UI.md`, `requirements.md` → `🚧 реализация` в `/l1-task`), обновление гайдов/сайта и сверка заготовки `breaking`/`agent` | `feat` | ✅ реализована | [plan](tasks/TASK-07.04-skills-and-docs/plan.md) | [summary](tasks/TASK-07.04-skills-and-docs/summary.md) |
| `TASK-07.99` | `FEAT-008.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)* | `chore` | ✅ реализована | [plan](tasks/TASK-07.99-doctor/plan.md) | [summary](tasks/TASK-07.99-doctor/summary.md) |

---

## 4. Сквозные E2E-сценарии приёмки (`Doctor E2E`)

> Утверждены на `⛔ СТОП №1` (2026-12-13). Шаблон: `l1dder/templates/tasks/doctor-e2e-scenarios-template.md`.

| ID | Название | Цепочка действий (экраны / швы по порядку) | Что сверяем на каждом шаге (конкретные числа и факты) | Покрывает |
|:--:|----------|--------------------------------------------|-------------------------------------------------------|:---------:|
| **E1** | Безопасный `sync`: манифест, `--dry-run`, `*.l1dder-new` и `--force` | В песочнице `E2E-safe-sync`: `node dist/cli.js init --yes` → проверка `.l1dder-manifest.json` → локальная правка `l1dder/rules/10-conventions.mdc` (`E2E-custom-rule`) → `sync --lang en --dry-run --yes` → `sync --lang en --yes` → `sync --lang en --force --yes` | После `init` в `.l1dder-manifest.json` `> 40` отсортированных ключей и `0` файлов из `STACK_PROTECTED_FILES`; `--dry-run` возвращает `exit 0`, печатает конфликт и меняет `0` файлов; `sync` без `--force` сохраняет `E2E-custom-rule` в `10-conventions.mdc`, создаёт ровно `1` конфликт `10-conventions.mdc.l1dder-new` и печатает его путь; `--force` обновляет файл, обновляет sha256 в манифесте и удаляет `*.l1dder-new` (`0` оставшихся) | US-1 |
| **E2** | Замок от даунгрейда, честное направление версии и `skillsOnly` | В песочнице `E2E-version-guard`: `init --yes` → выставить в `config.json` `version = "9.9.9"` → `sync --yes` (без `--force`) → `sync --force --yes` → выставить `version = "1.2.0"` → `update --skills --yes` → проверить `config.json` и `.l1dder-manifest.json` | Даунгрейд без `--force` возвращает `exit 1`, выводит ошибку с `npx l1dder@latest update` и меняет `0` файлов; с `--force` возвращает `exit 0` и явно пишет «понижен»; `update --skills` сохраняет `config.json.version === "1.2.0"` и обновляет в манифесте только ключи `skills/**` | US-1 |
| **E3** | Разделение словарей, автомиграция со старого проекта и сайт | В песочнице `E2E-glossary-migration` без `.l1dder-manifest.json`: положить старый `l1dder/GLOSSARY.md` (стандартные разделы + пользовательский `## E2E-Термин-Проекта`) + кастомный `30-tech-stack.mdc` → `sync --dry-run --yes` → `sync --yes` → `doctor` → на корне репо `make test-e2e && make site-gate` | `--dry-run` показывает перенос `1` пользовательского раздела и меняет `0` файлов; реальный `sync` переносит `## E2E-Термин-Проекта` в корневой `GLOSSARY.md` (ровно `1` раз, без дублей), создаёт `l1dder/METHODOLOGY-GLOSSARY.md`, удаляет старый `l1dder/GLOSSARY.md`, не создаёт `*.l1dder-new` (`conflicts = 0`) и сохраняет `30-tech-stack.mdc`; `doctor` даёт `exit 0` (`0 fail`, `0 warn` по словарю); `make test-e2e` и `make site-gate` зелёные, `/glossary` и `/en/glossary` на месте | US-2 |
| **E4** | Похудение `20-workflow.mdc`, заголовки `DO NOT EDIT` и чистота ссылок (RU/EN) | В песочницах `E2E-agents-ru` и `E2E-agents-en`: `init --lang ru --agents all --yes` и `init --lang en --agents all --yes` → аудит копий правил во всех 7 агентах → проверка длины `20-workflow.mdc` → `Grep` по `assets/i18n/{ru,en}/` | `20-workflow.mdc` на RU и EN имеет `< 110` строк (экономия `≥ 50%`); все генерируемые копии правил (`.cursor/rules/l1dder/*.mdc`, `.claude/rules/l1dder/*.md`, Windsurf, Cline/Roo, `AGENTS.md`, `CLAUDE.md`, Copilot) содержат `GENERATED BY npx l1dder@latest sync — DO NOT EDIT`, а YAML frontmatter в `.cursor/rules/l1dder/*.mdc` валиден; `0` ссылок на `l1dder/GLOSSARY.md` и `0` голых `npx l1dder sync` в `assets/i18n/{ru,en}/` | US-3, US-4 |
| **E5** | Живой прогон обновлённых скиллов агентом в песочнице (на Grok 4.7) | В песочнице `E2E-live-skills` с новой установкой L1DDER и тестовой UI-идеей `E2E-IDEA-001` запустить живого субагента на Grok 4.7: проход `/l1-feature` до `⛔ СТОП`, затем после «ок» до Exit Gate + проверка `retro` | Агент начинает разбор с простого объяснения «какую проблему решаем → какое решение предлагаем», предлагает опцию `prototype/UI.md`, в Exit Gate показывает точечный `git add <пути>` и ждёт «ок» (не коммитит молча и не зовёт `git add .`), а в `retro` направляет проектные правки только в `30-tech-stack.mdc` / `40-skills-router.mdc` | US-3, US-4 |

---

## 5. Итог спринта (заполняется после закрытия `TASK-07.99`)

- **Что поставлено по `FEAT-008` (`IDEA-009`):** безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда на `sync`/`update`/`update --skills`/`skills update`, честное направление версии, сохранение `config.json.version` при `skillsOnly`, баннеры `DO NOT EDIT` во всех 7 агентах; разделение `l1dder/METHODOLOGY-GLOSSARY.md` и корневого `GLOSSARY.md` с автомиграцией `##`-разделов; похудение `20-workflow.mdc` (RU: 212 → 61 строка, EN: 61 строка), `Doctor additions` в `30-tech-stack.mdc`, гигиена `10-conventions.mdc`/`retro`/Doctor; единый `Ask Before Commit` во всех 8 управляющих скиллах, правило простого объяснения «проблема → решение» (`/l1-feature`, `spec-template.md`, `/l1-idea`), опция `prototype/UI.md`, перевод `requirements.md` в `🚧 реализация` в `/l1-task` и унификация `npx l1dder@latest sync`.
- **Обновления в долгосрочной доке (`concept` / `rules` / `specs`):** `docs/concept/architecture.md`, `docs/concept/data-model.md`, `l1dder/rules/30-tech-stack.mdc` (§7 `Doctor additions`), `docs/specs/FEAT-008-battle-polish/{requirements,design,tasks}.md` (с заготовкой `breaking` + `agent` для будущего релиза).
- **Новые идеи / техдолг, вынесенные в `docs/ideas.md` или `docs/backlog.md`:** 0 новых `[no-trigger]` маркеров; 6 дефектов (`D1..D6`), найденных двухосевым ревью на `TASK-07.99`, полностью исправлены и покрыты регрессионными тестами; сквозные E2E-прогоны пройдены на Grok 4.7 (E1–E5) и Composer 2.5 (6-ходовый живой прогон мокового приложения).
