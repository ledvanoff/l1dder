# L1DDER — Методология разработки

> **Философия:** Агент занимается механикой исполнения и самопроверкой. Человек занимается намерением, приоритетами и приёмкой качества.
> **Главный инвариант:** Роадмап (`docs/roadmap.md`) — единственный источник истины. Мы ничего не делаем в обход Роадмапа (кроме `/l1-hotfix` для срочного бага, `/l1-chore` для правок самого проекта и `/l1-fast` — строго по вызову человека для небольшой фичи продукта, когда позиция `1 (CURRENT)` пуста).

**L1DDER** описывает замкнутый цикл Spec-driven разработки с AI-агентами: от онбординга (`/l1-onboard`) и сырой идеи в Банке Идей (`/l1-idea`) до проработанной спеки в Бэклоге (`/l1-feature`), планирования в Роадмапе (`/l1-planning`), реализации спринта (автономно по умолчанию через `/l1-sprint` или пошагово «на ручнике» через `/l1-task`) и обязательной ревизии здоровья проекта (`Doctor Checklist`) в конце каждого спринта.

---

## 1. Карта артефактов и потоков `L1DDER`

```mermaid
flowchart TB
    subgraph foundation["0. Старт и фундамент (/l1-onboard → docs/concept/)"]
        CON["idea.md → vision.md → architecture.md / integrations.md → data-model.md → стек (30-tech-stack.mdc)"]
    end

    subgraph flow1["1. Флоу Идея (/l1-idea)"]
        IDEAS["Банк Идей: docs/ideas.md<br/>IDEA-NNN (📋 нереализована | 🚧 реализация | ✅ реализована | ❌ отклонена)"]
    end

    subgraph flow2["2. Флоу Фича (/l1-feature)"]
        SPECS["Спека фичи: docs/specs/FEAT-NNN-<slug>/<br/>requirements.md + design.md + tasks.md"]
        BACKLOG["Бэклог и Таск-трекер: docs/backlog.md<br/>FEAT-NNN ↔ IDEA-NNN ↔ Кандидаты спринтов и задач"]
    end

    subgraph flow3["3. Флоу Планирование (/l1-planning)"]
        ROADMAP["🔒 Роадмап (Источник истины): docs/roadmap.md<br/>1) Delivery Queue (Спринты/Фичи)<br/>2) Discovery Queue (Идеи на проработку)"]
    end

    subgraph flow4["4. Флоу Задача и Гигиена (/l1-task)"]
        SPRINT["Спринт: docs/sprints/SPRINT-NN-<slug>/README.md"]
        TASKS["Задачи TASK-NN.01 .. TASK-NN.K<br/>Plan (СТОП) → Implement → Self-check (СТОП) → Summary"]
        DOCTOR["Обязательный финал спринта: TASK-NN.99 Doctor Checklist<br/>CI + 2-axis Review + Agent E2E + Living Docs Sync + Retro + Human UAT (СТОП)"]
    end

    subgraph flow5["5. Исключение: Флоу Хотфикс (/l1-hotfix)"]
        HOTFIX["Быстрый фикс бага в обход Роадмапа (RED → GREEN)<br/>Запись HOTFIX-NNN в docs/backlog.md"]
    end

    subgraph flowChore["6. Исключение: Правка самого проекта (/l1-chore)"]
        CHORE["Правила git, CI, библиотеки, Makefile, правила агента — без изменения продукта<br/>Одна остановка «ок» → make ci → запись CHORE-NNN в docs/backlog.md"]
    end

    subgraph flowFast["7. Исключение: Быстрый режим (/l1-fast)"]
        FAST["Небольшая фича продукта без активного спринта (вызывает строго человек)<br/>Уточнение (СТОП №1) → бронь в roadmap.md → код + все проверки (СТОП №2) → реестры (режим: /l1-fast)"]
    end

    subgraph flow6["8. Мета-контур: Эволюция и Догфудинг (/l1-evo)"]
        EVO["Доработка самой методологии L1DDER по её же законам<br/>l1dder/evolution/{METHODOLOGY-RULES,WORKLOG-CHANGELOG,HANDOFF}.md"]
    end

    CON -.-> IDEAS
    IDEAS -->|"/l1-feature"| SPECS
    SPECS --> BACKLOG
    IDEAS -.->|"/l1-planning"| ROADMAP
    BACKLOG -->|"/l1-planning"| ROADMAP
    ROADMAP -->|"Roadmap Gate: строго по очереди"| SPRINT
    SPRINT --> TASKS
    TASKS --> DOCTOR
    DOCTOR -->|"Обновление концепта, правил и статусов"| CON
    DOCTOR -->|"Синхронизация статусов ✅"| ROADMAP
    DOCTOR -->|"Синхронизация статусов ✅"| BACKLOG
    DOCTOR -->|"Когда все FEAT закрыты → IDEA ✅"| IDEAS
```

