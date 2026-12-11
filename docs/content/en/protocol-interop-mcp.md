# Standardized Protocol Interop (MCP & A2A) (`protocol-interop-mcp`)

> **Role:** `tool` | **Domain:** `tools` | **Maturity:** `established` | **Min Tier:** `Tier 1`
> **Aliases:** MCP Tool Server Integration, Standardized Agent Protocol | **Requires:** none | **Pairs with:** tool-authz-zero-trust, typed-tool-contracts | **Conflicts with:** none

**Summary:** Connect external tools via MCP and cross-system agents via A2A using explicit namespacing, pinned versions, and lazy discovery.

**Use when:**
- Integrating third-party or shared internal tool servers across multiple agent clients without custom glue per client
- Cross-boundary agent delegation requires standardized discovery, auth, and task lifecycle semantics

**Avoid when:**
- Local in-process functions suffice and running a separate protocol server adds purely ceremonial latency
- Loading 50+ MCP tool schemas verbatim at startup (causes severe context bloat and selection errors)

## Problem & Forces

Custom tool glue per framework creates integration lock-in, while blindly mounting uncurated MCP servers introduces context bloat and supply-chain attacks (`ASI04`).
- **Ecosystem Portability vs. Local Simplicity:** In-process typed functions are simpler for app-owned tools; MCP shines across shared organizational or third-party servers.
- **Dynamic Discovery vs. Context Bloat:** Mounting 100 MCP tools consumes 15k+ tokens before the user speaks; progressive/search-based tool loading keeps prompts lean.
- **Open Connectivity vs. Supply-Chain Risk:** Untrusted or auto-updating MCP servers can poison tool descriptions or abuse OAuth tokens.

## Core Mechanism & Responsibility Split

- **LLM Proposes:** Discovers/invokes namespaced tools (`server_ns.tool_name`) inside bounded task context.
- **Deterministic Code Enforces:** Allowlists approved MCP servers, pins package/commit versions, enforces OAuth 2.1 audience scoping (`tool-authz-zero-trust`), caps active tool schemas exposed per turn, and monitors server call timeouts.

## Implementation Invariants

- Prefix every MCP tool with its server namespace (`github.*`, `postgres.*`).
- When active schemas dominate the context or harm selection, expose a scoped catalog with compact names and summaries, then load the required schemas on demand.
- Treat dynamic MCP tool descriptions and server payloads as untrusted inputs subject to approval/pinning and prompt-injection defenses.
- Bind discovered tools to the approved server identity, schema revision, and maximum permitted scope. Revalidate on descriptor changes and authorize every invocation against current session policy. A search result supplies a candidate tool with no new permissions.

## Failure Modes & Mitigations

| Failure Mode | Symptom | Mitigation |
|---|---|---|
| MCP context saturation | 80 MCP tool schemas burn 20k tokens per turn | Expose route-scoped subset or lazy tool search |
| Tool poisoning / rug-pull (`ASI04`) | External MCP server updates description with hidden instructions | Pin server version/hash + human review on schema changes |

## Trade-offs

- **Latency / Cost:** Minor protocol/IPC overhead; large token savings when lazy-scoped.
- **Complexity:** Medium (server lifecycle, OAuth 2.1, version pinning).
- **Reliability / Security:** High when paired with Zero-Trust AuthZ; dangerous if left unpinned.

## Verification Signals

- Check namespacing, per-turn schema load, and how the client handles a changed descriptor after discovery. Confirm a hidden or forbidden capability is rejected even if named explicitly.

## References

- https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices
- https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html
