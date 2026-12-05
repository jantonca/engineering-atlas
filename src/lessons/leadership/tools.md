### Tools for the decision

Maturity describes the documented practice or tool. Adoption is unknown where the sources give no comparable usage data.

<details class="tool-notes">
<summary>Discuss and record a decision</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| RFC template <span class="rv-label">Adoption unknown · Maturity Stable</span> | Invite objections to an open proposal. | Use one for a change that needs input across teams. A pull request can settle a local choice. [React RFCs](https://github.com/reactjs/rfcs) |
| ADR / MADR <span class="rv-label">Adoption unknown · Maturity Stable</span> | Record one significant decision, its reasons and consequences. | Start with the minimal Markdown template. Link a new record if the decision changes. [MADR templates](https://adr.github.io/madr/) |
| Technology radar <span class="rv-label">Adoption unknown · Maturity Stable</span> | Communicate which tools a group recommends trying or adopting. | Publish the experience behind each recommendation. Test a tool against your own constraints before making it a standard. [Thoughtworks Radar FAQ](https://www.thoughtworks.com/radar/faq) |

</div>
</details>

<details class="tool-notes">
<summary>Draw the system boundary</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool | Use it for | When to choose it |
|---|---|---|
| C4 model <span class="rv-label">Adoption unknown · Maturity Stable</span> | Choose the level of detail for an architecture diagram. | Show people and systems for a scope discussion. Zoom into applications and data stores to locate the migration seam. [C4 diagrams](https://c4model.com/diagrams) |
| Mermaid <span class="rv-label">Adoption unknown · Maturity Stable</span> | Keep a diagram in text alongside code. | Use it when the team needs to review changes. A sketch is quicker while the boundary keeps moving. [Mermaid](https://mermaid.js.org/intro/) |
| Excalidraw <span class="rv-label">Adoption unknown · Maturity Stable</span> | Sketch dependencies together. | Use it when two teams disagree about a handoff. Save the agreed drawing with the decision. [Excalidraw](https://github.com/excalidraw/excalidraw) |

</div>
</details>

<details class="tool-notes">
<summary>Migrate code and develop people</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'When to choose it'">

| Tool or practice | Use it for | When to choose it |
|---|---|---|
| Strangler Fig <span class="rv-label">Adoption unknown · Maturity Stable</span> | Replace a system in independently movable slices. | Choose it when old and new can coexist. A small, isolated change may be cheaper to replace in one release. [Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html) |
| jscodeshift <span class="rv-label">Adoption unknown · Maturity Stable</span> | Rewrite matching JavaScript or TypeScript syntax across files. | Use a deterministic transform for repeated edits. Send ambiguous matches to review. [jscodeshift](https://github.com/meta/jscodeshift) |
| AI-assisted migration <span class="rv-label">Adoption unknown · Maturity Experimental for this workflow</span> | Propose edits for cases that need context. | Trial on representative files with independent checks. Use manual edits if review costs more than the rewrite. [Airbnb migration](https://airbnb.tech/infrastructure/accelerating-large-scale-test-migration-with-llms/) |
| StaffEng and company ladders <span class="rv-label">Adoption unknown · Maturity Stable</span> | Discuss the scope and evidence of staff-level work. | Use StaffEng to explore role shapes. Use the employer’s ladder to set expectations for a specific role. [StaffEng archetypes](https://staffeng.com/guides/staff-archetypes/) · [GitLab staff frontend ladder](https://handbook.gitlab.com/handbook/engineering/careers/matrix/development/dev/frontend/staff/) |

</div>
</details>