---

## 2. Базовый фундамент проекта (`docs/concept/`)

Заполняется один раз на старте проекта (через `/l1-onboard`) и **обязательно поддерживается в актуальном состоянии** в конце каждого спринта (в рамках гигиенической задачи `Doctor Checklist`):

| Документ | Шаблон | Обязательность | Условие |
|----------|--------|:--------------:|---------|
| `idea.md` | [idea-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/idea-template.md) | **Обязательно** | Всегда (верхнеуровневая суть проекта) |
| `vision.md` | [vision-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/vision-template.md) | **Обязательно** | Всегда (техническое видение, роли, стек) |
| `architecture.md` | [architecture-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/architecture-template.md) | **Обязательно** | При наличии ≥2 компонентов / слоёв |
| `data-model.md` | [data-model-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/data-model-template.md) | **Обязательно** | При наличии БД, локального стора или схем конфигов |
| `integrations.md` | [integrations-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/integrations-template.md) | **Обязательно** | При наличии внешних сервисов / SDK |
| `api-contracts.md` | [api-contracts-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/concept/api-contracts-template.md) | Опционально | При наличии API / межмодульных контрактов |
| ADR в `adrs/` | [adr-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/adrs/adr-template.md) | По необходимости | При значимом архитектурном решении |

---

## 3. Рабочие потоки `L1DDER`

### Поток 0: Онбординг проекта (`/l1-onboard`)
Единая точка старта после `npx l1dder init`. Проходит шесть этапов, по одному файлу, и на каждом ждёт «ок»:
1. Определяет режим (`from-scratch` для нового проекта или `existing-code` для существующего репозитория) и первый незавершённый этап. В режиме `existing-code` первоисточник фактов — код.
2. Прорабатывает концепт: `docs/concept/idea.md` → `vision.md` → `architecture.md` (при необходимости `integrations.md` и `api-contracts.md`) → `data-model.md`. На каждом этапе раунды до 7 вопросов с рекомендациями и вопрос «Идём дальше или ещё раунд?».
3. Выводит из архитектуры стек: `l1dder/rules/30-tech-stack.mdc`, `40-skills-router.mdc`, `Makefile`, затем `npx l1dder@latest sync`.
4. Создаёт `docs/ideas.md`, `docs/backlog.md`, `docs/roadmap.md` и `docs/README.md`.

---

### Поток 1: Флоу «Идея» (`/l1-idea` → `docs/ideas.md`)

Когда появляется любая продуктовая или техническая задумка:
1. Вызывается скилл **`/l1-idea`**.
2. Агент проверяет `docs/ideas.md` на пересечения и помогает развить идею: задаёт уточняющие вопросы по дереву решений (`grilling`: `❓ Q1 ➡️ Рекомендация`), предлагает варианты с опорой на факты и отсекает лишнее по принципу `ponytail`.
3. После согласования («ок») идея добавляется в **Банк Идей (`docs/ideas.md`)**:
   - Присваивается уникальный код `IDEA-NNN`.
   - Задаётся приоритет (`P0` / `P1` / `P2` / `P3`).
   - Устанавливается статус `📋 нереализована`.

**Статусная модель идеи (`IDEA-NNN`):**
- `📋 нереализована` — лежит в банке идей, ждёт проработки.
- `🚧 реализация` — по идее создана фича (`FEAT-NNN`) и/или идут работы в спринтах.
- `✅ реализована` — все связанные с идеей фичи полностью реализованы.
- `❌ отклонена` — идея отвергнута (с фиксацией причины).

Шаблон: [ideas-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/ideas/ideas-template.md)

---

