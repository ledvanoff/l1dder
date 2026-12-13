# Summary: TASK-08.02 — `assets/skills-core/` в `src/assets.ts`, `scripts/sync-upstream-skills.mjs`, `make skills-sync` и тесты `Seam 3`

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.02` |
| **ID шага спеки** | `FEAT-009.02` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `src/assets.ts` — `loadLanguageAssets(lang, rootDir, assetsDir?)` подмешивает `assets/skills-core/` как `skills/<name>/...` verbatim (без переписывания `rootDir`), падает fail-fast при коллизии путей с `assets/i18n/{lang}/` и детерминированно сортирует результат.
- `scripts/sync-upstream-skills.mjs` (+ `scripts/sync-upstream-skills.d.mts`) — чистый ESM-скрипт на встроенных API Node.js (`node:fs`, `node:crypto`, `fetch`), экспортирующий `syncUpstreamSkills` и `verifyUpstreamLock`, плюс CLI (`--latest`, `--check`).
- `assets/upstream-skills.json` — стартовый лок-файл для `DietrichGebert/ponytail` (4 скилла) и `mattpocock/skills` (9 скиллов).
- `Makefile` — добавлена цель `make skills-sync` (и `make skills-sync LATEST=1`).
- `tests/sync-upstream-skills.test.ts` — 9 офлайн-тестов `Seam 3` с мок-фетчером и тестами `loadLanguageAssets` / `verifyUpstreamLock`.

---

## 2. Итог прохождения DoD

| # | Критерий | Результат |
|---|----------|:---------:|
| 1 | `tests/sync-upstream-skills.test.ts` (9/9, офлайн) | ✅ |
| 2 | `make ci && make site-gate` (444 теста / 20 файлов, сайт 18 страниц, `doctor` 3/3) | ✅ |

---

## 3. Обязательный чек-лист синхронизации трекеров (Exit Gate)

- [x] `docs/sprints/SPRINT-08-skills-adapter/README.md` (`TASK-08.02` → `✅ реализована`)
- [x] `docs/specs/FEAT-009-skills-adapter/tasks.md` (`[x]` у `FEAT-009.02`)
- [x] `docs/backlog.md` (`TASK-08.02` → `✅ реализована`)
- [x] `docs/roadmap.md` (`2/4 (+ TASK-08.99)`)
