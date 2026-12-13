# TASK-07.04: Гигиена скиллов (`Ask Before Commit`, простое объяснение фич, `prototype/UI.md`, `requirements.md`), гайды и сайт — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.04` |
| **ID шага спеки** | `FEAT-008.04` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `feat` |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `writing-for-agents`, `tdd`, `ponytail-review` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** довести гигиену всех управляющих скиллов на RU и EN (`Ask Before Commit`, правило простого объяснения «проблема → решение», опция `prototype/UI.md`, `requirements.md` → `🚧 реализация` в `/l1-task`, выравнивание `retro` и предупреждений в `/l1-task` и `/l1-sprint`), обновить пользовательскую документацию и сайт под безопасный `sync` и разделение словарей, и сверить заготовку `breaking` + `agent` в `design.md`.

**Фильтр `ponytail`:**
- **Что переиспользуем:** существующие скиллы, шаблоны, `tests/workflow-hygiene.test.ts` и `scripts/sync-site-docs.mjs`.
- **От чего намеренно отказываемся:** добавления нового поля в `config.json` для политики коммитов (политика остаётся в человекочитаемом `30-tech-stack.mdc`), преждевременной правки `assets/releases.json`.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 4` (`tests/workflow-hygiene.test.ts` — контракты всех управляющих скиллов и `spec-template.md` на RU и EN).

---

## 2. Состав работ (Пошаговый чек-лист)

- [x] Шаг 1: Добавить единый шаг `Ask Before Commit` (явный `git add <пути>`, запрет `git add .`/`-A`/`git commit -a`, ждать «ок» если в `30-tech-stack.mdc` не задана другая политика) во все управляющие скиллы RU/EN (`/l1-idea`, `/l1-feature`, `/l1-planning`, `/l1-task`, `/l1-sprint`, `/l1-hotfix`, `/l1-chore`, `/l1-fast`; в `/l1-sprint` коммиты `TASK-NN.01..K` согласуются на `⛔ СТОП №1`, а финальный — на `⛔ СТОП №2`).
- [x] Шаг 2: Добавить правило простого объяснения **«Простым языком: проблема → решение»** в Шаг 3 `/l1-feature`, `spec-template.md` (`requirements.md` §1) и кратко в Шаг 3 `/l1-idea` (RU/EN).
- [x] Шаг 3: В Шаге 3 `/l1-feature` (RU/EN) добавить явную опцию предложить быстрый одноразовый прототип по `l1dder/skills/prototype/UI.md` для визуальных/UI-фич.
- [x] Шаг 4: В `/l1-task` Фаза А.2 (RU/EN) добавить перевод паспорта `docs/specs/FEAT-NNN-<slug>/requirements.md` в `🚧 реализация` при старте первой задачи спринта; в `/l1-task` (Ветка Б) и `/l1-sprint` (Шаг 4) выровнять `retro` (`30/40` vs `/l1-evo`) и стандарт «0 ошибок; каждое предупреждение устранено или записано в техдолг».
- [x] Шаг 5: Обновить гайды (`assets/i18n/{ru,en}/{README,METHODOLOGY,user-guide/*}.md`), корневой `README.md` и `site/{,en/}agents-cli.md` под `.l1dder-manifest.json`, `*.l1dder-new`, `--dry-run`, замок от даунгрейда и `METHODOLOGY-GLOSSARY.md` vs корневой `GLOSSARY.md`.
- [x] Шаг 6: Дополнить `tests/workflow-hygiene.test.ts` (полное покрытие `Seam 4`), прогнать `make ci && make site-gate`, сверить заготовку `breaking` + `agent` в `design.md`.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Все контракты `Seam 4` (`Ask Before Commit`, простое объяснение, `prototype/UI.md`, `requirements.md`, `retro` в скиллах, RU/EN) зелёные | `npx vitest run tests/workflow-hygiene.test.ts` |
| 2 | Полный цикл качества, сборки, сайта, гейта и `doctor` проходит с 0 ошибок | `make ci && make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем:**
- `assets/i18n/{ru,en}/skills/l1-{idea,feature,planning,task,sprint,hotfix,chore,fast}/SKILL.md`
- `assets/i18n/{ru,en}/templates/specs/spec-template.md`
- `assets/i18n/{ru,en}/{README.md,METHODOLOGY.md,user-guide/*.md}`, `README.md`, `site/{,en/}agents-cli.md`
- `tests/workflow-hygiene.test.ts` (+ при необходимости затронутые тесты)
- Перегенерируемые `l1dder/`, `site/`, копии скиллов агентов

**НЕ трогаем:**
- `assets/releases.json`, `src/` (если нет багов).
