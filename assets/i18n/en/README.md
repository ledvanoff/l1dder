# L1DDER — AI-Driven & Spec-Driven Development Framework

Self-contained **L1DDER** methodology package for iterative AI-driven / Spec-driven development with AI coding agents (**Cursor, Claude Code, OpenAI Codex, Windsurf, GitHub Copilot, OpenCode, Cline**).

**Your Markdown documents in `docs/` with end-to-end linked ID Passports are the single source of truth.**

---

## What's Inside `l1dder/`

```
l1dder/
├── config.json             # Installation config (language ru/en & enabled agents)
├── user-guide/             # 📖 VIBE-CODER FRIENDLY GUIDE (with visual Mermaid diagrams!)
├── evolution/              # 🧬 DOGFOODING & EVOLUTION: METHODOLOGY-RULES.md, WORKLOG-CHANGELOG.md, HANDOFF.md
├── METHODOLOGY.md          # Complete L1DDER specification: artifacts, flows, Roadmap Gate, Doctor Checklist
├── METHODOLOGY-GLOSSARY.md # Methodology glossary (project domain terms live in the root GLOSSARY.md)
├── rules/                  # Core & Stack rules (00..40-*.mdc)
├── skills/                 # Control skills (/l1-*) + engineering discipline skills (ponytail-*)
├── templates/              # Templates with ID Passports for concept, ideas, backlog, roadmap, specs, sprints, tasks
├── onboarding/             # Project entry points (from-scratch, existing-code, continue-project)
└── ci/                     # CI/Git starter (.gitignore & GitHub Actions)
```

---

## ⚡ Quick Start (2 Steps)

### Step 1. Initialize `L1DDER` in Your Project

```bash
# Interactive setup (selects language en/ru and your AI agents)
npx l1dder init

# Or non-interactive one-liner (e.g., English for Cursor and Claude Code):
npx l1dder init --lang en --agents cursor,claude --yes
```

Supported AI agents (`--agents`):
- `cursor` — Cursor IDE (`.cursor/rules/l1dder/*.mdc` + `.cursor/skills/*` + `AGENTS.md`)
- `claude` — Claude Code (`CLAUDE.md` + `.claude/rules/l1dder/*.md` + `.claude/skills/*`)
- `codex` — OpenAI Codex (`AGENTS.md` + `.agents/skills/*`)
- `windsurf` — Windsurf (`.windsurf/rules/l1dder.md` + `.windsurf/workflows/*`)
- `copilot` — GitHub Copilot / VS Code (`.github/copilot-instructions.md` + `.github/prompts/*.prompt.md`)
- `opencode` — OpenCode (`AGENTS.md` + `.agents/skills/*`)
- `cline` — Cline / Roo Code (`.clinerules/l1dder.md` + `.roo/rules/l1dder.md`)
- `all` — configure all supported AI agents at once

`l1dder/skills/` is the single source of truth: `npx l1dder@latest sync` copies it into the skills folders of the selected agents, so edit skills there rather than in agent folders. Cursor always reads `.agents/skills/` and reads `.claude/skills/` only with Third-Party Imports enabled, so `cursor` + `claude` installs both; `.cursor/skills/` is used only when Cursor is the only agent with a skills folder.

Before updating, you can preview the full plan without modifying any files: `npx l1dder@latest sync --dry-run` (or `-n`). During a sync, the CLI compares core files against `l1dder/.l1dder-manifest.json`: if you edited a core file locally, your copy stays untouched and the incoming version is written next to it as `*.l1dder-new`. If the project is already on a newer version than the CLI you ran, the update stops with an error instead of silently downgrading (an intentional downgrade requires `--force`). Running `npx l1dder@latest update --skills` updates skills only and leaves `version` in `config.json` unchanged. The L1DDER methodology glossary lives in `l1dder/METHODOLOGY-GLOSSARY.md`, while your project's own domain glossary lives in the root `GLOSSARY.md`.

### Step 2. Run Onboarding in Your Agent Chat

Open your AI agent chat and type:
```text
/l1-onboard
```
The agent automatically detects whether the repo is empty (`from-scratch`) or already has code (`existing-code`), configures your project stack in `l1dder/rules/30-tech-stack.mdc`, and step-by-step builds your `docs/` foundation.

---

## 🎮 Control Slash Commands

