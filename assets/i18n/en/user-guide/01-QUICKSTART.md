# ⚡ 1. Quickstart & Live Walkthrough in `L1DDER`

> ⬅️ Back to [Main Map (README.md)](./README.md) | ➡️ Next: [Flows in Detail (02-FLOWS-IN-DETAIL.md)](./02-FLOWS-IN-DETAIL.md)

---

## Step 1. Install `L1DDER` in Your Project (30 Seconds)

You don't even have to open a terminal — just paste this single line into your AI agent chat (**Cursor, Claude Code, Codex, Windsurf, Copilot**):

```text
Install the L1DDER framework in this project by running `npx l1dder@latest init --lang en --yes`, then immediately start onboarding from `l1dder/skills/l1-onboard/SKILL.md`
```

Or run it in your project terminal:

```bash
# Interactive setup (asks for language en/ru and your AI agents)
npx l1dder init

# Or non-interactive one-liner (defaults to Cursor, Claude Code & Codex):
npx l1dder init --lang en --yes
```

Then open your agent chat and run:
```text
/l1-onboard
```
The agent walks you through six stages: idea, vision, architecture, data model, stack, Idea Bank and roadmap. At each stage it asks up to 7 questions with ready recommendations and asks whether to move on or discuss more. It proposes the stack only after the architecture and records it in `l1dder/rules/30-tech-stack.mdc`. All slash commands (`/l1-onboard`, `/l1-idea`, `/l1-feature`, `/l1-planning`, `/l1-sprint`, `/l1-task`, `/l1-hotfix`, `/l1-chore`, `/l1-fast`, `/l1-evo`) are ready in your chat.

---

## Step 2. Live Day-to-Day Walkthrough

Suppose we are building a knowledge base web app and you get an idea: *"I want instant article search and tag filtering synced to the URL"*.

### 💬 Scene 1: Capturing the Idea (`/l1-idea`)
- **You:** `/l1-idea I want instant search by article title and tag filtering synced to the URL`
- **Agent:** Checks `docs/ideas.md`, asks one decision-tree question (`❓ Q1 — Multi-tag combination ➡️ Recommendation: AND logic with URL query ?tags=api,auth`), and shows draft card **`IDEA-002`**.
- **You:** `ok` → Saved in `docs/ideas.md` as `📋 unrealized`.

### 💬 Scene 2: Feature Specification (`/l1-feature`)
- **You:** `/l1-feature IDEA-002`
- **Agent:** Proposes **`FEAT-002`** (`requirements.md`, `design.md` with Deep Module `CatalogFilter` and Pre-agreed Test Seams, and `tasks.md` with `FEAT-002.01`, `FEAT-002.02`, and mandatory `FEAT-002.99` Doctor Checklist).
- **You:** `ok` → Spec created in `docs/specs/FEAT-002-catalog-search/`, added to `docs/backlog.md` (`📋 in-backlog`), and `IDEA-002` becomes `🚧 in-progress`.

### 💬 Scene 3: Scheduling on the Roadmap (`/l1-planning`)
- **You:** `/l1-planning`
- **Agent:** Places **`SPRINT-02`** (`FEAT-002` ← `IDEA-002`) at **`1 (CURRENT)`** in `docs/roadmap.md` and assigns `TASK-02.01`, `TASK-02.02`, `TASK-02.99`.
- **You:** `ok` → `docs/roadmap.md` updated and `docs/sprints/SPRINT-02-catalog-search/README.md` created.

### 💬 Scene 4: Sprint Execution & Doctor (`/l1-sprint` default path or `/l1-task` manual mode)
- **Default path (`/l1-sprint`):** the agent proposes 3–5 end-to-end E2E acceptance scenarios (`⛔ STOP #1`), after your `"ok"` autonomously completes every task `TASK-02.01 .. TASK-02.02` (with full `plan.md`, `summary.md`, and per-task commits) plus Blocks 1–3 of `TASK-02.99` (review, audit, automated E2E with fixes until a green re-run), and stops at `⛔ STOP #2` (Human UAT).
- **Manual mode (`/l1-task`):** if you want to approve every task one by one (two `"ok"` stops per task), invoke `/l1-task` for each task in order.
- After your final `"ok"` on Human UAT in `TASK-02.99`, `SPRINT-02`, `FEAT-002`, and `IDEA-002` cascade to `✅ realized`!
