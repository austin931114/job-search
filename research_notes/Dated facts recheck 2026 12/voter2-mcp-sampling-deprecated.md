# Voter 2: MCP Sampling deprecated in 2026-07-28, not removed (checked 2026-12-16)

Claim: revision 2026-07-28 deprecates Sampling, with Roots and Logging, under SEP-2577, and does not remove it.
Verdict: not refuted. Every source below is primary.

- Changelog https://modelcontextprotocol.io/specification/2026-07-28/changelog, Deprecated item 1:
  "Deprecate the Roots, Sampling, and Logging features (SEP-2577). These features remain fully functional
  during the deprecation window but new implementations should not add support for them."
  The section intro says deprecated features "remain part of the specification but are scheduled for removal".
- Registry https://modelcontextprotocol.io/specification/2026-07-28/deprecated: Sampling row, SEP-2577,
  deprecated in 2026-07-28, earliest removal "First revision released on or after 2027-07-28".
  The Removed section says "No features have been removed under this policy yet."
- Sampling page https://modelcontextprotocol.io/specification/2026-07-28/client/sampling opens with a warning
  that Sampling "is deprecated as of protocol version 2026-07-28", then still specifies the whole feature.
- Versioning page https://modelcontextprotocol.io/specification/versioning: "The current protocol version is 2026-07-28."
  So no newer revision exists that could have removed it.
- SEP-2577 PR https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577: titled
  "SEP-2577: Deprecate Roots, Sampling, and Logging", merged 2026-05-15, label "final".
  The PR says it makes no wire-level change.
- Release post https://blog.modelcontextprotocol.io/posts/2026-07-28/ (2026-07-28): the deprecated features
  "still work, and they'll keep working for at least twelve months."

Caveats that qualify the claim but do not contradict it:
- In the same revision, SEP-2322 (Multi Round-Trip Requests) changed how sampling is delivered. A server no
  longer sends `sampling/createMessage` as its own request. It returns an `InputRequiredResult` that carries the
  request, and the client answers by retrying the original call. Sampling code written for 2025-11-25 must change.
- The same revision (SEP-2575) removed `logging/setLevel` and `notifications/roots/list_changed` outright.
  So parts of Logging and Roots were removed, although the features as a whole are only deprecated.
- Site sentence G mcp says only "Sampling and roots"; Logging is deprecated too.
- The search budget ran out, so no extra secondary search was done. The primary sources above settle the claim.
