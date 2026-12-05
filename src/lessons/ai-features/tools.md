<details>
<summary>Choose tools for the assistant</summary>

For the museum desk, start with a catalogue query, a model client and a small evaluation set. Add a tool when it solves a problem you can name.

<div class="rv-table" style="--c2:'When it helps';--c3:'Trade-off'">

| Tool | When it helps | Trade-off |
|---|---|---|
| Vercel AI SDK <span class="rv-label">Adoption Growing · Maturity Stable (core)</span> | Try several providers through one API. | Check provider-specific options when comparing results. [AI SDK](https://ai-sdk.dev/docs/introduction) |
| Anthropic SDK · OpenAI SDK <span class="rv-label">Adoption Uncertain · Maturity Stable (core clients)</span> | Use one provider’s request types, streaming and errors directly. | Switching providers takes more application code. [Anthropic SDKs](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) · [OpenAI SDKs](https://developers.openai.com/api/docs/libraries) |
| Structured outputs <span class="rv-label">Adoption Uncertain · Maturity Stable (supported models)</span> | Require fields for the answer, evidence and missing information. | Handle refusals and incomplete responses separately. A valid shape can contain a false claim. [Schema support](https://developers.openai.com/api/docs/guides/structured-outputs) |
| Claude Agent SDK · OpenAI Agents SDK <span class="rv-label">Adoption Uncertain · Maturity varies by SDK and interface</span> | Let a model choose tools over several steps. Claude provides a tool loop and permission controls. OpenAI adds handoffs and tracing. | A known lookup needs one function. Pin the SDK when relying on evolving interfaces. [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) · [OpenAI Agents SDK](https://openai.github.io/openai-agents-js/) · [TypeScript release policy](https://openai.github.io/openai-agents-js/guides/release/) |
| LangGraph · Mastra <span class="rv-label">Adoption Uncertain · Maturity Stable (core workflows)</span> | LangGraph can resume a paused workflow. Mastra combines workflows and agents in TypeScript. | A short request can use ordinary application code. [LangGraph](https://www.langchain.com/blog/langchain-langgraph-1dot0) · [Mastra](https://mastra.ai/blog/announcing-mastra-1) |
| LlamaIndex <span class="rv-label">Adoption Uncertain · Maturity varies by integration</span> | Load documents, index passages and retrieve evidence for a question. | For a known specimen ID, query the catalogue directly. [LlamaIndex](https://developers.llamaindex.ai/python/framework/) |
| pgvector · Pinecone <span class="rv-label">Adoption Uncertain · Maturity Stable (vector search)</span> | pgvector keeps embeddings in Postgres. Pinecone provides managed vector search with metadata filters. | Either choice needs server-enforced access rules. Exact IDs need no embedding search. [pgvector](https://github.com/pgvector/pgvector) · [Pinecone filters](https://docs.pinecone.io/guides/search/filter-by-metadata) |
| Model Context Protocol (MCP) <span class="rv-label">Adoption Growing · Maturity Stable (released core)</span> | Expose a shared tool interface to several clients. | One assistant can call a local function. Each tool server still checks access. [MCP](https://modelcontextprotocol.io/docs/getting-started/intro) · [Core and beta extensions](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/) |
| Langfuse · Braintrust · LangSmith · promptfoo <span class="rv-label">Adoption Uncertain · Maturity Stable (core evaluation tools)</span> | Langfuse offers self-hosted tracing. Braintrust compares experiments. LangSmith links a reply to its steps. promptfoo runs test cases in CI. | Start with fixtures if you only need pass/fail checks. Limit what private text enters traces. [Langfuse](https://langfuse.com/docs) · [Braintrust](https://docs.braintrust.dev/) · [LangSmith](https://docs.langchain.com/langsmith/observability) · [promptfoo](https://www.promptfoo.dev/docs/intro/) |
| AI SDK UI · assistant-ui · CopilotKit <span class="rv-label">Adoption Uncertain · Maturity varies by integration</span> | Use AI SDK UI for streaming hooks, assistant-ui for React chat components or CopilotKit for an assistant embedded in an app. | A lookup may need only a result and a source link. [AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/overview) · [assistant-ui](https://www.assistant-ui.com/docs) · [CopilotKit](https://docs.copilotkit.ai/) |

</div>

Adoption describes the tool, not its model provider. Downloads indicate growing use for AI SDK and MCP. The 2026 survey gives a snapshot for several other tools. Their trend is uncertain. Maturity applies to the named capability. [Vercel’s usage report](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) · [MCP adoption](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/) · [Stack Overflow survey](https://survey.stackoverflow.co/2026/ai/data)

</details>
