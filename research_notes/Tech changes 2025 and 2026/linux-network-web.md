# Linux, networking and web: what changed from January 2025 to December 2026, and what the study site says

Checked on 2026-12-23. Every fact has a link. "(search result)" after a link means I saw that page only through a web search summary and did not open it, so treat it as secondary. All other links were opened and read on 2026-12-23. Line numbers are as read on 2026-12-23. Other sessions are editing the same files, so search for the quoted text before changing anything. No site or repo file was edited.

## Changes 2025-2026

### Linux

| Change | Date | Source | Likely in interview |
|---|---|---|---|
| Linux 6.18 released, and picked as a long-term kernel, supported to December 2028 | 2025-11-30 | https://www.kernel.org/category/releases.html | Less important |
| Linux 7.3 released, also a long-term kernel, supported to October 2028 | 2026-10-18 | https://www.kernel.org/category/releases.html | Less important |
| Newest kernels on 2026-12-23: mainline 7.4 (2026-12-20), stable 7.3.11. Long-term lines: 7.3, 6.18, 6.12 (to December 2028), 6.6 and 6.1 (to December 2027). 5.15 and 5.10 reached end of life with their last releases on 2026-12-01 | 2026-12-20 | https://www.kernel.org/ | Less important |
| RHEL 10.0 generally available: post-quantum cryptography, the Lightspeed command-line assistant, image mode. The Xorg server is removed (Xwayland stays for X11 apps), and the installer uses RDP instead of VNC | 2025-05-20 | https://redhat.com/en/about/press-releases/red-hat-introduces-rhel-10 (search result); https://www.redhat.com/en/blog/rhel-10-plans-wayland-and-xorg-server (search result); https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/removed-features (search result) | Less important (More important for Red Hat roles) |
| RHEL 10.1 and 9.7: post-quantum algorithms in TLS, systemd soft reboots in image mode | 2025-11-12 | https://www.redhat.com/en/about/press-releases/red-hat-delivers-evolving-foundation-modern-it-latest-version-red-hat-enterprise-linux (search result) | Less important |
| RHEL 10.2 and 9.8 announced, with more post-quantum work (release notes dated 2026-05-20) | 2026-05-06 | https://www.redhat.com/en/about/press-releases/red-hat-delivers-post-quantum-readiness-and-ai-powered-automation-latest-versions-red-hat-enterprise-linux (search result) | Less important |
| Debian 13 "trixie": kernel 6.12 LTS, systemd 257, OpenSSL 3.5, OpenSSH 10.0p1, riscv64 supported, i386 no longer a regular architecture, 5 years of support | 2025-08-09 | https://www.debian.org/News/2025/20250809 | Less important |
| Debian 13: `/tmp` is in RAM (tmpfs, up to 50% of memory) by default. New installs delete files in `/tmp` after 10 days unused and in `/var/tmp` after 30 days. DSA SSH keys no longer work | 2025-08-09 | https://www.debian.org/releases/trixie/release-notes/issues.en.html (sections 5.1.6, 5.2.1, 5.1.8) | Less important (More important where Debian is used) |
| systemd 258: cgroup v1 support removed, only cgroup v2 is mounted. Minimum kernel 5.4. SysV runlevel targets removed | 2025-09-17 | https://github.com/systemd/systemd/releases/tag/v258 | Less important (More important for DevOps) |
| Ubuntu 25.10 makes sudo-rs, a rewrite of sudo in Rust, the default `sudo` | October 2025 (25.10) | https://github.com/trifectatechfoundation/sudo-rs | Less important |
| systemd 259: the journal is persistent by default (it was `auto`, which wrote to disk only if `/var/log/journal` existed). SysV service scripts deprecated | 2025-12-17 | https://raw.githubusercontent.com/systemd/systemd/main/NEWS | More important |
| systemd 260: support for SysV service scripts and `rc-local` removed. Minimum kernel 5.10 | 2026-03-17 | https://raw.githubusercontent.com/systemd/systemd/main/NEWS | Less important |
| systemd 261 (2026-06-19), 262 (2026-09-22) and 263 (2026-12-17, newest). In 263, `/run` is read-only under `ProtectSystem=strict`, and `systemctl is-enabled` counts vendor-enabled units as enabled | 2026-12-17 | https://github.com/systemd/systemd/releases ; https://raw.githubusercontent.com/systemd/systemd/main/NEWS | Less important |
| Ubuntu 26.04 LTS released, supported until April 2031 (ten years with Ubuntu Pro). Kernel 7.0, systemd 259, sudo-rs by default, Rust coreutils by default (but `cp`, `mv` and `rm` are still GNU), OpenSSH 10.2p1, Dracut instead of initramfs-tools, chrony with NTS instead of systemd-timesyncd on new installs, Wayland-only desktop with GNOME 50, Python 3.14, APT 3.1 without `apt-key`, no cgroup v1. Last Ubuntu that runs SysV service scripts | 2026-04-23 | https://documentation.ubuntu.com/release-notes/26.04/ ; https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ | More important |
| Amazon Linux 2 end of support, with no extension. Amazon Linux 2023 is supported until June 2029 | 2026-06-30 | https://aws.amazon.com/amazon-linux-2/faqs/ | More important |
| Amazon Linux 2027 public preview: kernel 7.1 or later, SELinux enforcing by default, not for production, no release date given | 2026-09-03 | https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/ | Less important |
| Kubernetes 1.35: the kubelet refuses to start on a cgroup v1 node by default (`failCgroupV1: true`). Kubernetes 1.36 keeps v1 as an opt-in fallback, to be removed in 1.38 | 1.35 in late 2025; status post 2026-10-06 | https://kubernetes.io/blog/2026/10/06/kubernetes-cgroups-v2-shift/ | More important for DevOps, Less important for support |
| kube-proxy's nftables mode expected to be GA in Kubernetes 1.33 (released 2025-04-23). iptables stays the default for compatibility. nftables mode needs kernel 5.13 or newer | 2025-02-28 | https://kubernetes.io/blog/2025/02/28/nftables-kube-proxy/ | Less important |
| Fedora Linux 45 released (Stratis storage in the installer) | 2026-11-03 | https://fedoramagazine.org/announcing-fedora-linux-45/ | Less important |
| OpenSSH 10.0: hybrid post-quantum key exchange `mlkem768x25519-sha256` by default, DSA removed, finite-field Diffie-Hellman off by default in `sshd` | 2025-04-09 | https://www.openssh.org/releasenotes.html | Less important |
| OpenSSH 10.1: the client warns when a connection uses a key exchange that is not post-quantum (option `WarnWeakCrypto`). Agent sockets move from `/tmp` to `~/.ssh/agent` | 2025-10-06 | https://www.openssh.org/releasenotes.html | Less important (a likely support ticket) |
| OpenSSH 10.5: `sshd` logs clients that use a key exchange that is not post-quantum. 10.6 (2026-10-06) warns on `scp -R`. 10.6p2 (2026-11-05) fixes a password bypass on musl systems built without PAM | 2026-08-11 | https://www.openssh.org/releasenotes.html | Less important |