### Поток 2: Флоу «Фича» (`/l1-feature` → `docs/specs/` + `docs/backlog.md`)

Превращает идею из Банка Идей в проработанную спецификацию и декомпозированную запись в Бэклоге:
1. Вызывается скилл **`/l1-feature`** (на вход подаётся `IDEA-NNN` из очереди проработки Роадмапа или выбранная пользователем; если идеи ещё не было в `docs/ideas.md` — она автоматически создаётся).
2. Агент совместно с пользователем создаёт спецификацию в `docs/specs/FEAT-NNN-<slug>/`:
   - `requirements.md` — User Stories + Acceptance Criteria (`GIVEN/WHEN/THEN`), границы scope.
   - `design.md` — архитектура фичи, глубокие модули (`Deep Modules`), согласованные публичные швы тестирования (`Pre-agreed Test Seams`), схемы данных/конфигов.
   - `tasks.md` — груминг фичи на кандидаты спринтов и атомарных задач (`FEAT-NNN.01 .. FEAT-NNN.99`), где **последней задачей каждого спринта обязательно закладывается `FEAT-NNN.99: Гигиена спринта и Doctor Checklist`**.
3. После согласования («ок»):
   - Фича записывается в **Бэклог и Таск-трекер (`docs/backlog.md`)** с кодом `FEAT-NNN`, **обязательной ссылкой на `IDEA-NNN`**, ссылкой на спеку, приоритетом, статусом `📋 в бэклоге` и списком кандидатов спринтов/задач.
   - Статус идеи `IDEA-NNN` в `docs/ideas.md` переводится в `🚧 реализация`.

**Статусная модель фичи (`FEAT-NNN`):**
- `📝 проработка` — спека в работе.
- `📋 в бэклоге` — спека утверждена, нарезана на кандидаты спринтов, ждёт планирования в Роадмап.
- `🗓 запланирована` — поставлена в очередь `docs/roadmap.md` и привязана к `SPRINT-NN`.
- `🚧 реализация` — спринт фичи в активной разработке.
- `✅ реализована` — все спринты фичи (включая `Doctor Checklist`) закрыты.
- `❌ отклонена` — отменена.

Шаблоны: [spec-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/specs/spec-template.md), [backlog-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/backlog/backlog-template.md)

---

### Поток 3: Флоу «Планирование» (`/l1-planning` → `docs/roadmap.md`)

**Роадмап (`docs/roadmap.md`) — единый источник истины проекта.**
1. Вызывается скилл **`/l1-planning`**.
2. Агент анализирует `docs/ideas.md`, `docs/backlog.md` и текущий `docs/roadmap.md` и предлагает план:
   - **Очередь реализации (Delivery Queue):** в какой последовательности запускаем спринты (`SPRINT-NN`) по готовым фичам (`FEAT-NNN`).
   - **Очередь проработки (Discovery Queue):** в какой последовательности прорабатываем идеи (`IDEA-NNN`) в новые спеки через `/l1-feature`.
3. После согласования («ок»):
   - Обновляется `docs/roadmap.md`.
   - В `docs/backlog.md` кандидаты спринтов получают номера `SPRINT-NN` и `TASK-NN.01 .. TASK-NN.99`, а статус фич переводится в `🗓 запланирована`.
   - Для ближайшего спринта создаётся `docs/sprints/SPRINT-NN-<slug>/README.md` (с обязательной финальной задачей `TASK-NN.99`).
4. **Отклонение текущего спринта:** если от активного спринта на `1 (CURRENT)` решили отказаться, `/l1-planning` показывает его коммиты и незакоммиченные правки (`⛔ СТОП`), а после «ок» откатывает код через `git revert` без переписывания истории, оставляет документы спринта и задач записью со статусом `❌ отклонена` и освобождает `1 (CURRENT)`.

**Железное правило (Roadmap Gate):**
> Никакая задача не берётся в разработку, если она не стоит текущей в `docs/roadmap.md`. Чтобы поменять план — сначала вызываем `/l1-planning`, меняем `docs/roadmap.md`, затем вызываем `/l1-task`.

Шаблон: [roadmap-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/roadmap/roadmap-template.md)

---

### Поток 4: Выполнение спринта и Гигиена (`/l1-sprint` по умолчанию и `/l1-task` на ручнике)

