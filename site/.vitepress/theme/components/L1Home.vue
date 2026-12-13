<script setup lang="ts">
import { computed, ref } from "vue";
import { withBase } from "vitepress";

const props = defineProps<{
  lang: "ru" | "en";
}>();

const installMode = ref<"prompt" | "cli">("prompt");
const activeStep = ref(0);
const copiedHero = ref(false);
const copiedBottom = ref(false);

const AGENTS = [
  "Cursor",
  "Claude Code",
  "Codex",
  "Devin (Windsurf)",
  "GitHub Copilot",
  "OpenCode",
  "Cline",
];

interface StepSpec {
  index: string;
  cmd: string;
  badge: string;
  userPrompt: string;
  agentReply: string[];
  approval: string;
  filePath: string;
  artifactLines: { text: string; tone?: "dim" | "key" | "ok" | "id" }[];
}

const content = computed(() => {
  if (props.lang === "en") {
    return {
      eyebrow: "OPEN SOURCE · AI AGENT WORKFLOW · MIT",
      title: "Build complex software with AI — steadily and under control.",
      lead: 'L1DDER connects ideas, specifications, roadmap, and tasks into one linked chain of files inside your repository. Agents never code off-plan, keep changes minimal, and close a sprint only after tests, end-to-end checks, and documentation updates — you steer everything with /l1-* commands and "ok".',
      ctaPrimary: { label: "Quickstart", link: "/en/quickstart" },
      ctaSecondary: { label: "Overview & Map", link: "/en/guide" },
      ctaTertiary: { label: "CLI & Agents", link: "/en/agents-cli" },
      installTabs: {
        prompt: "Agent Prompt",
        cli: "Terminal CLI",
      },
      installPrompt:
        "Install the L1DDER framework in this project by running `npx l1dder@latest init --lang en --yes`, then immediately start onboarding from `l1dder/skills/l1-onboard/SKILL.md`",
      installCli: "npx l1dder@latest init --lang en --yes",
      installNotePrompt: "Paste one message into Cursor, Claude Code, or Codex — no terminal needed.",
      installNoteCli: "Creates l1dder/ and configures native rules and slash commands. Then run /l1-onboard.",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      agentsLabel: "Works natively in",
      workflowSection: {
        kicker: "01 / WORKFLOW",
        title: "Five steps from a raw idea to a verified release",
        subtitle:
          "Click any step to see the exact exchange. Every transition waits for your approval and carries the full chain of parent IDs forward.",
        chatTitle: "agent-chat",
        fileTitle: "repo-file",
        youLabel: "you",
        agentLabel: "agent",
        exceptionsLabel: "Shortcuts for edge cases:",
        exceptions: [
          { cmd: "/l1-hotfix", desc: "urgent bug bypassing the queue (reproduce with a test first, then fix)" },
          { cmd: "/l1-chore", desc: "repository maintenance (git, CI, dependencies) without changing the product" },
          { cmd: "/l1-fast", desc: "small product feature when the queue is empty (human-invoked only)" },
        ],
      },
      steps: [
        {
          index: "01",
          cmd: "/l1-idea",
          badge: "IDEA-001",
          userPrompt: "/l1-idea Instant article search and tag filter synced to the URL",
          agentReply: [
            "Question 1 — How should multiple tags combine? Recommendation: AND logic (?tags=api,auth) with a reset button.",
            "Draft card IDEA-001 (priority P0, unrealized) is ready. Approve? [STOP]",
          ],
          approval: "ok",
          filePath: "docs/ideas.md",
          artifactLines: [
            { text: "| ID | Title | Priority | Status |", tone: "dim" },
            { text: "| IDEA-001 | Instant search & tag filter | P0 | unrealized |", tone: "id" },
            { text: "" },
            { text: "### IDEA-001: Instant search & tag filter {#idea-001}", tone: "key" },
            { text: "- Included: title search, AND tag filter, URL query sync" },
            { text: "- Excluded for now: server-side full-text index (keep it minimal)" },
          ],
        },
        {
          index: "02",
          cmd: "/l1-feature",
          badge: "FEAT-001",
          userPrompt: "/l1-feature IDEA-001",
          agentReply: [
            "Specification FEAT-001 is ready: a focused CatalogFilter module with filterArticles(items, query) covered by tests.",
            "Sliced into FEAT-001.01, FEAT-001.02, and mandatory sprint verification FEAT-001.99. Approve? [STOP]",
          ],
          approval: "ok",
          filePath: "docs/specs/FEAT-001-search/tasks.md",
          artifactLines: [
            { text: "| Feature ID | FEAT-001 | Parent Idea | IDEA-001 |", tone: "id" },
            { text: "" },
            { text: "- FEAT-001.01  CatalogFilter module, URL sync, and unit tests", tone: "key" },
            { text: "- FEAT-001.02  Search input and tag chips UI component" },
            { text: "- FEAT-001.99  Final sprint check (tests, user flows, docs, sign-off)", tone: "ok" },
          ],
        },
        {
          index: "03",
          cmd: "/l1-planning",
          badge: "SPRINT-01",
          userPrompt: "/l1-planning",
          agentReply: [
            "Placing SPRINT-01 (FEAT-001 <- IDEA-001) at position 1 (CURRENT) in docs/roadmap.md.",
            "Assigned tasks TASK-01.01, TASK-01.02, and TASK-01.99. Approve the queue? [STOP]",
          ],
          approval: "ok",
          filePath: "docs/roadmap.md",
          artifactLines: [
            { text: "## Delivery Queue (Single Source of Truth)", tone: "key" },
            { text: "" },
            { text: "| Queue | Sprint | Feature | Idea | Status |", tone: "dim" },
            { text: "| 1 (CURRENT) | SPRINT-01 | FEAT-001 | IDEA-001 | planned |", tone: "id" },
            { text: "" },
            { text: "Queue rule: agents only build the sprint sitting at row 1.", tone: "ok" },
          ],
        },
        {
          index: "04",
          cmd: "/l1-sprint",
          badge: "TASK-01.01",
          userPrompt: "/l1-sprint",
          agentReply: [
            "Prepared 3 end-to-end acceptance scenarios for SPRINT-01. Approve before coding? [STOP #1]",
            "Runs every task in order: failing test first, minimal code, make ci verification, commit, and summary.md.",
          ],
          approval: "ok -> completes all tasks through TASK-01.99",
          filePath: "docs/sprints/SPRINT-01-search/tasks/TASK-01.01/summary.md",
          artifactLines: [
            { text: "| Task | TASK-01.01 | Sprint | SPRINT-01 | Feature | FEAT-001 |", tone: "id" },
            { text: "| Mode | /l1-sprint | Status | realized |", tone: "ok" },
            { text: "" },
            { text: "Checks: linter passed · types verified · tests 14/14" },
            { text: "Skipped intentionally: fuzzy typo matching (outside spec).", tone: "dim" },
            { text: "Known limit: client-side filter assumes under 5,000 articles.", tone: "dim" },
          ],
        },
        {
          index: "05",
          cmd: "TASK-01.99",
          badge: "Doctor",
          userPrompt: "Manual sign-off after automated end-to-end verification",
          agentReply: [
            "Code health: make ci passed, standards and spec review passed, no bloat left behind.",
            "All 3 user scenarios passed and docs/concept/ is updated. Ready for your review [STOP #2].",
          ],
          approval: "ok -> closes sprint, feature, and idea",
          filePath: "docs/sprints/SPRINT-01-search/README.md",
          artifactLines: [
            { text: "## Automatic Closure Across Linked IDs", tone: "key" },
            { text: "" },
            { text: "TASK-01.99  -> realized", tone: "ok" },
            { text: "SPRINT-01   -> realized (moved to Completed Sprints)", tone: "ok" },
            { text: "FEAT-001    -> realized (updated in docs/backlog.md)", tone: "ok" },
            { text: "IDEA-001    -> realized (updated in docs/ideas.md)", tone: "ok" },
          ],
        },
      ] as StepSpec[],
      principlesSection: {
        kicker: "02 / WHY L1DDER",
        title: "What sets L1DDER apart from ad-hoc prompts and heavy frameworks",
        items: [
          {
            num: "01",
            title: "Plain files instead of heavy trackers",
            body: "No complex setup or external boards. Your entire project lives in three readable files inside the repository: docs/ideas.md, docs/backlog.md, and docs/roadmap.md.",
          },
          {
            num: "02",
            title: "Context survives every chat reset",
            body: "Every file carries its full parent chain (IDEA-001 -> FEAT-001 -> SPRINT-01 -> TASK-01.01). Even a brand-new chat or a fast model immediately knows why a task exists.",
          },
          {
            num: "03",
            title: "Protection against unplanned code",
            body: "Agents refuse to implement random off-plan requests until the feature sits at row 1 in docs/roadmap.md — stopping half-finished work from piling up.",
          },
          {
            num: "04",
            title: "Mandatory end-of-sprint verification",
            body: "No sprint closes without TASK-NN.99: full automated checks, code review, live user-scenario testing, documentation updates, and your manual sign-off.",
          },
          {
            num: "05",
            title: "Safe updates across every agent",
            body: "One command configures all supported AI agents at once. Framework updates never overwrite your stack rules or manual edits, and --dry-run previews every change first.",
          },
          {
            num: "06",
            title: "Full English & Russian support",
            body: "Every agent rule, command, document template, and human guide ships natively in both English (--lang en) and Russian (--lang ru).",
          },
        ],
      },
      skillsSection: {
        kicker: "03 / BUILT-IN DISCIPLINE",
        title: "Proven engineering habits included out of the box",
        lead: "l1dder/skills.json works like package.json for AI agent skills — separating workflow commands, core engineering habits, and skills specific to your tech stack.",
        linkLabel: "Explore skills manifest & CLI →",
        link: "/en/agents-cli#skills-manifest",
        packs: [
          {
            name: "DietrichGebert/ponytail",
            href: "https://github.com/DietrichGebert/ponytail",
            desc: "Code minimalism rules: prevents unnecessary wrappers and dependencies, reviews changes for bloat, audits dead code, and tracks intentional shortcuts in one technical debt ledger.",
          },
          {
            name: "mattpocock/skills",
            href: "https://github.com/mattpocock/skills",
            desc: "Battle-tested engineering practices: decision-tree requirement interviews, shared domain glossary, clean module boundaries, test-driven vertical slices, reproduction-first bug fixing, and sprint retrospectives.",
          },
        ],
      },
      bottomCta: {
        title: "Ready to bring order to AI-assisted development?",
        subtitle: "Takes 10 seconds to install, and 100% of control stays in your repository.",
        primary: { label: "Open Quickstart →", link: "/en/quickstart" },
        secondary: { label: "All /l1-* Commands", link: "/en/flows" },
      },
    };
  }

  return {
    eyebrow: "OPEN SOURCE · ФРЕЙМВОРК ДЛЯ ИИ-АГЕНТОВ · MIT",
    title: "Строй сложные продукты с ИИ стабильно и под полным контролем.",
    lead: "L1DDER связывает идеи, спецификации, план и задачи в единую цепочку файлов прямо в репозитории. Агент не пишет код в обход очереди, держит решения минимальными и сдаёт спринт только после автотестов, проверки сценариев и обновления документации — ты управляешь процессом командами /l1-* и подтверждением «ок».",
    ctaPrimary: { label: "Быстрый старт", link: "/quickstart" },
    ctaSecondary: { label: "Обзор и схема", link: "/guide" },
    ctaTertiary: { label: "CLI и агенты", link: "/agents-cli" },
    installTabs: {
      prompt: "Чат с агентом",
      cli: "Терминал CLI",
    },
    installPrompt:
      "Установи в этот проект фреймворк L1DDER командой `npx l1dder@latest init --lang ru --yes`, а затем сразу начни онбординг по `l1dder/skills/l1-onboard/SKILL.md`",
    installCli: "npx l1dder@latest init --lang ru --yes",
    installNotePrompt: "Отправь одну фразу в Cursor, Claude Code или Codex — терминал открывать не нужно.",
    installNoteCli: "Создаст папку l1dder/ и настроит правила и команды агентов. Затем введи /l1-onboard.",
    copyLabel: "Копировать",
    copiedLabel: "Скопировано",
    agentsLabel: "Нативно работает в",
    workflowSection: {
      kicker: "01 / ЦИКЛ РАЗРАБОТКИ",
      title: "Пять ступеней от сырой идеи до проверенного релиза",
      subtitle:
        "Кликни по любой ступени, чтобы увидеть реальный диалог и файл в проекте. Каждый переход ждёт твоего «ок» и автоматически переносит номера всех родительских документов.",
      chatTitle: "чат-с-агентом",
      fileTitle: "файл-в-репозитории",
      youLabel: "ты",
      agentLabel: "агент",
      exceptionsLabel: "Отдельные команды для частых ситуаций:",
      exceptions: [
        { cmd: "/l1-hotfix", desc: "срочный баг в обход очереди (сначала воспроизводим тестом, потом чиним)" },
        { cmd: "/l1-chore", desc: "настройка самого проекта (git, проверки, зависимости) без изменений для пользователей" },
        { cmd: "/l1-fast", desc: "небольшая фича при пустой очереди (вызывает только человек)" },
      ],
    },
    steps: [
      {
        index: "01",
        cmd: "/l1-idea",
        badge: "IDEA-001",
        userPrompt: "/l1-idea Мгновенный поиск по статьям и фильтр по тегам в URL",
        agentReply: [
          "Вопрос 1 — Как сочетать несколько тегов? Рекомендация: логика И (?tags=api,auth) и кнопка сброса.",
          "Черновик карточки IDEA-001 (приоритет P0, нереализована) готов. Утверждаем? [СТОП]",
        ],
        approval: "ок",
        filePath: "docs/ideas.md",
        artifactLines: [
          { text: "| ID | Название | Приоритет | Статус |", tone: "dim" },
          { text: "| IDEA-001 | Поиск и фильтр по тегам | P0 | нереализована |", tone: "id" },
          { text: "" },
          { text: "### IDEA-001: Поиск и фильтр по тегам {#idea-001}", tone: "key" },
          { text: "- Входит: поиск по заголовкам, фильтр тегов (И), синхронизация с URL" },
          { text: "- Не делаем сейчас: серверный полнотекстовый индекс (держим решение простым)" },
        ],
      },
      {
        index: "02",
        cmd: "/l1-feature",
        badge: "FEAT-001",
        userPrompt: "/l1-feature IDEA-001",
        agentReply: [
          "Спецификация FEAT-001 готова: модуль CatalogFilter с функцией filterArticles(items, query) для автотестов.",
          "Нарезка задач: FEAT-001.01, FEAT-001.02 и обязательная финальная проверка FEAT-001.99. Утверждаем? [СТОП]",
        ],
        approval: "ок",
        filePath: "docs/specs/FEAT-001-search/tasks.md",
        artifactLines: [
          { text: "| ID фичи | FEAT-001 | Родительская идея | IDEA-001 |", tone: "id" },
          { text: "" },
          { text: "- FEAT-001.01  Модуль CatalogFilter, синхронизация с URL и автотесты", tone: "key" },
          { text: "- FEAT-001.02  Интерфейс строки поиска и чипсов тегов" },
          { text: "- FEAT-001.99  Финальная проверка спринта (тесты, сценарии, документация, приёмка)", tone: "ok" },
        ],
      },
      {
        index: "03",
        cmd: "/l1-planning",
        badge: "SPRINT-01",
        userPrompt: "/l1-planning",
        agentReply: [
          "Ставлю SPRINT-01 (FEAT-001 <- IDEA-001) на позицию 1 (CURRENT) в docs/roadmap.md.",
          "Назначены задачи TASK-01.01, TASK-01.02 и TASK-01.99. Утверждаем очередь? [СТОП]",
        ],
        approval: "ок",
        filePath: "docs/roadmap.md",
        artifactLines: [
          { text: "## Очередь реализации (Единый источник истины)", tone: "key" },
          { text: "" },
          { text: "| Очередь | Спринт | Фича | Идея | Статус |", tone: "dim" },
          { text: "| 1 (CURRENT) | SPRINT-01 | FEAT-001 | IDEA-001 | запланирована |", tone: "id" },
          { text: "" },
          { text: "Правило очереди: агент берёт в работу только активный спринт с первой строки.", tone: "ok" },
        ],
      },
      {
        index: "04",
        cmd: "/l1-sprint",
        badge: "TASK-01.01",
        userPrompt: "/l1-sprint",
        agentReply: [
          "Подготовил 3 сквозных пользовательских сценария приёмки SPRINT-01. Утверждаем перед стартом? [СТОП #1]",
          "Выполняет задачи по очереди: сначала падающий тест, затем минимальный код, проверка make ci, коммит и отчёт summary.md.",
        ],
        approval: "ок -> выполняет все задачи до TASK-01.99",
        filePath: "docs/sprints/SPRINT-01-search/tasks/TASK-01.01/summary.md",
        artifactLines: [
          { text: "| Задача | TASK-01.01 | Спринт | SPRINT-01 | Фича | FEAT-001 |", tone: "id" },
          { text: "| Режим | /l1-sprint | Статус | реализована |", tone: "ok" },
          { text: "" },
          { text: "Проверки: линтер пройден · типы проверены · тесты 14/14" },
          { text: "Намеренно пропущено: нечёткий поиск с опечатками (вне спецификации).", tone: "dim" },
          { text: "Известный лимит: клиентская фильтрация рассчитана до 5 000 статей.", tone: "dim" },
        ],
      },
      {
        index: "05",
        cmd: "TASK-01.99",
        badge: "Doctor",
        userPrompt: "Ручная приёмка после автоматической проверки всех сценариев",
        agentReply: [
          "Проверка кода: make ci без ошибок, ревью по стандартам и спецификации пройдено, лишнего кода нет.",
          "Все 3 пользовательских сценария пройдены, документация в docs/concept/ обновлена. Жду твою проверку [СТОП #2].",
        ],
        approval: "ок -> закрывает спринт, фичу и идею",
        filePath: "docs/sprints/SPRINT-01-search/README.md",
        artifactLines: [
          { text: "## Автоматическое закрытие по цепочке ID", tone: "key" },
          { text: "" },
          { text: "TASK-01.99  -> реализована", tone: "ok" },
          { text: "SPRINT-01   -> реализована (перенесён в Завершённые спринты)", tone: "ok" },
          { text: "FEAT-001    -> реализована (обновлена в docs/backlog.md)", tone: "ok" },
          { text: "IDEA-001    -> реализована (обновлена в docs/ideas.md)", tone: "ok" },
        ],
      },
    ] as StepSpec[],
    principlesSection: {
      kicker: "02 / ПРЕИМУЩЕСТВА",
      title: "Чем L1DDER отличается от обычных промптов и тяжёлых фреймворков",
      items: [
        {
          num: "01",
          title: "Понятные файлы вместо сложных трекеров",
          body: "Никакой настройки баз и закрытых платформ. Вся картина проекта лежит прямо в репозитории в трёх файлах: docs/ideas.md, docs/backlog.md и docs/roadmap.md.",
        },
        {
          num: "02",
          title: "Контекст не теряется между сессиями",
          body: "Каждый документ хранит номера всех родительских сущностей (IDEA-001 -> FEAT-001 -> SPRINT-01 -> TASK-01.01). Даже новый чат или быстрая модель сразу видит, зачем делается задача.",
        },
        {
          num: "03",
          title: "Защита от хаотичного кода",
          body: "Агент отказывается писать код по случайной просьбе, пока задача не поставлена первой в очереди docs/roadmap.md — проект не обрастает брошенными недоделками.",
        },
        {
          num: "04",
          title: "Обязательная проверка в конце спринта",
          body: "Ни один спринт не закрывается без финальной задачи TASK-NN.99: прогон всех автопроверок, ревью кода, тестирование реальных сценариев, обновление документации и твоя ручная приёмка.",
        },
        {
          num: "05",
          title: "Безопасное обновление для всех агентов",
          body: "Одна команда настраивает все популярные ИИ-агенты сразу. При обновлении фреймворка твои правила стека и ручные правки не затираются, а план изменений можно заранее посмотреть через --dry-run.",
        },
        {
          num: "06",
          title: "Русский и английский из коробки",
          body: "Все правила для агентов, слэш-команды, шаблоны документов и путеводитель для человека полностью переведены на русский (--lang ru) и английский (--lang en).",
        },
      ],
    },
    skillsSection: {
      kicker: "03 / ВСТРОЕННАЯ ДИСЦИПЛИНА",
      title: "Проверенные инженерные практики уже внутри",
      lead: "Файл l1dder/skills.json работает как package.json для навыков ИИ-агентов: отделяет команды процесса от базовой инженерной дисциплины и навыков под стек твоего проекта.",
      linkLabel: "Подробнее о манифесте и CLI →",
      link: "/agents-cli#skills-manifest",
      packs: [
        {
          name: "DietrichGebert/ponytail",
          href: "https://github.com/DietrichGebert/ponytail",
          desc: "Правила минимализма кода: агент не плодит лишние обёртки и зависимости, проверяет изменения на избыточность, ищет мёртвый код и собирает осознанные упрощения в единый список технического долга.",
        },
        {
          name: "mattpocock/skills",
          href: "https://github.com/mattpocock/skills",
          desc: "Проверенные инженерные практики: уточнение требований по дереву решений, единый словарь терминов, проектирование понятных модулей, разработка через тесты, диагностика багов от воспроизведения и ретроспектива после спринта.",
        },
      ],
    },
    bottomCta: {
      title: "Готов навести порядок в работе с ИИ-агентами?",
      subtitle: "Установка занимает 10 секунд, весь контроль остаётся у тебя в репозитории.",
      primary: { label: "Открыть быстрый старт →", link: "/quickstart" },
      secondary: { label: "Все команды /l1-*", link: "/flows" },
    },
  };
});

