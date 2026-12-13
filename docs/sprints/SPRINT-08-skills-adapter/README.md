# SPRINT-08: Адаптерный слой `L1DDER Skill Adapter`, `assets/skills-core/` и `make skills-sync`

| Поле паспорта спринта | Значение |
|-----------------------|----------|
| **ID спринта** | `SPRINT-08` |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../ideas.md#idea-007) |
| **Позиция в Роадмапе** | [`docs/roadmap.md`](../../roadmap.md) (`1 (CURRENT)`) |
| **Статус спринта** | `📋 запланирована` |
| **Дата открытия / закрытия** | 2026-12-13 / — |

---

## 1. Цель спринта

Вынести адаптацию L1DDER для 13 встроенных инженерных скиллов в единый компактный блок `## L1DDER Skill Adapter` в `src/agents.ts` (работающий во всех 7 агентах), перевести 13 внешних скиллов в единую папку `assets/skills-core/` без ручных правок с лок-файлом `assets/upstream-skills.json` и командой `make skills-sync`, гарантировать 100% подхват скиллов во всех 7 средах и зафиксировать решение в `ADR-0002`.

---

## 2. Критерии готовности спринта (Sprint DoD)

| # | Критерий | Способ проверки |
|---|----------|-----------------|
| 1 | Блок `## L1DDER Skill Adapter` (RU/EN) присутствует во всех 7 агентах (`AGENTS.md`, `CLAUDE.md`, Windsurf, Copilot, Cline/Roo) | `tests/skills-adapter.test.ts` (`make test`) |
| 2 | 13 внешних скиллов лежат verbatim в `assets/skills-core/`, совпадают по `sha256` с `assets/upstream-skills.json`, дубли из `assets/i18n/{ru,en}/skills/` удалены, `make skills-sync` работает и покрыт тестами | `tests/bundled-skills.test.ts`, `tests/sync-upstream-skills.test.ts` |
| 3 | У всех 23 скиллов валидный frontmatter, 0 битых ссылок и 100% корректная раскладка по всем 7 агентам | `tests/bundled-skills.test.ts`, `tests/cli.test.ts` |
| 4 | **Doctor Checklist & E2E (`TASK-08.99`):** `make ci && make site-gate` + сквозные E2E-сценарии (7 агентов, sha256-страж, живой прогон `/code-review`, `/retro`, `/ponytail-debt` в песочнице) | `make ci && make site-gate` + E2E-прогон агентом |
| 5 | **Living Docs Sync (`TASK-08.99`):** создано `ADR-0002` (`ADR-0001` superseded), обновлены `docs/concept/`, `30-tech-stack.mdc`, гайды/сайт | Проверка `git diff` |
| 6 | **Human UAT (`TASK-08.99`):** ручное тестирование подтверждено человеком («ок») | Явный апрув человека |

---

## 3. Таблица задач спринта (`TASK-08.MM` ↔ `FEAT-009.MM`)

| ID задачи спринта | ID шага спеки | Название задачи | Тип | Статус | Plan | Summary |
|:-----------------:|:-------------:|-----------------|:---:|--------|------|---------|
| `TASK-08.01` | `FEAT-009.01` | Блок `## L1DDER Skill Adapter` в `src/agents.ts` (`buildEntryPointSummary` RU/EN) + перенос проверок `retro` из `workflow-hygiene.test.ts` + тесты `Seam 1` (`tests/skills-adapter.test.ts`) | `feat` | 📋 запланирована | — | — |
| `TASK-08.02` | `FEAT-009.02` | Поддержка общей папки `assets/skills-core/` в `src/assets.ts`, скрипт `scripts/sync-upstream-skills.mjs`, лок-файл `assets/upstream-skills.json`, цель `make skills-sync` и тесты `Seam 3` | `feat` | 📋 запланирована | — | — |
| `TASK-08.03` | `FEAT-009.03` | Прогон `make skills-sync` на свежих коммитах `DietrichGebert/ponytail` и `mattpocock/skills`, удаление дублей из `assets/i18n/{ru,en}/skills/`, аудит frontmatter и раскладки по всем 7 агентам (`tests/bundled-skills.test.ts`, `Seam 2`) | `feat` | 📋 запланирована | — | — |
| `TASK-08.04` | `FEAT-009.04` | `ADR-0002` (supersedes `ADR-0001`), обновление `docs/concept/architecture.md`, `l1dder/rules/30-tech-stack.mdc`, гайдов/сайта (`skills update --remote`) и сверка заготовки релиза | `docs` | 📋 запланирована | — | — |
| `TASK-08.99` | `FEAT-009.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)* | `chore` | 📋 запланирована | — | — |

---

## 4. Сквозные E2E-сценарии приёмки (`Doctor E2E`)

> Утверждаются на `⛔ СТОП №1` (в `/l1-sprint` до начала кода, либо в `/l1-task` при открытии `TASK-08.99`). Шаблон: `l1dder/templates/tasks/doctor-e2e-scenarios-template.md`.

*(Ожидает утверждения на `⛔ СТОП №1` при запуске `/l1-sprint`.)*

---

## 5. Итог спринта (заполняется после закрытия `TASK-08.99`)

- **Что поставлено по `FEAT-009` (`IDEA-007`):** —
- **Обновления в долгосрочной доке (`concept` / `rules` / `specs` / `adrs`):** —
- **Новые идеи / техдолг, вынесенные в `docs/ideas.md` или `docs/backlog.md`:** —
