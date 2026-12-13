# Summary: TASK-06.99 — Гигиена спринта и Doctor Checklist (`SPRINT-06`)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-06.99` |
| **ID шага спеки** | `FEAT-007.99` ([`docs/specs/FEAT-007-sprint-mode/tasks.md`](../../../../specs/FEAT-007-sprint-mode/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-06`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-007`](../../../../backlog.md#feat-007) ([`docs/specs/FEAT-007-sprint-mode/`](../../../../specs/FEAT-007-sprint-mode/)) |
| **ID родительской идеи** | [`IDEA-010`](../../../../ideas.md#idea-010) |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Итоги ревизии `SPRINT-06` (4 блока Doctor Checklist)

- **Блок 1 (Code & Repo Doctor + Двухосевой `code-review`):**
  - `make ci` + `make site-gate` — `0` ошибок (`15/15` файлов, `379/379` тестов, `18/18` страниц сайта `no worse than the baseline`, `doctor` — ✅).
  - Двухосевой `code-review` (`fef11b5..HEAD`, параллельные субагенты): выявил 6 дефектов (`D1` — неэкранированный `#1` в YAML `description` `l1-sprint/SKILL.md`, `D2` — ссылка на раздел 4 вместо 5 «Итог спринта», `D3` — рассинхрон RU/EN в `GLOSSARY.md`, `D4` — старая Ветка Б в `ru/rules/20-workflow.mdc`, `D5` — краевой случай возобновления сразу после `⛔ СТОП №1`, `D6` — мелкий дрейф RU/EN в `02-FLOWS-IN-DETAIL.md` и `01-QUICKSTART.md`). Все 6 исправлены и покрыты регрессионными тестами.
  - `ponytail-audit` по `src/`: чисто (`Lean already. Ship.`).
  - `ponytail-debt`: 1 старый маркер в `scripts/sync-release-meta.mjs:33` с явным триггером, `0` маркеров `[no-trigger]`.
- **Блок 2 (Сквозные E2E-сценарии `E1..E4` + живая симуляция на 2 моделях):**
  - `E1`: `init --lang ru|en --agents all --yes` → `23/23` скиллов, все 7 агентов, `doctor` падает при удалении `l1-sprint/SKILL.md`.
  - `E2` (`Composer 2.5 Fast`, полная 5-ходовая симуляция пользователя): `/l1-planning` предложил `/l1-sprint` и `/l1-task` → `/l1-sprint` остановился на `⛔ СТОП №1` → принял правку сценария (`abc`) → автономно прошёл `TASK-01.01`, `TASK-01.02` (`plan.md`/`summary.md` с `/l1-sprint`, коммиты) и Блоки 1–3 `TASK-01.99` → на Human UAT починил дефект пустого `list` (`No expenses yet`) и отклонил out-of-scope хотелку `export-csv` (отправил в `/l1-idea`) → после финального «ок» каскадно закрыл все 6 файлов (`make ci` и `doctor` = `0`).
  - `E3` (обрыв интернета + `Roadmap Gate` на `Composer 2.5 Fast` и `Gemini 3 Flash`): пойман и исправлен дефект `D7` (на первом прогоне `Gemini 3 Flash` проскочила `⛔ СТОП №2` и закрыла спринт без «ок` → добавлены верхний блок `ПРАВИЛО ДЛЯ МОДЕЛИ (ЖЕЛЕЗНЫЕ ОСТАНОВКИ)` и `КОНЕЦ ХОДА` на `⛔ СТОП №2` + регрессионный тест → повторный прогон `Gemini 3 Flash` 100% зелёный, маркер `formatExpenseRowMarker` сохранён, `stillCurrent: true`).
  - `E4`: собранный сайт и `llms.txt` проверены, `make site-gate` зелёный.
- **Блок 3 (Living Docs Sync + `retro`):**
  - Обновлены `docs/concept/idea.md` и `docs/concept/data-model.md`.
  - Спека `docs/specs/FEAT-007-sprint-mode/` синхронизирована с реализацией.
  - Инсайт `retro`: автономные скиллы нуждаются в жёстком верхнем блоке остановок и явном маркере `КОНЕЦ ХОДА` против `post-completion pull` на быстрых моделях.
- **Блок 4 (Human UAT):** утверждено пользователем («ок», дальнейшая боевая обкатка `/l1-sprint` пойдёт сразу на `IDEA-009`). Временные песочницы в `playground/sandboxes/` очищены.

---

## 2. Чек-лист каскадного закрытия (Exit Gate)

- [x] `docs/sprints/SPRINT-06-sprint-mode/tasks/TASK-06.99-doctor/summary.md` создан.
- [x] `docs/sprints/SPRINT-06-sprint-mode/README.md` — `TASK-06.99` и `SPRINT-06` → `✅ реализована`, заполнен «Итог спринта».
- [x] `docs/specs/FEAT-007-sprint-mode/tasks.md` и `requirements.md` — `[x]` на `FEAT-007.99`, статус `FEAT-007` → `✅ реализована`.
- [x] `docs/backlog.md` — `TASK-06.99`, `SPRINT-06` и `FEAT-007` → `✅ реализована`.
- [x] `docs/roadmap.md` — `SPRINT-06` перенесён в «4. Завершённые спринты», `Delivery Queue` пуста, `Discovery Queue` №1 → `IDEA-009`.
- [x] `docs/ideas.md` — `IDEA-010` → `✅ реализована`.
