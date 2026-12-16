# Voter 1: MCP Sampling deprecated in 2026-07-28 under SEP-2577 (item 7), checked 2026-12-16

Claim checked: "The MCP specification revision 2026-07-28 deprecates the Sampling feature, along with
Roots and Logging, under SEP-2577. It deprecates Sampling but does not remove it."

Verdict: not refuted. Correct and current as of 2026-12-16.

## Primary sources (all fetched 2026-12-16)

- Changelog, raw markdown https://modelcontextprotocol.io/specification/2026-07-28/changelog.md
  - Deprecated section intro: "Features listed here remain part of the specification but are scheduled
    for removal under the feature lifecycle and deprecation policy."
  - Item 1: "Deprecate the Roots, Sampling, and Logging features (SEP-2577). These features remain fully
    functional during the deprecation window but new implementations should not add support for them."
- Deprecated features registry https://modelcontextprotocol.io/specification/2026-07-28/deprecated.md
  - Sampling row: SEP-2577, deprecated in 2026-07-28, migration "Integrate directly with LLM provider APIs",
    earliest removal "First revision released on or after 2027-07-28".
  - "No features have been removed under this policy yet."
- Sampling page https://modelcontextprotocol.io/specification/2026-07-28/client/sampling
  - Banner: Sampling "is deprecated as of protocol version 2026-07-28 (SEP-2577)" and "remains in the
    specification for at least twelve months after this revision's release before it becomes eligible
    for removal."
  - The page still documents sampling/createMessage in full (now carried inside InputRequiredResult.inputRequests).
- Versioning page https://modelcontextprotocol.io/specification/versioning: "The current protocol version is 2026-07-28."
- GitHub PR #2577 (gh api): title "SEP-2577: Deprecate Roots, Sampling, and Logging", MERGED 2026-05-15,
  labels SEP and final.
- SEP file seps/2577-deprecate-roots-sampling-and-logging.md: "Status: Final"; "During the deprecation
  period, wire-level behavior is unchanged. No types are removed".
- GitHub releases: "2026-07-28" published 2026-07-28, prerelease false; no later release.
- Release post https://blog.modelcontextprotocol.io/posts/2026-07-28/: Roots, Sampling and Logging are
  deprecated; they still work and will keep working for at least twelve months.
- Draft changelog https://modelcontextprotocol.io/specification/draft/changelog: nothing removes Sampling;
  it even restores the optional _meta field on CreateMessageRequestParams.

## Nuances (do not overturn the claim)

- The same revision replaced server-initiated requests (roots/list, sampling/createMessage,
  elicitation/create) with Multi Round-Trip Requests (SEP-2322). Sampling still exists; only its delivery
  changed. So "does not remove it" holds for Sampling.
- The same revision did remove logging/setLevel and notifications/roots/list_changed (SEP-2575). So parts
  of Logging and Roots were removed even though those features as a whole are only deprecated. The site
  line about Sampling is unaffected.
- Web search budget was used up, so no independent secondary search was run; the primary sources above
  agree with each other.