### Networking, TLS and DNS

| Change | Date | Source | Likely in interview |
|---|---|---|---|
| CA/Browser Forum ballot SC-081v3 passed (25 to 0 among CAs, 4 to 0 among browsers). The longest life of a public TLS certificate falls from 398 days to 200 days on 2026-03-15, 100 days on 2027-03-15, and 47 days on 2029-03-15. The reuse of domain validation falls from 398 days to 10 days | vote ended 2025-04-11 | https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/ ; dates also in https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html | More important |
| ACM public certificates last 198 days instead of 395. ACM starts renewing 45 days before expiry. Private certificates still last 395 days | 2026-02-18 | https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html | More important |
| More ACM changes: exportable public certificates (2025-06-17), HTTP validation for CloudFront (2025-04-24), ACME endpoints (2026-06-18), moving an email-validated certificate to DNS validation while keeping the ARN (2026-07-09), email validation deprecated during 2027 (2026-08-17), no more opt-out from Certificate Transparency logging (2026-06-01), Amazon N2 certificates for mutual TLS (2026-11-19) | 2025 to 2026 | https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html | Less important (More important for AWS support) |
| Chrome Root Program policy 1.8: subordinate CAs disclosed from 2026-06-15 must be for server authentication only. Subscriber certificates issued from 2027-03-15 may carry only the serverAuth purpose. Root keys older than 15 years are removed | policy updated 2026-02-05 | https://googlechrome.github.io/chromerootprogram/crp/policy | Less important (More important where public certificates are used for mutual TLS) |
| Let's Encrypt ends OCSP: OCSP addresses dropped from certificates (CRLs instead) on 2025-05-07, OCSP responders turned off on 2025-08-06. Reason: privacy | 2025-05-07 and 2025-08-06 | https://letsencrypt.org/2024/12/05/ending-ocsp/ ; https://letsencrypt.org/upcoming-features/ | More important |
| Let's Encrypt stops expiry notification emails and deletes the stored addresses | 2025-06-04 | https://letsencrypt.org/upcoming-features/ | More important |
| Let's Encrypt: ACME profiles (2025-01-09). Six-day certificates (160 hours) and IP address certificates available to everyone | 2026-01-15 | https://letsencrypt.org/upcoming-features/ ; https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability (search result) | Less important |
| Let's Encrypt removes the TLS client authentication purpose from its default certificates (2026-02-11) and retires the temporary `tlsclient` profile (2026-07-08) | 2026-02-11 | https://letsencrypt.org/upcoming-features/ | Less important (More important for mutual TLS) |
| Let's Encrypt plan: the opt-in `tlsserver` profile to 45 days on 2026-05-13 (planned, not confirmed as done), the default profile to 64 days on 2027-02-10 and to 45 days on 2028-02-16. Reuse of a domain check falls from 30 days to 7 hours by 2028. Advice: use ARI or renew at two thirds of the lifetime | announced 2025-12-02 | https://letsencrypt.org/2025/12/02/from-90-to-45 ; https://letsencrypt.org/upcoming-features/ | More important |
| Post-quantum key exchange on by default: OpenSSL 3.5.0 offers X25519MLKEM768 and X25519 as default key shares, and adds ML-KEM, ML-DSA, SLH-DSA and server-side QUIC | 2025-04-08 | https://raw.githubusercontent.com/openssl/openssl/master/NEWS.md | Less important |
| Apple's 2025 systems (iOS 26, macOS 26) advertise X25519MLKEM768 in TLS 1.3 by default. Apple warns that some older servers may fail and offers a temporary fallback setting | 2025 (OS 26 releases) | https://support.apple.com/en-us/122756 (search result) | More important for network roles |
| AWS Application and Network Load Balancers offer hybrid post-quantum TLS through security policies with "PQ" in the name. It is opt-in | 2025-11-21 | https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls (search result) | Less important (More important for AWS networking) |
| Cloudflare: the post-quantum share of human web traffic rose from 29% to 52% during 2025, and from about 60% to nearly 73% of human HTTPS connections during 2026. Cloudflare moved its goal of full post-quantum protection, including authentication, from 2029 to 2027 | 2025-12 and 2026-12-16 | https://blog.cloudflare.com/radar-2025-year-in-review ; https://blog.cloudflare.com/radar-2026-year-in-review/ | Less important |
| RFC 9849, TLS Encrypted Client Hello, published as a Proposed Standard. It hides the server name that SNI used to show on the wire | 2026-03-03 | https://datatracker.ietf.org/doc/rfc9849/history/ (search result) | Less important |
| OpenSSL 4.0.0: Encrypted Client Hello support. SSLv3 and engines removed. Not an LTS release | 2026-04-14 | https://raw.githubusercontent.com/openssl/openssl/master/NEWS.md ; https://openssl-library.org/post/2026-04-14-openssl-40-final-release/ (search result) | Less important |
| HTTP versions at Cloudflare in 2025: HTTP/2 50% of requests, HTTP/1.x 29%, HTTP/3 21%. IPv6 carried 29% of requests from clients that can use both (28% in 2024). Data from 2025-01-01 to 2025-12-02 | 2025-12 | https://blog.cloudflare.com/radar-2025-year-in-review | Less important |
| Google measured more than half of its users on IPv6 for the first time: 50.1% on 2026-03-28, not sustained afterwards | 2026-03-28 | https://pulse.internetsociety.org/blog/18-years-later-ipv6-reaches-majority (search result, it reads Google's chart at https://www.google.com/intl/en/ipv6/statistics.html) | Less important |
| AWS public IPv4 addresses still cost $0.005 per hour each, in use or idle (charge started 2024-02-01). BYOIP addresses are free | checked 2026-12-23 | https://aws.amazon.com/vpc/pricing/ ; https://aws.amazon.com/blogs/aws/new-aws-public-ipv4-address-charge-public-ip-insights (search result) | More important (AWS cost questions) |
| RFC 9905: SHA-1 DNSSEC algorithms (5 and 7) must not be used for signing. RFC 9904 changes how IANA marks recommended DNSSEC algorithms | 2025-11 | https://www.rfc-editor.org/info/rfc9905 (search result) | Less important |
| Root zone key rollover: the new key KSK-2024 signs the root since 2026-10-11 14:00 UTC. ICANN reported no wide disruption. The old KSK-2017 is to be revoked in January 2027 and removed (IANA lists 2027-03-22) | 2026-10-11 | https://www.iana.org/news/2026/root-zone-begins-using-new-ksk-2026 (search result); https://www.icann.org/en/announcements/details/icann-reports-root-zone-ksk-rollover-completed-as-planned-15-10-2026-en (search result) | More important at DNS companies, Less important elsewhere |
| The root server system: 2,060 instances run by 12 operators | 2026-12-23 | https://root-servers.org/ | Less important |
| Chrome 154 asks before opening an HTTP page by default ("Always Use Secure Connections"), for public sites. Local and single-label names do not warn. Admins control it with the `HttpsOnlyMode` policy. Every step of a redirect must be HTTPS | planned for Chrome 154 (October 2026); shipping not confirmed | https://chromium.googlesource.com/chromium/src/+show/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md | More important for web support |

