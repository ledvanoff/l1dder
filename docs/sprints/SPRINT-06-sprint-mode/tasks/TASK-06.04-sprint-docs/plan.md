# TASK-06.04: Документация `/l1-sprint`, возобновления после обрыва и сквозного E2E — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.04` |
| **ID шага спеки** | `FEAT-007.04` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **Тип задачи** | `docs` |
| **Статус задачи** | `✅ реализована` |
| **Git-ветка** | `dev` |
| **Прочитанные скиллы (`40-skills-router.mdc`)** | `ponytail`, `tdd`, `writing-for-agents` |

---

## 1. Цель задачи и фильтр `ponytail` (6-Step Decision Ladder)

**Цель:** Объяснить простым языком на RU и EN два пути после `/l1-planning` (**`/l1-sprint` по умолчанию** vs **`/l1-task` на ручнике**), **явный сценарий возобновления `/l1-sprint` после обрыва интернета или смены чата**, а также сквозной E2E-прогон и таблицу дефектов Doctor во всех гайдах, `README.md`, `METHODOLOGY.md`, `onboarding/continue-project.md` и на сайте документации, и покрыть наличие этих разделов тестами в `tests/sprint-skill.test.ts`.

**Фильтр `ponytail`:**
- **Что переиспользуем:** `scripts/sync-site-docs.mjs` автоматически синхронизирует `site/{guide,quickstart,flows,cheatsheet,methodology,glossary}.md` и их `site/en/*` копии из `assets/i18n/{ru,en}/`, поэтому правим только первоисточники в `assets/i18n/{ru,en}/`, корневой `README.md`, `site/{,en/}agents-cli.md` и `site/.vitepress/seo.mts`.
- **От чего отказываемся (`Ponytail skipped`):** не создаём новых страниц сайта и не трогаем `docs/site-baseline.json` (если `make site-gate` зелёный, снимок обновлять не нужно).
- **Публичные швы для тестирования (`Pre-agreed Test Seams`):** расширение `tests/sprint-skill.test.ts` на проверку присутствия `/l1-sprint`, развилки `/l1-sprint` vs `/l1-task`, кейса возобновления после обрыва и сквозного E2E в `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/continue-project.md`, `site/{,en/}agents-cli.md` и `site/.vitepress/seo.mts`.

---

## 2. Состав работ (Пошаговый чек-лист)

- [ ] Шаг 1 (`RED`): Добавить в `tests/sprint-skill.test.ts` тесты на документацию (RU + EN + сайт) — убедиться в `RED`.
- [ ] Шаг 2 (`GREEN` — путеводитель и онбординг RU + EN): Обновить `assets/i18n/{ru,en}/user-guide/{README,01-QUICKSTART,02-FLOWS-IN-DETAIL,03-CHEATSHEET}.md`, `assets/i18n/{ru,en}/onboarding/continue-project.md` и `assets/i18n/{ru,en}/README.md` (явно расписать `/l1-sprint` по умолчанию vs `/l1-task` на ручнике, отдельный блок «Что делать, если `/l1-sprint` прервался посередине», и сквозной Doctor E2E).
- [ ] Шаг 3 (`GREEN` — `METHODOLOGY.md`, корневой `README.md`, сайт): Обновить `assets/i18n/{ru,en}/METHODOLOGY.md`, корневой `README.md`, `site/agents-cli.md`, `site/en/agents-cli.md` и `site/.vitepress/seo.mts` (соблюдая лимиты `<= 70` / `<= 160` символов).
- [ ] Шаг 4 (`Sanitize & Verify`): Прогнать `make ci` + `make site-gate` + `ponytail-review`.
- [ ] ⛔ **СТОП №2:** Показать отчёт DoD + 2-строчный футер `ponytail` и дождаться «ок».
- [ ] Шаг 5 (после второго «ок»): Создать `summary.md`, обновить 4 трекера (`4/4 (+ TASK-06.99)`) и закоммитить в `dev`.

---

## 3. Критерии готовности (DoD)

| # | Критерий | Точная команда / способ проверки |
|---|----------|----------------------------------|
| 1 | Тесты `tests/sprint-skill.test.ts` (включая доки RU/EN, возобновление и сайт) проходят | `npx vitest run tests/sprint-skill.test.ts` |
| 2 | SEO-тесты и все существующие тесты проходят | `make test` |
| 3 | Полный цикл качества, сборка и синхронизация проходят с 0 ошибок | `make ci` |
| 4 | Сайт не хуже снимка | `make site-gate` |

---

## 4. Артефакты и границы Scope

**Трогаем (создаём или меняем только эти файлы):**
- `README.md`
- `assets/i18n/{ru,en}/README.md`
- `assets/i18n/{ru,en}/METHODOLOGY.md`
- `assets/i18n/{ru,en}/onboarding/continue-project.md`
- `assets/i18n/{ru,en}/user-guide/{README,01-QUICKSTART,02-FLOWS-IN-DETAIL,03-CHEATSHEET}.md`
- `site/agents-cli.md`, `site/en/agents-cli.md`, `site/.vitepress/seo.mts`
- `tests/sprint-skill.test.ts`
- Синхронизированные артефакты `make build` (`l1dder/*`, `site/{,en/}{guide,quickstart,flows,cheatsheet,methodology}.md`)

**НЕ трогаем (вне Scope):**
- `src/*`, `assets/releases.json`, `docs/site-baseline.json` (если `site-gate` зелёный)

---

## 5. Риски и открытые вопросы

- При обновлении `site/.vitepress/seo.mts` важно не превысить жёсткие лимиты длины заголовка (`<= 70`) и описания (`<= 160`) — это проверяет `tests/seo.test.ts` и `scripts/check-site.mjs`.
