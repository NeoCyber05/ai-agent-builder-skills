# Conceptual Contract: Runtime <-> Observability & Evaluation

Defines how runtime telemetry correlates across steps/subagents without leaking PII and exports reproducible snapshots for evaluation.

## OpenTelemetry GenAI Span Hierarchy

Align span names and attributes with OpenTelemetry GenAI Semantic Conventions:

```text
invoke_agent (thread_id, run_id, gen_ai.agent.name, model, total_tokens, cost_usd, outcome)
├── plan (step_seq, plan_summary_opt_in)
├── chat (gen_ai.operation.name=chat, input_tokens, cached_tokens, output_tokens, latency_ms)
├── execute_tool (gen_ai.tool.name, side_effect_class, status, duration_ms, idempotency_key)
└── invoke_agent [child] (subagent_run_id, parent_run_id)
```

## Privacy & Overhead Rules

- **Opt-In Content Capture:** Disable raw prompt/completion message payload attributes (`gen_ai.input.messages`, `gen_ai.output.messages`) by default in production; enable only in scrubbed staging/eval environments or behind PII redaction hooks.
- **Failure Tagging:** Tag failed or capped runs with explicit termination reasons (`max_steps_reached`, `timeout`, `tool_denied`, `loop_detected`, `policy_tripwire`) so production incidents convert directly into regression eval tasks.

## Exportable Eval Artifact Contract

To feed `agent-evaluation` without brittle log scraping, every evaluated run SHOULD be exportable as a canonical record:

```json
{
  "task_id": "string",
  "run_id": "string",
  "input": {},
  "transcript": ["ordered TurnInput / ModelProposal / ToolCall / Observation records"],
  "final_output": {},
  "end_world_state": {"db_rows_or_files_snapshot": "..."},
  "metrics": {"passed": true, "steps": 4, "total_tokens": 3120, "duration_ms": 4200, "cost_usd": 0.014}
}
```

- **Grade Outcome First, Trajectory Second:** Use `end_world_state` + `final_output` to score correctness; use `transcript` + spans to score policy adherence, tool efficiency, and safety.