### Web, browsers and sign-in

| Change | Date | Source | Likely in interview |
|---|---|---|---|
| RFC 9700, OAuth 2.0 Security Best Current Practice (BCP 240): clients SHOULD NOT use the implicit grant, the password grant MUST NOT be used, public clients MUST use PKCE, servers MUST support PKCE | 2025-01 | https://datatracker.ietf.org/doc/rfc9700/ | More important |
| OAuth 2.1 is still an Internet-Draft: draft-ietf-oauth-v2-1-18, a working group document, IESG state "I-D Exists" | 2026-12-11 | https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/ | Less important |
| Google keeps third-party cookies in Chrome and drops the planned new prompt | 2025-04-22 | https://www.theregister.com/2025/04/22/google_privacy_sandbox/ (search result) | More important |
| Google retires most Privacy Sandbox APIs (Topics, Protected Audience, Attribution Reporting, IP Protection, Related Website Sets and more). CHIPS, FedCM and Private State Tokens stay. Chrome keeps "our current approach" to third-party cookie choice | 2025-10-17 | https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies | Less important |
| Safari 26.2 supports CHIPS (Partitioned cookies) again (it shipped in 18.4 and was pulled in 18.5). Safari still blocks cross-site cookies that are not partitioned; use the Storage Access API for the rest | 2025-12-12 | https://webkit.org/blog/17640/webkit-features-for-safari-26-2/ | More important |
| The cookie standard rewrite (draft-ietf-httpbis-rfc6265bis-22) is approved and in the RFC Editor queue, in final review since 2026-12-16. Not yet an RFC | 2026-12 | https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/ | Less important |
| RFC 9745: the `Deprecation` response header (a structured date), which can be paired with `Sunset` (RFC 8594) | 2025-03 | https://datatracker.ietf.org/doc/rfc9745/ | Less important |
| RFC 10008: the HTTP `QUERY` method, a safe and idempotent request that carries a body | 2026-06 | https://datatracker.ietf.org/doc/draft-ietf-httpbis-safe-method-w-body/ | Less important |
| Passkey portability: the FIDO Credential Exchange Format (CXF) 1.0 became a Proposed Standard (errata 2026-03-09). The protocol (CXP) was seen only as a draft. Apple's 2025 systems support credential exchange (search result) | 2025-08-14 | https://fidoalliance.org/specs/cx/cxf-v1.0-ps-20250814.html (search result) | Less important |
| FIDO Alliance estimates 5 billion passkeys in use (World Passkey Day) and later 7 billion. More than a third of successful sign-ins at its Passkey Index participants use a passkey. These are FIDO's own estimates | 2026-05-07 and 2026-10-15 | https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/ ; https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/ (search result) | Less important (More important at identity companies) |
| Node.js: 20 reached end of life (2026-04-30). 25 ended 2026-06-01. 24 "Krypton" moved to maintenance on 2026-10-20 (end of life 2028-04-30). 26 "Lithium" became Active LTS on 2026-10-28 (end of life 2029-04-30). 22 "Jod" is in maintenance until 2027-04-30 | 2026-04-30 to 2026-10-28 | https://raw.githubusercontent.com/nodejs/Release/main/README.md | More important for web and DevOps |
| Node.js release model: from Node.js 27, one new line a year, every line becomes LTS, 30 months of LTS. 27 entered "Alpha" on 2026-10-28, Current from 2027-04-22, LTS from 2027-10-20 | 2026-10-28 | https://raw.githubusercontent.com/nodejs/Release/main/README.md | Less important |
| Baseline (unchanged definition): a feature is "Newly available" when all core browsers (Chrome, Edge, Firefox and Safari, desktop and mobile) support it, and "Widely available" 30 months later. Features are grouped by year, such as "Baseline 2025" | definition from 2023, still current | https://web.dev/baseline | Less important |

