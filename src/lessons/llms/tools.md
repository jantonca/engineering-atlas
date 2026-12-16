<details>
<summary>Model families and when to use them</summary>

Hosted APIs let you try a model without running its hardware. Open weights let you run a specific release yourself, subject to its licence. Compare quality, latency and total cost on your own cases.

<div class="rv-table" style="--c2:'What to try';--c3:'What to check'">

| Family | What to try | What to check |
|---|---|---|
| GPT <span class="rv-label">Adoption Standard · Maturity Stable (production releases)</span> | Start with a small hosted model for short answers grounded in a notice. Try a reasoning model for timetable exceptions. | Check input support, output limits and price for the exact model. [OpenAI catalogue](https://developers.openai.com/api/docs/models) |
| Claude <span class="rv-label">Adoption Standard · Maturity Stable (production releases)</span> | Compare Haiku for quick extraction with a more capable Claude model on difficult documents. | Measure whether extra reasoning improves the passenger’s answer enough to justify the wait. [Claude models](https://platform.claude.com/docs/en/models/overview) |
| Gemini <span class="rv-label">Adoption Standard · Maturity Stable (production releases)</span> | Try a multimodal model when evidence arrives as text, images or audio. | Check supported formats and test a blurred sign. A text-only call is enough for a digital notice. [Gemini models](https://ai.google.dev/gemini-api/docs/models) |
| Qwen and DeepSeek <span class="rv-label">Adoption Growing · Maturity Stable (named releases)</span> | Qwen3-8B is a smaller open-weight option. DeepSeek-R1 is a reasoning model. | Benchmark the actual weights on available hardware. R1’s full model and its smaller distilled variants have different requirements. [Qwen model card](https://huggingface.co/Qwen/Qwen3-8B) · [DeepSeek model card](https://huggingface.co/deepseek-ai/DeepSeek-R1) |
| Llama and Mistral <span class="rv-label">Adoption Uncertain (trend) · Maturity Stable (named releases)</span> | Llama 3.3 70B Instruct takes text. Mistral Small 3.1 also takes images. | Check the licence, memory use and serving costs. For low traffic, compare a hosted API with the cost of an idle GPU. [Llama model card](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) · [Mistral model card](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503) |

</div>

Adoption refers to vendors used by respondents to the 2026 Stack Overflow Developer Survey. More than half reported using each of OpenAI, Anthropic and Google AI. The survey reports growth for Qwen and DeepSeek. It gives limited evidence of a trend for Llama or Mistral. Maturity refers to released models. Preview endpoints may change. [Stack Exchange survey data](https://survey.stackoverflow.co/2026/technology/data/llm) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)

</details>
