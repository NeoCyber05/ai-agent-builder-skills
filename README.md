![AI Agent Builder Skills — agent connected to seven skills](assets/banner.svg)

# AI Agent Builder Skills

A pattern-driven skill system that helps coding agents design, build, and evaluate production-ready AI agents, from architecture and runtime to UI/UX.

| Skill | Use it to |
|---|---|
| [Architecture](skills/agent-architecture/SKILL.md) | Choose a workflow or agent and design orchestration, model routing, and memory. |
| [RAG design](skills/rag-design/SKILL.md) | Design, debug, and evaluate retrieval pipelines, from ingestion to grounded answers. |
| [Prompt design](skills/agent-prompt-design/SKILL.md) | Write system instructions and define structured final responses. |
| [Harness engineering](skills/agent-harness-engineering/SKILL.md) | Design tools with progressive disclosure and build reliable runtime controls. |
| [Agent UI](skills/agent-ui-ux/SKILL.md) | Build streaming, approvals, reconnect, voice playback, and agent components such as tool calls, plans, traces, and inboxes. |
| [System audit](skills/agent-system-audit/SKILL.md) | Report security and reliability findings with evidence. |
| [Evaluation](skills/agent-evaluation/SKILL.md) | Benchmark task success, consistency, latency, and cost. |

Open **Agent UI** in the [Agent Patterns site](docs/index.html) to try 300+ React examples and inspect their source side by side. Topic filters (Chat, Human-in-the-loop, Runs & tracing, Multi-agent, Tools, Memory, Models & cost, Evals & safety) cut across sections, and **Copy prompt** on any example gives a coding agent the full source without installing the MCP server. The [UI library guide](ui-mcp/README.md) also covers local previews and the optional MCP server.

## Install

### A. With [skills](https://github.com/vercel-labs/skills)

```bash
npx skills add Neocyber05/ai-agent-builder-skills -g
```

The `-g` flag installs at user level so compatible agents can discover the skills across projects. Add `--skill agent-harness-engineering` to install just that skill.

### B. Paste this prompt into your AI agent

```text
Install AI Agent Builder Skills from this repository
https://github.com/Neocyber05/ai-agent-builder-skills

1. Fetch that repository and find the user-level skill directory my agent
   reads on this machine.
2. Install the seven folders from skills/, keeping each folder intact.
   Preserve any existing copies with local changes and report them.
3. Verify each installed folder has a SKILL.md at its root and report
   the install paths.
```

### C. Manual install

Clone the repository, then choose one destination for your host.

```bash
git clone https://github.com/Neocyber05/ai-agent-builder-skills.git
cd ai-agent-builder-skills

# Codex, user-level
skill_dir="${CODEX_HOME:-$HOME/.codex}/skills"

# Claude Code, user-level or project-level
# skill_dir="$HOME/.claude/skills"
# skill_dir=".claude/skills"

# Gemini CLI, user-level
# skill_dir="$HOME/.gemini/skills"

mkdir -p "$skill_dir"
cp -R skills/. "$skill_dir/"
```

Each installed skill lives directly under the destination, for example `<skill-dir>/agent-architecture/SKILL.md`.

[Failure guide](FAILURES.md) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)
