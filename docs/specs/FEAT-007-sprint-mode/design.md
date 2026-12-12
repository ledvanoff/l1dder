# FEAT-007: Автономный прогон спринта (`/l1-sprint`) и сквозные E2E-сценарии Doctor — Технический дизайн (Design)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-007` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-010`](../../ideas.md#idea-010) |
| **Требования** | [`requirements.md`](./requirements.md) |
| **Декомпозиция шагов** | [`tasks.md`](./tasks.md) |

## 1. Архитектурное решение

Фича вводит 10-й управляющий скилл `l1-sprint` в `assets/i18n/{ru,en}/skills/l1-sprint/SKILL.md` (всего **23** скилла в коробке), единый шаблон сквозных E2E-сценариев `assets/i18n/{ru,en}/templates/tasks/doctor-e2e-scenarios-template.md`, обновлённый шаблон `doctor-checklist-template.md` (Блок 2 + раздел «Найденные дефекты») и регистрацию `l1-sprint` в CLI (`src/agents.ts`, `src/installer.ts`) и `skills.json`.

### Поток работы после `/l1-planning`

```mermaid
flowchart TD
    P["/l1-planning поставил SPRINT-NN<br/>на 1 (CURRENT)"] --> CH{"Как выполняем спринт?"}
    CH -->|"По умолчанию: /l1-sprint<br/>(автономно до приёмки)"| S0["Roadmap Gate + чтение спеки<br/>и SPRINT README.md"]
    CH -->|"На ручнике: /l1-task<br/>(по 1 задаче со стопами)"| T["Обычная Ветка А / Б /l1-task<br/>(2 стопа на каждой задаче)"]
    S0 --> S1["⛔ СТОП №1: утвердить 3–5 сквозных<br/>E2E-сценариев (записать в SPRINT README.md)"]
    S1 -->|"ок"| LOOP["Цикл TASK-NN.01 .. TASK-NN.K (автономно):<br/>plan.md → tdd/ponytail → make ci + ponytail-review<br/>→ summary.md → трекеры → коммит задачи"]
    LOOP -->|"Продуктовая развилка / логин"| ASK["Внеплановая остановка: вопрос человеку"]
    ASK --> LOOP
    LOOP --> D13["TASK-NN.99 Блоки 1–3 (автономно):<br/>make ci, code-review (2 оси), audit/debt,<br/>сквозной E2E → дефекты → RED→GREEN → зелёный повтор,<br/>Living Docs Sync, retro"]
    D13 --> S2["⛔ СТОП №2 (Human UAT):<br/>отчёт по задачам, таблица дефектов,<br/>результаты авто-E2E и сценарий ручной проверки"]
    S2 -->|"Дефект"| D13
    S2 -->|"Новая хотелка"| IDEA["Не делать в .99 → /l1-idea"]
    S2 -->|"ок"| CLOSE["Каскадное закрытие спринта, фичи и идеи<br/>(6 файлов + финальный коммит)"]
```

### Связь между `/l1-sprint`, `/l1-task` и `/l1-fast`

- **`/l1-sprint` (по умолчанию для запланированного спринта):** есть утверждённая спека `FEAT-NNN` и `SPRINT-NN` на `1 (CURRENT)` → агент утверждает E2E-сценарии и автономно проходит все задачи с полными `plan.md`/`summary.md` до Human UAT.
- **`/l1-task` (на ручнике):** тот же запланированный `SPRINT-NN`, но с двумя остановками «ок» на каждой отдельной задаче. Ветка Б (`TASK-NN.99`) использует тот же шаблон `doctor-e2e-scenarios-template.md` и таблицу дефектов (утверждает E2E-сценарии вместе с `plan.md` на `⛔ СТОП №1`, если их ещё нет в `SPRINT README.md`).
- **`/l1-fast` (быстрый режим без спеки заранее):** только для небольшой фичи (1–3 задачи), когда `1 (CURRENT)` пуста; вызывает строго человек.

## 2. Затрагиваемые глубокие модули и публичные швы (`codebase-design` & `tdd`)

