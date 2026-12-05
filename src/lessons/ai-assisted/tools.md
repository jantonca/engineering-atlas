### Choose a tool by where the work runs

The adoption figures describe respondents to Stack Overflow’s 2026 coding-agent question. The survey measures individual use. Comparable usage is unknown for the other entries. Maturity describes the listed feature. [Survey results](https://survey.stackoverflow.co/2026/ai/data/ai-code-agent)

<details class="tool-notes">
<summary>Agents and review tools</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision or limit'">

| Tool | Use it for | Decision or limit |
|---|---|---|
| Claude Code <span class="rv-label">Use 66% of respondents · Maturity Stable</span> | Work in a repository with project instructions and tool permissions. | Inspect permissions for remote services separately from shell isolation. [Security model](https://code.claude.com/docs/en/security) |
| GitHub Copilot <span class="rv-label">Use 59% of respondents · Maturity Stable</span> | Work interactively in the IDE, or delegate a background task on GitHub. | Use interactive work for ambiguous behavior. Give a background task a reproducible acceptance case. [GitHub agents](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) |
| Codex <span class="rv-label">Use 30% of respondents · Maturity Stable</span> | Run scoped changes with sandbox and approval controls. | Match filesystem and network permissions to the task. Verify effective configuration before a run. [Security controls](https://developers.openai.com/codex/security) |
| Cursor <span class="rv-label">Use 26% of respondents · Maturity Stable</span> | Work in an editor or delegate to a cloud agent. | Check environment access and ensure a reviewer can reproduce the change. [Cloud agents](https://cursor.com/docs/cloud-agent) |
| Gemini CLI <span class="rv-label">Use unknown · Maturity Retired for former consumer sign-in paths</span> | Recognize existing terminal workflows and the move to Antigravity CLI. | Check the license and authentication path. Google’s transition distinguishes consumer access from paid API and enterprise options. [Google’s transition notice](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) |
| Copilot code review and CodeRabbit <span class="rv-label">Use unknown · Maturity Stable</span> | Get additional review comments on a diff. | Reproduce each reported failure. Keep approval requirements explicit in repository settings. [Copilot review](https://docs.github.com/en/copilot/concepts/agents/code-review) · [CodeRabbit](https://docs.coderabbit.ai/overview) |

</div>
</details>

<details class="tool-notes">
<summary>Instructions, access and specifications</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision or limit'">

| Tool | Use it for | Decision or limit |
|---|---|---|
| AGENTS.md and CLAUDE.md <span class="rv-label">Use unknown · Maturity Stable</span> | Record commands and repository conventions for supported agents. | Use an enforced setting for an access restriction. [AGENTS.md](https://agents.md/) · [Claude Code memory](https://code.claude.com/docs/en/memory) |
| Skills and subagents <span class="rv-label">Use unknown · Maturity Stable core features</span> | Load an occasional procedure or delegate a separate investigation. | A short task brief can cost less than another context and handoff. [Agent Skills](https://agentskills.io/specification) · [Subagents](https://code.claude.com/docs/en/sub-agents) |
| Hooks and sandboxes <span class="rv-label">Use unknown · Maturity Stable core features</span> | Run a check on a tool event or restrict what a process can reach. | A hook covers its configured events. Isolate credentials and restrict external tools at their own boundary. [Hooks](https://code.claude.com/docs/en/hooks) · [Sandboxing](https://code.claude.com/docs/en/sandboxing) |
| Model Context Protocol (MCP) <span class="rv-label">Use unknown · Maturity Stable published protocol</span> | Expose a tool or data source to a client. | Verify the server, credentials and permitted destinations. Use a local read when the task needs no external access. [MCP specification](https://modelcontextprotocol.io/specification) |
| GitHub Spec Kit and Kiro specs <span class="rv-label">Use unknown · Maturity Stable core workflows</span> | Keep requirements and design decisions available across implementation steps. | Prefer a short acceptance case when it captures the entire change. [Spec Kit](https://github.com/github/spec-kit) · [Kiro specs](https://kiro.dev/docs/specs/) |

</div>
</details>