## Site fixes needed

Real fixes: the text is outdated or misleading in December 2026.

| File | Line and item id | Old text | New text | Source | Date of change |
|---|---|---|---|---|---|
| `site/data/interview/linux-scenarios.js` | 376, `sc-clock` (step "Which time servers are used?") | "No `chronyc` on Ubuntu? Use `timedatectl timesync-status`." | "Ubuntu 26.04 uses chrony by default on new installs, with NTS turned on, so `chronyc` works there too. Ubuntu 24.04 uses systemd-timesyncd by default. There, use `timedatectl timesync-status`." | https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ | 2026-04-23 (Ubuntu 26.04) |
| `site/data/interview/linux-topics-1.js` | 166, `users` (deeper point "Why do you edit the sudo rules with `visudo`?") | "In sudo before version 1.9.3, one mistake stopped it for everybody." | "In the original sudo before version 1.9.3, one mistake stopped it for everybody. Ubuntu 26.04 runs sudo-rs by default, a rewrite in Rust with its own version numbers, so this version rule does not apply there. The original is still available as `sudo.ws`." | https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ ; https://github.com/trifectatechfoundation/sudo-rs | 2026-04-23 (default since Ubuntu 25.10) |
| `research/26-linux-interview-coverage-2026-12-22.md` | 83 ("Second check", Confirmed bullet) | "sudo recovers from a sudoers mistake since 1.9.3." | "The original sudo recovers from a sudoers mistake since 1.9.3. Ubuntu 26.04 uses sudo-rs by default, and how sudo-rs handles a broken sudoers file was not checked." | same as above | 2026-04-23 |
| `site/data/interview/linux-topics-2.js` | 389 to 397, `distros` (table) | Header "Ubuntu 24.04 and 26.04", but no row shows what 26.04 changed | Add these rows (Amazon Linux 2023 cell, then Ubuntu cell): "`sudo`": "sudo" / "24.04: sudo. 26.04: sudo-rs (the old one is `sudo.ws`)". "Core commands such as `ls`": "GNU coreutils" / "24.04: GNU. 26.04: Rust coreutils, but `cp`, `mv` and `rm` are still GNU. `gnuls` runs the GNU `ls`". "Time sync": "chrony" / "24.04: systemd-timesyncd. 26.04: chrony with NTS on new installs". "Journal after a reboot": "Kept if `/var/log/journal` exists" / "24.04: the same. 26.04: always kept (systemd 259)". "Boot image tool": "dracut" / "24.04: initramfs-tools. 26.04: dracut". "Kernel": leave the first cell / "24.04: 6.8. 26.04: 7.0". The Amazon Linux 2023 cells were not re-checked in this pass | https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ ; https://raw.githubusercontent.com/systemd/systemd/main/NEWS | 2026-04-23 |
| `research/24-web-fundamentals-interviews-2026-12-22.md` | 635 (section 6, Level 3, "Let's Encrypt") | "Let's Encrypt issues 90-day certificates by default today, 64-day from February 10, 2027, and 45-day from February 16, 2028." | "Let's Encrypt's default profile still issues 90-day certificates in December 2026. It moves to 64 days on February 10, 2027 and to 45 days on February 16, 2028, and the time it reuses a domain check falls from 30 days to 7 hours by 2028. Since January 15, 2026, anyone can get a 6-day certificate, also for an IP address, by asking for the short-lived profile. Let's Encrypt also ended OCSP (no OCSP address in certificates since May 7, 2025, responders off since August 6, 2025), ended expiry emails on June 4, 2025, and stopped including TLS client authentication on February 11, 2026." | https://letsencrypt.org/upcoming-features/ ; https://letsencrypt.org/2025/12/02/from-90-to-45 ; https://letsencrypt.org/2024/12/05/ending-ocsp/ | 2025-05-07 to 2026-02-11 |
| `research/24-web-fundamentals-interviews-2026-12-22.md` | 1804 ("Leave for later") | "The new HTTP QUERY method." | "The HTTP QUERY method, a safe request with a body, which became RFC 10008 in June 2026." | https://datatracker.ietf.org/doc/draft-ietf-httpbis-safe-method-w-body/ | 2026-06 |

