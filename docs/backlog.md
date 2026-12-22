# Бэклог и Таск-трекер — L1DDER

> **Методология:** L1DDER (100% Dogfooding)
> **Скиллы управления:** пополняется через `/l1-feature`, привязывается к спринтам через `/l1-planning`, статусы задач обновляются через `/l1-task` и `/l1-hotfix`.
> **Источник истины по очерёдности:** [`docs/roadmap.md`](./roadmap.md)
> **Последнее обновление:** 2026-12-13

---

## 1. Реестр Фич (Feature Backlog)

| ID фичи / спеки | Название фичи | ID идеи (`IDEA-NNN`) | Приоритет | Статус | Папка спеки | Спринты (`SPRINT-NN`) |
|-----------------|---------------|:--------------------:|:---------:|--------|-------------|-----------------------|
| [`FEAT-001`](#feat-001) | Базовое ядро L1DDER v1.0.0 (CLI, 20 скиллов, skills.json, RU/EN, VitePress Docs) | [`IDEA-001`](./ideas.md#idea-001) | P0 | ✅ реализована | — | Завершено |
| [`FEAT-002`](#feat-002) | Предрелизный гигиенический спринт, полигон на 2 моделях (Composer и Grok), аудит ponytail и релиз v1.0.0 | [`IDEA-002`](./ideas.md#idea-002) | P0 | ✅ реализована | [`FEAT-002`](./specs/FEAT-002-release-hygiene-v1/) | [`SPRINT-01`](./sprints/SPRINT-01-release-hygiene-v1/README.md) |
| [`FEAT-003`](#feat-003) | SEO-база сайта и витрин проекта | [`IDEA-003`](./ideas.md#idea-003) | P1 | ✅ реализована | [`FEAT-003`](./specs/FEAT-003-seo-foundation/) | [`SPRINT-02`](./sprints/SPRINT-02-seo-foundation/README.md) |
| [`FEAT-004`](#feat-004) | Пошаговый онбординг и свежие встроенные скиллы | [`IDEA-006`](./ideas.md#idea-006) | P1 | ✅ реализована | [`FEAT-004`](./specs/FEAT-004-step-by-step-onboarding/) | [`SPRINT-03`](./sprints/SPRINT-03-step-by-step-onboarding/README.md) |
| [`FEAT-005`](#feat-005) | Команда `/l1-chore` для служебных правок вне роадмапа | [`IDEA-004`](./ideas.md#idea-004) | P2 | ✅ реализована | [`FEAT-005`](./specs/FEAT-005-chore-command/) | [`SPRINT-04`](./sprints/SPRINT-04-chore-command/README.md) |
| [`FEAT-006`](#feat-006) | Режим `/l1-fast` и отклонение текущего спринта | [`IDEA-005`](./ideas.md#idea-005) | P2 | ✅ реализована | [`FEAT-006`](./specs/FEAT-006-fast-mode/) | [`SPRINT-05`](./sprints/SPRINT-05-fast-mode/README.md) |
| [`FEAT-007`](#feat-007) | Автономный прогон спринта (`/l1-sprint`) и сквозные E2E-сценарии Doctor | [`IDEA-010`](./ideas.md#idea-010) | P0 | ✅ реализована | [`FEAT-007`](./specs/FEAT-007-sprint-mode/) | [`SPRINT-06`](./sprints/SPRINT-06-sprint-mode/README.md) |
| [`FEAT-008`](#feat-008) | Боевая полировка L1DDER: безопасный `sync`, разделение словарей, гигиена правил/скиллов, похудение контекста и простое объяснение фич | [`IDEA-009`](./ideas.md#idea-009) | P0 | ✅ реализована | [`FEAT-008`](./specs/FEAT-008-battle-polish/) | [`SPRINT-07`](./sprints/SPRINT-07-battle-polish/README.md) |
| [`FEAT-009`](#feat-009) | Адаптерный слой для встроенных скиллов (`L1DDER Skill Adapter`), `assets/skills-core/` и `make skills-sync` | [`IDEA-007`](./ideas.md#idea-007) | P1 | ✅ реализована | [`FEAT-009`](./specs/FEAT-009-skills-adapter/) | [`SPRINT-08`](./sprints/SPRINT-08-skills-adapter/README.md) |

---

## 2. Декомпозиция Фич, Спринты и Задачи (Task Tracker)

### FEAT-001: Базовое ядро L1DDER v1.0.0 {#feat-001}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-001` |
| **Родительская идея** | [`IDEA-001`](./ideas.md#idea-001) |
| **Приоритет** | `P0` |
| **Статус фичи** | `✅ реализована` |

---

### FEAT-002: Предрелизный гигиенический спринт, полигон на 2 моделях (Composer и Grok), аудит ponytail и релиз v1.0.0 {#feat-002}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-002` |
| **Родительская идея** | [`IDEA-002`](./ideas.md#idea-002) |
| **Папка спецификации** | [`docs/specs/FEAT-002-release-hygiene-v1/`](./specs/FEAT-002-release-hygiene-v1/) |
| **Приоритет** | `P0` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-01` |

#### Спринт: `SPRINT-01` — Гигиенический спринт и выкатка `v1.0.0` (`✅ реализована`)
- **ID спринта:** `SPRINT-01`
- **Родительские ID:** `FEAT-002` → `IDEA-002`
- **Цель спринта:** Подготовить `playground/`, автоматически протестировать `L1DDER` на двух моделях (`Composer` и `Grok`), провести ревизию через `ponytail` и все скиллы, и подготовить релиз `v1.0.0`.
- **Документ спринта:** [`docs/sprints/SPRINT-01-release-hygiene-v1/README.md`](./sprints/SPRINT-01-release-hygiene-v1/README.md)

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-002.01` | `TASK-01.01` | Подготовка `playground/` и полностью автоматический тест методологии на 2 моделях (`Composer` и `Grok`) | `feat` | ✅ реализована | [plan](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.01-playground-dual-model-test/plan.md) | [summary](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.01-playground-dual-model-test/summary.md) |
| `FEAT-002.02` | `TASK-01.02` | Прогонка кодовой базы и всех 20 скиллов через `ponytail` (`ponytail-audit`, `ponytail-review`, `ponytail-debt`, `code-review`) и исправление косяков | `refactor` | ✅ реализована | [plan](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.02-ponytail-skills-audit/plan.md) | [summary](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.02-ponytail-skills-audit/summary.md) |
| `FEAT-002.03` | `TASK-01.03` | Подготовка и выкатка релиза `l1dder@1.0.0` (`npm pack`, `CHANGELOG.md`, `releases.json`, git и деплой) | `chore` | ✅ реализована | [plan](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.03-release-v1-0-0/plan.md) | [summary](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.03-release-v1-0-0/summary.md) |
| `FEAT-002.99` | `TASK-01.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)* | `chore` | ✅ реализована | [plan](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.99-doctor/plan.md) | [summary](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.99-doctor/summary.md) |

---

### FEAT-003: SEO-база сайта и витрин проекта {#feat-003}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-003` |
| **Родительская идея** | [`IDEA-003`](./ideas.md#idea-003) |
| **Папка спецификации** | [`docs/specs/FEAT-003-seo-foundation/`](./specs/FEAT-003-seo-foundation/) |
| **Приоритет** | `P1` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-02` |

#### Спринт: `SPRINT-02` — SEO-база сайта и витрин без поломок сайта (`✅ реализована`)
- **ID спринта:** `SPRINT-02`
- **Родительские ID:** `FEAT-003` → `IDEA-003`
- **Цель спринта:** Дать поисковикам и ИИ-ассистентам корректные данные о L1DDER на сайте, GitHub и npm и строго доказать перед релизом, что сайт работает не хуже, чем до спринта.
- **Документ спринта:** [`docs/sprints/SPRINT-02-seo-foundation/README.md`](./sprints/SPRINT-02-seo-foundation/README.md)

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-003.01` | `TASK-02.01` | Снимок сайта до правок и автоматическая проверка сборки в `make test-e2e` | `chore` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.01-site-baseline-check/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.01-site-baseline-check/summary.md) |
| `FEAT-003.02` | `TASK-02.02` | Модуль SEO, `sitemap.xml`, тексты и языковые связи для всех 18 страниц | `feat` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.02-seo-module/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.02-seo-module/summary.md) |
| `FEAT-003.03` | `TASK-02.03` | Карточка превью, Open Graph и Twitter | `feat` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.03-preview-card/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.03-preview-card/summary.md) |
| `FEAT-003.04` | `TASK-02.04` | `llms.txt` из общей таблицы страниц | `feat` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.04-llms-txt/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.04-llms-txt/summary.md) |
| `FEAT-003.05` | `TASK-02.05` | Витрины: описание и темы GitHub, начало README, `description` и `keywords` в npm | `chore` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.05-showcases/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.05-showcases/summary.md) |
| `FEAT-003.99` | `TASK-02.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: браузерный гейт сайта и только после него релиз | `chore` | ✅ реализована | [plan](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.99-doctor/plan.md) | [summary](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.99-doctor/summary.md) |

#### Что осталось после релиза `v1.0.3`

Спринт закрыт без релиза, затем отдельным решением пользователя выпущен `v1.0.3`: сайт, README и npm обновлены, `main` совпадает с тегом, браузерный гейт на живом сайте пройден.

- Пользователю: отправить `https://ledvanoff.github.io/l1dder/sitemap.xml` в Google Search Console и Яндекс Вебмастер.
- Проверить настоящее превью ссылки.

---

### FEAT-004: Пошаговый онбординг и свежие встроенные скиллы {#feat-004}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-004` |
| **Родительская идея** | [`IDEA-006`](./ideas.md#idea-006) |
| **Папка спецификации** | [`docs/specs/FEAT-004-step-by-step-onboarding/`](./specs/FEAT-004-step-by-step-onboarding/) |
| **Приоритет** | `P1` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-03` |

#### Спринт: `SPRINT-03` — Пошаговый онбординг и свежие встроенные скиллы (`✅ реализована`)
- **ID спринта:** `SPRINT-03`
- **Родительские ID:** `FEAT-004` → `IDEA-006`
- **Документ спринта:** [`docs/sprints/SPRINT-03-step-by-step-onboarding/README.md`](./sprints/SPRINT-03-step-by-step-onboarding/README.md)
- **Цель спринта:** новый пользователь проходит онбординг по одному файлу концепта, без портянки текста, а встроенные скиллы актуальны и не содержат битых ссылок.

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-004.01` | `TASK-03.01` | Сверка встроенных скиллов с исходниками: слить обновления с сохранением правок L1DDER, добавить недостающие файлы, тест на целостность ссылок | `chore` | ✅ реализована | [plan](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.01-bundled-skills-sync/plan.md) | [summary](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.01-bundled-skills-sync/summary.md) |
| `FEAT-004.02` | `TASK-03.02` | Новый скилл `/l1-onboard` на RU и EN со скиллами для каждого этапа, сначала тесты контракта текста | `feat` | ✅ реализована | [plan](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.02-onboard-skill/plan.md) | [summary](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.02-onboard-skill/summary.md) |
| `FEAT-004.03` | `TASK-03.03` | Сокращённый шаблон `vision.md` и согласование остальных шаблонов концепта | `feat` | ✅ реализована | [plan](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.03-concept-templates/plan.md) | [summary](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.03-concept-templates/summary.md) |
| `FEAT-004.04` | `TASK-03.04` | Цепочка 0 в `20-workflow.mdc`, гайды `onboarding/`, путеводитель, `METHODOLOGY.md`, словарь и описание скилла | `docs` | ✅ реализована | [plan](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.04-docs-and-rules/plan.md) | [summary](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.04-docs-and-rules/summary.md) |
| `FEAT-004.99` | `TASK-03.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: два прогона онбординга субагентом | `chore` | ✅ реализована | [plan](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.99-doctor/plan.md) | [summary](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.99-doctor/summary.md) |

---

### FEAT-005: Команда `/l1-chore` для служебных правок вне роадмапа {#feat-005}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-005` |
| **Родительская идея** | [`IDEA-004`](./ideas.md#idea-004) |
| **Папка спецификации** | [`docs/specs/FEAT-005-chore-command/`](./specs/FEAT-005-chore-command/) |
| **Приоритет** | `P2` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-04` |

#### Спринт: `SPRINT-04` — Команда `/l1-chore` и журнал `CHORE-NNN` (`✅ реализована`)
- **ID спринта:** `SPRINT-04`
- **Родительские ID:** `FEAT-005` → `IDEA-004`
- **Документ спринта:** [`docs/sprints/SPRINT-04-chore-command/README.md`](./sprints/SPRINT-04-chore-command/README.md)
- **Цель спринта:** пользователь любого проекта на `L1DDER` может выполнять служебные правки вне роадмапа через `/l1-chore` с одной остановкой «ок» и записью `CHORE-NNN` в `docs/backlog.md`, без ослабления `Roadmap Gate` для продуктовых фич.

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-005.01` | `TASK-04.01` | Скилл `/l1-chore` на RU и EN, регистрация в `skills.json`, `src/agents.ts` и `src/installer.ts`, контрактные и CLI-тесты | `feat` | ✅ реализована | [plan](./sprints/SPRINT-04-chore-command/tasks/TASK-04.01-chore-skill/plan.md) | [summary](./sprints/SPRINT-04-chore-command/tasks/TASK-04.01-chore-skill/summary.md) |
| `FEAT-005.02` | `TASK-04.02` | Раздел `CHORE-NNN` в шаблоне `backlog-template.md`, правила `00-methodology.mdc`, `20-workflow.mdc`, `40-skills-router.mdc`, `GLOSSARY.md` и ссылка в `30-tech-stack.mdc` | `feat` | ✅ реализована | [plan](./sprints/SPRINT-04-chore-command/tasks/TASK-04.02-chore-log-and-rules/plan.md) | [summary](./sprints/SPRINT-04-chore-command/tasks/TASK-04.02-chore-log-and-rules/summary.md) |
| `FEAT-005.03` | `TASK-04.03` | Описание `/l1-chore` простым языком (для чего команда, примеры правок самого репозитория) и удаление чисел скиллов и команд из текста в `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/continue-project.md`, `site/*` и `seo.mts` | `docs` | ✅ реализована | [plan](./sprints/SPRINT-04-chore-command/tasks/TASK-04.03-chore-docs/plan.md) | [summary](./sprints/SPRINT-04-chore-command/tasks/TASK-04.03-chore-docs/summary.md) |
| `FEAT-005.04` | `TASK-04.04` | Обязательная инструкция агенту для каждой версии: поле `agent` в `assets/releases.json`, проверка в сборке, блок 🤖 после `npx l1dder update` и правило в сводке `AGENTS.md` / `CLAUDE.md` | `feat` | ✅ реализована | [plan](./sprints/SPRINT-04-chore-command/tasks/TASK-04.04-agent-update-steps/plan.md) | [summary](./sprints/SPRINT-04-chore-command/tasks/TASK-04.04-agent-update-steps/summary.md) |
| `FEAT-005.99` | `TASK-04.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: живой E2E-прогон `/l1-chore` субагентом в песочнице | `chore` | ✅ реализована | [plan](./sprints/SPRINT-04-chore-command/tasks/TASK-04.99-doctor/plan.md) | [summary](./sprints/SPRINT-04-chore-command/tasks/TASK-04.99-doctor/summary.md) |

---

### FEAT-006: Режим `/l1-fast` и отклонение текущего спринта {#feat-006}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-006` |
| **Родительская идея** | [`IDEA-005`](./ideas.md#idea-005) |
| **Папка спецификации** | [`docs/specs/FEAT-006-fast-mode/`](./specs/FEAT-006-fast-mode/) |
| **Приоритет** | `P2` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-05` |

#### Спринт: `SPRINT-05` — Режим `/l1-fast` и отклонение спринта (`✅ реализована`)
- **ID спринта:** `SPRINT-05`
- **Родительские ID:** `FEAT-006` → `IDEA-005`
- **Документ спринта:** [`docs/sprints/SPRINT-05-fast-mode/README.md`](./sprints/SPRINT-05-fast-mode/README.md)
- **Цель спринта:** пользователь любого проекта на `L1DDER` делает небольшую фичу через `/l1-fast`: сначала код, потом честные реестры, с двумя остановками и без ослабления проверок; при активном спринте получает строгий отказ и может отклонить текущий спринт с откатом через `/l1-planning`.

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-006.01` | `TASK-05.01` | Скилл `/l1-fast` на RU и EN, регистрация в `skills.json`, `src/agents.ts` и `src/installer.ts`, тесты контракта и CLI | `feat` | ✅ реализована | [plan](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.01-fast-skill/plan.md) | [summary](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.01-fast-skill/summary.md) |
| `FEAT-006.02` | `TASK-05.02` | Отклонение текущего спринта с откатом (`git revert`) в `/l1-planning`, статус `❌ отклонена` для `SPRINT-NN` и `TASK-NN.MM` в правилах и шаблонах | `feat` | ✅ реализована | [plan](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.02-sprint-rejection/plan.md) | [summary](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.02-sprint-rejection/summary.md) |
| `FEAT-006.03` | `TASK-05.03` | Исключение `/l1-fast` в правилах `00/20/40`, словаре, шаблоне роадмапа, скиллах `l1-task` и `l1-hotfix`, сводке `AGENTS.md` / `CLAUDE.md`; сверка шагов `agent` для релиза; **обязательно:** синхронизация EN `/l1-planning` с RU (шаги 3–5 и Exit Gate) и страж RU/EN на весь скилл | `feat` | ✅ реализована | [plan](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.03-fast-rules-and-glossary/plan.md) | [summary](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.03-fast-rules-and-glossary/summary.md) |
| `FEAT-006.04` | `TASK-05.04` | `/l1-fast` и отклонение спринта простым языком в `README`, `METHODOLOGY.md`, `user-guide/*` и на сайте | `docs` | ✅ реализована | [plan](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.04-fast-docs/plan.md) | [summary](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.04-fast-docs/summary.md) |
| `FEAT-006.99` | `TASK-05.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: живой E2E-прогон `/l1-fast` субагентом в песочнице на двух быстрых моделях | `chore` | ✅ реализована | [plan](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.99-doctor/plan.md) | [summary](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.99-doctor/summary.md) |

---

### FEAT-007: Автономный прогон спринта (`/l1-sprint`) и сквозные E2E-сценарии Doctor {#feat-007}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-007` |
| **Родительская идея** | [`IDEA-010`](./ideas.md#idea-010) |
| **Папка спецификации** | [`docs/specs/FEAT-007-sprint-mode/`](./specs/FEAT-007-sprint-mode/) |
| **Приоритет** | `P0` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-06` |

#### Спринт: `SPRINT-06` — Автономный режим `/l1-sprint` и сквозные E2E-сценарии в Doctor Checklist (`✅ реализована`)
- **ID спринта:** `SPRINT-06`
- **Родительские ID:** `FEAT-007` → `IDEA-010`
- **Документ спринта:** [`docs/sprints/SPRINT-06-sprint-mode/README.md`](./sprints/SPRINT-06-sprint-mode/README.md)
- **Цель спринта:** пользователь любого проекта на `L1DDER` после `/l1-planning` получает путь по умолчанию `/l1-sprint` (утвердил сквозные E2E-сценарии → агент автономно выполнил все задачи спринта с подробными `plan.md`/`summary.md` и Блоки 1–3 `TASK-NN.99` до зелёного E2E → остановка на Human UAT), сохраняя `/l1-task` для ручного пошагового режима и получая обновлённый Doctor Checklist со сквозными E2E-сценариями и таблицей дефектов.

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-007.01` | `TASK-06.01` | Шаблон `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` (сквозной E2E, таблица дефектов, UAT-разбор, логин/2FA) и Ветка Б `l1-task` на RU/EN + контрактные тесты | `feat` | ✅ реализована | [plan](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.01-doctor-e2e-templates/plan.md) | [summary](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.01-doctor-e2e-templates/summary.md) |
| `FEAT-007.02` | `TASK-06.02` | Скилл `/l1-sprint` на RU и EN, регистрация в `skills.json`, `src/agents.ts` и `src/installer.ts` + контрактные и CLI-тесты | `feat` | ✅ реализована | [plan](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.02-sprint-skill/plan.md) | [summary](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.02-sprint-skill/summary.md) |
| `FEAT-007.03` | `TASK-06.03` | Развилка `/l1-sprint` (по умолчанию) vs `/l1-task` (на ручнике) в `00/20/40`, `GLOSSARY.md`, `l1-planning`, `sprint-template.md` и сверка шагов `agent` для будущего релиза | `feat` | ✅ реализована | [plan](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.03-sprint-rules-and-planning/plan.md) | [summary](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.03-sprint-rules-and-planning/summary.md) |
| `FEAT-007.04` | `TASK-06.04` | Документация `/l1-sprint` и сквозного E2E простым языком в `README.md`, `METHODOLOGY.md`, `user-guide/*`, `onboarding/*` и на сайте | `docs` | ✅ реализована | [plan](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.04-sprint-docs/plan.md) | [summary](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.04-sprint-docs/summary.md) |
| `FEAT-007.99` | `TASK-06.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: автономные сквозные E2E-прогоны `/l1-sprint` и Doctor E2E в песочнице на 2 живых моделях | `chore` | ✅ реализована | [plan](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.99-doctor/plan.md) | [summary](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.99-doctor/summary.md) |

---

### FEAT-008: Боевая полировка L1DDER: безопасный `sync`, разделение словарей, гигиена правил/скиллов, похудение контекста и простое объяснение фич {#feat-008}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-008` |
| **Родительская идея** | [`IDEA-009`](./ideas.md#idea-009) |
| **Папка спецификации** | [`docs/specs/FEAT-008-battle-polish/`](./specs/FEAT-008-battle-polish/) |
| **Приоритет** | `P0` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-07` |

#### Спринт: `SPRINT-07` — Боевая полировка L1DDER (`✅ реализована`)
- **ID спринта:** `SPRINT-07`
- **Родительские ID:** `FEAT-008` → `IDEA-009`
- **Документ спринта:** [`docs/sprints/SPRINT-07-battle-polish/README.md`](./sprints/SPRINT-07-battle-polish/README.md)
- **Цель спринта:** защитить проекты от тихого затирания правок и даунгрейда версии при `sync` (`.l1dder-manifest.json`, `*.l1dder-new`, `--dry-run`, замок от даунгрейда, честный `skillsOnly`), развести словарь методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменный словарь проекта (`GLOSSARY.md`) с автомиграцией, навести гигиену в `retro`/Doctor/правилах/скиллах (`Ask Before Commit`, `DO NOT EDIT`, `Doctor additions`, `prototype/UI.md`, `requirements.md` → `🚧 реализация`), сократить `alwaysApply`-контекст `20-workflow.mdc` и закрепить правило начинать обсуждение каждой фичи простым языком («проблема → решение»).

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-008.01` | `TASK-07.01` | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда, честный вывод версии, фикс `skillsOnly` и заголовки `DO NOT EDIT` в `src/agents.ts` | `feat` | ✅ реализована | [plan](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.01-safe-sync-cli/plan.md) | [summary](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.01-safe-sync-cli/summary.md) |
| `FEAT-008.02` | `TASK-07.02` | Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`), автомиграция в CLI, `doctor`, `/l1-onboard`, `sync-site-docs.mjs` и обновление всех ссылок (RU/EN) | `feat` | ✅ реализована | [plan](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.02-glossary-split/plan.md) | [summary](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.02-glossary-split/summary.md) |
| `FEAT-008.03` | `TASK-07.03` | Похудение `20-workflow.mdc`, гигиена `10-conventions.mdc`, `30-tech-stack.mdc` (`Doctor additions`), `doctor-checklist-template.md`, `retro/SKILL.md` и `npx l1dder@latest sync` (RU/EN) | `feat` | ✅ реализована | [plan](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.03-rules-retro-hygiene/plan.md) | [summary](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.03-rules-retro-hygiene/summary.md) |
| `FEAT-008.04` | `TASK-07.04` | Гигиена скиллов (`Ask Before Commit`, правило простого объяснения «проблема → решение» в `/l1-feature`/`spec-template.md`/`/l1-idea`, опция `prototype/UI.md`, `requirements.md` → `🚧 реализация` в `/l1-task`), обновление гайдов/сайта и сверка заготовки `breaking`/`agent` | `feat` | ✅ реализована | [plan](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.04-skills-and-docs/plan.md) | [summary](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.04-skills-and-docs/summary.md) |
| `FEAT-008.99` | `TASK-07.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: сквозные E2E-сценарии в CLI-песочницах и живой прогон обновлённых скиллов в `playground/` | `chore` | ✅ реализована | [plan](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.99-doctor/plan.md) | [summary](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.99-doctor/summary.md) |

---

### FEAT-009: Адаптерный слой для встроенных скиллов (`L1DDER Skill Adapter`), `assets/skills-core/` и `make skills-sync` {#feat-009}

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-009` |
| **Родительская идея** | [`IDEA-007`](./ideas.md#idea-007) |
| **Папка спецификации** | [`docs/specs/FEAT-009-skills-adapter/`](./specs/FEAT-009-skills-adapter/) |
| **Приоритет** | `P1` |
| **Статус фичи** | `✅ реализована` |
| **Назначенные спринты** | `SPRINT-08` |

#### Спринт: `SPRINT-08` — Адаптерный слой `L1DDER Skill Adapter`, `assets/skills-core/` и `make skills-sync` (`✅ реализована`)
- **ID спринта:** `SPRINT-08`
- **Родительские ID:** `FEAT-009` → `IDEA-007`
- **Документ спринта:** [`docs/sprints/SPRINT-08-skills-adapter/README.md`](./sprints/SPRINT-08-skills-adapter/README.md)
- **Цель спринта:** вынести адаптацию L1DDER для 13 внешних скиллов в единый компактный блок `## L1DDER Skill Adapter` в `src/agents.ts` (работающий во всех 7 агентах), перевести 13 внешних скиллов в единую папку `assets/skills-core/` без ручных правок с лок-файлом `assets/upstream-skills.json` и командой `make skills-sync`, гарантировать 100% подхват скиллов во всех 7 средах и зафиксировать решение в `ADR-0003`.

| ID шага спеки | ID задачи спринта | Название задачи | Тип | Статус | Plan | Summary |
|:-------------:|:-----------------:|-----------------|:---:|--------|------|---------|
| `FEAT-009.01` | `TASK-08.01` | Блок `## L1DDER Skill Adapter` в `src/agents.ts` (`buildEntryPointSummary` RU/EN) + перенос проверок `retro` из `workflow-hygiene.test.ts` + тесты `Seam 1` (`tests/skills-adapter.test.ts`) | `feat` | ✅ реализована | [plan](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.01-skill-adapter-block/plan.md) | [summary](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.01-skill-adapter-block/summary.md) |
| `FEAT-009.02` | `TASK-08.02` | Поддержка общей папки `assets/skills-core/` в `src/assets.ts`, скрипт `scripts/sync-upstream-skills.mjs`, лок-файл `assets/upstream-skills.json`, цель `make skills-sync` и тесты `Seam 3` | `feat` | ✅ реализована | [plan](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.02-skills-core-sync-script/plan.md) | [summary](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.02-skills-core-sync-script/summary.md) |
| `FEAT-009.03` | `TASK-08.03` | Прогон `make skills-sync` на свежих коммитах `DietrichGebert/ponytail` и `mattpocock/skills`, удаление дублей из `assets/i18n/{ru,en}/skills/`, аудит frontmatter и раскладки по всем 7 агентам (`tests/bundled-skills.test.ts`, `Seam 2`) | `feat` | ✅ реализована | [plan](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.03-sync-and-audit-7-agents/plan.md) | [summary](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.03-sync-and-audit-7-agents/summary.md) |
| `FEAT-009.04` | `TASK-08.04` | `ADR-0003` (supersedes `ADR-0001`), обновление `docs/concept/architecture.md`, `l1dder/rules/30-tech-stack.mdc`, гайдов/сайта (`skills update --remote`) и сверка заготовки релиза | `docs` | ✅ реализована | [plan](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.04-adr-and-docs/plan.md) | [summary](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.04-adr-and-docs/summary.md) |
| `FEAT-009.99` | `TASK-08.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)*: сквозной E2E-прогон (7 агентов, офлайн-страж sha256, `make skills-sync` и живой прогон `/code-review`, `/retro`, `/ponytail-debt` в песочнице с проверкой чтения адаптера) | `chore` | ✅ реализована | [plan](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.99-doctor/plan.md) | [summary](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.99-doctor/summary.md) |

---

## 3. Журнал Хотфиксов (`HOTFIX-NNN`)

| ID хотфикса | Связанный ID (`FEAT-NNN` / `TASK-NN.MM` или `—`) | Дата | Проблема / Симптом | Что исправлено | Статус | Коммит / PR |
|-------------|:------------------------------------------------:|------|--------------------|----------------|--------|:-----------:|
| `HOTFIX-001` | `FEAT-001` | 2026-10-21 | Лишние упоминания `state.yml` и метафоры «матрёшка» на сайте/в гайде; отсутствие ссылок на репозитории `ponytail` и `mattpocock/skills` | Очищены формулировки на главной и в гайдах («Сквозная связь всех сущностей»), добавлены прямые ссылки на `DietrichGebert/ponytail` и `mattpocock/skills` | ✅ реализована | `fix(docs): refine landing copy and add upstream skill links` |
| `HOTFIX-002` | `FEAT-001` | 2026-10-21 | Дублирование слэш-команд в меню `/` при совместной установке `cursor,claude,codex,opencode` и сохранение старых команд `l1dder-*` | Введена единая каноническая папка скиллов (`resolveCanonicalSkillsDir`), убрана генерация дублирующих `.claude/commands` и `.opencode/commands`, добавлена автоочистка старых/дублирующих папок при `sync`/`update` | ✅ реализована | `fix(agents): deduplicate skill directories and prune legacy commands` |
| `HOTFIX-003` | `FEAT-001` | 2026-11-01 | Слэш-команды `/l1-*` не видны в Claude Code при совместной установке с Codex или OpenCode: скиллы лежали только в `.agents/skills`, которую Claude Code не читает | `resolveSkillDirs` раскладывает копии из `l1dder/skills/` во все папки, которые читают выбранные агенты (`.agents/skills` и `.claude/skills`); `cursor` + `claude` тоже получает `.agents/skills`, потому что `.claude/skills` Cursor читает только с включённым Third-Party Imports; `.cursor/skills` остаётся, только если папка скиллов нужна одному Cursor; добавлен прогон тестов на `windows-latest` | ✅ реализована | `fix(agents): install skills into every folder selected agents read` |
| `HOTFIX-004` | `FEAT-001` | 2026-11-01 | В GitHub Release попадал весь `CHANGELOG.md`: вся история версий, в `v1.0.1` только на русском; на сайте не было инструкции на случай, когда слэш-команды не видны | `scripts/render-release-notes.mjs` собирает заметки одной версии из `assets/releases.json` (EN, затем RU) и падает на неполной записи; `publish.yml` запускает его до `npm publish`; на сайт добавлена страница `troubleshooting` (RU + EN) со ссылками из шпаргалки и `agents-cli` | ✅ реализована | `fix(release): render bilingual notes for one version and add slash command troubleshooting` |
| `HOTFIX-005` | `FEAT-002` | 2026-11-01 | `make release` падал с `TypeError` на первом `git add`: при `stdio: "inherit"` вызов `execFileSync` возвращает `null`, а хелпер вызывал `.trim()` | В `scripts/release.mjs` `.trim()` заменён на `?.trim()`; добавлен тест полного прогона скрипта на временном локальном remote | ✅ реализована | `fix(release): keep make release from crashing on inherited git output` |

---

## 4. Журнал служебных правок (`CHORE-NNN`)

Внутренняя кухня репозитория, релиз не нужен. Порядок действий: скилл `/l1-chore` и раздел 6 файла `l1dder/rules/30-tech-stack.mdc`.

| ID правки | Дата | Что и зачем | Сообщение коммита |
|:---------:|------|-------------|:------:|
| `CHORE-001` | 2026-11-04 | Деплой сайта с выбором ветки без релиза: `main` меняется только через `make release`; деплой останавливается на невыпущенных продуктовых правках и на сайте хуже снимка; гейт сайта добавлен в CI | `feat(site): deploy the docs site from a chosen ref without a release`, `ci(site): run the site gate in CI and refine the site deploy rule` |
| `CHORE-002` | 2026-11-04 | Защита от случайного релиза перенесена в репозиторий: хук `scripts/hooks/pre-push` ставится при `npm install`, чужие хуки и настройки git не меняются, обновление через `make hooks-update` | `chore(hooks): install the release guard from the repo on npm install` |
| `CHORE-003` | 2026-11-04 | `package-lock.json` держит версию релиза: раньше оставался на `1.0.0` и менялся при `npm install` в каждом новом клоне | `fix(release): keep package-lock.json on the released version` |
| `CHORE-004` | 2026-11-04 | Порядок служебных правок и этот журнал | `chore(rules): add a chore flow and a CHORE-NNN journal` |
| `CHORE-005` | 2026-11-07 | Добавлен `opencode` в список агентов догфудинг-синхронизации (`scripts/sync-root-l1dder.mjs`, `l1dder/config.json`) и `.claude/launch.json` в `.gitignore` | `chore(repo): add opencode to root sync agents and ignore .claude/launch.json` |
| `CHORE-006` | 2026-12-22 | После релиза агент проверяет версию в npm и просит зеркало npmmirror обновиться: через зеркало `npx l1dder@latest` ставил `1.3.0` вместо `2.0.0`, без `/l1-sprint` | `chore(rules): check npm and sync npmmirror after a release` |
