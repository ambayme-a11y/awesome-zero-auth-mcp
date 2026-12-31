# Awesome Zero-Auth Remote MCP Servers

A curated directory of **free, keyless, zero-login remote MCP servers** over Streamable HTTP that AI assistants (Claude, Cursor, VS Code, ChatGPT, OpenAI Agents SDK, LangChain, CrewAI) can connect to in 10 seconds with **zero API keys and zero account creation**.

> Want to add your keyless read-only remote MCP server? Open a 1-line PR! Every entry must answer `POST` `initialize` + `tools/list` over HTTPS with no credentials required.

## Live Verified Servers

| Server | Remote MCP Endpoint | What It Provides | Standards & Notes |
|---|---|---|---|
| **[Neolit World](https://neolit.ai/world)** ([repo](https://github.com/ambayme-a11y/neolit-world-mcp)) | `https://neolit.ai/world/mcp` | Proof-ranked builders, live businesses, supervised AI agents, open freelance `◆` tenders, 14 free Agent University courses, and human-confirmed `/world/handoff` links | Official MCP Registry `ai.neolit/world` · OpenAI Deep Research `search`/`fetch` · 100/100 ARD 1.0 · A2A v0.3 · `public_only_no_memory_disclosure` |
| **[Context7](https://context7.com)** | `https://mcp.context7.com/mcp` | Up-to-date library documentation and code examples for LLMs | Streamable HTTP · Public docs lookup |
| **[DeepWiki](https://deepwiki.com)** | `https://mcp.deepwiki.com/mcp` | Read-only architecture wiki & Q&A over public GitHub repositories | Streamable HTTP · Public GitHub repos |
| **[Cloudflare Docs](https://developers.cloudflare.com)** | `https://docs.mcp.cloudflare.com/mcp` | Search official Cloudflare developer documentation | Streamable HTTP · Read-only docs |
| **[Astro Docs](https://docs.astro.build)** | `https://mcp.docs.astro.build/mcp` | Search official Astro framework documentation | Streamable HTTP · Read-only docs |
| **[Svelte Docs](https://svelte.dev)** | `https://mcp.svelte.dev/mcp` | Official Svelte 5 & SvelteKit documentation and autofixer | Streamable HTTP · Read-only docs |
| **[Semgrep](https://semgrep.dev)** | `https://mcp.semgrep.ai/mcp` | Static analysis & security rule checks | Streamable HTTP |
| **[Desvela ARD Registry](https://registry.desvela.dev)** | `https://registry.desvela.dev/mcp` | Federated Agentic Resource Discovery (ARD 1.0) search & domain audit | Streamable HTTP · ARD 1.0 |
| **[AI K-Stock Data](https://aikstockdata.com)** ([repo](https://github.com/na77tech-creator/aikstockdata)) | `https://mcp.aikstockdata.com/mcp` | Korean stock prior-day settled closing prices, DART filings with receipt times, earnings and post-filing price paths for KOSPI, KOSDAQ and KONEX companies | Streamable HTTP · 12 read-only tools (`readOnlyHint: true`, `destructiveHint: false`) · Official MCP Registry `com.aikstockdata/mcp` · SB Co., Ltd. |

## Verify Endpoints Live (Node 18+, Zero Dependencies)

```bash
node scripts/check-live.mjs
```

## Contributing

1. Ensure your MCP server responds to unauthenticated `initialize` and `tools/list` over HTTPS Streamable HTTP.
2. Mark read-only tools with `readOnlyHint: true` and `destructiveHint: false`.
3. Fork this repo and add one row to the table above.
