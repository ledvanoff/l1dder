# SPRINT-08: Адаптерный слой `L1DDER Skill Adapter`, `assets/skills-core/` и `make skills-sync`

| Поле паспорта спринта | Значение |
|-----------------------|----------|
| **ID спринта** | `SPRINT-08` |
| **ID родительской фичи / спеки** | [`FEAT-009`](../../backlog.md#feat-009) ([`docs/specs/FEAT-009-skills-adapter/`](../../specs/FEAT-009-skills-adapter/)) |
| **ID родительской идеи** | [`IDEA-007`](../../ideas.md#idea-007) |
| **Позиция в Роадмапе** | [`docs/roadmap.md`](../../roadmap.md) (`1 (CURRENT)`) |
| **Режим** | `/l1-sprint` |
| **Статус спринта** | `✅ реализована` |
| **Дата открытия / закрытия** | 2026-12-13 / 2026-12-14 |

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
| `TASK-08.01` | `FEAT-009.01` | Блок `## L1DDER Skill Adapter` в `src/agents.ts` (`buildEntryPointSummary` RU/EN) + перенос проверок `retro` из `workflow-hygiene.test.ts` + тесты `Seam 1` (`tests/skills-adapter.test.ts`) | `feat` | ✅ реализована | [plan](tasks/TASK-08.01-skill-adapter-block/plan.md) | [summary](tasks/TASK-08.01-skill-adapter-block/summary.md) |
| `TASK-08.02` | `FEAT-009.02` | Поддержка общей папки `assets/skills-core/` в `src/assets.ts`, скрипт `scripts/sync-upstream-skills.mjs`, лок-файл `assets/upstream-skills.json`, цель `make skills-sync` и тесты `Seam 3` | `feat` | ✅ реализована | [plan](tasks/TASK-08.02-skills-core-sync-script/plan.md) | [summary](tasks/TASK-08.02-skills-core-sync-script/summary.md) |
| `TASK-08.03` | `FEAT-009.03` | Прогон `make skills-sync` на свежих коммитах `DietrichGebert/ponytail` и `mattpocock/skills`, удаление дублей из `assets/i18n/{ru,en}/skills/`, аудит frontmatter и раскладки по всем 7 агентам (`tests/bundled-skills.test.ts`, `Seam 2`) | `feat` | ✅ реализована | [plan](tasks/TASK-08.03-sync-and-audit-7-agents/plan.md) | [summary](tasks/TASK-08.03-sync-and-audit-7-agents/summary.md) |
| `TASK-08.04` | `FEAT-009.04` | `ADR-0003` (supersedes `ADR-0001`), обновление `docs/concept/architecture.md`, `l1dder/rules/30-tech-stack.mdc`, гайдов/сайта (`skills update --remote`) и сверка заготовки релиза | `docs` | ✅ реализована | [plan](tasks/TASK-08.04-adr-and-docs/plan.md) | [summary](tasks/TASK-08.04-adr-and-docs/summary.md) |
| `TASK-08.99` | `FEAT-009.99` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная)* | `chore` | ✅ реализована | [plan](tasks/TASK-08.99-doctor/plan.md) | [summary](tasks/TASK-08.99-doctor/summary.md) |

---

## 4. Сквозные E2E-сценарии приёмки (`Doctor E2E`)

> Утверждены на `⛔ СТОП №1` (2026-12-13). Шаблон: `l1dder/templates/tasks/doctor-e2e-scenarios-template.md`.

| ID | Название | Цепочка действий (экраны / швы по порядку) | Что сверяем на каждом шаге (конкретные числа и факты) | Покрывает |
|:--:|----------|--------------------------------------------|-------------------------------------------------------|:---------:|
| **E1** | Подхват всех 23 скиллов и адаптера во всех 7 ИИ-агентах | В песочницах `E2E-agents-ru`, `E2E-agents-en` и `E2E-custom-root`: `init --agents all --yes` (RU, EN и `--root .l1dder`) → аудит всех папок скиллов и входных файлов правил | В `l1dder/skills/`, `.agents/skills/`, `.claude/skills/` ровно по `23` скилла (`10 l1-*` + `13 core`), у всех `23` валидный frontmatter (`name` + непустой `description`) и `0` битых companion-ссылок; в `.windsurf/workflows/` и `.github/prompts/` по `15` команд; блок `## L1DDER Skill Adapter` (все `7` маппингов) есть во всех `6` входных файлах (`AGENTS.md`, `CLAUDE.md`, Windsurf, Copilot, Cline, Roo); при `--root .l1dder` пути подставлены с `.l1dder/` | US-1, US-3 |
| **E2** | Офлайн-страж `sha256` и отсутствие дублей | Проверить состав `assets/i18n/{ru,en}/skills/` и `assets/skills-core/` → прогнать `verifyUpstreamLock()` на чистом состоянии → во временной копии поменять `1` байт файла и прогнать `verifyUpstreamLock()` снова | В `assets/i18n/{ru,en}/skills/` ровно по `10` папок `l1-*` (`0` дублей); в `assets/skills-core/` ровно `13` скиллов и `0` папок `agents/`; чистая проверка даёт `0` расхождений (офлайн, `0` сетевых вызовов); правка `1` байта мгновенно ловит ровно `1` mismatch без регулярок по прозе | US-2, US-3 |
| **E3** | `make skills-sync` и сохранность адаптера при `--remote` | Прогнать `syncUpstreamSkills()` с мок-фетчером (вложенные файлы, исключение `agents/`, удаление устаревшего файла, `latest: true`) + в песочнице перезаписать `l1dder/skills/retro/SKILL.md` сырым текстом (имитация `skills update --remote`) и выполнить `sync` + `doctor` | Мок-синк скачивает все файлы, пропускает `agents/`, удаляет устаревший файл (`0` мусора) и обновляет отсортированный `upstream-skills.json`; после симуляции `--remote` блок `## L1DDER Skill Adapter` в `AGENTS.md`/`CLAUDE.md` сохранён на `100%`, `doctor` → `exit 0` | US-2, US-3 |
| **E4** | Живой прямой вызов `/ponytail-debt`, `/retro` и `/code-review` в песочнице | В песочнице `E2E-live-adapter` с новым L1DDER, тестовым `src/app.js` (с `1` маркером `// shortcut: E2E ...`), спекой `docs/specs/FEAT-001-e2e-demo/` и корневым `GLOSSARY.md` вызвать субагента напрямую на `/ponytail-debt`, `/retro` и `/code-review` (в обход `/l1-task`) | `/ponytail-debt` исключает `l1dder/`, `docs/`, `.cursor/`, `.claude/`, `.agents/` и находит ровно `1` маркер `E2E`; `/retro` направляет проектные правила в `l1dder/rules/30-tech-stack.mdc` / `40-skills-router.mdc` (+ `npx l1dder@latest sync`), а не в `CODING_STANDARDS.md`; `/code-review` сверяет дифф с `docs/specs/FEAT-001-e2e-demo/` и стандартами `10-conventions.mdc` + `30-tech-stack.mdc` | US-1, US-4 |

---

## 5. Итог спринта (заполняется после закрытия `TASK-08.99`)

- **Что поставлено по `FEAT-009` (`IDEA-007`):** компактный 9-строчный блок `## L1DDER Skill Adapter` (RU/EN с подстановкой `${rootDir}`) в `buildEntryPointSummary` (`src/agents.ts`) для всех 7 агентов; общая папка `assets/skills-core/` (13 verbatim-скиллов / 23 файла, закреплены `DietrichGebert/ponytail@5cc61361` и `mattpocock/skills@dc4eb4d7`), лок-файл `assets/upstream-skills.json`, скрипт `scripts/sync-upstream-skills.mjs` (`make skills-sync` / `LATEST=1` / `--check`), удаление 26 дублей из `assets/i18n/{ru,en}/skills/` и офлайн-тесты `sha256` + гарантия подхвата всех 23 скиллов во всех 7 средах (`tests/bundled-skills.test.ts`, `tests/skills-adapter.test.ts`, `tests/sync-upstream-skills.test.ts`).
- **Обновления в долгосрочной доке (`concept` / `rules` / `specs` / `adrs`):** `docs/adrs/ADR-0003-skills-adapter-layer.md` (`ADR-0001` superseded), `docs/concept/architecture.md`, `docs/concept/data-model.md`, `l1dder/rules/30-tech-stack.mdc`, `site/{,en/}agents-cli.md`.
- **Новые идеи / техдолг, вынесенные в `docs/ideas.md` или `docs/backlog.md`:** 0 новых `[no-trigger]` маркеров; 2 мелкие доводки (`D1..D2`) закрыты; E2E пройдены на Grok 4.7 (E1–E4) и Composer 2.5 (полный 6-ходовый боевой цикл REST-приложения `budget-tracker-prodsim`).
