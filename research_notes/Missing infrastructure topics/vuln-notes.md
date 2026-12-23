# Notes for drafts/vuln.json (gaps-infra, 2026-12-23)

Section: "Vulnerability management beyond ranking: EPSS, VEX, scanner counts and ASPM".
Validator: `OK: 6 questions, 7 terms, 1 exercises, quick review 700 words, deep dive 1969 words.`

Merge note: the site already has subject `vuln` and the `ginf-vuln` items in `site/data/*/gaps-infra.js`, made from an earlier copy of this draft (quick review 735 words). The final draft changes only wording in the quick review (shorter short answer, points, two follow-ups and two traps; no fact changed) and sets `subject.fit` to `vuln`, because the validator now finds that subject on the site. Re-merge if you want the 700-word quick review.

## Sources opened (all read 2026-12-23)

FIRST and CVSS
- https://www.first.org/epss/using-epss : score laundering (do not multiply EPSS by CVSS); KEV is history, EPSS a 30-day forecast, treat a KEV entry as exploited whatever its EPSS; the 90th percentile is about 0.04 and CVSS High is about 0.008 ("right now", no model version); mean about 2.8%, median about 0.7%; what EPSS cannot know (environment, reachability, controls); best results where a high score meets presence, reachability and consequence. No page date.
- https://www.first.org/epss/articles/prob_percentile_bins : probability against percentile; 0.10 is about 1 in 10; the "15.3% (92nd)" format. Its "0.10 is about the 88th percentile" example is old and not tied to a model version, so I did not use it next to the current 0.04 anchor.
- https://www.first.org/epss/data : model versions, EPSS v5 (v2026.06.15) publishing since 2026-06-15; every model change shifted scores on its first day.
- https://www.first.org/epss/how-it-works and https://www.first.org/epss/faq : daily recompute, 30-day window, every published CVE is scored, retraining about yearly, CVSS and EPSS "empirically uncorrelated".
- https://api.first.org/epss/ : the EPSS API request form (no sample output shown in the draft).
- https://www.first.org/cvss/v4.0/user-guide : "CVSS Base Score (CVSS-B) Measures Severity, not Risk"; CVSS-BTE closer to risk; Supplemental metrics never change the score.
- https://www.first.org/cvss/v4.0/specification-document : metric groups, CVSS-B, -BT, -BE, -BTE, Exploit Maturity, severity bands (v4.0 first published 2023-11-01; spec 1.2 dated 2024-06-18).

VEX, SBOM and identifiers
- https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md : statuses, the five justifications, not_affected MUST carry a justification or an impact statement, affected MUST carry an action statement, purl recommended (v0.2.0).
- https://access.redhat.com/articles/5554431 (Red Hat Security Data Changelog): per-CVE VEX GA 2024-07-10; VEX for all CVEs from 2025-02-03; on 2026-06-12 Red Hat stopped publishing CVE pages and VEX files generated solely from the CVE program's data and stopped generating "not affected" files from that data.
- https://access.redhat.com/security/updates/backporting : version-only tools give false positives; PHP 5.3 in RHEL 6 and CVE-2014-3670. No page date.
- https://www.redhat.com/en/blog/a-quickstart-guide-on-vulnerability-scanners-how-they-work-and-why-they-differ (2023-09-18): NIST and Red Hat can score the same CVE differently.
- https://github.com/package-url/purl-spec : purl form and examples. https://google.github.io/osv.dev/post-v1-query/ : OSV query with a purl.