| Модуль (`Module`) | Публичный интерфейс (`Interface` на шве `Seam`) | Что скрыто внутри (`Depth`) | Как тестируем (`Pre-agreed Test Seam`) |
|-------------------|-------------------------------------------------|-----------------------------|----------------------------------------|
| `assets/i18n/{ru,en}/templates/tasks/doctor-e2e-scenarios-template.md`, `doctor-checklist-template.md`, `skills/l1-task/SKILL.md` (Ветка Б) | Стандарт Блока 2 Doctor Checklist и таблицы дефектов | Шаблон 3–5 сквозных сценариев с числами, таблица «Найденные дефекты», цикл `❌ → RED → GREEN → зелёный повтор до UAT`, правило логина/2FA, разбор замечаний UAT «дефект vs хотелка» | `tests/doctor-e2e.test.ts` (`Seam 1`) |
| `assets/i18n/{ru,en}/skills/l1-sprint/SKILL.md` | Одна команда `/l1-sprint` | Проверка `Roadmap Gate`, `⛔ СТОП №1` (E2E-сценарии в `SPRINT README.md`), автономный цикл задач с полными `plan.md`/`summary.md` и коммитами, условия внеплановой остановки, Блоки 1–3 `TASK-NN.99`, `⛔ СТОП №2` (Human UAT), каскадное закрытие и возобновляемость | `tests/sprint-skill.test.ts` (`Seam 2`) |
| `src/agents.ts`, `src/installer.ts`, `assets/i18n/{ru,en}/skills.json` | `listDeclaredSkills()`, `renderAgentFilesMap()`, `buildEntryPointSummary()`, `runProjectDoctor()` | Регистрация `l1-sprint` (23 скилла), `USER_INVOKED_COMMAND_SKILLS`, упоминание `/l1-sprint` и `/l1-task` в сводке `AGENTS.md`/`CLAUDE.md`, проверка в `doctor` | `tests/cli.test.ts` (`Seam 3`) |
| `assets/i18n/{ru,en}/rules/{00,20,40}-*.mdc`, `GLOSSARY.md`, `skills/l1-planning/SKILL.md`, `templates/sprints/sprint-template.md` | Развилка «`/l1-sprint` по умолчанию vs `/l1-task` на ручнике» и раздел E2E-сценариев в `sprint-template.md` | Согласованность правил, роутера, словаря, шаблона спринта и подсказки после `/l1-planning` на RU и EN | `tests/sprint-skill.test.ts` (`Seam 4`) |

**Тест на удаление (`Deletion Test`):**
- Если убрать `l1-sprint/SKILL.md`, пользователю пришлось бы каждый раз вручную писать в промпте «сделай все задачи спринта подряд, пиши plan/summary, коммить, прогони E2E и остановись перед UAT» — сложность расползается по каждому чату. Модуль глубокий.
- Если убрать `doctor-e2e-scenarios-template.md`, формат сквозных цепочек с числами пришлось бы дублировать в `l1-sprint`, `l1-task` и `doctor-checklist-template.md`. Один шаблон даёт единый источник истины.
- Новых абстракций в `src/` не создаём — используем существующие швы регистрации (`skills.json`, `USER_INVOKED_COMMAND_SKILLS`, `buildEntryPointSummary`, `runProjectDoctor`).

### Согласованные публичные швы тестирования (`Pre-agreed Test Seams`)

- **`Seam 1` (`tests/doctor-e2e.test.ts` — контракт Doctor E2E на RU и EN):**
  - `doctor-e2e-scenarios-template.md` существует в `assets/i18n/{ru,en}/templates/tasks/` и содержит таблицу колонок (`ID`, цепочка действий, конкретные числа/факты, покрытие) + эталонные примеры;
  - `doctor-checklist-template.md` (RU и EN) ссылается на `doctor-e2e-scenarios-template.md`, требует повторного зелёного прогона до Human UAT, содержит правило остановки на форме входа/2FA, префикс тестовых данных `E2E-` и раздел «Найденные дефекты» (`Found Defects`);
  - `skills/l1-task/SKILL.md` (Ветка Б, RU и EN) утверждает E2E-сценарии на `⛔ СТОП №1` (если их нет в `SPRINT README.md`), требует повторного зелёного E2E до `⛔ СТОП №2` и разделяет замечания UAT на дефект (фикс здесь) и новую хотелку (`/l1-idea`).
