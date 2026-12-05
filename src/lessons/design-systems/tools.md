### Tools for a design system

Maturity applies to the feature listed. Adoption is marked unknown where the source gives no comparable measure across teams.

<details class="tool-notes">
<summary>Connect a design to shipped code</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| Figma variables and Dev Mode <span class="rv-label">Adoption unknown · Maturity Stable</span> | Bind a design property to a variable. Inspect its alias chain and value in each mode. | Check the binding when two swatches look identical. A copied hex value loses the link. [Variables in Dev Mode](https://help.figma.com/hc/en-us/articles/27882809912471-Variables-in-Dev-Mode) |
| Figma Code Connect <span class="rv-label">Adoption unknown · Maturity Stable</span> | Map a Figma component to its implementation. | Use it when designers and engineers need the actual component API. Keep the mapping current as props change. [Code Connect](https://developers.figma.com/docs/code-connect/) |
| Figma MCP server, design reads <span class="rv-label">Adoption unknown · Maturity Stable</span> | Give an AI assistant design structure, variables and component references. | A frame helps locate the right control. Verify its behaviour in the app. Figma reported total MCP usage tripled quarter over quarter in Q3 2026. [MCP docs](https://developers.figma.com/docs/figma-mcp-server/) · [Figma’s usage report](https://s206.q4cdn.com/973901332/files/content_files/Q3_26-Figma-Press-Release.pdf#page=2) |

</div>
</details>

<details class="tool-notes">
<summary>Publish and apply a theme</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| DTCG token format 2025.10 <span class="rv-label">Adoption unknown · Maturity Stable</span> | Exchange typed values and aliases in JSON. | Check that both tools support the types you use. Its publisher is the Design Tokens Community Group. The report sits outside the W3C Standards Track. [Format specification](https://www.designtokens.org/tr/2025.10/format/) |
| Tokens Studio <span class="rv-label">Adoption unknown · Maturity Stable</span> | Author tokens in Figma and sync them to a repository. | Agree where edits are reviewed. Use Figma variables alone if the design file is the only consumer. [Remote storage](https://docs.tokens.studio/token-storage/remote/) |
| Style Dictionary <span class="rv-label">Adoption unknown · Maturity Stable</span> | Generate platform-specific files from shared tokens. | Add a build when web and native need different output formats. Inspect units, colour conversion and preserved references. [Style Dictionary](https://styledictionary.com/) |
| CSS custom properties and cascade layers <span class="rv-label">Adoption unknown · Maturity Stable</span> | Supply theme values at runtime and order competing style rules. | Scope values to the player. Put library defaults in an early layer so normal app rules can override them. [Custom properties](https://www.w3.org/TR/css-variables-1/) · [Layer order](https://www.w3.org/TR/css-cascade-5/#layer-order) · [Guide 03](/web-platform-foundations/) |
| Tailwind CSS <span class="rv-label">Adoption unknown across teams · Maturity Stable</span> | Generate utilities from theme variables. | Expose a utility when teams should compose with a token. Keep internal component values private. About half of respondents to the 2025 State of CSS frameworks question selected Tailwind. [Tailwind theme](https://tailwindcss.com/docs/theme) · [Survey results](https://2025.stateofcss.com/en-US/other-tools/#css_frameworks) |

</div>
</details>

<details class="tool-notes">
<summary>Choose a component foundation</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| Radix Primitives <span class="rv-label">Adoption unknown · Maturity Stable</span> | Compose unstyled React parts with keyboard and focus behaviour. | Good when you need control over markup and styling. A native control may already meet a simple need. [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) |
| React Aria <span class="rv-label">Adoption unknown · Maturity Stable</span> | Build accessible React controls with internationalised interactions. | Trial a complex case, such as date entry in the supported locales, before choosing a foundation. [React Aria](https://react-aria.adobe.com/) |
| Base UI <span class="rv-label">Adoption unknown · Maturity Stable</span> | Assemble unstyled React components for a custom visual system. | Check the status of each primitive you need. Individual features may be in preview. [Base UI](https://base-ui.com/react/overview/about) · [Release notes](https://base-ui.com/react/overview/releases) |
| shadcn/ui <span class="rv-label">Adoption unknown · Maturity Stable</span> | Bring editable component source into the app. | Useful when a team wants to own the code. Local changes make each upstream fix a merge decision. [shadcn/ui](https://ui.shadcn.com/docs) |

</div>
</details>

<details class="tool-notes">
<summary>Check a component before release</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Decision'">

| Tool | Use it for | Decision |
|---|---|---|
| Storybook <span class="rv-label">Adoption unknown · Maturity Stable</span> | Render component states in isolation. | Add stories for each state teams depend on. Use a real player to check persistence. [Writing stories](https://storybook.js.org/docs/writing-stories) |
| Chromatic <span class="rv-label">Adoption unknown · Maturity Stable</span> | Compare rendered stories with approved visual baselines. | Review a changed focus ring visually. Use an interaction check to verify the callback payload. [Visual tests](https://www.chromatic.com/docs/visual/) |

</div>
</details>
