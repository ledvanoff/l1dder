# Summary: TASK-06.02 — Скилл `/l1-sprint` на RU и EN и регистрация в CLI

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.02` |
| **ID шага спеки** | `FEAT-007.02` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-12 |

---

## 1. Что реализовано

- `assets/i18n/{ru,en}/skills/l1-sprint/SKILL.md` — двуязычный скилл автономного прогона спринта `/l1-sprint` (путь по умолчанию после `/l1-planning`, `Roadmap Gate`, `⛔ СТОП №1` для E2E-сценариев в `SPRINT README.md`, автономный цикл `TASK-NN.01..K` с подробными `plan.md`/`summary.md`, `Режим | /l1-sprint` и коммитами задач, Блоки 1–3 `TASK-NN.99` до зелёного повторного E2E, `⛔ СТОП №2` Human UAT с разбором замечаний, каскадное закрытие 6 файлов, возобновляемость).
- `assets/i18n/{ru,en}/skills.json` — добавлен `"l1-sprint"` (**23** скилла в коробке).
- `src/agents.ts` — добавлен `l1-sprint` в `USER_INVOKED_COMMAND_SKILLS` и обновлён `buildEntryPointSummary()` (RU + EN).
- `src/installer.ts` — добавлены `skills/l1-sprint/SKILL.md` и `templates/tasks/doctor-e2e-scenarios-template.md` в `requiredFrameworkFiles` для `doctor`.
- `tests/sprint-skill.test.ts` (11 тестов `Seam 2`) и `tests/cli.test.ts` (48 тестов `Seam 3`).
- Синхронизированы `./l1dder/`, `.agents/skills/l1-sprint/`, `.claude/skills/l1-sprint/`, `AGENTS.md` и `CLAUDE.md` через `make build`.

---

## 2. Отклонения от плана

Без отклонений.

---

## 3. Принятые решения (и влияние на долгосрочную документацию)

| Решение | Причина | Отражено ли в `concept/` / `specs/` / `ADR-NNNN` |
|---------|---------|--------------------------------------------------|
| Указывать полный путь `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/plan.md` в тексте скилла | Исключает ложное срабатывание `bundled-skills.test.ts` и даёт модели однозначный путь | Отражено в `l1-sprint/SKILL.md` |
| Оформлять пример строки паспорта через `` ``| **Режим** | `/l1-sprint` |`` `` | Без экранирования `\` в Markdown, совпадает с контрактным тестом | Отражено в `l1-sprint/SKILL.md` |

---

## 4. Проблемы и решения

| Проблема | Как решили |
|----------|-----------|
| `bundled-skills.test.ts` принял относительную запись `` `TASK-NN.99-doctor/plan.md` `` за файл рядом со скиллом | Заменили на полный путь `docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/plan.md` |

---

## 5. Итог прохождения DoD

| # | Критерий из `plan.md` | Результат |
|---|-----------------------|:---------:|
| 1 | Контрактные тесты `/l1-sprint` (`tests/sprint-skill.test.ts`, 11/11) | ✅ |
| 2 | CLI-тесты (`tests/cli.test.ts`, 48/48: 23 скилла, все агенты, сводка, `doctor`) | ✅ |
| 3 | Полный цикл качества (`make ci`: `typecheck`, `build`, `15/15` файлов, `347/347` тестов, `18` страниц сайта, `doctor`) | ✅ |
| 4 | Гейт сайта (`make site-gate`) | ✅ |

---

## 6. Обязательный чек-лист синхронизации трекеров по цепочке ID (Exit Gate)

- [x] **1. `docs/sprints/SPRINT-06-sprint-mode/README.md`:** у строки `TASK-06.02` статус изменён на `✅ реализована`, добавлена ссылка на `summary.md`.
- [x] **2. `docs/specs/FEAT-007-sprint-mode/tasks.md`:** у шага `FEAT-007.02` поставлена галочка `[x]`.
- [x] **3. `docs/backlog.md`:** у строки `FEAT-007.02` / `TASK-06.02` статус изменён на `✅ реализована`, добавлена ссылка на `summary.md`.
- [x] **4. `docs/roadmap.md`:** в строке `SPRINT-06` обновлён счётчик прогресса задач (`2/4 (+ TASK-06.99)`).

---

## 7. Что дальше по Роадмапу (`docs/roadmap.md`)

- Следующая задача в очереди: **`TASK-06.03`** (`FEAT-007.03` — Развилка `/l1-sprint` (по умолчанию) vs `/l1-task` (на ручнике) в `00/20/40`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` и сверка шагов `agent` для будущего релиза).
