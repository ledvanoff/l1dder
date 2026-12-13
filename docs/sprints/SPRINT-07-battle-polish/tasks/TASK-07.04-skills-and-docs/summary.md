# Summary: TASK-07.04 — Гигиена скиллов (`Ask Before Commit`, простое объяснение фич, `prototype/UI.md`, `requirements.md`), гайды и сайт

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.04` |
| **ID шага спеки** | `FEAT-008.04` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `assets/i18n/{ru,en}/skills/l1-{idea,feature,planning,task,sprint,hotfix,chore,fast}/SKILL.md` — добавлен единый стандарт **`Ask Before Commit`** (только явный `git add <пути>`, запрет `git add .` / `git add -A` / `git commit -a`, ожидание «ок» перед `git commit`, с приоритетом политики из `30-tech-stack.mdc`; в `/l1-sprint` коммиты `TASK-NN.01..K` утверждаются на `⛔ СТОП №1`, а финальный — на `⛔ СТОП №2`).
- `assets/i18n/{ru,en}/skills/l1-feature/SKILL.md`, `assets/i18n/{ru,en}/templates/specs/spec-template.md`, `assets/i18n/{ru,en}/skills/l1-idea/SKILL.md` — добавлено правило **«Простым языком: проблема → решение»** перед техническими деталями и вопросами `grilling`, а также явная опция предложить быстрый прототип по `l1dder/skills/prototype/UI.md` для визуальных/UI-фич.
- `assets/i18n/{ru,en}/skills/l1-task/SKILL.md` и `l1-sprint/SKILL.md` — в Фазе А.2 `/l1-task` добавлен перевод паспорта `requirements.md` в `🚧 реализация` при старте спринта; в Блоках 1 и 3 выровнены `Doctor additions`, политика «0 ошибок; каждое предупреждение устранено или записано в техдолг» и разделение `retro` (`30/40` vs `/l1-evo`).
- `README.md`, `assets/i18n/{ru,en}/{README,METHODOLOGY,user-guide/03-CHEATSHEET}.md`, `site/{,en/}agents-cli.md` — документированы `.l1dder-manifest.json`, `*.l1dder-new`, `--dry-run`, замок от даунгрейда, честный `skillsOnly` и `METHODOLOGY-GLOSSARY.md` vs корневой `GLOSSARY.md`.
- `tests/workflow-hygiene.test.ts` — расширен до 25 проверок (полное покрытие `Seam 4`). Сверены тексты `breaking` и `agent` в `design.md`.

---

## 2. Отклонения от плана

Без отклонений.

---

## 3. Принятые решения (и влияние на долгосрочную документацию)

| Решение | Причина | Отражено ли в `concept/` / `specs/` / `ADR-NNNN` |
|---------|---------|--------------------------------------------------|
| Политика коммитов берётся из `30-tech-stack.mdc`, а без неё действует `Ask Before Commit` | Просто и без лишних полей в `config.json` (`ponytail`) | Отражено в `design.md` |

---

## 4. Проблемы и решения

| Проблема | Как решили |
|----------|-----------|
| Проблем не возникло | `make ci && make site-gate` прошли с первого раза |

---

## 5. Итог прохождения DoD

| # | Критерий из `plan.md` | Результат |
|---|-----------------------|:---------:|
| 1 | `tests/workflow-hygiene.test.ts` (25 проверок `Seam 4`) | ✅ |
| 2 | `make ci && make site-gate` (424 теста, 18 страниц сайта, baseline и doctor зелёные) | ✅ |

---

## 6. Обязательный чек-лист синхронизации трекеров по цепочке ID (Exit Gate)

- [x] **1. `docs/sprints/SPRINT-07-battle-polish/README.md`:** `TASK-07.04` → `✅ реализована` + ссылка на `summary.md`.
- [x] **2. `docs/specs/FEAT-008-battle-polish/tasks.md`:** `[x]` у `FEAT-008.04`.
- [x] **3. `docs/backlog.md`:** `TASK-07.04` → `✅ реализована` + ссылка на `summary.md`.
- [x] **4. `docs/roadmap.md`:** прогресс спринта `4/4 (+ TASK-07.99)`.

---

## 7. Что дальше по Роадмапу (`docs/roadmap.md`)

- Следующая задача в очереди: `TASK-07.99` (`FEAT-008.99` — обязательный `Doctor Checklist`).