const currentInstallText = computed(() =>
  installMode.value === "prompt" ? content.value.installPrompt : content.value.installCli,
);

const currentStep = computed(() => content.value.steps[activeStep.value] ?? content.value.steps[0]);

async function copyText(text: string, target: "hero" | "bottom") {
  try {
    await navigator.clipboard.writeText(text);
    if (target === "hero") {
      copiedHero.value = true;
      setTimeout(() => (copiedHero.value = false), 1800);
    } else {
      copiedBottom.value = true;
      setTimeout(() => (copiedBottom.value = false), 1800);
    }
  } catch {
    // Clipboard API unavailable in restricted context
  }
}

const manifestSnippet = `{
  "l1dder": [
    "l1-onboard", "l1-idea", "l1-feature",
    "l1-planning", "l1-sprint", "l1-task",
    "l1-hotfix", "l1-chore", "l1-fast", "l1-evo"
  ],
  "core": [
    { "repo": "DietrichGebert/ponytail", "bundled": true },
    { "repo": "mattpocock/skills", "bundled": true }
  ],
  "stack": [
    { "repo": "anthropics/skills", "skills": ["frontend-design"] }
  ]
}`;
</script>

<template>
  <div class="l1-home">
    <!-- SECTION 01: HERO -->
    <section class="l1-hero">
      <div class="l1-container">
        <div class="l1-hero-grid">
          <div class="l1-hero-copy">
            <div class="l1-eyebrow">
              <span class="l1-dot" aria-hidden="true" />
              <span>{{ content.eyebrow }}</span>
            </div>
            <h1 class="l1-h1">{{ content.title }}</h1>
            <p class="l1-lead">{{ content.lead }}</p>
            <div class="l1-actions">
              <a class="l1-btn l1-btn-primary" :href="withBase(content.ctaPrimary.link)">
                {{ content.ctaPrimary.label }}
                <span aria-hidden="true">→</span>
              </a>
              <a class="l1-btn l1-btn-secondary" :href="withBase(content.ctaSecondary.link)">
                {{ content.ctaSecondary.label }}
              </a>
              <a class="l1-btn-link" :href="withBase(content.ctaTertiary.link)">
                {{ content.ctaTertiary.label }}
              </a>
            </div>
          </div>

          <div class="l1-terminal-card">
            <div class="l1-terminal-bar">
              <div class="l1-terminal-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  :aria-selected="installMode === 'prompt'"
                  :class="['l1-tab', { active: installMode === 'prompt' }]"
                  @click="installMode = 'prompt'"
                >
                  {{ content.installTabs.prompt }}
                </button>
                <button
                  type="button"
                  role="tab"
                  :aria-selected="installMode === 'cli'"
                  :class="['l1-tab', { active: installMode === 'cli' }]"
                  @click="installMode = 'cli'"
                >
                  {{ content.installTabs.cli }}
                </button>
              </div>
              <button
                type="button"
                class="l1-copy-btn"
                @click="copyText(currentInstallText, 'hero')"
              >
                {{ copiedHero ? content.copiedLabel : content.copyLabel }}
              </button>
            </div>
            <div class="l1-terminal-body">
              <div class="l1-code-line">
                <span class="l1-prompt-sigil" aria-hidden="true">{{
                  installMode === "cli" ? "$" : ">"
                }}</span>
                <code>{{ currentInstallText }}</code>
              </div>
            </div>
            <div class="l1-terminal-foot">
              {{ installMode === "prompt" ? content.installNotePrompt : content.installNoteCli }}
            </div>
          </div>
        </div>

        <div class="l1-agents-strip">
          <span class="l1-agents-label">{{ content.agentsLabel }}</span>
          <div class="l1-agents-list">
            <span v-for="agent in AGENTS" :key="agent" class="l1-agent-pill">{{ agent }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 02: INTERACTIVE LADDER WORKFLOW -->
    <section class="l1-section">
      <div class="l1-container">
        <div class="l1-section-head">
          <span class="l1-kicker">{{ content.workflowSection.kicker }}</span>
          <h2 class="l1-h2">{{ content.workflowSection.title }}</h2>
          <p class="l1-section-sub">{{ content.workflowSection.subtitle }}</p>
        </div>

        <div class="l1-stepper" role="tablist">
          <button
            v-for="(step, idx) in content.steps"
            :key="step.cmd"
            type="button"
            role="tab"
            :aria-selected="activeStep === idx"
            :class="['l1-step-btn', { active: activeStep === idx }]"
            @click="activeStep = idx"
          >
            <span class="l1-step-num">{{ step.index }}</span>
            <span class="l1-step-cmd">{{ step.cmd }}</span>
            <span class="l1-step-badge">{{ step.badge }}</span>
          </button>
        </div>

        <div class="l1-split-pane">
          <div class="l1-pane l1-pane-chat">
            <div class="l1-pane-head">
              <span class="l1-pane-title">{{ content.workflowSection.chatTitle }}</span>
              <span class="l1-pane-meta">{{ currentStep.cmd }}</span>
            </div>
            <div class="l1-pane-body">
              <div class="l1-msg">
                <span class="l1-role">{{ content.workflowSection.youLabel }}</span>
                <p class="l1-msg-text l1-msg-user">{{ currentStep.userPrompt }}</p>
              </div>
              <div class="l1-msg">
                <span class="l1-role">{{ content.workflowSection.agentLabel }}</span>
                <div class="l1-msg-stack">
                  <p v-for="line in currentStep.agentReply" :key="line" class="l1-msg-text">
                    {{ line }}
                  </p>
                </div>
              </div>
              <div class="l1-msg l1-msg-approval">
                <span class="l1-role">{{ content.workflowSection.youLabel }}</span>
                <span class="l1-ok-chip">{{ currentStep.approval }}</span>
              </div>
            </div>
          </div>

          <div class="l1-pane l1-pane-file">
            <div class="l1-pane-head">
              <span class="l1-pane-title">{{ currentStep.filePath }}</span>
              <span class="l1-pane-meta">{{ content.workflowSection.fileTitle }}</span>
            </div>
            <div class="l1-pane-body l1-artifact-body">
              <div
                v-for="(line, i) in currentStep.artifactLines"
                :key="i"
                :class="['l1-artifact-line', line.tone ? `tone-${line.tone}` : '']"
              >
                {{ line.text || "\u00A0" }}
              </div>
            </div>
          </div>
        </div>

        <div class="l1-exceptions">
          <span class="l1-exceptions-label">{{ content.workflowSection.exceptionsLabel }}</span>
          <div class="l1-exceptions-items">
            <span
              v-for="ex in content.workflowSection.exceptions"
              :key="ex.cmd"
              class="l1-exception-item"
            >
              <code>{{ ex.cmd }}</code> {{ ex.desc }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 03: ARCHITECTURAL PRINCIPLES MATRIX -->
    <section class="l1-section">
      <div class="l1-container">
        <div class="l1-section-head">
          <span class="l1-kicker">{{ content.principlesSection.kicker }}</span>
          <h2 class="l1-h2">{{ content.principlesSection.title }}</h2>
        </div>

        <div class="l1-matrix">
          <div v-for="item in content.principlesSection.items" :key="item.num" class="l1-cell">
            <span class="l1-cell-num">{{ item.num }}</span>
            <h3 class="l1-cell-title">{{ item.title }}</h3>
            <p class="l1-cell-body">{{ item.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 04: BUNDLED SKILLS MANIFEST -->
    <section class="l1-section">
      <div class="l1-container">
        <div class="l1-skills-grid">
          <div class="l1-skills-copy">
            <span class="l1-kicker">{{ content.skillsSection.kicker }}</span>
            <h2 class="l1-h2">{{ content.skillsSection.title }}</h2>
            <p class="l1-section-sub">{{ content.skillsSection.lead }}</p>

            <div class="l1-pack-list">
              <div v-for="pack in content.skillsSection.packs" :key="pack.name" class="l1-pack">
                <a class="l1-pack-name" :href="pack.href" target="_blank" rel="noreferrer">
                  {{ pack.name }} ↗
                </a>
                <p class="l1-pack-desc">{{ pack.desc }}</p>
              </div>
            </div>

            <a class="l1-inline-link" :href="withBase(content.skillsSection.link)">
              {{ content.skillsSection.linkLabel }}
            </a>
          </div>

          <div class="l1-manifest-card">
            <div class="l1-pane-head">
              <span class="l1-pane-title">l1dder/skills.json</span>
              <span class="l1-pane-meta">json</span>
            </div>
            <pre class="l1-manifest-pre"><code>{{ manifestSnippet }}</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 05: BOTTOM CTA -->
    <section class="l1-section l1-section-last">
      <div class="l1-container">
        <div class="l1-cta-box">
          <div class="l1-cta-text">
            <h2 class="l1-cta-title">{{ content.bottomCta.title }}</h2>
            <p class="l1-cta-sub">{{ content.bottomCta.subtitle }}</p>
          </div>
          <div class="l1-cta-right">
            <div class="l1-mini-cmd">
              <code>$ {{ content.installCli }}</code>
              <button
                type="button"
                class="l1-mini-copy"
                @click="copyText(content.installCli, 'bottom')"
              >
                {{ copiedBottom ? content.copiedLabel : content.copyLabel }}
              </button>
            </div>
            <div class="l1-cta-links">
              <a class="l1-btn l1-btn-primary" :href="withBase(content.bottomCta.primary.link)">
                {{ content.bottomCta.primary.label }}
              </a>
              <a class="l1-btn l1-btn-secondary" :href="withBase(content.bottomCta.secondary.link)">
                {{ content.bottomCta.secondary.label }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.l1-home {
  color: var(--vp-c-text-1);
}

.l1-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------------- HERO ---------------- */
.l1-hero {
  position: relative;
  padding: 68px 0 48px;
  border-bottom: 1px solid var(--vp-c-divider);
  background-image: radial-gradient(var(--l1-grid-dot) 1px, transparent 1px);
  background-size: 20px 20px;
}

.l1-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
  gap: 48px;
  align-items: center;
}

.l1-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  white-space: nowrap;
  color: var(--vp-c-text-3);
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  padding: 4px 10px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.l1-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--l1-ok);
  flex-shrink: 0;
}

.l1-h1 {
  font-size: clamp(2rem, 3.6vw, 2.85rem);
  font-weight: 700;
  line-height: 1.09;
  letter-spacing: -0.035em;
  margin: 0 0 18px;
  color: var(--vp-c-text-1);
}

.l1-lead {
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  margin: 0 0 28px;
  max-width: 56ch;
}

.l1-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.l1-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  padding: 10px 18px;
  border-radius: var(--l1-radius);
  text-decoration: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.l1-btn-primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  border: 1px solid var(--vp-button-brand-border);
}

.l1-btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}

