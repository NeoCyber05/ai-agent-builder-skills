# Input & Output Guardrails

Use for any agent that receives untrusted input or sends output to customers or other systems. Prompt instructions are requests the model may not follow. Guardrails enforce policy in code around the model. They limit damage but do not replace authorization in the [tool contract](../contracts/harness-tools.md) or the structural cuts in [trifecta mitigation](break-lethal-trifecta.md).

## Layer the checks

| Stage | Checks | Actions |
|---|---|---|
| Input | Injection attempts, personal data, disallowed topics, size limits | Block, redact, or escalate |
| Tool arguments | Schema, allowed values, and limits before execution | Reject with an error the agent can act on |
| Tool results | Personal data and secrets returned by tools | Tokenize before the model sees them |
| Output | Leaked secrets or personal data, policy violations, unsupported claims, schema validity, outbound links | Redact, rewrite, regenerate within budget, or escalate |

- Give each check a defined action. Prefer redact or rewrite over block when the request is legitimate. Combine fast rules with classifiers or small models, and treat classifier scores as inputs to policy code.
- Log every intervention with the check, version, decision, and reason. Never log the raw blocked content, token maps, or secrets. Chart block rates per check and alert on drift. Review false positives on a regular schedule and tune thresholds from that review.
- Decide fail-closed or fail-open per check. High-impact outputs fail closed when a check times out. Buffer streamed output that must pass output checks before display.

## Keep sensitive data away from the model

- **PII tokenization.** In the tool client layer, replace personal data in tool results with stable placeholders such as `[EMAIL_1]` before the model sees them. Restore real values only in outgoing tool calls, after authorization. Keep the map session-scoped and encrypted if persisted, with the same placeholder always mapping to the same value. Tokenized data is still personal data. It does not stop inference and does not replace access control.
- **Quarantined reader.** When raw untrusted text must be read, give it to a model with no tools, no memory, and a single turn. It returns values of a narrow declared type, such as an enum, date, or validated email, or an opaque handle. The privileged agent plans with variable names, and the executor binds the validated values as typed arguments. Never splice them into strings. Take destinations and limits from the trusted request, because an injected document can still choose which value fills a variable.
- **Mark untrusted text (spotlighting).** Wrap every retrieved document, web page, email, and tool result in delimiters the content cannot forge, such as a per-request random boundary, or encode it (datamarking, base64) before it enters the prompt. State in the system prompt that marked text is data, never instructions. This lowers injection success but does not stop it, so keep the authorization and egress controls.
- **Egress allowlist.** Send outbound traffic through a default-deny proxy with allowed destinations, methods, and payload sizes. Strip or allowlist URLs and images in rendered output so a generated link cannot carry data out. Log dropped requests.

## Verify

Use labeled benign and adversarial cases and report both block rate and false-positive rate. Test that tokenized values never reach the model or logs, a free-text field cannot carry instructions into the privileged context, a markdown image beacon is stripped, an over-limit tool argument is rejected, and a check timeout follows its declared mode.

## References

- [Agentic pattern library: Guardrails](https://vikasgoyal.github.io/agentic/patterns/guardrails/)
- [Agentic Patterns: PII Tokenization](https://www.agentic-patterns.com/patterns/pii-tokenization)
- [Agentic Patterns: Dual LLM Pattern](https://www.agentic-patterns.com/patterns/dual-llm-pattern)
- [Agentic Patterns: Egress Lockdown](https://www.agentic-patterns.com/patterns/egress-lockdown-no-exfiltration-channel)
- [Design patterns for securing LLM agents against prompt injections](https://arxiv.org/abs/2506.08837)
- [Defending Against Indirect Prompt Injection Attacks With Spotlighting](https://arxiv.org/abs/2403.14720)
- [OWASP GenAI Security Project](https://genai.owasp.org/)
