# FEAT-009: Адаптерный слой для встроенных скиллов (`L1DDER Skill Adapter`), `assets/skills-core/` и `make skills-sync` — Технический дизайн (Design)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-009` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-007`](../../ideas.md#idea-007) |
| **Требования** | [`requirements.md`](./requirements.md) |
| **Декомпозиция шагов** | [`tasks.md`](./tasks.md) |

---

## 1. Архитектурное решение

Вместо ручного слияния правок L1DDER внутрь 26 копий внешних скиллов (13 скиллов × 2 языка) разделяем ответственность на два чистых слоя:
1. **Неизменённые исходники (`assets/skills-core/` + `assets/upstream-skills.json`):** 13 скиллов скачиваются verbatim с GitHub (`skills/<name>/**`, без `agents/`) скриптом `scripts/sync-upstream-skills.mjs` (`make skills-sync`). `loadLanguageAssets()` в `src/assets.ts` подмешивает их как `skills/<name>/...` для обоих языков `ru` и `en`.
2. **Адаптерный слой на правилах (`## L1DDER Skill Adapter` в `src/agents.ts`):** компактный ~10-строчный блок внутри `buildEntryPointSummary()`, откуда CLI автоматически раскладывает его во входные файлы всех 7 агентов (`AGENTS.md`, `CLAUDE.md`, `.windsurf/rules/l1dder.md`, `.github/copilot-instructions.md`, `.clinerules/l1dder.md`, `.roo/rules/l1dder.md`).

```mermaid
flowchart LR
    GH["GitHub Upstream<br/>(ponytail + mattpocock/skills)"] -->|"make skills-sync"| CORE["assets/skills-core/<br/>+ assets/upstream-skills.json"]
    CORE --> ASS["src/assets.ts<br/>loadLanguageAssets(lang, rootDir)"]
    I18N["assets/i18n/{ru,en}/<br/>(rules, templates, 10 l1-* skills)"] --> ASS
    ASS --> INST["src/installer.ts<br/>l1dder/skills/ (23 скилла)"]
    INST --> AG["src/agents.ts<br/>buildEntryPointSummary()<br/>(+ ## L1DDER Skill Adapter)"]
    AG --> ALL["7 ИИ-агентов<br/>(AGENTS.md, CLAUDE.md, .agents/skills,<br/>.claude/skills, .cursor, Windsurf, Copilot, Cline)"]
```

---

## 2. Затрагиваемые глубокие модули и публичные швы (`codebase-design` & `tdd`)

| Модуль (`Module`) | Публичный интерфейс (`Interface` на шве `Seam`) | Что скрыто внутри (`Depth`) | Как тестируем (`Pre-agreed Test Seam`) |
|-------------------|-------------------------------------------------|-----------------------------|----------------------------------------|
| `src/agents.ts` | `buildEntryPointSummary(lang, rootDir)`, `renderAgentFilesMap(options)` | Компактный блок `## L1DDER Skill Adapter` (RU/EN с подстановкой `rootDir`) внутри сводки, автоматически попадающий в `AGENTS.md`, `CLAUDE.md`, Windsurf, Copilot, Cline/Roo | `tests/skills-adapter.test.ts` (`Seam 1`) |
| `src/assets.ts` | `loadLanguageAssets(lang, rootDir)` | Слияние `assets/i18n/{lang}/` и `assets/skills-core/` (с префиксом `skills/`), fail-fast защита от коллизии имён скиллов | `tests/bundled-skills.test.ts` (`Seam 2`), `tests/cli.test.ts` |
| `scripts/sync-upstream-skills.mjs` + `assets/upstream-skills.json` | `syncUpstreamSkills(options)`, `verifyUpstreamLock(options)` | Чтение `assets/upstream-skills.json`, резолвинг свежего SHA при `LATEST=1`, скачивание дерева `skills/<name>/**` с GitHub API/raw (без `agents/`), очистка устаревших файлов, запись отсортированной таблицы `files: { path -> sha256 }` | `tests/sync-upstream-skills.test.ts` (`Seam 3`), `tests/bundled-skills.test.ts` (`Seam 2`) |

**Тест на удаление (`Deletion Test`):**
- Удаляем 26 дублирующихся папок внешних скиллов в `assets/i18n/{ru,en}/skills/` и все ручные патчи в них, заменяя их на одну папку `assets/skills-core/` + один 10-строчный блок в `buildEntryPointSummary()`. Новых прослоек в `src/` не создаётся.

### Согласованные публичные швы тестирования (`Pre-agreed Test Seams`)

- **`Seam 1` (`tests/skills-adapter.test.ts` — `L1DDER Skill Adapter` во всех 7 агентах):**
  1. `buildEntryPointSummary("ru" | "en", rootDir)` содержит заголовок `## L1DDER Skill Adapter` и все 7 маппингов (`docs/backlog.md`, `docs/specs/FEAT-NNN-<slug>/`, `GLOSSARY.md` vs `<rootDir>/METHODOLOGY-GLOSSARY.md`, `docs/adrs/ADR-NNNN-<slug>.md`, `<rootDir>/rules/10-conventions.mdc` + `30-tech-stack.mdc`, `retro` → только `30`/`40` + `npx l1dder@latest sync` и `/l1-evo`, `ponytail-debt` exclusions), включая кастомный `rootDir`.
  2. `renderAgentFilesMap({ agents: SUPPORTED_AGENTS })` раскладывает адаптер в `AGENTS.md`, `CLAUDE.md`, `.windsurf/rules/l1dder.md`, `.github/copilot-instructions.md`, `.clinerules/l1dder.md` и `.roo/rules/l1dder.md`.
