# Input and Output Guardrails

Use when a product needs content policy checks, PII protection, or output screening around model calls. Guardrails reduce risk. They do not authorize actions. Keep authorization in the [tool contract](../contracts/harness-tools.md) and cut exfiltration paths with [trifecta mitigation](break-lethal-trifecta.md).

## Layer the checks

| Stage | Check | Decision owner |
|---|---|---|
| Input | Abuse, jailbreak, or off-topic classifiers. Size and format limits. | Policy code maps classifier scores to allow, ask, block, or escalate. |
| Before the model | Redact or tokenize PII and secrets. Mark retrieved and tool content as untrusted data. | Trusted code keeps the token map. The model sees placeholders. |
| Untrusted content | When raw untrusted text must be processed, give it to a quarantined model without tools and pass its results as typed values. | The privileged agent never reads the raw text. |
| Output | Validate the schema. Scan for secrets, PII, and policy violations. Strip or allowlist links and image URLs. | Policy code chooses to deliver, redact, regenerate within budget, or refuse. |
| Tool boundary | Rehydrate tokenized values only inside the authorized tool call. | Runtime code, after authorization. |

- Decide fail-closed or fail-open per check and record the choice. High-impact outputs fail closed when a check times out.
- Run cheap input checks in parallel with the model call when a block can still cancel the call. Buffer streamed output that output checks must clear before display.
- Keep raw blocked content, token maps, and classifier inputs out of general logs. Record the check, version, decision, and reason code.

## Verify

Use a labeled set of benign and adversarial cases. Report block and false-positive rates on representative benign traffic. Test that tokenized PII never reaches the model or logs, that a markdown image beacon is stripped, that a classifier timeout follows the declared mode, and that a blocked output does not reach the stream.

## References

- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [Design patterns for securing LLM agents against prompt injections](https://arxiv.org/abs/2506.08837)
- [The Dual LLM pattern](https://simonwillison.net/2023/Apr/25/dual-llm-pattern/)
- [OpenAI Agents SDK guardrails](https://openai.github.io/openai-agents-python/guardrails/)