.l1-btn-secondary {
  background: var(--vp-button-alt-bg);
  color: var(--vp-button-alt-text);
  border: 1px solid var(--vp-button-alt-border);
}

.l1-btn-secondary:hover {
  background: var(--vp-button-alt-hover-bg);
  border-color: var(--vp-button-alt-hover-border);
}

.l1-btn-link {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  padding: 8px 6px;
}

.l1-btn-link:hover {
  color: var(--vp-c-text-1);
}

/* Terminal Card */
.l1-terminal-card {
  background: var(--l1-terminal-bg);
  color: var(--l1-terminal-text);
  border: 1px solid var(--l1-terminal-border);
  border-radius: var(--l1-radius);
  overflow: hidden;
}

.l1-terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--l1-terminal-header);
  border-bottom: 1px solid var(--l1-terminal-border);
}

.l1-terminal-tabs {
  display: flex;
  gap: 4px;
}

.l1-tab {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--l1-terminal-muted);
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.l1-tab:hover {
  color: #ffffff;
}

.l1-tab.active {
  color: #ffffff;
  background: #1f1f23;
  border-color: #3f3f46;
}

.l1-copy-btn {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid #3f3f46;
  background: #18181b;
  color: #e4e4e7;
  cursor: pointer;
}

.l1-copy-btn:hover {
  border-color: #71717a;
  color: #ffffff;
}

