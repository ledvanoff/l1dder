# Summary: TASK-08.03 — Живой `make skills-sync LATEST=1`, удаление дублей из `i18n` и аудит 7 агентов (`Seam 2`)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.03` |
| **ID шага спеки** | `FEAT-009.03` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `scripts/sync-upstream-skills.mjs` — добавлена поддержка вложенных путей категорий (`skills/engineering/<name>/`, `skills/productivity/<name>/` наряду с `skills/<name>/`) + юнит-тест в `tests/sync-upstream-skills.test.ts`.
- Выполнен живой `make skills-sync LATEST=1`:
  - `DietrichGebert/ponytail` закреплён на `5cc61361772831d090f2f4c37129580d3be692ff` (4 скилла);
  - `mattpocock/skills` закреплён на `dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf` (9 скиллов);
  - В `assets/skills-core/` скачано **23 файла** verbatim, все `sha256` записаны в `assets/upstream-skills.json`.
- Удалены все 26 дублирующихся папок внешних скиллов из `assets/i18n/ru/skills/` и `assets/i18n/en/skills/` (в каждом языке остались ровно 10 `l1-*` скиллов).
- Аудит всех 13 скиллов: у всех 13 `name` совпадает с папкой, `description` непустой, 0 битых ссылок на companion-файлы, 0 ссылок `../`.
- `tests/bundled-skills.test.ts` (`Seam 2`, 5 тестов) + `tests/onboarding-skill.test.ts`: офлайн-проверка `verifyUpstreamLock()`, 10 `l1-*` в `i18n`, раскладка всех 23 скиллов по 7 агентам (включая 15 команд Windsurf/Copilot) и валидный frontmatter 23/23.

---

## 2. Итог прохождения DoD

| # | Критерий | Результат |
|---|----------|:---------:|
| 1 | `tests/bundled-skills.test.ts` (5/5) + `tests/sync-upstream-skills.test.ts` (10/10) | ✅ |
| 2 | `make ci && make site-gate` (446 тестов, сайт 18 страниц, `doctor` 3/3) | ✅ |

---

## 3. Обязательный чек-лист синхронизации трекеров (Exit Gate)

- [x] `docs/sprints/SPRINT-08-skills-adapter/README.md` (`TASK-08.03` → `✅ реализована`)
- [x] `docs/specs/FEAT-009-skills-adapter/tasks.md` (`[x]` у `FEAT-009.03`)
- [x] `docs/backlog.md` (`TASK-08.03` → `✅ реализована`)
- [x] `docs/roadmap.md` (`3/4 (+ TASK-08.99)`)
