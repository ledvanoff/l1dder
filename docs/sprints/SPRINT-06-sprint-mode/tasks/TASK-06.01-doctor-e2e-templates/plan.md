# TASK-06.01: Шаблон сквозных E2E-сценариев, обновлённый Doctor Checklist и Ветка Б `l1-task` — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.01` |
| **ID шага спеки** | `FEAT-007.01` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **Тип задачи** | `feat` |
| **Статус задачи** | `✅ реализована` |
| **Git-ветка** | `dev` (внутренняя разработка L1DDER по `30-tech-stack.mdc`) |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `codebase-design`, `tdd`, `writing-for-agents` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** Ввести единый шаблон сквозных E2E-сценариев `doctor-e2e-scenarios-template.md` (RU/EN), обновить `doctor-checklist-template.md` (Блок 2 + раздел «Найденные дефекты» + правило логина/2FA) и Ветку Б `l1-task/SKILL.md` (утверждение E2E-сценариев на `⛔ СТОП №1`, повторный зелёный E2E до UAT, разбор замечаний UAT «дефект vs новая хотелка») с контрактными тестами на шве `Seam 1`.

**Фильтр `ponytail` (заполнить до написания кода):**
- **Что переиспользуем из репозитория / платформы / установленных пакетов:** существующую структуру `assets/i18n/{ru,en}/templates/tasks/`, пайплайн `npm run build` (`sync-root-l1dder.mjs`), и стиль контрактных тестов Vitest из `tests/fast-skill.test.ts` / `tests/concept-templates.test.ts`.
- **От чего намеренно отказываемся (`Ponytail skipped` / YAGNI):** не меняем CLI-код (регистрация `doctor` для нового шаблона пойдёт в `TASK-06.02` вместе с `/l1-sprint`), не переименовываем `make test-e2e`, не хардкодим инструмент браузера конкретной IDE (инструмент остаётся в `30-tech-stack.mdc`), не добавляем третью остановку в `/l1-task` Ветка Б.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 1` (`tests/doctor-e2e.test.ts`) — проверяет контракт всех 6 RU/EN файлов (`doctor-e2e-scenarios-template.md`, `doctor-checklist-template.md`, `skills/l1-task/SKILL.md`): наличие шаблона с колонками и примерами, ссылки на него, таблицу «Найденные дефекты», повторный зелёный прогон до UAT, правило логина/2FA, префикс `E2E-` и разбор замечаний UAT («дефект vs новая хотелка») + паритет структуры RU/EN.

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1 (`RED`): Написать контрактный тест `tests/doctor-e2e.test.ts` по `Seam 1` (убедиться, что он падает `RED` до правок).
- [ ] Шаг 2 (`GREEN` — шаблон сценариев): Создать `assets/i18n/ru/templates/tasks/doctor-e2e-scenarios-template.md` и `assets/i18n/en/templates/tasks/doctor-e2e-scenarios-template.md` (таблица 3–5 сквозных цепочек с числами/фактами + универсальные эталонные примеры).
- [ ] Шаг 3 (`GREEN` — шаблон Doctor): Обновить `assets/i18n/ru/templates/tasks/doctor-checklist-template.md` и `assets/i18n/en/templates/tasks/doctor-checklist-template.md` (новый Блок 2: ссылка на шаблон сценариев, повторный зелёный прогон до UAT, префикс `E2E-`, правило логина/2FA; новый раздел «Найденные дефекты» / «Found Defects»).
- [ ] Шаг 4 (`GREEN` — Ветка Б `l1-task`): Обновить `assets/i18n/ru/skills/l1-task/SKILL.md` и `assets/i18n/en/skills/l1-task/SKILL.md` (Фаза Б.1: включить E2E-сценарии в `plan.md` на `⛔ СТОП №1`, если их нет в `SPRINT README.md`; Фаза Б.2/Б.3: таблица дефектов, `RED → GREEN`, повторный зелёный прогон до UAT, правило логина/2FA; после `⛔ СТОП №2`: разбор замечаний UAT «дефект → чиним здесь; новая хотелка → `/l1-idea`»).
- [ ] Шаг 5 (`Sanitize & Verify`): Прогнать `make ci` (включая `sync-root-l1dder.mjs`, `tests/doctor-e2e.test.ts` и все 324+ тестов) + ревью диффа по `ponytail-review`.
- [ ] ⛔ **СТОП №2:** Показать пользователю отчёт самопроверки DoD + обязательный 2-строчный футер `ponytail` (`Ponytail skipped` / `Risk`) и дождаться слова «ок».
- [ ] Шаг 6 (только после второго «ок»): Создать `summary.md` и обновить статус `TASK-06.01` (`FEAT-007.01`) на `✅ реализована` в 4 файлах (`SPRINT-06 README`, `FEAT-007/tasks.md`, `docs/backlog.md`, `docs/roadmap.md`).

---

## 3. Критерии готовности (DoD)

**Агент проверяет (исполняемые команды):**

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Новый контрактный тест `Seam 1` проходит на RU и EN | `npx vitest run tests/doctor-e2e.test.ts` |
| 2 | Сборка синхронизирует новые/обновлённые шаблоны и скиллы в `./l1dder/`, агенты и `./site/` | `make build` |
| 3 | Полный цикл проверки проходит с 0 ошибок | `make ci` |
| 4 | Сайт не хуже снимка | `make site-gate` |

**Пользователь проверяет (при необходимости):**
- Просмотр обновлённого Блока 2 и таблицы дефектов в `assets/i18n/ru/templates/tasks/doctor-checklist-template.md` и `doctor-e2e-scenarios-template.md`.

---

## 4. Артефакты и границы Scope

**Трогаем (создаём или меняем только эти файлы):**
- `tests/doctor-e2e.test.ts` — контрактные тесты `Seam 1` (RU + EN)
- `assets/i18n/ru/templates/tasks/doctor-e2e-scenarios-template.md` — новый шаблон сквозных E2E-сценариев (RU)
- `assets/i18n/en/templates/tasks/doctor-e2e-scenarios-template.md` — новый шаблон сквозных E2E-сценариев (EN)
- `assets/i18n/ru/templates/tasks/doctor-checklist-template.md` — обновлённый Блок 2 + таблица «Найденные дефекты» (RU)
- `assets/i18n/en/templates/tasks/doctor-checklist-template.md` — обновлённый Блок 2 + таблица «Found Defects» (EN)
- `assets/i18n/ru/skills/l1-task/SKILL.md` — обновлённая Ветка Б (RU)
- `assets/i18n/en/skills/l1-task/SKILL.md` — обновлённая Ветка Б (EN)
- Синхронизированные артефакты сборки `make build` (`l1dder/`, `.agents/`, `.claude/`, `site/`)

**НЕ трогаем (вне Scope):**
- `src/*`, `skills.json`, `l1-sprint` (это `TASK-06.02`)
- `rules/{00,20,40}-*.mdc`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` (это `TASK-06.03`)
- `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/*` (это `TASK-06.04`)
- `assets/releases.json` (релиз не выпускается в этой задаче)

---

## 5. Риски и открытые вопросы

- В `tests/cli.test.ts` проверяется точное число создаваемых файлов (`Files created: 70`) при `npx l1dder init` — добавление 1 нового шаблона `doctor-e2e-scenarios-template.md` увеличит число поставляемых файлов на `+1` (с `70` до `71`). Если существующий тест проверяет точное число, проверим его при `make ci` и при необходимости скорректируем ожидание (или подтвердим в `tests/cli.test.ts`).
