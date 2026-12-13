# TASK-08.99: Гигиена спринта и Doctor Checklist — План (Plan)

| Поле паспорта задачи | Значение |
|----------------------|----------|
| **ID задачи спринта** | `TASK-08.99` |
| **ID шага спеки** | `FEAT-009.99` ([`docs/specs/FEAT-009-skills-adapter/tasks.md`](../../../../specs/FEAT-009-skills-adapter/tasks.md)) |
| **ID родительского спринта** | [`SPRINT-08`](../../README.md) |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../../../ideas.md#idea-007) |
| **Режим** | `/l1-sprint` |
| **Тип задачи** | `chore` (Обязательная гигиеническая задача завершения спринта) |
| **Статус задачи** | `🚧 реализация` |
| **Git-ветка** | `dev` |

---

## 1. Цель задачи

Провести полную ревизию `SPRINT-08` (`TASK-08.01..04`): `make ci`, `make site-gate`, `npm pack --dry-run`, двухосевой `code-review`, `ponytail-audit`, `ponytail-debt`, сквозной прогон E1–E4 до зелёного результата, Living Docs Sync и `retro`, остановиться на `⛔ СТОП №2` (Human UAT).

---

## 2. Пошаговый чек-лист (4 обязательных блока Doctor Checklist)

### Блок 1. Техническое здоровье, чистота кода и двухосевой `code-review`
- [x] 1.1. `make ci && make site-gate` + `npm pack --dry-run` (128 файлов в тарболе: все 23 файла `assets/skills-core/` + `assets/upstream-skills.json`, 0 внешних дублей в `i18n`).
- [x] 1.2. Двухосевой `code-review` (`Standards` + `ponytail-audit` и `Spec` по `requirements.md`) — 0 рабочих багов; закрыты 2 мелкие доводки `D1..D2`.
- [x] 1.3. `ponytail-debt` — 1 маркер (`scripts/sync-release-meta.mjs:33`) с триггером (`0 [no-trigger]`).

### Блок 2. Сквозной E2E-прогон агентом (E1–E4 из `SPRINT-08/README.md`)
- [x] 2.1. Прогнаны E1–E3 (24/24 шагов ✅) и E4 (живой прямой вызов `/ponytail-debt`, `/retro`, `/code-review`, 13/13 шагов ✅).
- [x] 2.2. Закрыты `D1..D2`, прогнан финальный зелёный `make ci && make site-gate`.

### Блок 3. Living Docs Sync + `retro`
- [x] 3.1. Актуализированы `docs/adrs/ADR-0003-skills-adapter-layer.md` (`ADR-0001` superseded), `docs/concept/architecture.md`, `docs/concept/data-model.md`, `l1dder/rules/30-tech-stack.mdc`, `site/{,en/}agents-cli.md`, `docs/specs/FEAT-009-skills-adapter/*`.

### Блок 4. Human UAT (`⛔ СТОП №2`) и Каскадное закрытие
- [x] 4.1. Вывести отчёт и сценарий Human UAT (`⛔ СТОП №2`).
- [x] 4.2. После «ок» закрыть 6 файлов и закоммитить.

---

## Найденные дефекты

| ID | Источник (`ревью` / `E2E` / `UAT`) | Дефект | Причина | Фикс | Статус |
|:--:|:----------------------------------:|--------|---------|------|:------:|
| **D1** | ревью (Axis 2, low) | В `docs/concept/architecture.md` не упомянуты `assets/upstream-skills.json` и `make skills-sync`, а в `l1dder/rules/30-tech-stack.mdc` — `L1DDER Skill Adapter` | Мелкая неполнота формулировки US-4 | Дописано в оба файла + пересборка копий агентов | ✅ |
| **D2** | ревью (Axis 1, low) | В `tests/sync-upstream-skills.test.ts` не было теста ветки `tree.truncated === true` и тест `"while skills-core is absent"` запускался на реальном `assets/` | После `TASK-08.03` реальная папка `assets/skills-core/` уже существовала | Добавлен тест `tree.truncated` (проверка fail-fast до `rmSync`) и изолированный temp `assetsDir` без `skills-core/` | ✅ |
