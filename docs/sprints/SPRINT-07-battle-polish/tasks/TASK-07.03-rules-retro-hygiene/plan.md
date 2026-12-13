# TASK-07.03: Похудение `20-workflow.mdc`, гигиена `10/30/Doctor/retro` и `npx l1dder@latest sync` — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.03` |
| **ID шага спеки** | `FEAT-008.03` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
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

**Цель:** сократить постоянный `alwaysApply`-контекст `20-workflow.mdc` более чем вдвое (убрать дублирование пошаговых цепочек, оставив инварианты, статусы и навигатор на `SKILL.md`), навести гигиену в `10-conventions.mdc`, `30-tech-stack.mdc` (`Doctor additions`), `doctor-checklist-template.md`, `retro/SKILL.md` и унифицировать `npx l1dder@latest sync` на RU и EN.

**Фильтр `ponytail`:**
- **Что переиспользуем:** `l1dder/skills/l1-*/SKILL.md` как единственный источник пошаговых алгоритмов цепочек; существующие файлы правил и шаблонов.
- **От чего намеренно отказываемся:** переписывания логики цепочек в `20-workflow.mdc` — удаление лучше добавления (`Deletion beats addition`).
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 4` (`tests/workflow-hygiene.test.ts`).

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1: Сократить `assets/i18n/{ru,en}/rules/20-workflow.mdc` до `< 110` строк: оставить (1) железные правила-предохранители (`Roadmap Gate` с `/l1-hotfix`, `/l1-chore`, `/l1-fast`, сквозные ID, `TASK-NN.99`, правило двух СТОПов), (2) справочник приоритетов и статусов символ-в-символ, (3) компактную таблицу-навигатор всех цепочек 0–7 со ссылками на `l1dder/skills/l1-*/SKILL.md`.
- [ ] Шаг 2: Обновить `assets/i18n/{ru,en}/rules/10-conventions.mdc` (§1 цельность модулей без искусственного дробления ради лимита строк; §9 приоритет проектных правил Git из `30-tech-stack.mdc`).
- [ ] Шаг 3: В шаблон `assets/i18n/{ru,en}/rules/30-tech-stack.mdc` добавить `## 4. Дополнительные проверки проекта (Doctor additions)` / `## 4. Project Doctor Additions (Doctor additions)`.
- [ ] Шаг 4: Обновить `assets/i18n/{ru,en}/templates/tasks/doctor-checklist-template.md` и `assets/i18n/{ru,en}/skills/retro/SKILL.md` (ссылка на `Doctor additions`, «0 ошибок; каждое предупреждение устранено или записано в техдолг», разделение `30/40` vs `/l1-evo`, точное название `4. Завершённые спринты` / `4. Completed Sprints`).
- [ ] Шаг 5: Заменить все голые `npx l1dder sync` на `npx l1dder@latest sync` в `assets/i18n/{ru,en}/**` (и в нашем `l1dder/rules/30-tech-stack.mdc`).
- [ ] Шаг 6: Создать `tests/workflow-hygiene.test.ts` (часть `Seam 4`), проверить старые тесты на совместимость с похудевшим `20-workflow.mdc`, прогнать `make ci && make site-gate`.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Контракты `Seam 4` для `10/20/30`, Doctor, `retro` и `npx l1dder@latest sync` зелёные | `npx vitest run tests/workflow-hygiene.test.ts` |
| 2 | Полный цикл качества, сборки, сайта, гейта и `doctor` проходит с 0 ошибок | `make ci && make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем:**
- `assets/i18n/{ru,en}/rules/{10,20,30}-*.mdc`
- `assets/i18n/{ru,en}/templates/tasks/doctor-checklist-template.md`
- `assets/i18n/{ru,en}/skills/retro/SKILL.md`
- Замена `npx l1dder sync` → `npx l1dder@latest sync` в `assets/i18n/{ru,en}/**` и `l1dder/rules/30-tech-stack.mdc`
- `tests/workflow-hygiene.test.ts` (+ корректировка существующих контрактных тестов при необходимости)
- Автогенерируемые `l1dder/`, `site/`, копии правил агентов

**НЕ трогаем:**
- `Ask Before Commit`, правило простого объяснения и `prototype/UI.md` (`TASK-07.04`), `assets/releases.json`.