Как только `SPRINT-NN` стоит на `1 (CURRENT)` в `docs/roadmap.md`, у пользователя два пути:

- **`/l1-sprint` (путь по умолчанию — автономный прогон спринта):** человек утверждает 3–5 сквозных E2E-сценариев на `⛔ СТОП №1` (записываются в `SPRINT README.md`) → агент автономно выполняет все задачи `TASK-NN.01 .. TASK-NN.K` (честно создавая полные `plan.md` и `summary.md` с `Режим | /l1-sprint`, `tdd`, `ponytail`, `make ci`, `ponytail-review`, обновление трекеров и коммит каждой задачи) + Блоки 1–3 `TASK-NN.99` до зелёного повторного E2E → останавливается на `⛔ СТОП №2` (Human UAT). При обрыве интернета/чата повторный `/l1-sprint` читает `SPRINT README.md`, `git status` и `git log` и продолжает с незавершённой задачи без повторного `⛔ СТОП №1`.
- **`/l1-task` (режим «на ручнике»):** пошаговое выполнение одной задачи с двумя остановками на каждой задаче.

#### Стандартная задача (`TASK-NN.01 .. TASK-NN.K`) в `/l1-task`
Проходит 4 фазы с **правилом двух согласований**:
1. **Plan:** создание `plan.md` (паспорт ID, цель, фильтр `ponytail`, шаги, DoD, артефакты, scope, прочитанные скиллы из `40-skills-router.mdc`).
   - ⛔ **СТОП №1** — показ плана и ожидание «ок».
2. **Implement:** работа строго в `Scope` по циклу `Edit → Sanitize → Verify`.
3. **Self-check:** выполнение всех проверок DoD агентом + `ponytail-review`.
   - ⛔ **СТОП №2** — показ отчёта DoD + 2-строчного футера `Ponytail skipped / Risk` и ожидание «ок».
4. **Confirm & Record:** создание `summary.md`, синхронизация статусов в `sprint README.md`, `tasks.md`, `docs/backlog.md` и `docs/roadmap.md`.