### Missing 2025 and 2026 facts worth adding

Nothing below is wrong on the site. These changes are simply absent, and an interviewer could ask about them. Searches of the target files found no hits for "passkey", "post-quantum", "ML-KEM", "X25519", "OCSP", "Encrypted Client Hello", "Wayland", "sudo-rs" or a kernel version number.

| Where | What to add (plain English) | Source | Date |
|---|---|---|---|
| `site/data/t/networking.js` line 106, `tls`; `site/data/interview/network-topics-1.js` lines 481 to 488, `tls` | "Most browsers and new systems now add a post-quantum key exchange, X25519MLKEM768, to TLS 1.3. Some older servers and network devices fail on it, and Apple offers a temporary fallback. AWS load balancers use it only with a security policy that has PQ in its name." | https://raw.githubusercontent.com/openssl/openssl/master/NEWS.md ; https://support.apple.com/en-us/122756 (search result); https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls (search result) | 2025-04-08 to 2025-11-21 |
| `site/data/guide/support.js` line 20, `sup-net` (TLS bullet); `site/data/interview/network-topics-1.js`, `tls` | "A public certificate lasts at most 200 days since March 15, 2026. The limit falls to 100 days on March 15, 2027 and 47 days on March 15, 2029, so renewal must be automatic." | https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/ | 2026-03-15 |
| `site/data/t/linux.js` line 3106, `cgroup` | "New systems have only cgroup v2. systemd 258 (September 2025) removed v1, Ubuntu 26.04 has no v1, and since Kubernetes 1.35 the kubelet refuses to start on a v1 node by default." | https://github.com/systemd/systemd/releases/tag/v258 ; https://kubernetes.io/blog/2026/10/06/kubernetes-cgroups-v2-shift/ | 2025-09-17 |
| `site/data/interview/web-topics-1.js` lines 181 to 215, `web-oauth` | "The current best practice is RFC 9700 (January 2025): no implicit grant, never the password grant, PKCE for every public client. OAuth 2.1 is still an IETF draft (draft 18, December 11, 2026)." | https://datatracker.ietf.org/doc/rfc9700/ ; https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/ | 2025-01 |
| New Less important term card, for example in `site/data/t/api.js` or `site/data/t/websec.js` | "Passkey: a sign-in key pair. The private key stays on the device or in a password manager, and the site keeps only the public key, so there is no password to phish or leak. FIDO estimates 7 billion passkeys in use (October 2026)." | https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/ | 2026-10-15 |
| `site/data/t/webbase.js` line 5 onward, `hsts`, or `site/data/interview/web-topics-1.js` | "From Chrome 154 (planned for October 2026), Chrome asks before it opens an HTTP page on a public site, unless the user changed the setting. Every step of a redirect must be HTTPS. Local names do not warn." | https://chromium.googlesource.com/chromium/src/+show/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md | October 2026 (planned) |
| `site/data/interview/web-scenarios.js` lines 312 to 318, `s-amplify` | "In December 2026 the supported Node.js lines are 22, 24 and 26. Node.js 20 has been out of support since April 30, 2026." | https://raw.githubusercontent.com/nodejs/Release/main/README.md | 2026-04-30 |
| `site/data/guide/support.js` line 20, `sup-net` (DNSSEC bullet) | "The root zone has a new signing key since October 11, 2026 (KSK-2024). A validating resolver that still trusts only the 2017 key answers SERVFAIL for every name." | https://www.iana.org/news/2026/root-zone-begins-using-new-ksk-2026 (search result) | 2026-10-11 |
| Linux SSH topic, `site/data/interview/linux-topics-2.js` lines 320 to 335, `pubkey`, or `site/data/t/linux.js` line 14, `ssh` | "OpenSSH 10.0 (April 2025) uses a post-quantum key exchange by default and dropped DSA keys. Since 10.1 (October 2025) the client warns when the server cannot do post-quantum key exchange. The fix is a newer OpenSSH on the server. Ubuntu 26.04 has OpenSSH 10.2." | https://www.openssh.org/releasenotes.html ; https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ | 2025-04-09 and 2025-10-06 |

## Add an as-of date

These claims are correct today but change often.

