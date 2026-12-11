# Conceptual Contract: Harness <-> Tools & MCP

Defines how tools and MCP servers expose deterministic capabilities to the harness without widening security blast radius or bloating context.

## Tool Registration Schema

Every registered tool or MCP capability MUST declare:
- `name` + `namespace` (e.g., `github.create_issue`, `pg_orders.lookup_order` to prevent collisions across MCP servers)
- `parameters_schema`: strict JSON Schema (`additionalProperties: false`, tight enums/patterns/bounds)
- `side_effect_class`: `read_only | write_reversible | irreversible_external`
- `idempotency_required`: `true` for all `write_*` and `irreversible_*` tools
- `timeout_ms`: explicit per-tool execution deadline
- `auth_scope`: required runtime credential / RBAC permission

## Security & Dependency Injection Boundary

1. **Inject Authority from Runtime Context, Never from LLM Arguments:** `tenant_id`, `user_id`, `auth_token`, `db_pool`, and `policy_limits` (such as refund caps) MUST be injected by the harness runtime (`RunContext` / DI), NEVER supplied as LLM-editable JSON parameters.
2. **Server-Side Parameter Enforcement:** Re-validate path confinement, SQL parameterization, URL allowlists (SSRF prevention), and numeric thresholds inside the tool implementation before execution.
3. **Zero Token Passthrough:** Downstream tools/MCP servers MUST validate tokens minted for their own audience (`OAuth 2.1`); never blindly forward upstream user tokens across trust boundaries.
4. **MCP Description Hygiene:** Pin approved MCP server versions/manifests and strip or quarantine unexpected instruction-like text inside dynamic tool descriptions or outputs (`Tool Poisoning` defense).

## Token-Efficient Return Contract

- Support `response_format: concise | detailed` where helpful.
- Return human-meaningful identifiers alongside internal IDs when the LLM must reason over them.
- Enforce deterministic truncation + pagination cursors (`has_more`, `next_cursor`) so a single tool response cannot exhaust the context window.