#### Обязательная финальная задача каждого спринта: Гигиена и `Doctor Checklist` (`TASK-NN.99`)
Каждый спринт **строго завершается** задачей `TASK-NN.99` (`tasks/TASK-NN.99-doctor/`) по шаблону [doctor-checklist-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/tasks/doctor-checklist-template.md):
1. **Code & Repo Doctor:** прогон `make ci` + двухосевой `code-review` (`Standards` vs `Spec`) + аудит `ponytail-audit` + сбор `shortcut:` через `ponytail-debt`.
2. **Сквозной E2E-прогон агентом:** автопроверки `make test-e2e` (если есть) + прогон всех утверждённых сквозных сценариев по [doctor-e2e-scenarios-template.md](https://github.com/ledvanoff/l1dder/tree/main/l1dder/templates/tasks/doctor-e2e-scenarios-template.md) с конкретными числами и фактами (данные `E2E-`; форма входа/2FA — остановка с просьбой войти); каждый ❌ заносится в таблицу «Найденные дефекты», чинится (`RED → GREEN`) и перепроверяется повторным зелёным прогоном строго до Human UAT.
3. **Обязательное обновление долгосрочной документации (Living Docs Sync + `retro`):**
   - актуализация `docs/concept/*` (`vision.md`, `architecture.md`, `data-model.md`, `integrations.md`, `api-contracts.md`);
   - актуализация спеки `docs/specs/FEAT-NNN-<slug>/` под фактическую реализацию;
   - ретроспектива (`retro`): проектные правила — только `l1dder/rules/30-tech-stack.mdc` и `l1dder/rules/40-skills-router.mdc`, затем `npx l1dder@latest sync`; изменения методологии — через `/l1-evo`. ADR — `docs/adrs/`.
4. **Приёмочное тестирование человеком (Human UAT):**
   - Агент показывает отчёт по Блокам 1–3, таблицу найденных и закрытых дефектов и пошаговый сценарий ручной проверки на ⛔ **СТОП №2**. Замечания человека делятся на дефект (фикс здесь же) и новую возможность (не делается в `.99`, оформляется через `/l1-idea`).
   - После ручной проверки и «ок» от человека спринт закрывается (`✅ реализована`), а статусы каскадно обновляются в `docs/backlog.md`, `docs/roadmap.md` и `docs/ideas.md`.

---

### Поток 5: Исключение — Флоу «Хотфикс» (`/l1-hotfix`)

Для срочных багов, требующих немедленного исправления в обход очереди Роадмапа:
1. Вызывается скилл **`/l1-hotfix`**.
2. Агент проходит `RED Reproduction Gate` (`diagnosing-bugs` — воспроизводит баг падающим тестом/командой) и предлагает краткий план фикса в чате (1 точка согласования «ок»).
3. Выполняет минимальное исправление (`ponytail`), убеждается в переходе теста в `GREEN` + `make ci` и фиксирует запись `HOTFIX-NNN` (со связью на `FEAT-NNN` / `TASK-NN.MM`) в разделе «Журнал Хотфиксов» внутри `docs/backlog.md`.

---

### Поток 6: Исключение — Правка самого проекта (`/l1-chore`)

Для правок самого проекта, а не того, что видят его пользователи: правила работы с git (имена веток и коммитов, проверки перед пушем), автопроверки в CI, обновление библиотек, `Makefile`, скрипты сборки, тесты, правила для ИИ-агента. Идея, спека и спринт не нужны:
1. Вызывается скилл **`/l1-chore`** (или пользователь просит сделать chore-правку словами).
2. Агент проверяет границу: если правка меняет продукт, он не трогает файлы и предлагает `/l1-task` или `/l1-hotfix`. Иначе вычисляет `CHORE-NNN`, предлагает варианты с рекомендацией и ждёт одно «ок».
3. Делает минимальную правку, покрывает тестами нетривиальную логику, прогоняет `make ci` и добавляет строку `CHORE-NNN` в раздел «Журнал служебных правок» внутри `docs/backlog.md` (создаёт раздел, если его нет).

---

### Поток 7: Исключение — Быстрый режим для небольшой фичи (`/l1-fast`)

Для небольшой фичи продукта (до трёх задач в одном спринте, без новой модели данных, внешней интеграции, ADR и ломающих изменений), когда позиция `1 (CURRENT)` в `docs/roadmap.md` пуста. **Вызывает строго только человек — для агента запускать `/l1-fast` по своей инициативе запрещено.**
1. Если `1 (CURRENT)` занята обычным спринтом — строгий отказ без правки файлов: закончить спринт через `/l1-task` или отклонить его через `/l1-planning`.
2. Агент уточняет развилки (`grilling`), проверяет четыре признака масштаба, предлагает решение и ждёт `⛔ СТОП №1` («ок»).
3. Сразу после первого «ок» бронирует `IDEA-NNN`, `FEAT-NNN`, `SPRINT-NN` на `1 (CURRENT)` в `docs/roadmap.md` с пометкой `режим: /l1-fast`, пишет код по срезам TDD, коммитя каждую готовую задачу, и выполняет все проверки обычного пути и `TASK-NN.99` (`make ci`, `ponytail-review`, двухосевой `code-review`, `ponytail-audit`, `ponytail-debt`, E2E, синхронизацию доки и `retro`) до `⛔ СТОП №2` (ручной приёмки человеком).
4. После второго «ок» заполняет всю цепочку реестров (`docs/ideas.md`, `docs/backlog.md`, `docs/specs/FEAT-NNN-<slug>/`, `docs/sprints/SPRINT-NN-<slug>/`, `TASK-NN.MM` и `TASK-NN.99`) со строкой `| **Режим** | \`/l1-fast\` |` в паспорте каждого документа, переносит `SPRINT-NN` в «4. Завершённые спринты» и прогоняет `make ci` и `doctor`.

---

### Поток 8: Мета-контур — Эволюция и Догфудинг самой методологии (`/l1-evo` → `l1dder/evolution/`)

Сама методология `L1DDER` развивается по принципу **100% догфудинга** (подчиняется собственным правилам двух согласований, фильтру `ponytail`, опросу `grilling`, глубоким модулям `codebase-design` и двухосевому ревью `code-review`):
- **Правила эволюции:** [`l1dder/evolution/METHODOLOGY-RULES.md`](https://github.com/ledvanoff/l1dder/tree/main/l1dder/evolution/METHODOLOGY-RULES.md) (разделение `Core vs Stack`, неприкосновенность цепочки ID, матрица полной синхронизации `Single Change = Full Sync`).
- **Журнал изменений и решений:** [`l1dder/evolution/WORKLOG-CHANGELOG.md`](https://github.com/ledvanoff/l1dder/tree/main/l1dder/evolution/WORKLOG-CHANGELOG.md).
- **Слепок для передачи контекста между сессиями и проектами:** [`l1dder/evolution/HANDOFF.md`](https://github.com/ledvanoff/l1dder/tree/main/l1dder/evolution/HANDOFF.md).

---

## 4. Полная структура `docs/` в проекте на `L1DDER`

```
docs/
├── README.md                      # навигатор по всей документации продукта
│
├── concept/                       # долгосрочный фундамент (обновляется в конце каждого спринта)
│   ├── idea.md                    # верхнеуровневая суть продукта
│   ├── vision.md                  # техническое видение, роли, стек
│   ├── architecture.md            # диаграммы, ответственность слоёв/компонентов
│   ├── data-model.md              # схема данных / конфигов / состояния
│   ├── integrations.md            # внешние сервисы, SDK, риски
│   └── api-contracts.md           # контракты API / модулей (если применимо)
│
├── adrs/                          # архитектурные решения (ADR)
│   └── ADR-0001-<slug>.md
│
├── ideas.md                       # 💡 БАНК ИДЕЙ (IDEA-NNN: статусы и приоритеты) — /l1-idea
├── backlog.md                     # 📋 БЭКЛОГ И ТАСК-ТРЕКЕР (FEAT-NNN, SPRINT-NN, TASK-NN.M, HOTFIX-NNN, CHORE-NNN) — /l1-feature
├── roadmap.md                     # 🔒 РОАДМАП (Источник истины: Delivery Queue + Discovery Queue) — /l1-planning
│
├── specs/                         # функциональные спецификации фич — /l1-feature
│   └── FEAT-001-<slug>/
│       ├── requirements.md        # user stories + acceptance criteria (GIVEN/WHEN/THEN)
│       ├── design.md              # архитектура фичи, публичные швы (Seams), схемы
│       └── tasks.md               # груминг на спринты и задачи (+ обязательный Doctor Checklist)
│
└── sprints/                       # спринты и задачи реализации — /l1-planning, /l1-task
    └── SPRINT-01-<name>/
        ├── README.md              # цель, DoD спринта, список задач, итог
        └── tasks/
            ├── TASK-01.01-<task>/
            │   ├── plan.md        # до: паспорт ID, цель, шаги, DoD, артефакты, scope
            │   └── summary.md     # после: что сделано, решения, чек-лист синхронизации ID
            └── TASK-01.99-doctor/ # обязательная финальная гигиеническая задача спринта
                ├── plan.md        # по шаблону doctor-checklist-template.md
                └── summary.md     # отчёт E2E, обновлённой доки и итогов Human UAT
```

---

## 5. Безопасное обновление фреймворка

При обновлении `npx l1dder@latest update` и `npx l1dder@latest sync` сверяют системные файлы ядра с их отпечатками (`sha256`) в `l1dder/.l1dder-manifest.json`:

- **Предпросмотр (`--dry-run` / `-n`):** показывает полный список файлов к созданию, обновлению и конфликтам, не меняя ни одного файла на диске.
- **Защита локальных правок:** если ты изменял системный файл в `l1dder/` вручную, обновление не затрёт твои изменения — твой файл останется на месте, а новая версия из пакета сохранится рядом с суффиксом `.l1dder-new`.
- **Защита от случайного отката версии:** если в проекте установлена более новая версия, чем запущенный CLI, команда остановится с ошибкой и ничего не перезапишет. Осознанный откат версии возможен только с флагом `--force`.
- **Обновление только скиллов:** `npx l1dder@latest update --skills` обновляет только скиллы, не меняет `version` в `l1dder/config.json` и обновляет в манифесте только ключи `skills/**`.
- **Два разных словаря:** словарь самой методологии хранится в `l1dder/METHODOLOGY-GLOSSARY.md` (его обновляет CLI), а доменный словарь твоего проекта — в корневом `GLOSSARY.md` (его CLI никогда не затирает).