- **`Seam 2` (`tests/sprint-skill.test.ts` — контракт `/l1-sprint` на RU и EN):**
  - `l1-sprint/SKILL.md` существует в `assets/i18n/{ru,en}/skills/l1-sprint/` и совпадает по структуре RU/EN (шаги, ровно 2 обязательные остановки `⛔ СТОП №1` / `⛔ СТОП №2` и `⛔ STOP #1` / `⛔ STOP #2`);
  - проверяет `Roadmap Gate` (`1 (CURRENT)`) и отказывает без правки файлов, если очередь пуста или запрошен чужой спринт;
  - на `⛔ СТОП №1` утверждает 3–5 сквозных E2E-сценариев и записывает их в `SPRINT README.md`;
  - для каждой `TASK-NN.MM` требует подробный `plan.md`, `tdd` + `ponytail`, `make ci` + `ponytail-review`, подробный `summary.md`, пометку `Режим | /l1-sprint` (`Mode | /l1-sprint`), обновление трекеров и коммит задачи;
  - явно задаёт условия внеплановой остановки (продуктовая развилка вне спеки или логин/2FA/внешний доступ);
  - для `TASK-NN.99` требует весь список Блоков 1–3 (`make ci`, двухосевой `code-review`, `ponytail-audit`, `ponytail-debt`, сквозной E2E до зелёного повтора, Living Docs Sync, `retro`), `⛔ СТОП №2` (Human UAT с разбором «дефект vs хотелка») и каскадное закрытие 6 файлов только после «ок»;
  - описывает возобновление прерванного спринта (пропуск закрытых задач и уже утверждённых сценариев).
- **`Seam 3` (`tests/cli.test.ts` — интеграция в CLI и агенты):**
  - `listDeclaredSkills()` возвращает **23** скилла (включая `l1-sprint`);
  - `renderAgentFilesMap()` раскладывает `l1-sprint` во все настроенные папки агентов (`.agents/skills/l1-sprint/SKILL.md`, `.claude/skills/l1-sprint/SKILL.md`, `.windsurf/workflows/l1-sprint.md`, `.github/prompts/l1-sprint.prompt.md`);
  - `buildEntryPointSummary()` на RU и EN называет `/l1-sprint` (по умолчанию) и `/l1-task` (на ручнике);
  - `runProjectDoctor()` проверяет наличие `skills/l1-sprint/SKILL.md` и `templates/tasks/doctor-e2e-scenarios-template.md`.
- **`Seam 4` (`tests/sprint-skill.test.ts` — правила, словарь, `l1-planning`, `sprint-template`):**
  - `00-methodology.mdc`, `20-workflow.mdc`, `40-skills-router.mdc`, `GLOSSARY.md`, `skills/l1-planning/SKILL.md` и `templates/sprints/sprint-template.md` на RU и EN содержат `/l1-sprint` (путь по умолчанию после `/l1-planning`) и раздел сквозных E2E-сценариев в `sprint-template.md`.

## 3. Модель данных / Схема конфига / Контракты

### Раздел в `docs/sprints/SPRINT-NN-<slug>/README.md` (`sprint-template.md`)

```markdown
## Сквозные E2E-сценарии приёмки (`Doctor E2E`)

> Утверждаются на `⛔ СТОП №1` (в `/l1-sprint` до начала кода, либо в `/l1-task` при открытии `TASK-NN.99`). Шаблон: `l1dder/templates/tasks/doctor-e2e-scenarios-template.md`.

| ID | Название | Цепочка действий (экраны / швы по порядку) | Что сверяем (конкретные числа и факты) | Покрывает |
|:--:|----------|--------------------------------------------|----------------------------------------|:---------:|
| E1 | [Сценарий 1] | [...] | [...] | US-1 |
```

### Пометка режима в паспорте документов `/l1-sprint`

```markdown
| **Режим** | `/l1-sprint` |
```

### Раздел «Найденные дефекты» в `doctor-checklist-template.md`

