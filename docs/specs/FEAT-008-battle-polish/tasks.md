# FEAT-008: Боевая полировка L1DDER — Декомпозиция на шаги (`FEAT-008.MM`)

| Поле паспорта | Значение |
|---------------|----------|
| **ID фичи / спеки** | `FEAT-008` |
| **Родительская идея (`IDEA-NNN`)** | [`IDEA-009`](../../ideas.md#idea-009) |
| **Запись в Бэклоге** | [`docs/backlog.md#feat-008`](../../backlog.md#feat-008) |

> **ПРАВИЛО НУМЕРАЦИИ ШАГОВ:**
> 1. На этапе `/l1-feature` каждый шаг получает стабильный ID внутри фичи: `FEAT-008.01`, `FEAT-008.02`, ...
> 2. **Последним шагом каждого спринта обязательно идёт гигиеническая задача с кодом `.99` (`FEAT-008.99`).**
> 3. На этапе `/l1-planning`, когда фича ставится в спринт `SPRINT-NN`, каждому шагу `FEAT-008.MM` ставится в соответствие задача спринта `TASK-NN.MM`.

## Кандидат спринта 1 (`SPRINT-??` — номер получит в `/l1-planning`): Боевая полировка L1DDER

**Цель спринта:** защитить проекты от тихого затирания правок и даунгрейда версии при `sync` (`.l1dder-manifest.json`, `*.l1dder-new`, `--dry-run`, замок от даунгрейда, честный `skillsOnly`), развести словарь методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменный словарь проекта (`GLOSSARY.md`) с автомиграцией, навести гигиену в `retro`/Doctor/правилах/скиллах (`Ask Before Commit`, `DO NOT EDIT`, `Doctor additions`, `prototype/UI.md`, `requirements.md` → `🚧 реализация`), сократить `alwaysApply`-контекст `20-workflow.mdc` и закрепить правило начинать обсуждение каждой фичи простым языком («проблема → решение»).

| Статус | ID шага спеки | ID задачи спринта (`SPRINT-NN`) | Тип | Название задачи | Ключевые артефакты |
|:------:|:-------------:|:-------------------------------:|:---:|-----------------|--------------------|
| [ ] | `FEAT-008.01` | — *(до `/l1-planning`)* | `feat` | Безопасный `sync` с `.l1dder-manifest.json` (`*.l1dder-new`, `--dry-run`, `--force`), замок от даунгрейда, честный вывод версии, фикс `skillsOnly` и заголовки `DO NOT EDIT` в `src/agents.ts` | `src/types.ts`, `src/installer.ts`, `src/cli.ts`, `src/agents.ts`, `tests/safe-sync.test.ts`, `tests/cli.test.ts` |
| [ ] | `FEAT-008.02` | — *(до `/l1-planning`)* | `feat` | Разделение словарей (`METHODOLOGY-GLOSSARY.md` + корневой `GLOSSARY.md`), автомиграция в CLI, `doctor`, `/l1-onboard`, `sync-site-docs.mjs` и обновление всех ссылок (RU/EN) | `assets/i18n/{ru,en}/METHODOLOGY-GLOSSARY.md`, `src/installer.ts`, `scripts/sync-site-docs.mjs`, `assets/i18n/{ru,en}/**`, `tests/glossary-split.test.ts` |
| [ ] | `FEAT-008.03` | — *(до `/l1-planning`)* | `feat` | Похудение `20-workflow.mdc`, гигиена `10-conventions.mdc`, `30-tech-stack.mdc` (`Doctor additions`), `doctor-checklist-template.md`, `retro/SKILL.md` и `npx l1dder@latest sync` (RU/EN) | `assets/i18n/{ru,en}/rules/{10,20,30}-*.mdc`, `assets/i18n/{ru,en}/templates/tasks/doctor-checklist-template.md`, `assets/i18n/{ru,en}/skills/retro/SKILL.md`, `tests/workflow-hygiene.test.ts` |
| [ ] | `FEAT-008.04` | — *(до `/l1-planning`)* | `feat` | Гигиена скиллов (`Ask Before Commit`, правило простого объяснения «проблема → решение» в `/l1-feature`/`spec-template.md`/`/l1-idea`, опция `prototype/UI.md`, `requirements.md` → `🚧 реализация` в `/l1-task`), обновление гайдов/сайта и сверка заготовки `breaking`/`agent` | `assets/i18n/{ru,en}/skills/l1-*/SKILL.md`, `assets/i18n/{ru,en}/templates/specs/spec-template.md`, `assets/i18n/{ru,en}/{METHODOLOGY,README,user-guide/*}.md`, `site/*`, `tests/workflow-hygiene.test.ts` |
| [ ] | `FEAT-008.99` | — *(до `/l1-planning`)* | `chore` | **Гигиена спринта и Doctor Checklist (E2E + UAT + Docs Sync)** *(Обязательная финальная задача)*: сквозные E2E-сценарии в CLI-песочницах и живой прогон обновлённых скиллов в `playground/` | `docs/concept/`, `docs/specs/FEAT-008-battle-polish/`, `playground/`, тесты |
