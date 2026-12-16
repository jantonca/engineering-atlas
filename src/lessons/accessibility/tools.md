### Standards and legal scope

**WCAG 2.2** is a W3C Recommendation. It groups testable criteria under four principles. People must be able to perceive the content, operate the interface and understand it. The interface must also work with assistive technology. A claim of Level AA includes the Level A and AA criteria. **WCAG 3** is a Working Draft. Its requirements can still change. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WCAG 3 draft](https://www.w3.org/TR/wcag-3.0/)

The **European Accessibility Act** covers specified products and services, including e-commerce. Requirements began applying on 28 June 2025, with exemptions and transition rules. In Australia, section 24 of the **Disability Discrimination Act** covers discrimination in providing goods, services and facilities. The Australian Human Rights Commission recommends WCAG 2.2 AA as a minimum for digital goods and services. Check the rules that cover your service and market. [EU accessibility requirements](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/) · [Australian Act](https://www.legislation.gov.au/C2004A04426/latest/text) · [Commission guidance](https://humanrights.gov.au/__data/assets/file/0027/47358/Guidelines-equal-access-digital-goods-services.pdf#page=43)

### Choose a tool

Maturity describes the feature listed. Adoption is marked unknown where the sources give no comparable measure of use.

<details class="tool-notes">
<summary>Standards and browser controls</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Limits and alternatives'">

| Reference or control | Use it for | Limits and alternatives |
|---|---|---|
| WCAG 2.2 <span class="rv-label">Adoption unknown · Maturity Stable</span> | Set testable criteria for a whole task. | Include people with disabilities in the evaluation to find barriers beyond individual criteria. [W3C Recommendation](https://www.w3.org/TR/WCAG22/) |
| WCAG 3 <span class="rv-label">Adoption unknown · Maturity Draft</span> | Follow the proposed approach to future guidance. | Use the applicable published standard for a current assessment. [W3C Working Draft](https://www.w3.org/TR/wcag-3.0/) |
| HTML `dialog` <span class="rv-label">Adoption unknown · Maturity Stable</span> | Use `showModal()` when a decision must finish before the workflow continues. | A non-modal popover suits help that can stay open during the task. [HTML dialog](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element) |
| HTML `popover` <span class="rv-label">Adoption unknown · Maturity Stable</span> | Show contextual help without making the page inert. An auto popover supports light dismissal. | For a blocking choice, use a modal dialog. Add the semantics required by the content inside a popover. [HTML popovers](https://html.spec.whatwg.org/multipage/popover.html) |
| HTML `inert` <span class="rv-label">Adoption unknown · Maturity Stable</span> | Temporarily take a whole region out of interaction and reading order. | Use `disabled` for a single unavailable form control. A modal dialog already makes the rest of the document inert. [HTML inert subtrees](https://html.spec.whatwg.org/multipage/interaction.html#inert-subtrees) |

</div>
</details>

<details class="tool-notes">
<summary>Automated checks</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Limits and alternatives'">

| Tool | Use it for | Limits and alternatives |
|---|---|---|
| axe-core <span class="rv-label">Adoption unknown · Maturity Stable</span> | Find rule violations in rendered content, such as a button with no name. | A person still needs to judge whether the name describes the action. [axe-core](https://github.com/dequelabs/axe-core) |
| Playwright with axe <span class="rv-label">Adoption unknown · Maturity Stable</span> | Open the dialog in a real browser, then scan that state. | Check the focus return with a keyboard interaction and a separate assertion. [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) |
| Storybook accessibility checks <span class="rv-label">Adoption unknown · Maturity Stable</span> | Scan individual components and their stories as you build them. | Test the full workflow when a problem spans components. [Storybook accessibility testing](https://storybook.js.org/docs/writing-tests/accessibility-testing) |
| eslint-plugin-jsx-a11y <span class="rv-label">Adoption unknown · Maturity Stable</span> | Flag accessibility mistakes in JSX during development. | A static check cannot inspect the rendered UI or tell you where focus went. [JSX accessibility rules](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) |

</div>
</details>

<details class="tool-notes">
<summary>Screen readers</summary>

VoiceOver is built into Apple platforms. NVDA is free and open source on Windows. JAWS is a commercial Windows screen reader. All three are established tools (maturity **Stable**). In WebAIM’s 2026 survey, 55% named JAWS as their primary desktop reader, 33% named NVDA and 6.5% named VoiceOver. These adoption figures describe the survey respondents. Choose reader, browser and device combinations that your audience uses. [VoiceOver](https://www.apple.com/accessibility/vision/) · [NVDA](https://www.nvaccess.org/about-nvda/) · [JAWS](https://vispero.com/jaws-screen-reader-software/) · [WebAIM survey](https://webaim.org/projects/screenreadersurvey11/)

</details>