- **`Seam 2` (`tests/bundled-skills.test.ts` — офлайн-страж `sha256` + гарантия 7 агентов):**
  1. `verifyUpstreamLock()` подтверждает 100% совпадение `sha256` всех файлов в `assets/skills-core/` с `assets/upstream-skills.json` (0 лишних, 0 недостающих, 0 изменённых файлов).
  2. В `assets/i18n/{ru,en}/skills/` ровно 10 папок `l1-*` (0 дублей 13 внешних скиллов).
  3. Для каждого из 23 итоговых скиллов (10 `l1-*` + 13 `core`): валидный YAML frontmatter (`name` + непустой `description`), 0 битых локальных ссылок на companion-файлы и корректная раскладка во все 7 агентов (`cursor`, `claude`, `codex`, `opencode`, `windsurf`, `copilot`, `cline`), включая `.windsurf/workflows/*.md` и `.github/prompts/*.prompt.md`.
- **`Seam 3` (`tests/sync-upstream-skills.test.ts` — юнит-тест `sync-upstream-skills.mjs` без сети):**
  1. Мок-фетчер отдаёт GitHub tree и raw-файлы: скачивает `SKILL.md` и вложенные companion-файлы (`scripts/*`, `*.md`), пропускает `agents/*`, удаляет устаревшие файлы, детерминированно сортирует `files` и корректно считает `sha256`.
  2. При `latest: true` обновляет `commit` до `HEAD` ветки `main`.

---

## 3. Модель данных / Схема конфига / Контракты

### `assets/upstream-skills.json`

```json
{
  "version": 1,
  "sources": [
    {
      "repo": "DietrichGebert/ponytail",
      "commit": "<40-char-sha>",
      "skills": ["ponytail", "ponytail-review", "ponytail-audit", "ponytail-debt"]
    },
    {
      "repo": "mattpocock/skills",
      "commit": "<40-char-sha>",
      "skills": [
        "grilling",
        "domain-modeling",
        "codebase-design",
        "tdd",
        "diagnosing-bugs",
        "code-review",
        "retro",
        "prototype",
        "writing-for-agents"
      ]
    }
  ],
  "files": {
    "code-review/SKILL.md": "<sha256>",
    "ponytail/SKILL.md": "<sha256>"
  }
}
```

### Компактный блок `## L1DDER Skill Adapter` (RU / EN в `src/agents.ts`)

```markdown
## L1DDER Skill Adapter
При работе встроенных скиллов (`ponytail*`, `mattpocock/skills`) всегда применяй пути и правила L1DDER:
- **Tracker:** `docs/backlog.md` (`FEAT-NNN`, `TASK-NN.MM`, `HOTFIX-NNN`, `CHORE-NNN`)
- **Specs:** `docs/specs/FEAT-NNN-<slug>/{requirements,design,tasks}.md`
- **Domain Glossary:** корневой `GLOSSARY.md` (словарь методологии — `<rootDir>/METHODOLOGY-GLOSSARY.md`, в проекте не править)
- **ADRs:** `docs/adrs/ADR-NNNN-<slug>.md` (шаблон `<rootDir>/templates/adrs/`)
- **Standards:** `<rootDir>/rules/10-conventions.mdc` и `<rootDir>/rules/30-tech-stack.mdc`
- **Retro target:** проектные правила пиши только в `<rootDir>/rules/30-tech-stack.mdc` и `40-skills-router.mdc` (+ `npx l1dder@latest sync`); правки методологии — через `/l1-evo`
- **Debt scan (`ponytail-debt`):** исключай `<rootDir>/`, `docs/`, `.cursor/`, `.claude/`, `.agents/`
```

*(И зеркальный EN-вариант того же объёма.)*

### Заготовка для будущего релиза (`assets/releases.json`)

Ломающих изменений нет (`breaking: []`), ручных шагов агента в проектах пользователей не требуется (`agent: []` — адаптер автоматически обновляется внутри блока `<!-- l1dder:begin -->` при `npx l1dder@latest update`).

---

## 4. Принятые решения и риски

| Вопрос / Развилка | Выбранное решение | Почему (обоснование) |
|-------------------|-------------------|----------------------|
| Одна папка `assets/skills-core/` vs две в `i18n/{ru,en}` | Одна общая папка `assets/skills-core/`, подмешиваемая в `loadLanguageAssets()` | 13 внешних скиллов на английском и идентичны для RU/EN; убираем дублирование ~30 файлов без изменений в проектах пользователей |
| Источник в `DietrichGebert/ponytail` | Официальный `skills/<name>/**` (единообразно с `mattpocock/skills` и `skills update --remote`) | Один простой путь без спецветок; frontmatter и раскладка по 7 агентам жёстко проверяются `Seam 2` |
| Проверка на ручные правки в офлайн-CI | Точное совпадение `sha256` с `assets/upstream-skills.json` | 0 регулярок по прозе скиллов и 0 сетевых вызовов в `make ci` |
| Риск: у нового `skills/*/SKILL.md` в `ponytail` может отличаться frontmatter (например, отсутствовать `name` или `description` или отличаться формат) | Проверяем явно в `TASK-08.03` (`Seam 2`: `parseFrontmatter` + раскладка во все 7 агентов + E2E на 7 агентах) | Гарантирует 100% сохранение подхвата в Cursor, Claude Code, Codex, OpenCode, Windsurf, Copilot, Cline |
| Риск: `tests/workflow-hygiene.test.ts` раньше проверял прозу внутри `retro/SKILL.md` | Переносим проверку `retro target` на наш блок `## L1DDER Skill Adapter` (`Seam 1`), не правя внешний `retro/SKILL.md` | Соответствует архитектуре адаптера и избавляет от хрупких проверок чужой прозы |
