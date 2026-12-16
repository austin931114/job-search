# Verifier 3: MCP sampling deprecation (claim 7)

Checked 2026-12-16 against https://modelcontextprotocol.io/specification/2026-07-28/changelog

- Deprecated section: "Features listed here remain part of the specification but are scheduled for removal under the feature lifecycle and deprecation policy."
- Item 1: "Deprecate the Roots, Sampling, and Logging features (SEP-2577). These features remain fully functional during the deprecation window"
- Governance item 1: policy defines "a minimum twelve-month deprecation window" (SEP-2596).
- Nuance: major change 7 replaces server-initiated requests such as sampling/createMessage with the Multi Round-Trip Requests pattern (InputRequiredResult), so sampling still works but is carried differently.

Verdict: claim supported (not refuted).
