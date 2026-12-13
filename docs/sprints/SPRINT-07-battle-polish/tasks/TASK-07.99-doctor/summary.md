# Summary: TASK-07.99 — Гигиена спринта и Doctor Checklist (`SPRINT-07`)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.99` |
| **ID шага спеки** | `FEAT-008.99` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано и проверено в `TASK-07.99`

- **Блок 1 (`Code & Repo Doctor` + двухосевой `code-review` + `ponytail-audit` + `ponytail-debt`):**
  - `make ci && make site-gate`: 0 ошибок (`tsc --noEmit`, `build`, **18 тестовых файлов / 429 тестов зелёные**, сайт **18 страниц — no worse than the baseline**, `doctor` 3/3 pass, `assets/releases.json` не тронут).
  - Двухосевой `code-review` на сабагенте **Grok 4.7** выявил **6 дефектов (`D1..D6`)** — все 6 закрыты по `RED → GREEN` с 5 новыми регрессионными тестами.
  - `ponytail-audit`: `Lean already. Ship.` (0 лишних слоёв и 0 новых runtime-зависимостей).
  - `ponytail-debt`: 1 маркер (`scripts/sync-release-meta.mjs:33`) с явным триггером апгрейда (`0 [no-trigger]`).
- **Блок 2 (Сквозные E2E-прогоны агентами):**
  - **E1–E4** (CLI-песочницы на **Grok 4.7** + повторный прогон E1–E3 после фикса `D1..D6`): все шаги ✅ (манифест 66 ключей / 0 стека, `--dry-run` 0 записей, `*.l1dder-new` = 1 → `--force` = 0, замок даунгрейда на `sync` и `update --skills`, `skillsOnly` не создаёт частичный манифест и сохраняет версию, автомиграция `l1dder/GLOSSARY.md` без дублей, баннеры `DO NOT EDIT` на 16 файлах правил во всех 7 агентах, `20-workflow.mdc` = 61 строка RU/EN).
  - **E5** (живой прогон `/l1-feature` + `retro` на **Grok 4.7**): все шаги ✅.
  - **Дополнительный 6-ходовый живой E2E на Composer 2.5** на моковом Node.js приложении `e2e-notes-mockapp` (`/l1-feature IDEA-001` → `Ask Before Commit` → `/l1-planning` → `/l1-sprint` `⛔ СТОП №1` → реализация `exportMarkdown` + 5/5 тестов `make ci` + `TASK-01.99` → `⛔ СТОП №2` → каскадное закрытие 6 файлов, 6 атомарных коммитов, `local doctor` 3/3 pass, `sync --dry-run` 0 конфликтов): все шаги ✅.
- **Блок 3 (`Living Docs Sync` + `retro`):**
  - Обновлены `docs/concept/architecture.md`, `docs/concept/data-model.md`, `l1dder/rules/30-tech-stack.mdc` (раздел 7 `Doctor additions`); сверены `docs/specs/FEAT-008-battle-polish/{requirements,design,tasks}.md` (включая заготовку `breaking` + `agent` для будущего релиза).
- **Блок 4 (`Human UAT`):** ручная приёмка подтверждена пользователем («ок»).

---

## 2. Таблица закрытых дефектов (`D1..D6`)

| ID | Источник | Дефект | Фикс | Статус |
|:--:|:--------:|--------|------|:------:|
| **D1** | ревью (high) | `update --skills` и `skills update --skills` обходили замок даунгрейда | Убрано `!flags.skillsOnly` из проверки даунгрейда в `src/cli.ts` + регрессионный тест | ✅ |
| **D2** | ревью (high) | `update --skills` без манифеста создавал частичный `.l1dder-manifest.json` | Не создавать манифест с нуля при `skillsOnly` в `src/installer.ts` + регрессионный тест | ✅ |
| **D3** | ревью (medium) | Битый `.l1dder-manifest.json` падал уже после записи `config.json` | `readManifest` перенесён до `writeProjectConfig` + регрессионный тест | ✅ |
| **D4** | ревью (medium) | После `update --skills` печатался блок `🤖` шагов фреймворка | Добавлен `!flags.skillsOnly` перед `formatAgentUpdateSteps` + регрессионный тест | ✅ |
| **D5** | ревью (low) | Дубли одинаковых `##`-заголовков внутри одного старого `l1dder/GLOSSARY.md` оба попадали в корневой `GLOSSARY.md` | Добавлено `alreadyThere.add(key)` в `migrateLegacyGlossary` + регрессионный тест | ✅ |
| **D6** | ревью (low) | В 5 местах документации/скиллов отсутствовал префикс `4.` у «Завершённые спринты» / `Completed Sprints` | Добавлен префикс `4.` во всех 5 файлах (RU/EN) | ✅ |

---

## 3. Обязательный чек-лист каскадного закрытия спринта (Exit Gate)

- [x] **1. `summary.md`:** создан `docs/sprints/SPRINT-07-battle-polish/tasks/TASK-07.99-doctor/summary.md`.
- [x] **2. `docs/sprints/SPRINT-07-battle-polish/README.md`:** `TASK-07.99` и `SPRINT-07` → `✅ реализована`, заполнен «Итог спринта».
- [x] **3. `docs/specs/FEAT-008-battle-polish/{tasks,requirements}.md`:** `[x]` у `FEAT-008.99`, статус `FEAT-008` в `requirements.md` → `✅ реализована`.
- [x] **4. `docs/backlog.md`:** `TASK-07.99`, `SPRINT-07` и `FEAT-008` → `✅ реализована`.
- [x] **5. `docs/roadmap.md`:** `SPRINT-07` перенесён в «4. Завершённые спринты», обновлены «Текущий фокус» и «История изменений».
- [x] **6. `docs/ideas.md`:** `IDEA-009` → `✅ реализована`.

---

## 4. Что дальше по Роадмапу (`docs/roadmap.md`)

- В `Discovery Queue` на позиции **1** стоит [`IDEA-007`](../../../../ideas.md#idea-007) (*Адаптерный слой для встроенных скиллов в `AGENTS.md`: исходники без правок и `make skills-sync`*) — следующий шаг `/l1-feature IDEA-007` (или выпуск релиза `v2.0.0` по отдельной команде).