| Slash Command | Flow | What It Does |
|---------------|------|--------------|
| **`/l1-onboard`** | Project Onboarding | Works out the concept (`docs/concept/`) stage by stage, then the tech stack (`30-tech-stack.mdc`), and creates `docs/ideas.md`, `docs/backlog.md`, and `docs/roadmap.md`. |
| **`/l1-idea`** | Idea Flow | Refines an idea (`grilling`) and saves it to the **Idea Bank** (`docs/ideas.md`) with `IDEA-NNN`, priority, and `📋 unrealized` status. |
| **`/l1-feature`** | Feature & Spec Flow | Takes `IDEA-NNN`, writes a full spec (`docs/specs/FEAT-NNN-<slug>/`), slices steps `FEAT-NNN.01..99`, and adds to **Backlog** (`docs/backlog.md`). |
| **`/l1-planning`** | Planning Flow | Updates the **Roadmap** (`docs/roadmap.md` — Single Source of Truth): schedules sprints (`Delivery Queue`), idea grooming (`Discovery Queue`), or rejects the current sprint with rollback (`git revert`). |
| **`/l1-sprint`** | Autonomous Sprint *(default)* | **Default path after `/l1-planning`:** approves end-to-end E2E scenarios (`⛔ STOP #1`), autonomously completes all `TASK-NN.01..K` (with full `plan.md`/`summary.md` & commits) and Blocks 1–3 of `TASK-NN.99` until a green E2E re-run, stopping at Human UAT (`⛔ STOP #2`). |
| **`/l1-task`** | Task & Doctor *(manual mode)* | Step-by-step manual mode: executes one task from the Roadmap (`Plan → Implement → Self-check → Summary` with two stops per task), ending the sprint with mandatory **`TASK-NN.99` (`Doctor Checklist`)**. |
| **`/l1-hotfix`** | Hotfix Flow | The Roadmap exception for urgent bugs: reproduces a critical bug (`RED → GREEN`), fixes it with minimal diff (`ponytail`), and logs `HOTFIX-NNN` in `docs/backlog.md`. |
| **`/l1-chore`** | Project Maintenance | Changes to the project itself, not the product: git rules, CI, libraries, `Makefile`, agent rules. No idea, spec or sprint: a single "ok" stop, `make ci`, and a `CHORE-NNN` row in `docs/backlog.md`. |
| **`/l1-fast`** | Fast Mode | Builds a small product feature when no sprint is active (**strictly human-invoked**, forbidden for the agent on its own): two "ok" stops, full verification before acceptance, and records the full document chain marked `mode: /l1-fast` after the code. |
| **`/l1-evo`** | Framework Evolution | Dogfoods improvements to `L1DDER` itself following [`evolution/METHODOLOGY-RULES.md`](evolution/METHODOLOGY-RULES.md), updating [`WORKLOG-CHANGELOG.md`](evolution/WORKLOG-CHANGELOG.md) and [`HANDOFF.md`](evolution/HANDOFF.md). |

---

## 📖 Where to Start (Human Guide)

Start with **[`user-guide/`](user-guide/README.md)**:
- **[`user-guide/README.md`](user-guide/README.md)** — Visual map of all flows and the nested ID chain in 3 minutes.
- **[`user-guide/01-QUICKSTART.md`](user-guide/01-QUICKSTART.md)** — `npx l1dder init` setup and a real chat walkthrough from idea to completed sprint.
- **[`user-guide/02-FLOWS-IN-DETAIL.md`](user-guide/02-FLOWS-IN-DETAIL.md)** — Deep dive into every `/l1-*` button and the 4-block `Doctor Checklist`.
- **[`user-guide/03-CHEATSHEET.md`](user-guide/03-CHEATSHEET.md)** — One-page cheatsheet & FAQ.

---

## Terminal CLI Commands & Skills Manifest (`l1dder/skills.json`)

`l1dder/` ships with **bundled skills** out of the box (`/l1-*` workflow skills, **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** skills, and **[mattpocock/skills](https://github.com/mattpocock/skills)** engineering skills: `grilling`, `domain-modeling`, `codebase-design`, `tdd`, `diagnosing-bugs`, `code-review`, `retro`, `prototype`, `writing-for-agents`), tracked in **`l1dder/skills.json`**.

| Command | Description |
|---------|-------------|
| `npx l1dder init` | Installs `l1dder/`, `skills.json`, all bundled skills, and agent files (`--lang en\|ru`, `--agents cursor,claude,codex`, `--yes`). |
| `npx l1dder@latest update` | **Updates the entire framework** (`Core` rules, templates, guides & skills) while **preserving** your project stack (`30-tech-stack.mdc`, `40-skills-router.mdc`, `stack` in `skills.json`) and `docs/`. |
| `npx l1dder@latest update --skills` | **Updates ONLY skills** (`l1dder/skills/**` and agent skill folders), leaving rules and templates untouched. |
| `npx l1dder skills list` | Lists all skills declared in `l1dder/skills.json` (`l1dder`, `core`, `stack`). |
| `npx l1dder skills add <repo> --skill <name>` | Adds a stack skill to `l1dder/skills.json`, downloads it into `l1dder/skills/`, and syncs to all agents. |
| `npx l1dder doctor` | Verifies `l1dder/` and `docs/` structure integrity. |
