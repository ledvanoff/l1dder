# FEAT-009: Адаптерный слой для встроенных скиллов (`L1DDER Skill Adapter`), `assets/skills-core/` и `make skills-sync` — Требования (Requirements)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-009` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-007`](../../ideas.md#idea-007) |
| **Запись в Бэклоге** | [`docs/backlog.md#feat-009`](../../backlog.md#feat-009) |
| **Приоритет** | `P1` |
| **Статус фичи** | `📋 в бэклоге` |
| **Назначенные спринты** | — *(ожидает `/l1-planning`)* |

---

## 1. Контекст и связь с идеей `IDEA-007` (Простым языком: проблема → решение)

- **Какую проблему решаем:** 13 встроенных инженерных скиллов (`DietrichGebert/ponytail` и `mattpocock/skills`) сейчас лежат в двух копиях (`assets/i18n/ru/skills/` и `assets/i18n/en/skills/`) с ручными правками путей L1DDER внутри текстов. Каждое обновление этих скиллов с GitHub требует ручного слияния (`ADR-0001`), а запуск `npx l1dder skills update --remote` у пользователей затирает наши адаптации L1DDER.
- **Какое решение предлагаем:** переносим все 13 внешних скиллов **как есть с GitHub** (verbatim, без единой ручной правки) в общую папку `assets/skills-core/` с лок-файлом коммитов и sha256 `assets/upstream-skills.json` и одной командой обновления `make skills-sync`. Всю адаптацию путей L1DDER выносим в один компактный блок **`## L1DDER Skill Adapter`** (~10 строк) в `buildEntryPointSummary()` (`src/agents.ts`), откуда CLI автоматически раскладывает его в `AGENTS.md`, `CLAUDE.md` и правила всех 7 ИИ-агентов.

---

## 2. Целевая аудитория / Роли

- **Пользователь L1DDER в любом проекте (на 7 агентах):** получает точно такую же структуру папок скиллов и надёжный автоподхват/вызов в `Cursor`, `Claude Code`, `Codex`, `OpenCode`, `Windsurf`, `Copilot`, `Cline`, а вызовы `/code-review`, `/retro`, `/ponytail-debt` и `/domain-modeling` читают пути L1DDER даже при прямом вызове и после `npx l1dder skills update --remote`.
- **Мейнтейнер L1DDER:** обновляет 13 внешних скиллов одной командой `make skills-sync` без ручного мержа и патчей, а офлайн-тест по `sha256` защищает от случайных ручных правок внутри внешних скиллов.

---

## 3. User Stories и Acceptance Criteria

### US-1: Компактный блок `## L1DDER Skill Adapter` во всех 7 ИИ-агентах

**As a** пользователь L1DDER  
**I want** чтобы все 13 встроенных скиллов понимали пути и правила L1DDER из единого компактного адаптера в `AGENTS.md` / `CLAUDE.md` и правилах агентов  
**So that** адаптация работала даже при прямом вызове `/code-review`, `/retro`, `/ponytail-debt` или `/domain-modeling` и не ломалась при обновлении скиллов с GitHub.

**Acceptance Criteria:**

```
GIVEN проект инициализирован или синхронизирован на `ru` или `en` (с default или кастомным `--root`)
WHEN  выполняется `renderAgentFilesMap()` / `buildEntryPointSummary()`
THEN  в `AGENTS.md`, `CLAUDE.md`, `.windsurf/rules/l1dder.md`, `.github/copilot-instructions.md`, `.clinerules/l1dder.md` и `.roo/rules/l1dder.md` присутствует компактный блок `## L1DDER Skill Adapter` (~7–12 строк)
AND   блок задаёт маппинг:
      - Tracker -> `docs/backlog.md`
      - Specs -> `docs/specs/FEAT-NNN-<slug>/`
      - Domain Glossary -> `GLOSSARY.md` (methodology glossary: `<rootDir>/METHODOLOGY-GLOSSARY.md`)
      - ADRs -> `docs/adrs/ADR-NNNN-<slug>.md` (template: `<rootDir>/templates/adrs/`)
      - Standards -> `<rootDir>/rules/10-conventions.mdc` + `30-tech-stack.mdc`
      - `retro` target -> project rules ONLY in `<rootDir>/rules/30-tech-stack.mdc` & `40-skills-router.mdc` (+ `npx l1dder@latest sync`); methodology changes -> `/l1-evo`
      - `ponytail-debt` scan exclusions -> skip `<rootDir>/`, `docs/`, `.cursor/`, `.claude/`, `.agents/`
```

---

### US-2: Единая папка `assets/skills-core/` без ручных правок + `make skills-sync`

**As a** мейнтейнер L1DDER  
**I want** хранить 13 внешних скиллов в одном месте `assets/skills-core/` в точном виде с GitHub и обновлять их одной командой `make skills-sync`  
**So that** не делать ручных слияний и не дублировать 13 одинаковых английских скиллов в `ru/` и `en/`.

**Acceptance Criteria:**

```
GIVEN `assets/upstream-skills.json` с закреплёнными 40-символьными SHA коммитами `DietrichGebert/ponytail` и `mattpocock/skills`, списком 13 скиллов и картой `files: { path -> sha256 }`
WHEN  запускается `make skills-sync` (или `make skills-sync LATEST=1` для обновления на свежий `main`)
THEN  `scripts/sync-upstream-skills.mjs` скачивает `skills/<name>/**` целиком без правок (исключая `agents/`), удаляет устаревшие файлы и детерминированно обновляет `assets/skills-core/` и `assets/upstream-skills.json`
```

```
GIVEN `loadLanguageAssets(lang, rootDir)` в `src/assets.ts`
WHEN  загружаются ассеты для `ru` или `en`
THEN  13 скиллов из `assets/skills-core/` подмешиваются как `skills/<name>/...`
AND   в `assets/i18n/{ru,en}/skills/` остаются ТОЛЬКО 10 `l1-*` скиллов (0 дублей внешних скиллов)
AND   в проектах пользователей итоговая структура `l1dder/skills/` (23 скилла) и папок всех 7 агентов полностью совпадает с прежней
```

---

### US-3: Гарантия подхвата во всех 7 средах и офлайн-защита по `sha256`

**As a** пользователь и мейнтейнер L1DDER  
**I want** быть на 100% уверенным, что все 23 скилла надёжно подхватываются в `Cursor`, `Claude Code`, `Codex`, `OpenCode`, `Windsurf`, `Copilot` и `Cline`, а ручная правка внутри внешнего скилла мгновенно ловится офлайн-тестом  
**So that** обновление внешних скиллов никогда не сломало слэш-команды и автоподхват в редакторах.

**Acceptance Criteria:**

```
GIVEN офлайн-запуск `make ci` / `npm test` (0 сетевых вызовов)
WHEN  прогоняется `tests/bundled-skills.test.ts`
THEN  каждый файл в `assets/skills-core/` байт-в-байт совпадает с `sha256` в `assets/upstream-skills.json` (без лишних и недостающих файлов, без регулярок по прозе скиллов)
AND   у каждого из 23 итоговых скиллов валидный YAML frontmatter (`name` + непустой `description`), 0 битых локальных ссылок на companion-файлы и корректная раскладка во все 7 агентов (`.agents/skills`, `.claude/skills`, `.cursor/skills`, `.windsurf/workflows`, `.github/prompts`)
```

---

### US-4: `ADR-0002` и актуализация документации

**As a** разработчик и пользователь L1DDER  
**I want** чтобы решение об адаптерном слое было зафиксировано в `ADR-0002` (заменяя `ADR-0001`), а документация и `Makefile` отражали `make skills-sync` и безопасный `npx l1dder skills update --remote`  
**So that** архитектура проекта оставалась прозрачной и актуальной.

**Acceptance Criteria:**

```
GIVEN завершённая реализация US-1..US-3
WHEN  проверяется документация репозитория
THEN  создан `docs/adrs/ADR-0002-skills-adapter-layer.md`, а в `ADR-0001` статус обновлён на `Superseded by ADR-0002`
AND   в `Makefile`, `l1dder/rules/30-tech-stack.mdc` и `docs/concept/architecture.md` описаны `assets/skills-core/`, `assets/upstream-skills.json`, `make skills-sync` и блок `L1DDER Skill Adapter`
AND   в гайдах/сайте уточнено, что `npx l1dder skills update --remote` сохраняет адаптацию L1DDER
```

---

## 4. Ограничения и инварианты

1. **0 новых runtime-зависимостей:** `scripts/sync-upstream-skills.mjs` и `src/assets.ts` используют только встроенные API Node.js (`node:fs`, `node:path`, `node:crypto`, глобальный `fetch`).
2. **Офлайн-CI:** `make ci` и `npm test` никогда не ходят в сеть; `scripts/sync-upstream-skills.mjs` тестируется с инъекцией мок-фетчера.
3. **Никаких ломающих изменений для пользователей:** структура `l1dder/skills/` и папок 7 агентов в проектах пользователей не меняется (`assets/releases.json` в этом спринте не трогаем — готовим заготовку `agent: []` в `design.md`).
4. **Без регулярок по прозе внешних скиллов:** офлайн-страж проверяет строго `sha256` по `assets/upstream-skills.json` + структурную валидность YAML frontmatter и локальных ссылок.

---

## 5. Out of scope (Что НЕ делаем по принципу `ponytail` / YAGNI)

- Движок `.patch`-файлов поверх внешних скиллов.
- Автоматическое обновление внешних скиллов по расписанию (cron / GitHub Actions).
- Добавление новых скиллов из исходников (`ponytail-gain`, `ponytail-help`).
- Отказ от поставки 13 базовых скиллов внутри npm-пакета `l1dder`.
- Выпуск релиза в npm (только по отдельной просьбе пользователя).
