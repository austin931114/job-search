# Voter 3: MCP Sampling deprecated in 2026-07-28 (SEP-2577), checked 2026-12-16

Claim checked: "The MCP specification revision 2026-07-28 deprecates the Sampling feature, along with Roots and Logging, under SEP-2577. It deprecates Sampling but does not remove it."

Verdict: not refuted. Every primary source agrees.

- Changelog https://modelcontextprotocol.io/specification/2026-07-28/changelog, section "Deprecated", item 1:
  "Deprecate the Roots, Sampling, and Logging features (SEP-2577). These features remain fully functional during the deprecation window but new implementations should not add support for them."
  The section intro says listed features "remain part of the specification but are scheduled for removal". The GitHub source file (docs/specification/2026-07-28/changelog.mdx) has the same text.
- Deprecated features registry https://modelcontextprotocol.io/specification/2026-07-28/deprecated: Sampling, SEP-2577, deprecated in 2026-07-28, earliest removal "First revision released on or after 2027-07-28". The "Removed" section says no features have been removed under the policy yet.
- Sampling page https://modelcontextprotocol.io/specification/2026-07-28/client/sampling: warning box "The Sampling feature is deprecated as of protocol version 2026-07-28 (SEP-2577)". The page still defines sampling/createMessage, now sent inside InputRequiredResult.inputRequests (Multi Round-Trip Requests, SEP-2322) instead of as a server-initiated request.
- GitHub PR 2577 title "SEP-2577: Deprecate Roots, Sampling, and Logging", merged 2026-05-15, label "final".
- Versioning page https://modelcontextprotocol.io/specification/versioning: "The current protocol version is 2026-07-28."
- Release post https://blog.modelcontextprotocol.io/posts/2026-07-28/ (Jul 28, 2026): final release, not a release candidate; "Roots, Sampling, and Logging are deprecated".
- Draft changelog https://modelcontextprotocol.io/specification/draft/changelog: no removal of Sampling; it restores an optional _meta field on CreateMessageRequestParams, so Sampling is still in the draft.

Notes for the site:
- llm-13 [w.3] and glossary mcp [more] are correct. The glossary line names only Sampling and Roots; Logging was deprecated by the same SEP, so the line is incomplete but not wrong.
- PR 2577 comments (latest 2026-12-15) are user complaints, not a reversal.