1. `site/data/interview/network-topics-1.js` line 485, `tls`: "A public certificate from ACM is valid for 198 days." Add: "as of December 2026. The public limit falls to 100 days on March 15, 2027, and AWS had not said by December 23, 2026 what ACM will do."
2. `site/data/interview/network-scenarios.js` line 282, `nsc-15`: "A public certificate from ACM is now valid for 198 days. Until February 2026 it was 395." Same note as item 1.
3. `site/data/interview/network-topics-3.js` line 321, `news`: "198 days, so a renewal must work without a person." Same note as item 1.
4. `site/data/interview/web-topics-3.js` lines 585 to 588, `news`: "A public AWS certificate lasts 13 months" / "198 days". Same note as item 1.
5. `site/data/guide/support.js` line 20, `sup-net`: "The 13 root server names are served by more than 2,000 such instances." Add: "2,060 on December 23, 2026" (https://root-servers.org/).
6. `site/data/t/webbase.js` line 288, `third-party-cookie`: "Chrome still sends it by default." Add: "as of December 2026. Google dropped its plan to block them in April 2025."
7. `site/data/interview/web-topics-1.js` line 137, `web-cookies`: "Chrome allows them in a normal window and blocks them in Incognito." Same note as item 6.
8. `site/data/t/aws-core.js` line 1392, `elastic-ip`: "AWS charges for every public IPv4 address, attached or idle." Add: "$0.005 per hour each, about $3.65 a month, as of December 2026" (https://aws.amazon.com/vpc/pricing/).
9. `site/data/t/webbase.js` line 71, `http2`, and `site/data/t/networking.js` line 166, `http`: add "In 2025, 21% of requests to Cloudflare used HTTP/3, 50% HTTP/2 and 29% HTTP/1.x" (https://blog.cloudflare.com/radar-2025-year-in-review).
10. `site/data/interview/linux-topics-1.js` lines 204 and 214, `selinux`, and `site/data/interview/linux-topics-2.js` line 404, `distros`: "only a preview now" / "now in preview". Add: "a preview since September 3, 2026, with no release date as of December 2026."
11. `site/data/q/linux.js` line 1581, `lin-55`: "With the setting `Storage=auto`, which is the default here". Add: "the default on Amazon Linux 2023. Since systemd 259 (December 2025) the default is persistent, as on Ubuntu 26.04." The linked man page (man7.org journald.conf) now shows the new default, so a reader who follows the source sees a different value.
12. `site/data/t/linux.js` line 3009, `journald`: "On Amazon Linux 2023 and Ubuntu 24.04, the journal is only in memory if the folder `/var/log/journal` is missing". Add: "On Ubuntu 26.04 (systemd 259) the journal stays on disk by default."
13. `research/24-web-fundamentals-interviews-2026-12-22.md` line 1200: "OAuth 2.1 is still an IETF draft in December 2026." Add: "(draft 18, December 11, 2026)."

## What changed in 2025 and 2026, by subject

### TLS and certificates

- **More important.** Public TLS certificates now last at most 200 days (since March 15, 2026). The cap falls to 100 days on March 15, 2027 and 47 days on March 15, 2029. Renewal has to be automatic ([CA/Browser Forum](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)).
- **More important.** ACM public certificates last 198 days since February 18, 2026 (they lasted 395), and ACM starts renewing 45 days before expiry. Private certificates still last 395 days ([ACM history](https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html)).
- **More important.** Let's Encrypt ended OCSP in 2025, so revocation goes through CRLs. It also stopped expiry emails on June 4, 2025, so expiry monitoring is now the owner's job ([Let's Encrypt](https://letsencrypt.org/upcoming-features/)).
- **More important.** Post-quantum key exchange (X25519MLKEM768) is now normal in TLS 1.3. It protected nearly 73% of human HTTPS connections to Cloudflare at the end of 2026 ([Cloudflare](https://blog.cloudflare.com/radar-2026-year-in-review/)). Some older servers and devices fail on it ([Apple](https://support.apple.com/en-us/122756), search result).
- **Less important.** Public certificates are becoming server-only. Let's Encrypt dropped client authentication on February 11, 2026, and Chrome requires server-only certificates issued from March 15, 2027. Mutual TLS needs a private CA ([Let's Encrypt](https://letsencrypt.org/upcoming-features/), [Chrome policy](https://googlechrome.github.io/chromerootprogram/crp/policy)).
- **Less important.** Let's Encrypt gives 6-day certificates, also for IP addresses, since January 15, 2026. Its default goes to 64 days in February 2027 and 45 days in February 2028 ([Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)).

### HTTP, cookies and the browser

- **More important.** Chrome keeps third-party cookies (decision of April 2025) and retired most Privacy Sandbox APIs on October 17, 2025. Safari still blocks them, so "works in Chrome, fails in Safari" is still the classic cookie case ([Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies)).
- **More important.** Safari 26.2 (December 12, 2025) accepts `Partitioned` cookies (CHIPS) again. An embedded widget can then keep its own cookie inside each site ([WebKit](https://webkit.org/blog/17640/webkit-features-for-safari-26-2/)).
- **More important.** Chrome 154 (planned for October 2026) asks before opening an HTTP page on a public site. Every redirect step must be HTTPS ([Chromium](https://chromium.googlesource.com/chromium/src/+show/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md)).
- **Less important.** New HTTP standards: the `Deprecation` header (RFC 9745, March 2025) and the `QUERY` method (RFC 10008, June 2026). The cookie standard rewrite is approved and waits at the RFC Editor ([RFC 9745](https://datatracker.ietf.org/doc/rfc9745/), [QUERY](https://datatracker.ietf.org/doc/draft-ietf-httpbis-safe-method-w-body/), [cookies](https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/)).
- **Less important.** HTTP/3 carried 21% of requests to Cloudflare in 2025, HTTP/2 50% ([Cloudflare](https://blog.cloudflare.com/radar-2025-year-in-review)).

### DNS

- **More important at DNS companies, Less important elsewhere.** The root zone switched to a new signing key on October 11, 2026. A validating resolver that never learned KSK-2024 fails every lookup with SERVFAIL ([IANA](https://www.iana.org/news/2026/root-zone-begins-using-new-ksk-2026), search result).
- **Less important.** RFC 9905 (November 2025): DNSSEC must stop signing with the SHA-1 algorithms 5 and 7 ([RFC 9905](https://www.rfc-editor.org/info/rfc9905), search result).
- **Less important.** Encrypted Client Hello became RFC 9849 on March 3, 2026, and OpenSSL 4.0 supports it. A firewall that filters by the name in SNI sees less when ECH is used ([datatracker](https://datatracker.ietf.org/doc/rfc9849/history/), search result; [OpenSSL](https://raw.githubusercontent.com/openssl/openssl/master/NEWS.md)).
- **Less important.** 2,060 root server instances on December 23, 2026 ([root-servers.org](https://root-servers.org/)).

### IP addresses and networking in depth

- **More important.** AWS still charges $0.005 per hour for each public IPv4 address, in use or idle ([AWS](https://aws.amazon.com/vpc/pricing/)).
- **Less important.** IPv6 passed 50% of Google users for one day (50.1% on March 28, 2026). Cloudflare saw 29% in 2025 ([ISOC Pulse](https://pulse.internetsociety.org/blog/18-years-later-ipv6-reaches-majority), search result; [Cloudflare](https://blog.cloudflare.com/radar-2025-year-in-review)).
- **Less important.** AWS load balancers offer post-quantum TLS since November 21, 2025, but only with a PQ security policy ([AWS](https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls), search result).
- **Less important.** Kubernetes kube-proxy has an nftables mode (expected GA in 1.33, April 2025), but iptables stays the default ([Kubernetes](https://kubernetes.io/blog/2025/02/28/nftables-kube-proxy/)).

### Linux basics

- **More important.** Amazon Linux 2 support ended June 30, 2026. Amazon Linux 2023 is supported until June 2029. Amazon Linux 2027 has been a preview since September 3, 2026, with SELinux enforcing ([AL2 FAQ](https://aws.amazon.com/amazon-linux-2/faqs/), [AL2027](https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/)).
- **More important.** Ubuntu 26.04 LTS (April 23, 2026) changed many defaults at once: kernel 7.0, systemd 259, sudo-rs, Rust coreutils (`cp`, `mv`, `rm` still GNU), chrony with NTS, Dracut, OpenSSH 10.2, APT 3.1 without `apt-key` ([Ubuntu](https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/)).
- **More important.** systemd 259 (December 17, 2025) keeps the journal on disk by default. Older systemd, as on Amazon Linux 2023 and Ubuntu 24.04, keeps it only if `/var/log/journal` exists ([systemd NEWS](https://raw.githubusercontent.com/systemd/systemd/main/NEWS)).
- **Less important.** systemd 260 (March 17, 2026) removed SysV init scripts. Ubuntu 26.04 is the last Ubuntu that runs them ([systemd NEWS](https://raw.githubusercontent.com/systemd/systemd/main/NEWS), [Ubuntu](https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/)).
- **Less important.** Debian 13 (August 9, 2025) keeps `/tmp` in RAM and cleans old files from `/tmp` and `/var/tmp` on new installs ([Debian](https://www.debian.org/releases/trixie/release-notes/issues.en.html)).
- **Less important.** Kernel 7.4 is the newest (December 20, 2026). The long-term lines are 7.3, 6.18, 6.12, 6.6 and 6.1. RHEL 10 (May 20, 2025) removed the Xorg server ([kernel.org](https://www.kernel.org/), [Red Hat](https://www.redhat.com/en/blog/rhel-10-plans-wayland-and-xorg-server), search result).

### Containers and cgroups

- **More important for DevOps, Less important for support.** systemd 258 (September 17, 2025) removed cgroup v1, and Ubuntu 26.04 has none ([systemd](https://github.com/systemd/systemd/releases/tag/v258)).
- **More important for DevOps, Less important for support.** Since Kubernetes 1.35 the kubelet refuses a cgroup v1 node by default. The fallback goes in 1.38 ([Kubernetes](https://kubernetes.io/blog/2026/10/06/kubernetes-cgroups-v2-shift/)).
- **Less important.** systemd 259 counts HugeTLB memory toward a cgroup's memory use, so a container's memory numbers can rise after an upgrade ([systemd NEWS](https://raw.githubusercontent.com/systemd/systemd/main/NEWS)).

### SSH

- **Less important.** OpenSSH 10.0 (April 9, 2025) uses the post-quantum `mlkem768x25519-sha256` by default and removed DSA ([OpenSSH](https://www.openssh.org/releasenotes.html)).
- **Less important (a likely ticket).** Since OpenSSH 10.1 (October 6, 2025) the client warns when the server cannot do post-quantum key exchange. The fix is a newer OpenSSH on the server, not hiding the warning ([OpenSSH](https://www.openssh.org/releasenotes.html)).
- **Less important.** OpenSSH 10.1 moved agent sockets to `~/.ssh/agent`, and 10.5 (August 11, 2026) makes `sshd` log clients that are not post-quantum ([OpenSSH](https://www.openssh.org/releasenotes.html)).

### OAuth and sign-in

- **More important.** RFC 9700 (January 2025) is the OAuth security best practice to cite: no implicit grant, never the password grant, PKCE for every public client ([RFC 9700](https://datatracker.ietf.org/doc/rfc9700/)).
- **Less important.** OAuth 2.1 is still an IETF draft (draft 18, December 11, 2026). Say "OAuth 2.0 with RFC 9700" ([datatracker](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/)).
- **Less important (More important at identity companies).** FIDO estimates 7 billion passkeys in use (October 15, 2026), and more than a third of sign-ins at its Passkey Index participants use one ([FIDO](https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/)).
- **Less important.** Moving passkeys between password managers is being standardized: the format (CXF 1.0) is a FIDO Proposed Standard, and the protocol (CXP) is still a draft ([FIDO CXF](https://fidoalliance.org/specs/cx/cxf-v1.0-ps-20250814.html), search result).
- **Less important.** FedCM, the browser's own way to sign in with another site, survived the Privacy Sandbox retirement ([Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies)).

### Node.js and the web platform

- **More important.** Node.js 20 has been out of support since April 30, 2026. In December 2026 the supported lines are 22 (to April 30, 2027), 24 (to April 30, 2028) and 26 (Active LTS, to April 30, 2029) ([Node.js](https://raw.githubusercontent.com/nodejs/Release/main/README.md)).
- **Less important.** From Node.js 27, one new line a year, and every line becomes LTS ([Node.js](https://raw.githubusercontent.com/nodejs/Release/main/README.md)).
- **Less important.** Baseline says whether a web feature works in all main browsers: "Widely available" means 30 months after the last core browser shipped it ([web.dev](https://web.dev/baseline)).

## Counts

- **Claims checked on the site and in research notes 24, 25 and 26:** 48, in 24 files. 43 are correct as written (13 of them should get an as-of note).
- **Fixes needed:** 5 claims, in 6 places (3 site files, 2 research notes).
- **As-of notes:** 13 items, covering 17 lines.
- **Missing facts worth adding:** 9.
- **Searches with no hits** (nothing to fix, but nothing taught either): passkey, post-quantum, ML-KEM, X25519, OCSP, Encrypted Client Hello, Wayland, X11, sudo-rs, Fedora, a kernel version number, Node.js version numbers.
- **Research note 25:** nothing in my scope needed a change.

### Gaps and limits of this pass

- The shared web search budget ran out partway through. After that I only opened known pages directly. Rows marked "(search result)" were not opened.
- rfc-editor.org was rate-limited, so RFC dates come from IETF datatracker pages.
- Not found: the share of TLS 1.3 in 2025 or 2026 (Cloudflare Radar's charts could not be read as text), and HTTP/3 and IPv6 shares for 2026 (not in Cloudflare's 2026 review).
- Not confirmed: that Chrome 154 shipped HTTPS by default on time; that Let's Encrypt's `tlsserver` profile moved to 45 days on May 13, 2026; the status of DNS-PERSIST-01; how ACM will meet the 100-day limit of March 15, 2027.
- Not checked: Fedora 43 and 44 defaults, GNOME and KDE X11 details, Firefox's post-quantum default, Microsoft and Google passkey platform news, and how sudo-rs handles a broken sudoers file (its README does not say).
- Out of scope and not checked: the AWS service rows in the two "news" tables (Lambda 30 minutes and Web Functions, SQS and SNS sizes, S3 errors, the REST API JWT authorizer, CloudFront Functions, Cognito, ALB, RDS, Route 53 private health checks, NAT, Transit Gateway, Direct Connect, Client VPN, App Runner). The exact ACM email validation dates (March 31 and September 30, 2027) were not confirmed; the ACM history only says "throughout 2027".
- Older claims not re-checked: GitLab OAuth tokens last two hours; Chrome leaves cookies out of HAR files since version 130; `netstat` and `traceroute` missing from Ubuntu 24.04 images; `last` in `wtmpdb` on Ubuntu 26.04; `tcp_syn_linear_timeouts` in kernel 6.5; Amazon Linux 2023's permissive SELinux and lack of a local firewall.

### Inferences

- Every "198 days" line on the site will go out of date soon. Certificates issued from March 15, 2027 may last at most 100 days, so ACM has to change again within three months.
- Ubuntu 26.04 is the first Ubuntu LTS where `sudo`, the core commands, time sync, the boot image and the journal default all differ from Ubuntu 24.04 and Amazon Linux 2023. Asking for `cat /etc/os-release` before quoting a default matters more than before.
- With OCSP and expiry emails gone at Let's Encrypt, answers like "the CA will email us" or "check OCSP" are out of date. The current answer is monitoring and automatic renewal: ARI for ACME clients, or ACM's `DaysToExpiry` metric on AWS ([ACM history](https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html)).
- Post-quantum key exchange makes the first TLS message larger. Old network devices that cannot handle it are a new cause of failed handshakes in 2025 and 2026. Apple's fallback setting points the same way.
