# Delegated Agent Identity

Use when an agent acts in other systems for a signed-in user. Two common shortcuts fail. A shared service account carries more privilege than the user and leaves logs that cannot say whom an action served. Forwarding the user's own token gives every tool server a broadly valid credential it can replay.

## Act on behalf, not as

- **Register the agent.** Give each agent its own identity, registered like an application, with the maximum scopes it may ever request.
- **Exchange per call.** Just before each tool call, trusted runtime code exchanges the user's token plus the agent's token for a short-lived token with one audience and only the scope that call needs. OAuth 2.0 Token Exchange (RFC 8693) carries the user as `sub` and the agent as `act`, and a further hop nests another `act`.
- **Authorize on both identities.** The receiving API checks what the user may do and which agent is acting, and logs both. Never forward the user's original token to a third-party tool server.
- **Consent and revocation.** Users grant scopes through a consent step, see their grants, and can revoke them. Sensitive scopes, such as sending email or moving money, require step-up approval per use instead of a standing grant. Review granted scopes periodically to catch creep.
- **Durable runs.** Perform the exchange inside each retryable step. Never store a long-lived or master token in checkpoints, logs, or model-visible state.

Where a target system cannot accept delegated tokens, put a gateway in front that maps the delegated identity to the system's access model and keeps both identities in its audit log.

## Verify

Test that a call outside the granted scope fails, an expired token is not reused, the user's token never reaches a tool server, a revoked grant stops the next call, and downstream logs show both the user and the agent for one action.

## References

- [Agentic pattern library: Delegated Agent Identity](https://vikasgoyal.github.io/agentic/patterns/delegated-identity/)
- [Agentic Patterns: Delegated User Authorization (OAuth Token Exchange)](https://www.agentic-patterns.com/patterns/delegated-user-auth-token-exchange)
- [RFC 8693: OAuth 2.0 Token Exchange](https://datatracker.ietf.org/doc/html/rfc8693)
- [MCP security best practices](https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices)
