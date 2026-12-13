# SPRINT-06: Автономный режим `/l1-sprint` и сквозные E2E-сценарии в Doctor Checklist

| Поле паспорта спринта | Значение |
|-----------------------|----------|
| **ID спринта** | `SPRINT-06` |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../ideas.md#idea-010) |
| **Позиция в Роадмапе** | [`docs/roadmap.md`](../../roadmap.md) (`4. Завершённые спринты`) |
| **Статус спринта** | `✅ реализована` |
| **Дата открытия / закрытия** | 2026-12-12 / 2026-12-13 |

---

## 1. Цель спринта

Дать пользователю любого проекта на `L1DDER` после `/l1-planning` рекомендуемый путь по умолчанию **`/l1-sprint`** (утверждение сквозных E2E-сценариев → автономное выполнение всех задач спринта с подробными `plan.md`/`summary.md` и Блоками 1–3 `TASK-NN.99` до зелёного E2E → остановка на Human UAT), сохранив `/l1-task` для ручного пошагового контроля, и перевести `Doctor Checklist` на полноценные сквозные E2E-сценарии с таблицей дефектов и правилом разбора замечаний UAT.

---

## 2. Критерии готовности спринта (Sprint DoD)

Спринт `SPRINT-06` может быть переведён в `✅ реализована` только после закрытия всех задач, включая финальную `TASK-06.99`:

| # | Критерий | Способ проверки |
|---|----------|-----------------|
| 1 | Шаблон `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` и Ветка Б `l1-task` на RU/EN покрыты контрактными тестами (`Seam 1`) | `tests/doctor-e2e.test.ts` + `make ci` |
| 2 | Скилл `/l1-sprint` на RU/EN зарегистрирован в `skills.json` (23 скилла), `src/agents.ts` и `src/installer.ts` (`Seam 2`, `Seam 3`) | `tests/sprint-skill.test.ts` + `tests/cli.test.ts` |
| 3 | Развилка `/l1-sprint` (по умолчанию) vs `/l1-task` (на ручнике) синхронизирована во всех правилах, `l1-planning`, словаре, гайдах и на сайте (`Seam 4`) | `make ci` + `make site-gate` |
| 4 | **Doctor Checklist & E2E (`TASK-06.99`):** автономные сквозные E2E-прогоны `/l1-sprint` и Doctor E2E в песочнице на 2 живых моделях зелёные | Прогон субагентами в `TASK-06.99` + `make ci` |
| 5 | **Living Docs Sync & Human UAT (`TASK-06.99`):** долгосрочная дока обновлена, ручное тестирование подтверждено человеком («ок») | Проверка `git diff` + апрув человека |

---

## 3. Таблица задач спринта (`TASK-06.MM` ↔ `FEAT-007.MM`)

| ID задачи спринта | ID шага спеки | Название задачи | Тип | Статус | Plan | Summary |
|:-----------------:|:-------------:|-----------------|:---:|--------|------|---------|
| `TASK-06.01` | `FEAT-007.01` | Шаблон `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` (сквозной E2E, таблица дефектов, UAT-разбор, логин/2FA) и Ветка Б `l1-task` на RU/EN + контрактные тесты | `feat` | ✅ реализована | [plan](tasks/TASK-06.01-doctor-e2e-templates/plan.md) | [summary](tasks/TASK-06.01-doctor-e2e-templates/summary.md) |
| `TASK-06.02` | `FEAT-007.02` | Скилл `/l1-sprint` на RU и EN, регистрация в `skills.json`, `src/agents.ts` и `src/installer.ts` + контрактные и CLI-тесты | `feat` | ✅ реализована | [plan](tasks/TASK-06.02-sprint-skill/plan.md) | [summary](tasks/TASK-06.02-sprint-skill/summary.md) |
| `TASK-06.03` | `FEAT-007.03` | Развилка `/l1-sprint` (по умолчанию) vs `/l1-task` (на ручнике) в `00/20/40`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` и сверка шагов `agent` для будущего релиза | `feat` | ✅ реализована | [plan](tasks/TASK-06.03-sprint-rules-and-planning/plan.md) | [summary](tasks/TASK-06.03-sprint-rules-and-planning/summary.md) |
| `TASK-06.04` | `FEAT-007.04` | Документация `/l1-sprint` и сквозного E2E простым языком в `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/*` и на сайте | `docs` | ✅ реализована | [plan](tasks/TASK-06.04-sprint-docs/plan.md) | [summary](tasks/TASK-06.04-sprint-docs/summary.md) |
| `TASK-06.99` | `FEAT-007.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: автономные сквозные E2E-прогоны `/l1-sprint` и Doctor E2E в песочнице на 2 живых моделях | `chore` | ✅ реализована | [plan](tasks/TASK-06.99-doctor/plan.md) | [summary](tasks/TASK-06.99-doctor/summary.md) |

---

## 4. Итог спринта (заполняется после закрытия `TASK-06.99`)

- **Что поставлено по `FEAT-007` (`IDEA-010`):** двуязычный скилл `/l1-sprint` (путь по умолчанию после `/l1-planning` с 23 скиллами в коробке, регистрация в CLI/агентах/`doctor`, явное возобновление после обрыва интернета и жёсткий стоп на `⛔ СТОП №2`), шаблон сквозных E2E-сценариев `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` (Блок 2, таблица «Найденные дефекты», защита логина/2FA, разбор замечаний UAT) и Ветка Б `l1-task`, развилка `/l1-sprint` vs `/l1-task` во всех правилах, словаре, `l1-planning`, `sprint-template.md`, гайдах и на сайте.
- **Обновления в долгосрочной доке (`concept` / `rules` / `specs`):** обновлены `docs/concept/idea.md`, `docs/concept/data-model.md`, синхронизирована спека `docs/specs/FEAT-007-sprint-mode/`, исправлено 7 дефектов (`D1..D7`), найденных двухосевым `code-review` и живыми E2E-прогонами на `Composer 2.5 Fast` и `Gemini 3 Flash`.
- **Новые идеи / техдолг, вынесенные в `docs/ideas.md` или `docs/backlog.md`:** новых нет; следующая идея в `Discovery Queue` — `IDEA-009` (пойдёт сразу через `/l1-sprint`).
