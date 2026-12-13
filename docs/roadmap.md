# Роадмап (Источник истины) — L1DDER

> **Методология:** L1DDER (100% Dogfooding)
> **Скилл управления:** `/l1-planning` (планирование очередей) и `/l1-task` (обновление прогресса и закрытие спринтов).
> **Статус документа:** 🔒 **Единый источник истины (Single Source of Truth)** по очерёдности работ.
> **Железное правило (`Roadmap Gate`):** Запрещено запускать `/l1-task` для любой фичи или спринта, которые не стоят на строке **`1 (CURRENT)`** в таблице `Delivery Queue` ниже.
> **Связанные реестры:** [Банк Идей (`docs/ideas.md`)](./ideas.md) | [Бэклог и Таск-трекер (`docs/backlog.md`)](./backlog.md)
> **Последнее обновление:** 2026-12-13

---

## 1. Текущий фокус (`Active Pointer`)

| Поток | Текущий активный ID | Название | Статус | Следующая команда |
|-------|:-------------------:|----------|--------|-------------------|
| **Реализация (Delivery)** | `—` | Очередь реализации пуста (`SPRINT-08` закрыт) | `—` | `/l1-feature IDEA-008` или `/l1-idea` |
| **Проработка спек (Discovery)** | [`IDEA-008`](./ideas.md#idea-008) | Слэш-команды `/l1-*` в меню `/` для OpenCode v2 (`.opencode/commands/`) | `📋 нереализована` | `/l1-feature IDEA-008` |

---

## 2. Очередь реализации (Delivery Queue: Спринты и Фичи)

| Очередь | ID спринта | ID фичи (`FEAT-NNN`) | ID идеи (`IDEA-NNN`) | Приоритет | Цель спринта | Прогресс задач | Статус спринта | Документ спринта |
|:-------:|:----------:|:--------------------:|:--------------------:|:---------:|--------------|:--------------:|----------------|------------------|
| — | — | — | — | — | Очередь пуста (проработай следующую идею через `/l1-feature IDEA-008` или добавь новую через `/l1-idea`) | — | — | — |

---

## 3. Очередь проработки идей в спеки (Discovery Queue: `IDEA-NNN` → `/l1-feature`)

| Очередь | ID идеи (`IDEA-NNN`) | Название идеи | Приоритет | Статус идеи | Когда прорабатываем / Комментарий |
|:-------:|:--------------------:|---------------|:---------:|-------------|-----------------------------------|
| **1** | [`IDEA-008`](./ideas.md#idea-008) | Слэш-команды `/l1-*` в меню `/` для OpenCode v2 (`.opencode/commands/`) | P3 | 📋 нереализована | Несрочное улучшение UX в OpenCode v2 |

---

## 4. Завершённые спринты (Архив поставок)

| ID спринта | ID фичи (`FEAT-NNN`) | ID идеи (`IDEA-NNN`) | Что поставлено | Финальный `TASK-NN.99` (Doctor) | Дата закрытия |
|:----------:|:--------------------:|:--------------------:|----------------|:-------------------------------:|:-------------:|
| [`SPRINT-08`](./sprints/SPRINT-08-skills-adapter/README.md) | [`FEAT-009`](./backlog.md#feat-009) | [`IDEA-007`](./ideas.md#idea-007) | 9-строчный `## L1DDER Skill Adapter` (RU/EN с `${rootDir}`) для всех 7 агентов, единая папка `assets/skills-core/` (13 verbatim-скиллов / 23 файла, закреплены `ponytail@5cc61361` и `mattpocock/skills@dc4eb4d7`), лок `assets/upstream-skills.json`, `make skills-sync`, удаление 26 дублей из `i18n`, `ADR-0003`, офлайн-страж `sha256` и гарантия 23/23 скиллов по 7 агентам, E2E на `Grok 4.7` (E1–E4) и `Composer 2.5` (6-ходовое боевое REST-приложение `budget-tracker-prodsim`) | [`TASK-08.99 ✅`](./sprints/SPRINT-08-skills-adapter/tasks/TASK-08.99-doctor/summary.md) | 2026-12-14 |
| [`SPRINT-07`](./sprints/SPRINT-07-battle-polish/README.md) | [`FEAT-008`](./backlog.md#feat-008) | [`IDEA-009`](./ideas.md#idea-009) | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда и честный `skillsOnly`, баннеры `DO NOT EDIT` во всех 7 агентах, разделение `l1dder/METHODOLOGY-GLOSSARY.md` и корневого `GLOSSARY.md` с автомиграцией, похудение `20-workflow.mdc` (RU: 212 → 61 строка, EN: 61), `Doctor additions`, гигиена `10/30/retro`, единый `Ask Before Commit`, правило простого объяснения фич «проблема → решение», опция `prototype/UI.md`, 6 дефектов `D1..D6` закрыты, E2E пройдены на `Grok 4.7` (E1–E5) и `Composer 2.5` (6-ходовое моковое приложение) | [`TASK-07.99 ✅`](./sprints/SPRINT-07-battle-polish/tasks/TASK-07.99-doctor/summary.md) | 2026-12-13 |
| [`SPRINT-06`](./sprints/SPRINT-06-sprint-mode/README.md) | [`FEAT-007`](./backlog.md#feat-007) | [`IDEA-010`](./ideas.md#idea-010) | Скилл `/l1-sprint` на RU и EN (путь по умолчанию после `/l1-planning`, 23 скилла в коробке, регистрация в CLI/агентах/`doctor`, возобновление после обрыва, жёсткий стоп `⛔ СТОП №2`), шаблон сквозных E2E-сценариев `doctor-e2e-scenarios-template.md`, обновлённый `doctor-checklist-template.md` (Блок 2, таблица дефектов, логин/2FA, разбор UAT) и Ветка Б `l1-task`, гайды и сайт, живые многоходовые E2E-прогоны на `Composer 2.5 Fast` и `Gemini 3 Flash` (7 дефектов `D1..D7` пойманы и исправлены) | [`TASK-06.99 ✅`](./sprints/SPRINT-06-sprint-mode/tasks/TASK-06.99-doctor/summary.md) | 2026-12-13 |
| [`SPRINT-05`](./sprints/SPRINT-05-fast-mode/README.md) | [`FEAT-006`](./backlog.md#feat-006) | [`IDEA-005`](./ideas.md#idea-005) | Скилл `/l1-fast` на RU и EN (22 скилла в коробке, вызывает строго человек, отказ при занятой `CURRENT`, две остановки, бронь в роадмапе, полный список проверок, реестры с `Режим \| /l1-fast`), отклонение текущего спринта с `git revert` и статусом `❌ отклонена` в `/l1-planning`, синхронизация EN `/l1-planning` с RU, правила `00/20/40`, словарь, гайды и сайт, 2 живых E2E-прогона по 4 сценариям (`Qwen3.8 Flash` и `Kimi K2.7 Code`) | [`TASK-05.99 ✅`](./sprints/SPRINT-05-fast-mode/tasks/TASK-05.99-doctor/summary.md) | 2026-11-08 |
| [`SPRINT-04`](./sprints/SPRINT-04-chore-command/README.md) | [`FEAT-005`](./backlog.md#feat-005) | [`IDEA-004`](./ideas.md#idea-004) | Скилл `/l1-chore` на RU и EN (21 скилл в коробке), раздел 4 `CHORE-NNN` в шаблоне бэклога, правила `00/20/40` и словарь, тексты документации без устаревающих чисел скиллов/команд, обязательное поле `agent` в `assets/releases.json` и блок 🤖 после `npx l1dder update`, 2 живых E2E-прогона (`Qwen3.8 Flash` и `Kimi K2.7 Code`) | [`TASK-04.99 ✅`](./sprints/SPRINT-04-chore-command/tasks/TASK-04.99-doctor/summary.md) | 2026-11-07 |
| [`SPRINT-03`](./sprints/SPRINT-03-step-by-step-onboarding/README.md) | [`FEAT-004`](./backlog.md#feat-004) | [`IDEA-006`](./ideas.md#idea-006) | Пошаговый `/l1-onboard` на RU и EN (6 этапов, стек после архитектуры, ≤ 7 вопросов с рекомендациями, разбор ответа и перенос заметок), сокращённый `vision.md`, свежие встроенные скиллы с вложенными файлами (`SKILL-MECHANICS.md`, `scripts/hitl-loop.template.sh`) и 2 живых E2E-прогона (`Qwen3.8 Flash` и `Kimi K2.7 Code`) | [`TASK-03.99 ✅`](./sprints/SPRINT-03-step-by-step-onboarding/tasks/TASK-03.99-doctor/summary.md) | 2026-11-07 |
| [`SPRINT-02`](./sprints/SPRINT-02-seo-foundation/README.md) | [`FEAT-003`](./backlog.md#feat-003) | [`IDEA-003`](./ideas.md#idea-003) | SEO-база в `dev`: метаданные 18 страниц, `sitemap.xml`, превью, `llms.txt`, гейт сайта в `make release`; подтверждение в Google и Яндексе. Сайт, README и npm обновлены в `v1.0.3` | [`TASK-02.99 ✅`](./sprints/SPRINT-02-seo-foundation/tasks/TASK-02.99-doctor/summary.md) | 2026-11-04 |
| [`SPRINT-01`](./sprints/SPRINT-01-release-hygiene-v1/README.md) | [`FEAT-002`](./backlog.md#feat-002) | [`IDEA-002`](./ideas.md#idea-002) | Автотест на 2 моделях (`Composer` и `Grok` — `14/14`) в `playground/`, ревизия `ponytail` по всем 20 скиллам и готовность релиза `v1.0.0` | [`TASK-01.99 ✅`](./sprints/SPRINT-01-release-hygiene-v1/tasks/TASK-01.99-doctor/summary.md) | 2026-10-21 |
| `SPRINT-00` | `FEAT-001` | `IDEA-001` | Базовое ядро `L1DDER v1.0.0` (Zero Hidden State, Multi-Agent CLI, 20 скиллов, `skills.json`, `releases.json`, RU/EN, VitePress Docs) | ✅ | 2026-10-21 |

---

## 5. История изменений Роадмапа

| Дата | Что изменилось (ID спринтов / фич / идей) | Причина |
|------|-------------------------------------------|---------|
| 2026-12-14 | Закрыт `SPRINT-08` (`FEAT-009` ← `IDEA-007`) после прохождения `TASK-08.01..04` и `TASK-08.99` (`Doctor Checklist`) | Адаптерный слой `## L1DDER Skill Adapter`, `assets/skills-core/`, `assets/upstream-skills.json`, `make skills-sync` и `ADR-0003` проверены в E2E на `Grok 4.7` и `Composer 2.5` (6-ходовый боевой прогон REST-приложения) |
| 2026-12-13 | `SPRINT-08` (`FEAT-009` ← `IDEA-007`) поставлен на позицию `1 (CURRENT)`, в `Discovery Queue` осталась `IDEA-008` | Следующая `P1`-фича поверх нового корневого `GLOSSARY.md`: адаптерный слой `L1DDER Skill Adapter`, `assets/skills-core/` и `make skills-sync` |
| 2026-12-13 | Закрыт `SPRINT-07` (`FEAT-008` ← `IDEA-009`) после прохождения `TASK-07.01..04` и `TASK-07.99` (`Doctor Checklist`) | Первая боевая обкатка `/l1-sprint`: безопасный `sync` с манифестом и замком даунгрейда, разделение словарей, похудение `20-workflow.mdc`, `Ask Before Commit`, правило простого объяснения фич; 6 дефектов `D1..D6` закрыты, E2E пройдены на `Grok 4.7` и `Composer 2.5` |
| 2026-12-13 | `SPRINT-07` (`FEAT-008` ← `IDEA-009`) поставлен на позицию `1 (CURRENT)`, в `Discovery Queue` остались `IDEA-007` → `IDEA-008` | Следующая `P0`-фича: боевая полировка L1DDER (безопасный `sync`, разделение словарей, гигиена `retro`/Doctor/скиллов, похудение `20-workflow.mdc` и простое объяснение фич) и первая боевая обкатка `/l1-sprint` |
| 2026-12-13 | Закрыт `SPRINT-06` (`FEAT-007` ← `IDEA-010`) после прохождения `TASK-06.01..04` и `TASK-06.99` (`Doctor Checklist`) | Автономный режим `/l1-sprint` (путь по умолчанию после `/l1-planning`) и сквозные E2E-сценарии Doctor проверены в живых E2E-прогонах на `Composer 2.5 Fast` и `Gemini 3 Flash` |
| 2026-12-12 | `SPRINT-06` (`FEAT-007` ← `IDEA-010`) поставлен на позицию `1 (CURRENT)`, в `Discovery Queue` выстроен порядок `IDEA-009` → `IDEA-007` → `IDEA-008` | Приоритет `/l1-sprint` и сквозного Doctor E2E, чтобы следующие идеи (`IDEA-009`, `IDEA-007`) сразу прогонять через `/l1-sprint` |
| 2026-11-08 | Закрыт `SPRINT-05` (`FEAT-006` ← `IDEA-005`) после прохождения `TASK-05.01..04` и `TASK-05.99` (`Doctor Checklist`) | Режим `/l1-fast` (вызывает строго человек) и отклонение спринта с `git revert` в `/l1-planning` проверены в живых E2E-прогонах на `Qwen3.8 Flash` и `Kimi K2.7 Code` |
| 2026-11-08 | `SPRINT-05` (`FEAT-006` ← `IDEA-005`) поставлен на позицию `1 (CURRENT)`, `IDEA-005` ушла из `Discovery Queue` (по ней создана `FEAT-006`) | Следующая по очереди идея: режим `/l1-fast` и отклонение текущего спринта с откатом |
| 2026-11-07 | Закрыт `SPRINT-04` (`FEAT-005` ← `IDEA-004`) после прохождения `TASK-04.01..04` и `TASK-04.99` (`Doctor Checklist`) | Команда `/l1-chore` и блок 🤖 после `update` проверены в живых E2E-прогонах на быстрых моделях |
| 2026-11-07 | В `SPRINT-04` (`FEAT-005` ← `IDEA-004`) добавлена задача `TASK-04.04` (`FEAT-005.04`): обязательная инструкция агенту для каждой версии в `assets/releases.json`, которую `npx l1dder update` всегда печатает | Старые проекты не получают строку `/l1-chore` в защищённом `40-skills-router.mdc`; решение пользователя — инструкции агенту вместо слияния файла |
| 2026-11-07 | `SPRINT-04` (`FEAT-005` ← `IDEA-004`) поставлен на позицию `1 (CURRENT)`, в `Discovery Queue` поставлены `IDEA-005`, `IDEA-007`, `IDEA-008` | Следующая по очереди фича после выпуска `v1.1.0` |
| 2026-11-07 | Закрыт `SPRINT-03` (`FEAT-004` ← `IDEA-006`) после прохождения `TASK-03.01..04` и `TASK-03.99` (`Doctor Checklist`) | Пошаговый онбординг и свежие скиллы проверены в 2 E2E-прогонах на быстрых моделях |
| 2026-11-07 | `SPRINT-03` (`FEAT-004` ← `IDEA-006`) поставлен на позицию `1 (CURRENT)`, в `Discovery Queue` добавлены `IDEA-004` и `IDEA-005` | Онбординг видит каждый новый пользователь, `P1` |
| 2026-11-04 | Выпущен `v1.0.3`, сайт без релиза теперь выкатывается ручным запуском деплоя | Решение пользователя: `main` снова совпадает с тегом |
| 2026-11-04 | Закрыт `SPRINT-02` (`FEAT-003` ← `IDEA-003`) без релиза, сайт выкачен через `main` без тега | Решение пользователя: дождаться продуктовых изменений, позже пересмотрено |
| 2026-11-01 | `SPRINT-02` (`FEAT-003` ← `IDEA-003`) поставлен на позицию `1 (CURRENT)` | SEO-база сайта и витрин перед внешними упоминаниями, с обязательным гейтом сайта перед релизом |
| 2026-10-21 | Закрыт `SPRINT-01` (`FEAT-002` ← `IDEA-002`) после прохождения `TASK-01.01..03` и `TASK-01.99` (`Doctor Checklist`) | Полная готовность `v1.0.0` |
| 2026-10-21 | Перевод репозитория `L1DDER` на 100% догфудинг и постановка `SPRINT-01` (`FEAT-002` ← `IDEA-002`) на позицию `1 (CURRENT)` | Предрелизный гигиенический спринт и выкатка `v1.0.0` |
