# Notes for drafts/proxy.json (Proxy and SDK debugging on web and mobile)

Written 2026-12-23. Every page below was opened and read on 2026-12-23.

## Status

- `node validate.js drafts/proxy.json` printed `OK: 6 questions, 8 terms, 2 exercises, quick review 695 words, deep dive 1924 words.` at the first full build.
- The lead then merged that build into the site (subject `proxy-debug` in `site/data/subjects.js`; text in `site/data/guide/gaps-infra.js`, ids renamed `ginf-proxy-NN`). Since the merge, the validator reports one problem only: `subject id proxy-debug exists`. That is the merge itself. A copy with the subject id changed passes: `OK: 6 questions, 8 terms, 2 exercises, quick review 698 words, deep dive 1952 words.`

## Changed in drafts/proxy.json after the merge (please carry these over)

Accuracy fixes found on a second check against the pages read. Old text first, then the new text.

1. Points, Android: "so you need a debug build that trusts user ones" is now "so you need a build, usually a debug build, that trusts user ones". A release build can also trust user certificates in its config.
2. Steps, Android step: now "Apps that target Android 7.0 or later trust only system certificates unless their network security config adds `user` ones; the usual way is a debug build with `debug-overrides`."
3. Part "Why Android needs a debug build, and what pinning does": "so the extra trust can't reach real users" is now "so the extra trust stays out of store builds".
4. Part "Chrome DevTools beyond the Network panel", Local overrides row: Chrome's page puts the purple dot "next to the Response tab" in Network. Now "a purple dot next to the Response tab in Network marks it".
5. Part "Payment iframes and hosted fields": "The two sides talk with `postMessage`" is now "Windows on different origins talk with `postMessage`". No page read says which messages Spreedly's iFrame sends.
6. Part "Debugging a Spreedly card form": "Fields that never appear usually mean a blocked frame" is now "If the fields never appear, check the Console for a blocked frame". The Enhanced Security line now says "a valid nonce, timestamp, certificate token and signature; your server generates the signature". The deprecation line now adds "the Secure iFrame remains supported" (Spreedly's iFrame payment form page).
7. Part "Content Security Policy and frames" and the `csp` term's short text: a CSP is "a set of rules, usually sent as a response header", because it can also come in a `meta` tag.
8. Part "Other debugging proxies", Proxyman row: "Runs on" is now "Supports macOS, iOS, Android, Windows and Linux", as Proxyman's site words it.
9. `deep.why` and `tiers.analyst.why`: the Testlio card marks the hiring manager interview topics as inferred, so the text now says the card "infers" that interview tests it.
10. Question gi-proxy-01, reason for option C: now "SSL proxying works on iOS once the root is trusted. Turning it off stops the warnings only because Charles no longer reads the traffic."
11. Term `iframe`, `more`: now says both sides have very limited access to each other, and that ads and payment fields "often" run in cross-origin iframes.
12. `subject.why` names the two neighbor subjects by their full titles; `cards` text for OpenX, Spreedly and Confiant now matches each card's "Missing from the site" list.

## Sources opened (all read 2026-12-23)

Charles (charlesproxy.com)
- documentation/proxying/ssl-proxying/ : man in the middle; certificates signed by the Charles root; you list the hosts; with SSL proxying off, SSL traffic is forwarded directly.
- documentation/using-charles/ssl-certificates/ : root unique to each installation; iOS `chls.pro/ssl` and Certificate Trust Settings; iOS Simulator menu item; Android "As of Android N" config and the XML used in the draft; Firefox and Java.
- documentation/faqs/using-charles-from-an-iphone/ : Wi-Fi proxy Manual, port "usually 8888", the allow prompt.
- documentation/proxying/breakpoints/ : edit requests and responses; Execute, Abort, Cancel.
- documentation/tools/map-local/ , documentation/tools/rewrite/ , documentation/proxying/throttling/ ("any arbitrary bytes per second", "any arbitrary number of milliseconds").
- documentation/version-history/ : 5.2.4 on 19 December 2026; 5.2.3 (13 November 2026) added transaction warnings and a 502 explaining a failed handshake.

Apple, Android, Chrome, MDN
- https://support.apple.com/en-us/102390 : full trust for manually installed certificate profiles.
- https://developer.android.com/privacy-and-security/security-config : default trust by API level, `debug-overrides` only when debuggable, stores refuse debuggable apps, pinning skipped for debug anchors, pins, cleartext.
- https://developer.chrome.com/docs/devtools/console/reference (context drop-down, default `top`), /dom (editing, `$0`), /javascript/breakpoints (DOM change, XHR/fetch, event listener), /overrides (content and headers, purple dot next to the Response tab, no source-mapped files), /network/reference (Group by frame, Initiator, Request conditions, formerly request blocking).
- MDN: Window/postMessage (exact target origin, check origin), CSP frame-src (fallback to child-src, then default-src), CSP frame-ancestors (header only, `'none'` like `X-Frame-Options: deny`), Same-origin policy (scheme, host and port; limited access between frames; use postMessage).

PCI SSC
- https://www.pcisecuritystandards.org/faqs/1438/ (September 2016) and the FAQ article on how the payment page is determined for SAQ A merchants using an iframe.
- The FAQ on merchants whose payment page elements all come from a compliant provider ("no single element of a payment page can originate from the merchant's website").
- The PCI SSC blog post of 28 February 2025 on the new SAQ A eligibility criterion (scripts). Not used: the `payments` quiz already covers it (pay-09). Its author is staff and is not named.

Spreedly (developer.spreedly.com)
- docs/iframe-payment-form (number and CVV only, ready event, CSP `https://*.spreedly.com/`, deprecation dates, Secure iFrame still supported, Checkout SDK recommended), docs/iframe-events (events, error keys, deprecation callout), docs/iframe-api-lifecycle (`Spreedly.init` example with `numberEl`, `cvvEl`, nonce, timestamp, certificate token, signature), docs/iframe-tokenization (`tokenizeCreditCard`, `validate`), docs/securing-iframe (Enhanced Security), docs/upgrading-your-checkout-experience (page updated 2026-11-06: Checkout SDKs, Hosted Fields and Express, `tokenGenerated`, SRI, new domains), docs/transcript-transactions (updated 2026-06-12), docs/troubleshooting, docs/debugging, docs/syncing-your-gateway-transaction (states, example fields), reference/response-codes (401, 402, 404, 408 to `gateway_processing_result_unknown`, 422, 429, 503), docs/normalized-values (updated 2026-11-05: `failure_reason`, `network_advice_code`), docs/gateway-error-code-mapping (updated 2026-11-23).

Other proxies
- https://proxyman.com/ , https://www.telerik.com/fiddler , https://mitmproxy.org/ , https://docs.mitmproxy.org/stable/concepts/certificates/

Repository files read: `AGENTS.md`; postings 048 (OpenX), 056 (Spreedly), 073 (Confiant), 166 (Testlio) in `career-data/jds/`; the four cards named in `cards`; site subjects `browser`, `mobile`, `payments`, `signin`, `tls` and the term list.

## What the site already had

- `browser`: the Network panel, HAR files, CORS and console errors. `mobile`: a phone through a proxy with a test build, and a pinning case. `tls`: chains and roots. Corporate TLS inspection proxies (web-20).
- Terms: `certificate`, `certificate-authority`, `cert-pinning`, `origin-web` ("same origin"), `cors`, `devtools`, `har`, `url-rewrite` ("rewrite rule"), `throttling` ("throttle"), `proxy`, `client-key`, `xss`.
- Payments: `sol-ch-auth` explains a provider's card field frame and SAQ A against SAQ D; pay-09 covers PCI DSS 6.4.3 and 11.6.1.
- Charles appeared only as "a Charles session for an app" in ad tech text. Nothing on iframes, postMessage, CSP directives, hosted fields or transcripts (CSP only named in `xss` and sec-09).

## What this draft adds

Charles setup for iPhone and Android with full trust and SSL proxying for chosen hosts; breakpoints, Rewrite, Map Local and throttling; why Android needs a debug build and what pinning does; DevTools beyond the Network panel; payment iframes, postMessage and SAQ A as PCI SSC words it; debugging Spreedly's iFrame; CSP for frames; reading a gateway transcript to tell a decline from a setup error; one line each on Proxyman, Fiddler Everywhere and mitmproxy. 6 questions, 8 terms, 2 exercises. Subject `proxy-debug` in group `web` (the id `proxy` is a term already).

## Left out, and not confirmed

- Connected TV proxying (Roku, Apple TV, Chromecast, Fire TV): no primary page on it was read.
- Charles 5 menu paths: the pages read give only "Proxy Settings, SSL tab", so the steps name the list, not the menu.
- Chrome's exact Console text for a CSP violation: not on a page read, so the exercise describes it instead.
- Status code rules in Charles Rewrite: not listed on the Rewrite page.
- `Spreedly.on("errors", ...)` style code: the pages read show only `otherIFrame.on("ready", ...)`, so the draft names events, not handler code. How the iFrame talks to the page (postMessage or not) is not documented.
- Spreedly's full list of transaction states: only `succeeded`, `failed`, `gateway_setup_failed`, `pending` and `gateway_processing_result_unknown` are named on the pages read.
- The mobile Checkout SDKs beyond their names; how Chrome on Android treats user certificates for websites.
- `changesToExisting` is empty: nothing on the site was found wrong.