.l1-terminal-body {
  padding: 20px 18px;
  min-height: 118px;
  display: flex;
  align-items: center;
}

.l1-code-line {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  line-height: 1.6;
  color: #f4f4f5;
  word-break: break-word;
}

.l1-prompt-sigil {
  color: var(--l1-ok);
  user-select: none;
  flex-shrink: 0;
}

.l1-terminal-foot {
  padding: 10px 16px;
  font-size: 12px;
  color: var(--l1-terminal-muted);
  border-top: 1px solid var(--l1-terminal-border);
  background: var(--l1-terminal-header);
}

/* Agents Strip */
.l1-agents-strip {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.l1-agents-label {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-3);
}

.l1-agents-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.l1-agent-pill {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  padding: 4px 10px;
  border-radius: 4px;
}

/* ---------------- SECTIONS ---------------- */
.l1-section {
  padding: 72px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.l1-section-last {
  border-bottom: none;
  padding-bottom: 88px;
}

.l1-section-head {
  max-width: 680px;
  margin-bottom: 32px;
}

.l1-kicker {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-3);
  margin-bottom: 10px;
}

.l1-h2 {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.028em;
  line-height: 1.18;
  margin: 0 0 12px;
  color: var(--vp-c-text-1);
}

.l1-section-sub {
  font-size: 0.96rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  margin: 0;
}

