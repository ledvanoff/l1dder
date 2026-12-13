# TASK-07.99: Гигиена спринта и Doctor Checklist — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.99` |
| **ID шага спеки** | `FEAT-008.99` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `chore` (Обязательная гигиеническая задача завершения спринта) |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |

---

## 1. Цель задачи

Провести полную техническую ревизию кода после выполнения задач `TASK-07.01 .. TASK-07.04` спринта `SPRINT-07` (`FEAT-008` ← `IDEA-009`), прогнать утверждённые сквозные E2E-сценарии E1–E5 агентом до повторного зелёного прогона, обновить долгосрочную документацию (`docs/concept/`, `docs/specs/`, `l1dder/rules/`) и передать сценарий приёмочного тестирования человеку (Human UAT) на `⛔ СТОП №2`.

---

## 2. Пошаговый чек-лист (4 обязательных блока Doctor Checklist)

### Блок 1. Техническое здоровье, чистота кода и двухосевой `code-review` (Code & Repo Doctor)
- [x] 1.1. Запустить `make ci` и `make site-gate` (`Doctor additions` из `l1dder/rules/30-tech-stack.mdc` §7) — 0 ошибок; 0 необработанных предупреждений.
- [x] 1.2. Провести двухосевое ревью диффа спринта (`code-review`: Ось 1 `Standards` + `ponytail-audit` и Ось 2 `Spec` по `requirements.md`) — найдены и закрыты дефекты `D1..D6`.
- [x] 1.3. Собрать маркеры `shortcut:` / `ponytail:` по `ponytail-debt` — найден 1 маркер (`scripts/sync-release-meta.mjs:33`), триггер указан (`0 [no-trigger]`).

### Блок 2. Сквозной E2E-прогон агентом (сценарии E1–E5 из `SPRINT-07/README.md`)
- [x] 2.1. Пересобрать CLI и сайт (`make ci && make site-gate`).
- [x] 2.2. Прогнать E1–E4 в изолированных временных CLI-песочницах и E5 (живой прогон обновлённых скиллов `/l1-feature` и `retro` на Grok 4.7).
- [x] 2.3. Все найденные дефекты `D1..D6` закрыты по `RED → GREEN`, прогнан `make ci && make site-gate` и повторный зелёный прогон E1–E3 до Human UAT.

### Блок 3. Обязательное обновление долгосрочной документации (Living Docs Sync + `retro`)
- [x] 3.1. Обновлены `docs/concept/architecture.md` и `docs/concept/data-model.md` (`.l1dder-manifest.json`, `METHODOLOGY-GLOSSARY.md` vs корневой `GLOSSARY.md`, `DO NOT EDIT` баннеры, `--dry-run`, защита от даунгрейда).
- [x] 3.2. Сверены `docs/specs/FEAT-008-battle-polish/{requirements,design,tasks}.md` с фактическим кодом (включая заготовку `breaking` + `agent`, `assets/releases.json` не тронут).
- [x] 3.3. Проведено `retro`: ключевой вывод — двухосевое `code-review` на сабагенте поймало 2 high-дефекта (`D1`, `D2`) на стыке `--skills` и даунгрейда/манифеста; оба закрыты регрессионными тестами.

### Блок 4. Приёмочное тестирование человеком (Human UAT) и Каскадное закрытие ID
- [x] 4.1. Подготовить и вывести в чат отчёт по Блокам 1–3, таблицу дефектов, результаты E1–E5 и сценарий Human UAT (`⛔ СТОП №2`).
- [x] 4.2. После «ок» человека выполнить каскадное закрытие 6 файлов и финальный коммит.

---

## Найденные дефекты

| ID | Источник (`ревью` / `E2E` / `UAT`) | Дефект | Причина | Фикс | Статус |
|:--:|:----------------------------------:|--------|---------|------|:------:|
| **D1** | ревью (Axis 1/2, high) | `update --skills` / `sync --skills` (и `skills update --skills`) обходили замок даунгрейда | Лишнее условие `!flags.skillsOnly` в проверке даунгрейда в `src/cli.ts` | Убрано `!flags.skillsOnly` в обоих местах `src/cli.ts` + регрессионный тест (`RED → GREEN`) | ✅ |
| **D2** | ревью (Axis 1/2, high) | `update --skills` на старом проекте без `.l1dder-manifest.json` писал частичный манифест (только `skills/**`), из-за чего следующий полный `sync` плодил `*.l1dder-new` по всему ядру | `writeManifest` вызывался безусловно даже при `skillsOnly && existingManifest === null` | Не создавать манифест с нуля при `skillsOnly` (его инициализирует первый полный `sync`) + регрессионный тест (`RED → GREEN`) | ✅ |
| **D3** | ревью (Axis 1, medium) | Битый `.l1dder-manifest.json` падал уже после перезаписи `config.json` | `writeProjectConfig` вызывался до `readManifest` в `src/installer.ts` | Перенесён `readManifest` до `writeProjectConfig` (`Fail fast`) + регрессионный тест (`RED → GREEN`) | ✅ |
| **D4** | ревью (Axis 1, medium) | После `update --skills` печатался блок `🤖` шагов обновления фреймворка, хотя `config.json.version` специально не менялся | В `src/cli.ts` отсутствовала проверка `!flags.skillsOnly` перед `formatAgentUpdateSteps` | Добавлено `!flags.skillsOnly` + регрессионный тест (`RED → GREEN`) | ✅ |
| **D5** | ревью (Axis 1, low) | Два одинаковых после нормализации `##`-заголовка внутри одного старого `l1dder/GLOSSARY.md` (`## Заказ` и `## **Заказ**`) оба копировались в корневой `GLOSSARY.md` | Множество `alreadyThere` не пополнялось внутри цикла фильтрации | Добавлено `alreadyThere.add(key)` в `migrateLegacyGlossary` + регрессионный тест (`RED → GREEN`) | ✅ |
| **D6** | ревью (Axis 2, low) | В 5 местах документации/скиллов упоминалась таблица «Завершённые спринты» / `Completed Sprints` без префикса `4.` | Неполная унификация заголовка в гайдах и EN-скиллах | Добавлен префикс `4.` во всех 5 местах (RU/EN) и пересобраны ассеты/сайт | ✅ |