```markdown
## Найденные дефекты

| ID | Источник (`ревью` / `E2E` / `UAT`) | Дефект | Причина | Фикс | Статус |
|:--:|:----------------------------------:|--------|---------|------|:------:|
| D1 | ревью | [Описание] | [Причина] | [Что сделано] | ✅ |
```

### Инструкция агенту в `assets/releases.json` (заготовка для `agent` при выпуске)

Все шаги касаются защищённого `l1dder/rules/40-skills-router.mdc`:
- **RU:**
  1. «В `l1dder/rules/40-skills-router.mdc`, в таблице раздела 0, перед строкой `/l1-task` добавь строку: `| Выполнить весь текущий спринт `SPRINT-NN` автономно (**путь по умолчанию после `/l1-planning`**): утвердить сквозные E2E-сценарии, пройти все `TASK-NN.01..K` с подробными `plan.md`/`summary.md` и Блоки 1–3 `TASK-NN.99`, остановиться на Human UAT | `/l1-sprint` | `l1dder/skills/l1-sprint/SKILL.md` |`»
  2. «В том же файле в строке `/l1-task` раздела 0 уточни в первой ячейке, что это пошаговый режим «на ручнике» (со стопами на каждой задаче), а в пункте 3 раздела «Как использовать» добавь `/l1-sprint` рядом с `/l1-task`.»
- **EN:**
  1. "In `l1dder/rules/40-skills-router.mdc`, in the section 0 table, add this row before `/l1-task`: `| Execute the entire current `SPRINT-NN` autonomously (**default path after `/l1-planning`**): approve end-to-end E2E scenarios, complete all `TASK-NN.01..K` with full `plan.md`/`summary.md` and Blocks 1–3 of `TASK-NN.99`, stop at Human UAT | `/l1-sprint` | `l1dder/skills/l1-sprint/SKILL.md` |`"
  2. "In the same file, in the `/l1-task` row of section 0 clarify it is the manual step-by-step mode (with two stops per task), and in point 3 of \"How to use\" (if present) add `/l1-sprint` next to `/l1-task`."

*(Точные тексты сверяются с итоговыми `40-skills-router.mdc` в `FEAT-007.03`.)*

## 4. Принятые решения и риски

| Вопрос / Развилка | Выбранное решение | Почему (обоснование) |
|-------------------|-------------------|----------------------|
| Отдельная команда или режим внутри `/l1-task` | Отдельная команда `/l1-sprint` как путь по умолчанию; `/l1-task` остаётся «на ручнике» | Ноль ломающих изменений для пользователей `/l1-task` и кристально понятная развилка после `/l1-planning` |
| Где хранить утверждённые E2E-сценарии | В `docs/sprints/SPRINT-NN-<slug>/README.md` (раздел «Сквозные E2E-сценарии приёмки») | Без лишних файлов; прерванный `/l1-sprint` сразу видит утверждённые сценарии |
| Пометка режима | Строка `Режим \| /l1-sprint` в паспорте `SPRINT README.md`, `plan.md` и `summary.md` | Совпадает с конвенцией `/l1-fast`, честно отражает режим выполнения |
| Коммиты задач в `/l1-sprint` | Отдельный коммит после каждой готовой `TASK-NN.MM`; закрытие `TASK-NN.99` и пуш — после Human UAT «ок» | Сохраняется гранулярность истории, возобновляемость и чистый откат через `/l1-planning` |
| Сколько остановок в `TASK-NN.99` (`/l1-task`) | 2 остановки: E2E-сценарии утверждаются вместе с `plan.md` на `⛔ СТОП №1` | Сохраняется единое «Правило двух СТОПов» без исключений |
| Риск: агент в `/l1-sprint` сэкономит на `plan.md`/`summary.md` или проверках | Явные обязательные шаги в скилле + контрактный тест `Seam 2` + живой E2E-прогон на 2 моделях в `FEAT-007.99` | Проверяется и механически, и на живых моделях в песочнице |
| Автономный E2E самой `FEAT-007` | Прогон в изолированной песочнице на 2 быстрых моделях (полный цикл `/l1-planning → /l1-sprint` с проверкой `plan.md`/`summary.md`, коммитов, таблицы дефектов, остановки на UAT, отказа на чужом спринте и возобновления) | Агент сам выявляет и чинит баги до человеческого тестирования |