/* ---------------- INTERACTIVE STEPPER ---------------- */
.l1-stepper {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius) var(--l1-radius) 0 0;
  overflow: hidden;
  background: var(--vp-c-bg-alt);
}

.l1-step-btn {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 14px 16px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--vp-c-border);
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.l1-step-btn:last-child {
  border-right: none;
}

.l1-step-btn:hover {
  background: var(--vp-c-bg-soft);
}

.l1-step-btn.active {
  background: var(--vp-c-bg);
  box-shadow: inset 0 2px 0 var(--vp-c-text-1);
}

.l1-step-num {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.l1-step-cmd {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.l1-step-badge {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.l1-split-pane {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border: 1px solid var(--vp-c-border);
  border-top: none;
  border-radius: 0 0 var(--l1-radius) var(--l1-radius);
  overflow: hidden;
  background: var(--vp-c-bg);
}

.l1-pane {
  display: flex;
  flex-direction: column;
}

.l1-pane-chat {
  border-right: 1px solid var(--vp-c-border);
}

.l1-pane-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-alt);
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
}

.l1-pane-title {
  color: var(--vp-c-text-1);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.l1-pane-meta {
  color: var(--vp-c-text-3);
  flex-shrink: 0;
}

.l1-pane-body {
  padding: 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 220px;
}

.l1-msg {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
}

.l1-role {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.l1-msg-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.l1-msg-text {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.l1-msg-user {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--vp-c-text-1);
}

.l1-ok-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--l1-ok);
  border: 1px solid color-mix(in srgb, var(--l1-ok) 35%, transparent);
  background: color-mix(in srgb, var(--l1-ok) 8%, transparent);
  padding: 3px 10px;
  border-radius: 4px;
}

.l1-artifact-body {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  line-height: 1.65;
  gap: 2px;
  background: var(--l1-surface);
}

.l1-artifact-line {
  color: var(--vp-c-text-2);
  white-space: pre-wrap;
  word-break: break-word;
}

.l1-artifact-line.tone-dim {
  color: var(--vp-c-text-3);
}

.l1-artifact-line.tone-key {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.l1-artifact-line.tone-id {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  padding: 2px 6px;
  border-radius: 3px;
}

.l1-artifact-line.tone-ok {
  color: var(--l1-ok);
}

.l1-exceptions {
  margin-top: 16px;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  background: var(--vp-c-bg-alt);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.l1-exceptions-label {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.l1-exceptions-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
}

.l1-exception-item code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  padding: 1px 6px;
  border-radius: 4px;
  margin-right: 4px;
}

/* ---------------- ARCHITECTURAL MATRIX ---------------- */
.l1-matrix {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--vp-c-border);
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  overflow: hidden;
}

.l1-cell {
  background: var(--vp-c-bg);
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.l1-cell-num {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

.l1-cell-title {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin: 0;
  color: var(--vp-c-text-1);
}

.l1-cell-body {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  margin: 0;
}

/* ---------------- SKILLS SECTION ---------------- */
.l1-skills-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 48px;
  align-items: start;
}

.l1-pack-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 24px 0;
}

.l1-pack {
  padding: 16px 18px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  background: var(--vp-c-bg-alt);
}

.l1-pack-name {
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.l1-pack-name:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.l1-pack-desc {
  margin: 8px 0 0;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.l1-inline-link {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-decoration-color: var(--vp-c-border);
  text-underline-offset: 4px;
}

.l1-inline-link:hover {
  text-decoration-color: var(--vp-c-text-1);
}

.l1-manifest-card {
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  overflow: hidden;
  background: var(--l1-surface);
}

.l1-manifest-pre {
  margin: 0;
  padding: 20px 18px;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--vp-c-text-1);
  overflow-x: auto;
}

/* ---------------- BOTTOM CTA ---------------- */
.l1-cta-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 36px 32px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  background: var(--vp-c-bg-alt);
}

.l1-cta-title {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  margin: 0 0 8px;
  color: var(--vp-c-text-1);
}

.l1-cta-sub {
  margin: 0;
  font-size: 0.94rem;
  color: var(--vp-c-text-2);
}

.l1-cta-right {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.l1-mini-cmd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--l1-radius);
  background: var(--vp-c-bg);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
}

.l1-mini-copy {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  padding: 3px 8px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.l1-mini-copy:hover {
  border-color: var(--vp-c-text-1);
}

.l1-cta-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* ---------------- RESPONSIVE ---------------- */
@media (max-width: 960px) {
  .l1-hero {
    padding: 48px 0 36px;
  }

  .l1-hero-grid,
  .l1-skills-grid,
  .l1-split-pane {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .l1-split-pane {
    gap: 0;
  }

  .l1-pane-chat {
    border-right: none;
    border-bottom: 1px solid var(--vp-c-border);
  }

  .l1-stepper {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .l1-step-btn {
    border-bottom: 1px solid var(--vp-c-border);
  }

  .l1-matrix {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .l1-stepper,
  .l1-matrix {
    grid-template-columns: 1fr;
  }

  .l1-step-btn {
    border-right: none;
  }

  .l1-cta-box {
    padding: 24px 20px;
  }
}
</style>
