# FEAT-007: Автономный прогон спринта (`/l1-sprint`) и сквозные E2E-сценарии Doctor — Декомпозиция на шаги (`FEAT-007.MM`)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-007` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-010`](../../ideas.md#idea-010) |
| **Запись в Бэклоге** | [`docs/backlog.md#feat-007`](../../backlog.md#feat-007) |

## Спринт `SPRINT-06`: Автономный режим `/l1-sprint` и сквозные E2E-сценарии в Doctor Checklist

**Цель спринта:** пользователь любого проекта на `L1DDER` после `/l1-planning` получает путь по умолчанию `/l1-sprint` (утвердил сквозные E2E-сценарии → агент автономно выполнил все задачи спринта с подробными `plan.md`/`summary.md` и Блоки 1–3 `TASK-NN.99` до зелёного E2E → остановка на Human UAT), сохраняя `/l1-task` для ручного пошагового режима и получая обновлённый Doctor Checklist со сквозными E2E-сценариями и таблицей дефектов.

| Статус | ID шага спеки | ID задачи спринта (`SPRINT-06`) | Тип | Название задачи | Ключевые артефакты |
|:------:|:-------------:|:-------------------------------:|:---:|-----------------|--------------------|
| [x] | `FEAT-007.01` | `TASK-06.01` | `feat` | Шаблон `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` (сквозной E2E, таблица дефектов, UAT-разбор, логин/2FA) и Ветка Б `l1-task` на RU/EN + контрактные тесты | `assets/i18n/{ru,en}/templates/tasks/doctor-e2e-scenarios-template.md`, `doctor-checklist-template.md`, `skills/l1-task/SKILL.md`, `tests/doctor-e2e.test.ts` |
| [ ] | `FEAT-007.02` | `TASK-06.02` | `feat` | Скилл `/l1-sprint` на RU и EN, регистрация в `skills.json`, `src/agents.ts` и `src/installer.ts` + контрактные и CLI-тесты | `assets/i18n/{ru,en}/skills/l1-sprint/SKILL.md`, `skills.json`, `src/agents.ts`, `src/installer.ts`, `tests/sprint-skill.test.ts`, `tests/cli.test.ts` |
| [ ] | `FEAT-007.03` | `TASK-06.03` | `feat` | Развилка `/l1-sprint` (по умолчанию) vs `/l1-task` (на ручнике) в `00/20/40`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` и сверка шагов `agent` для будущего релиза | `assets/i18n/{ru,en}/rules/{00,20,40}-*.mdc`, `GLOSSARY.md`, `skills/l1-planning/SKILL.md`, `templates/sprints/sprint-template.md` |
| [ ] | `FEAT-007.04` | `TASK-06.04` | `docs` | Документация `/l1-sprint` и сквозного E2E простым языком в `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/*` и на сайте | `README.md`, `assets/i18n/{ru,en}/METHODOLOGY.md`, `user-guide/*`, `onboarding/*`, `site/*` |
| [ ] | `FEAT-007.99` | `TASK-06.99` | `chore` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync):** автономные сквозные E2E-прогоны `/l1-sprint` и Doctor E2E в песочнице на 2 живых моделях | `docs/sprints/`, `docs/concept/`, `make ci`, `make site-gate` |
