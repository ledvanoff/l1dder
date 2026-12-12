# TASK-06.03: Развилка `/l1-sprint` vs `/l1-task` в правилах, словаре, `l1-planning` и шаблоне спринта — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.03` |
| **ID шага спеки** | `FEAT-007.03` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **Тип задачи** | `feat` |
| **Статус задачи** | `✅ реализована` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `codebase-design`, `tdd`, `writing-for-agents`, `domain-modeling` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** Встроить развилку **`/l1-sprint` (путь по умолчанию после `/l1-planning`)** vs **`/l1-task` (режим «на ручнике»)** и раздел сквозных E2E-сценариев в `00-methodology.mdc`, `20-workflow.mdc`, `40-skills-router.mdc`, `GLOSSARY.md`, `skills/l1-planning/SKILL.md` и `templates/sprints/sprint-template.md` синхронно на RU и EN, обновить локальный `l1dder/rules/40-skills-router.mdc`, сверить точные шаги `agent` в `design.md` и покрыть `Seam 4` тестами.

**Фильтр `ponytail` (заполнить до написания кода):**
- **Что переиспользуем из репозитория / платформы / установленных пакетов:** существующий файл `tests/sprint-skill.test.ts`, страж паритета RU/EN в `tests/planning-reject.test.ts`, пайплайн `make build` (`sync-root-l1dder.mjs` + `sync-site-docs.mjs`).
- **От чего намеренно отказываемся (`Ponytail skipped` / YAGNI):** не меняем `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/*` и `site/*` (кроме автосинхронизируемого `site/glossary.md` — остальная документация в `TASK-06.04`); не трогаем `assets/releases.json`.
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** `Seam 4` в `tests/sprint-skill.test.ts` — проверяет на RU и EN наличие `/l1-sprint` (как пути по умолчанию) и `/l1-task` (ручной режим) в `00-methodology.mdc`, `20-workflow.mdc`, `40-skills-router.mdc`, `GLOSSARY.md`, `skills/l1-planning/SKILL.md`, а также раздел сквозных E2E-сценариев приёмки в `templates/sprints/sprint-template.md` + сохранение паритета RU/EN в `l1-planning`.

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1 (`RED`): Дополнить `tests/sprint-skill.test.ts` проверками `Seam 4` на RU и EN — убедиться, что новые тесты падают (`RED`).
- [ ] Шаг 2 (`GREEN` — правила `00/20/40`): Обновить `assets/i18n/{ru,en}/rules/{00-methodology,20-workflow,40-skills-router}.mdc` (и корневой защищённый `l1dder/rules/40-skills-router.mdc`): добавить `/l1-sprint` перед `/l1-task`, уточнить `Roadmap Gate`, «Правило двух СТОПов» и цепочку `/l1-sprint`.
- [ ] Шаг 3 (`GREEN` — `GLOSSARY.md`, `l1-planning`, `sprint-template.md`):
  - в `assets/i18n/{ru,en}/GLOSSARY.md` добавить термины «Автономный прогон спринта (`/l1-sprint`)» и «Сквозной E2E-сценарий (`Doctor E2E`)», уточнить «Правило двух согласований» и `Roadmap Gate`;
  - в `assets/i18n/{ru,en}/skills/l1-planning/SKILL.md` (Шаг 3 и Шаг 5) явно указать два пути после планирования: `/l1-sprint` (по умолчанию) и `/l1-task` (на ручнике), сохранив 100% паритет структуры RU/EN (`planning-reject.test.ts`);
  - в `assets/i18n/{ru,en}/templates/sprints/sprint-template.md` добавить раздел «Сквозные E2E-сценарии приёмки (`Doctor E2E`)» со ссылкой на `doctor-e2e-scenarios-template.md`.
- [ ] Шаг 4: Сверить точные строки в `docs/specs/FEAT-007-sprint-mode/design.md` (блок `agent` для будущего релиза) с фактическим `40-skills-router.mdc` и при необходимости обновить `routerHowToUse` в `tests/fast-skill.test.ts`.
- [ ] Шаг 5 (`Sanitize & Verify`): Прогнать `make ci` + `make site-gate` + `ponytail-review`.
- [ ] ⛔ **СТОП №2:** Показать отчёт DoD + 2-строчный футер `ponytail` и дождаться «ок».
- [ ] Шаг 6 (после второго «ок»): Создать `summary.md`, обновить 4 трекера (`3/4 (+ TASK-06.99)`) и закоммитить в `dev`.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Тесты `Seam 2` + `Seam 4` на RU и EN проходят | `npx vitest run tests/sprint-skill.test.ts` |
| 2 | Страж паритета `l1-planning` и тесты `/l1-fast` проходят | `npx vitest run tests/planning-reject.test.ts tests/fast-skill.test.ts` |
| 3 | Полный цикл качества, сборка и синхронизация проходят с 0 ошибок | `make ci` |
| 4 | Сайт не хуже снимка | `make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем (создаём или меняем только эти файлы):**
- `assets/i18n/{ru,en}/rules/00-methodology.mdc`
- `assets/i18n/{ru,en}/rules/20-workflow.mdc`
- `assets/i18n/{ru,en}/rules/40-skills-router.mdc` + защищённый `l1dder/rules/40-skills-router.mdc`
- `assets/i18n/{ru,en}/GLOSSARY.md`
- `assets/i18n/{ru,en}/skills/l1-planning/SKILL.md`
- `assets/i18n/{ru,en}/templates/sprints/sprint-template.md`
- `tests/sprint-skill.test.ts` (+ при необходимости 1 строка `routerHowToUse` в `tests/fast-skill.test.ts`)
- `docs/specs/FEAT-007-sprint-mode/design.md` (сверка точных строк `agent`)
- Синхронизированные артефакты `make build` (`l1dder/`, `.cursor/rules/`, `.claude/`, `.agents/`, `site/glossary.md`, `site/en/glossary.md`)

**НЕ трогаем (вне Scope):**
- `README.md`, `assets/i18n/{ru,en}/METHODOLOGY.md`, `user-guide/*`, `onboarding/*`, `site/index.md`, `site/agents-cli.md` (это `TASK-06.04`)
- `src/*`, `assets/releases.json`

---

## 5. Риски и открытые вопросы

- `tests/fast-skill.test.ts` проверяет точную подстроку `в /l1-task, /l1-fast, /l1-hotfix или /l1-chore` в `40-skills-router.mdc` — при добавлении `/l1-sprint` в этот список аккуратно обновим и ожидание в `tests/fast-skill.test.ts`, чтобы тест проверял актуальную формулировку.
- `tests/planning-reject.test.ts` проверяет точное совпадение числа списков и пунктов в RU и EN `l1-planning/SKILL.md` — проверим прогоном `make test`.
