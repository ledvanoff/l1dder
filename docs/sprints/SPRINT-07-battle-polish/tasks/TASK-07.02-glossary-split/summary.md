# Summary: TASK-07.02 — Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`) и автомиграция

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-07.02` |
| **ID шага спеки** | `FEAT-008.02` ([`docs/specs/FEAT-008-battle-polish/tasks.md`](../../../../specs/FEAT-008-battle-polish/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-07`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-008`](../../../../backlog.md#feat-008) ([`docs/specs/FEAT-008-battle-polish/`](../../../../specs/FEAT-008-battle-polish/)) |
| **ID родительской идеи** | [`IDEA-009`](../../../../ideas.md#idea-009) |
| **Режим** | `/l1-sprint` |
| **План задачи** | [`plan.md`](./plan.md) |
| **Статус задачи** | `✅ реализована` |
| **Дата закрытия** | 2026-12-13 |

---

## 1. Что реализовано

- `assets/i18n/{ru,en}/METHODOLOGY-GLOSSARY.md` — словарь методологии переименован из `GLOSSARY.md` (с сохранением H1 для SEO), добавлен раздел о разделении словаря методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменного словаря проекта (корневой `GLOSSARY.md`).
- `src/installer.ts` и `src/cli.ts` — реализована автомиграция `migrateLegacyGlossary` в `runProjectSync` (только при `!skillsOnly`, с поддержкой `--dry-run`, переносом нестандартных `##`-разделов в корневой `GLOSSARY.md` без дублей, удалением старого `l1dder/GLOSSARY.md` и его ключа из манифеста), вывод результата миграции в CLI и обновление `runProjectDoctor()` (`METHODOLOGY-GLOSSARY.md` + предупреждение `legacy-glossary`).
- `scripts/sync-site-docs.mjs` и `scripts/check-site-ref.mjs` — переключены на `METHODOLOGY-GLOSSARY.md` с сохранением URL `/glossary` и `/en/glossary`.
- `assets/i18n/{ru,en}/**` — обновлены все ссылки на словари (`l1dder/METHODOLOGY-GLOSSARY.md` для терминов L1DDER и корневой `GLOSSARY.md` для домена проекта, включая `/l1-onboard`); 0 вхождений `l1dder/GLOSSARY.md` в ассетах.
- `tests/glossary-split.test.ts` (11 тестов `Seam 2`) + обновление путей в существующих тестах.

---

## 2. Отклонения от плана

Также обновлён `scripts/check-site-ref.mjs` (и `tests/check-site-ref.test.ts`), чтобы `METHODOLOGY-GLOSSARY.md` распознавался как источник страниц сайта без релиза.

---

## 3. Принятые решения (и влияние на долгосрочную документацию)

| Решение | Причина | Отражено ли в `concept/` / `specs/` / `ADR-NNNN` |
|---------|---------|--------------------------------------------------|
| Список стандартных заголовков методологии читается динамически из поставляемых RU/EN `METHODOLOGY-GLOSSARY.md` + 2 исторических заголовка `v1.0–v1.3` | Нет дублирования списка заголовков и дрейфа при будущих обновлениях словаря | Отражено в `design.md` |

---

## 4. Проблемы и решения

| Проблема | Как решили |
|----------|-----------|
| Проблем не возникло; при догфудинг-сборке старый `./l1dder/GLOSSARY.md` автоматически мигрировался и удалился | Проверено через `make ci && make site-gate` |

---

## 5. Итог прохождения DoD

| # | Критерий из `plan.md` | Результат |
|---|-----------------------|:---------:|
| 1 | `tests/glossary-split.test.ts` (`Seam 2`, 11 тестов) | ✅ |
| 2 | `make ci && make site-gate` (399 тестов, 18 страниц сайта, baseline зелёный, `doctor` зелёный) | ✅ |

---

## 6. Обязательный чек-лист синхронизации трекеров по цепочке ID (Exit Gate)

- [x] **1. `docs/sprints/SPRINT-07-battle-polish/README.md`:** `TASK-07.02` → `✅ реализована` + ссылка на `summary.md`.
- [x] **2. `docs/specs/FEAT-008-battle-polish/tasks.md`:** `[x]` у `FEAT-008.02`.
- [x] **3. `docs/backlog.md`:** `TASK-07.02` → `✅ реализована` + ссылка на `summary.md`.
- [x] **4. `docs/roadmap.md`:** прогресс спринта `2/4 (+ TASK-07.99)`.

---

## 7. Что дальше по Роадмапу (`docs/roadmap.md`)

- Следующая задача в очереди: `TASK-07.03` (`FEAT-008.03`).
