# Structured Final Responses

Choose a response schema for the final data the application consumes. Choose tool calling when the model needs to request an operation. Keep those contracts separate.

- Use the provider's schema-constrained response feature when the installed model supports the required schema. A JSON-only mode provides syntax and still needs structural validation. Use a simple object schema or a supported tagged union. Keep a single schema source where the SDK lets types and validation share it.
- Model missing evidence explicitly. For example, a support extractor can return `status: "found" | "needs_input"`, `order_id: string | null`, and `evidence_ids: string[]`. Validate case-specific rules in code. For `found`, verify the returned order and evidence against the current case and authorized account. For `needs_input`, return an empty evidence list and identify the missing input when the client supports a follow-up.
- Check provider completion status first. Route refusal, cancellation, timeout, and truncation through their own outcomes. Parse complete output, validate shape, then verify rules involving permissions, source records, numeric bounds, or evidence IDs. Reject inconsistent data before it reaches a consumer.
- If an ordinary structural or semantic validation failure is recoverable, consider a bounded correction using the original evidence and a compact diagnostic. Keep the repair within the run budget. Record the failure separately. Do not turn a refusal or safety termination into a formatting retry.
- Test provider support, a complete valid result, a valid-looking result with false evidence, and a missing or interrupted result. Preserve consumer compatibility when a schema is already in use.

## References

- [OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Claude structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