Scanners
- https://oss.anchore.com/docs/guides/vulnerability/ecosystems/ : distribution feeds, GitHub advisories, CPE fallback "may produce false positives", `cpe-match` type.
- https://oss.anchore.com/docs/guides/vulnerability/filter-results/ : `--only-fixed`, `--ignore-states`, `--fail-on`, `--vex` (OpenVEX and CSAF; not_affected and fixed are moved to the ignored list).
- https://oss.anchore.com/docs/guides/vulnerability/interpreting-results/ : columns, EPSS and KEV in the output, RISK column.
- https://github.com/anchore/syft : `-o spdx-json=./spdx.json` and other outputs.
- https://trivy.dev/latest/docs/configuration/filtering/ : statuses, `--ignore-unfixed` as shorthand for four statuses, `.trivyignore`, `--vex`, `--show-suppressed`.
- https://trivy.dev/latest/docs/scanner/vulnerability/ : Trivy reads only the sources it lists; vendor severity first, NVD as fallback.
- https://trivy.dev/latest/docs/supply-chain/sbom/ : `trivy sbom`.
- https://www.chainguard.dev/docs/chainguard/containers/security-and-compliance/vulnerability-management/scanner-flags-fixed-cve : the order of checks and the crane, grype and apk commands; what to send support. No page date.
- https://www.chainguard.dev/docs/chainguard/containers/security-and-compliance/working-with-scanners/false-results : Go binaries shown as `(devel)`. No page date.

ASPM and CSPM
- https://www.armorcode.com/blog/managing-application-security-vulnerabilities (2026-08-09): normalize into a common model, deduplicate (one issue with all sources), route by rules, SLA escalation, ranking factors KEV, EPSS, reachability, business criticality.
- https://www.armorcode.com/application-security-posture-management : integrations, Jira, ServiceNow and Azure Boards tickets. No page date.
- https://www.armorcode.com/blog/armorcode-and-openai-daybreak-defense-factory (2026-11-12): ranking by attack paths; not used in the text.
- https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html and https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html : Security Hub CSPM standards, ASFF, security scores, CIS versions 5.0.0, 3.0.0, 1.4.0, 1.2.0, and the control IDs and titles.

CVE program (only for changesToExisting)
- https://www.cisa.gov/news-events/news/cisa-statement-cve-program (2025-04-16): option period executed on 2025-04-15, no lapse.
- https://www.cisa.gov/news-events/news/cisa-presents-vision-common-vulnerabilities-and-exposures-cve-program (2025-09-10): Growth Era to Quality Era; data must stay free and open.
- https://www.cisa.gov/sites/default/files/2026-09/cve-program-establishing-a-quality-era-framework-508c.pdf (dated 2026-09-22): over 67,000 new CVEs in 2026 as of September 18; the program is "an essential public good".
- A second CISA statement of 2025-04-23 exists, but its address names a CISA official, so I did not cite it.

The JSON's `sources` list holds the 12 pages that back the most; every other fact is backed by a page above.

## What the site already had

- `ind-sec` (industry#sec-rules): one line on EPSS (daily 0 to 1, use beside KEV and CVSS), one line on ASPM and the five scanner types, why scanners disagree (backporting) and VEX's four statuses in one paragraph; KEV, BOD 26-04 and NIST's April 2026 changes. I linked it and did not repeat it.
- `docker`: scanning, `docker scout cves`, `cosign verify`, the 200-findings answer, what a clean scan does not prove. Linked.
- `pipeline` (GitLab scanners in CI) and `websec`. Linked.

## What I added

The ranking method with a worked table (practice data, no real CVE IDs), why scanners count differently (seven causes with checks), the "is my image affected" commands, VEX details, what an ASPM platform does and how to describe the integration exercise, CSPM controls, 6 questions, 7 terms (epss, cvss, vex, aspm, cspm, backporting, purl) and 1 exercise.

## Could not confirm, or left out

- BOD 26-04's middle timeline tiers: Table 1 is an image.
- The CVE program's own Q3 2026 report on cve.org: the site needs JavaScript; I did not cite it.
- Chainguard's support article on scanner discrepancies returned 403. A search summary said scanners report the multi-architecture digest without `--platform`; I did not use that claim.
- The March 2026 CVE contract renegotiation (on the site, from CSO Online): no primary source found; see changesToExisting.
- False matches: CoreSite (#1) and Salesforce (#17) matched only through the owner's CV keyword "CVE"; their postings do not name vulnerability work.
- Left out on purpose: SSVC, Grype's RISK column, Azure and Google CSPM tools, other scanners, sample API output.
