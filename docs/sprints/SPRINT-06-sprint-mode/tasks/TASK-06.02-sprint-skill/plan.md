# TASK-06.02: Скилл `/l1-sprint` на RU и EN и регистрация в CLI — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.02` |
| **ID шага спеки** | `FEAT-007.02` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **Тип задачи** | `feat` |
| **Статус задачи** | `✅ реализована` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `codebase-design`, `tdd`, `writing-for-agents` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** Создать двуязычный скилл **`/l1-sprint`** (`assets/i18n/{ru,en}/skills/l1-sprint/SKILL.md`) для автономного прогона запланированного спринта `SPRINT-NN` (от утверждения сквозных E2E-сценариев до Human UAT на `TASK-NN.99` с сохранением подробных `plan.md`/`summary.md` и коммитов по задачам), зарегистрировать его в `skills.json` (23 скилла), `src/agents.ts` и `src/installer.ts`, и покрыть контрактными и CLI-тестами (`Seam 2` и `Seam 3`).

**Фильтр `ponytail` (заполнить до написания кода):**
- **Что переиспользуем из репозитория / платформы / установленных пакетов:** существующие точки регистрации (`USER_INVOKED_COMMAND_SKILLS`, `buildEntryPointSummary` в `src/agents.ts`, `requiredFrameworkFiles` в `src/installer.ts`, секцию `"l1dder"` в `assets/i18n/{ru,en}/skills.json`) и шаблон `doctor-e2e-scenarios-template.md` из `TASK-06.01`.
- **От чего намеренно отказываемся (`Ponytail skipped` / YAGNI):** не создаём новых модулей CLI и флагов в `src/cli.ts`; не меняем поведение `/l1-task` и `/l1-fast`; обновление правил `00/20/40`, `GLOSSARY.md`, `l1-planning` и `sprint-template.md` оставляем в `TASK-06.03`.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):**
  - `Seam 2` (`tests/sprint-skill.test.ts`): контракт `/l1-sprint` на RU и EN + паритет структуры (вступление «Для чего эта команда», проверка `Roadmap Gate` без правок файлов при пустой `CURRENT` / чужом спринте, ровно 2 обязательные остановки `⛔ СТОП №1` и `⛔ СТОП №2`, запись утверждённых E2E-сценариев в `SPRINT README.md`, автономный цикл задач с подробными `plan.md`/`summary.md`, `Режим | /l1-sprint`, `tdd`, `ponytail`, `make ci`, `ponytail-review`, коммиты задач, условия внеплановой остановки, полный список Блоков 1–3 `TASK-NN.99` с повторным зелёным E2E до UAT, разбор UAT «дефект vs новая возможность», каскадное закрытие 6 файлов только после «ок», возобновляемость).
  - `Seam 3` (`tests/cli.test.ts`): `listDeclaredSkills()` возвращает **23** скилла; `renderAgentFilesMap()` раскладывает `l1-sprint` во все агенты; `buildEntryPointSummary()` на RU/EN называет `/l1-sprint` (по умолчанию) и `/l1-task` (на ручнике); `doctor` падает без `skills/l1-sprint/SKILL.md` или `templates/tasks/doctor-e2e-scenarios-template.md`.

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1 (`RED`): Написать `tests/sprint-skill.test.ts` (`Seam 2`) и добавить тесты `Seam 3` в `tests/cli.test.ts` — убедиться, что новые тесты падают (`RED`).
- [ ] Шаг 2 (`GREEN` — скилл `/l1-sprint`): Создать `assets/i18n/ru/skills/l1-sprint/SKILL.md` и `assets/i18n/en/skills/l1-sprint/SKILL.md` с 100% паритетом структуры.
- [ ] Шаг 3 (`GREEN` — регистрация в CLI и манифесте): Добавить `l1-sprint` в `assets/i18n/{ru,en}/skills.json`, `USER_INVOKED_COMMAND_SKILLS` и `buildEntryPointSummary()` в `src/agents.ts`, а также `skills/l1-sprint/SKILL.md` и `templates/tasks/doctor-e2e-scenarios-template.md` в `requiredFrameworkFiles` в `src/installer.ts`.
- [ ] Шаг 4 (`Sanitize & Verify`): Запустить `make ci` + `make site-gate` + ревью диффа по `ponytail-review`.
- [ ] ⛔ **СТОП №2:** Показать пользователю отчёт самопроверки DoD + обязательный 2-строчный футер `ponytail` (`Ponytail skipped` / `Risk`) и дождаться слова «ок».
- [ ] Шаг 5 (только после второго «ок»): Создать `summary.md`, обновить 4 трекера (`SPRINT-06 README`, `FEAT-007/tasks.md`, `docs/backlog.md`, `docs/roadmap.md`) и закоммитить задачу в `dev`.

---

## 3. Критерии готовности (DoD)

**Агент проверяет (исполняемые команды):**

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Контрактные тесты `/l1-sprint` (`Seam 2`, RU + EN + паритет) проходят | `npx vitest run tests/sprint-skill.test.ts` |
| 2 | CLI-тесты (`Seam 3`: 23 скилла, все агенты, `buildEntryPointSummary`, `doctor`) проходят | `npx vitest run tests/cli.test.ts` |
| 3 | Полный цикл качества, сборка и синхронизация проходят с 0 ошибок | `make ci` |
| 4 | Сайт не хуже снимка | `make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем (создаём или меняем только эти файлы):**
- `assets/i18n/ru/skills/l1-sprint/SKILL.md` — новый скилл (RU)
- `assets/i18n/en/skills/l1-sprint/SKILL.md` — новый скилл (EN)
- `assets/i18n/ru/skills.json` и `assets/i18n/en/skills.json` — добавить `"l1-sprint"`
- `src/agents.ts` — `USER_INVOKED_COMMAND_SKILLS` + `buildEntryPointSummary()` (RU и EN)
- `src/installer.ts` — `requiredFrameworkFiles` (`skills/l1-sprint/SKILL.md` и `templates/tasks/doctor-e2e-scenarios-template.md`)
- `tests/sprint-skill.test.ts` — контрактные тесты `Seam 2`
- `tests/cli.test.ts` — тесты `Seam 3` (23 скилла, агенты, `buildEntryPointSummary`, `doctor`)
- Синхронизированные артефакты `make build` (`l1dder/`, `.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`)

**НЕ трогаем (вне Scope):**
- `assets/i18n/{ru,en}/rules/{00,20,40}-*.mdc`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` (это `TASK-06.03`)
- `README.md`, `METHODOLOGY.md`, `user-guide/*`, `site/*` (это `TASK-06.04`)
- `assets/releases.json`

---

## 5. Риски и открытые вопросы

- `make build` обновит блок `<!-- l1dder:begin --> ... <!-- l1dder:end -->` в корневых `AGENTS.md` и `CLAUDE.md` — проверим, что верхний блок `AGENTS.md` выше маркера `l1dder:begin` не задет.
- Убедимся, что существующий тест `tests/fast-skill.test.ts` (который проверяет `buildEntryPointSummary()` в `tests/cli.test.ts`) не сломался от добавления `/l1-sprint` в сводку.
