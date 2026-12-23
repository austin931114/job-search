# Ranking the missing infrastructure topics (2026-12-23)

Working note for `research/49-gaps-infra-2026-12-23.md`. It says how the 15 topics were put in order, so that the most needed ones were written first.

## What was counted

- Open applications only: rows of `career-data/data/applications.md` with status Applied, Interview or Assessment, minus the postings known to be closed (tracker numbers 20, 37, 40, 51 and 54). That left 120 open applications.
- For each open application, the saved posting (`career-data/jds/`), or the report when no posting was saved (10 cases; the CV keyword lines in those reports were left out so they would not count as the employer's words).
- Two counts per topic:
  1. **Postings**: open postings whose text names the topic (keyword patterns, checked by hand for the small counts).
  2. **Cards**: employer cards in `career-data/interview-prep/` whose "Missing from the site" line names the topic.

## Counts

| Topic | Open postings | Cards that list it as missing |
|---|---|---|
| CI services and build machines, with safe database changes in release pipelines | 27 | 6 (CircleCI 22, Alarm.com 110, Deepgram 158, PointClickCare 157, Vantage 3, Woolpert 66) |
| Web app basics: frontend, and Python web backends with Django | 26 (frontend) and 5 (Django) | 6 (Canvas Medical 101, Chooch 146, Lumen 96, Micron 46, Navy Federal 13, Optum 47) |
| Access lifecycle: joiner, mover, leaver | 28 (broad pattern: provisioning, offboarding, access reviews) | 8 (Alarm.com 69, Coinbase 138, Deepgram 158, Sardine 168, TherapyNotes 91, Torc 83, vCluster 64, Verisign 39) |
| Running Kubernetes yourself (RKE2, Rancher, kubeadm) against managed services | 6 that need self-run clusters (21 name Kubernetes at all) | 7 (Alarm.com 110, Appian 154, CircleCI 22, NICE 184, Optum 47, Yugabyte 7, Zero Networks 198) |
| Observability tools by name, OpenTelemetry and sampling | 15 | 4 open (Honeycomb 9, Nash 85, Spreedly 56, SentiLink 135); Navy Federal 40 is closed |
| GPU infrastructure | 6 | 13 (some of these name GPUs only in passing) |
| Building an MCP server | 9 | 5 (Adaption 93, Databento 161, Shopify 24, Sovos 82, vCluster 64) |
| Windows administration: PowerShell and Active Directory | 8 | 5 |
| Proxy and SDK debugging on web and mobile | 7 | 4 (Confiant 73, OpenX 48, Spreedly 56, Testlio 166) |
| Vulnerability management: EPSS and ASPM | 7 | 3 (ArmorCode 140, Chainguard 36, CircleCI 22) |
| Patch management at scale | 3 | 5 open (Micron 46, Nash 85, RFA 149, TherapyNotes 91, Verisign 39); Navy Federal 40 is closed |
| Cloud and storage cost: allocation, showback, chargeback | 5 | 3 (Acquia 148, Backblaze 8, Inovalon 75) |
| Object storage outside AWS | 2 | 3 (Backblaze 8, Comcast 5, Vantage 3) |
| Distributed SQL internals | 2 | 2 (SingleStore 11, Yugabyte 7) |
| Data center facility data and design stages | 1 | 2 (Vantage 3, Vultr 26) |

## Order used

1. CI services and safe database releases
2. Web app basics (frontend, Django)
3. Access lifecycle
4. Running Kubernetes yourself
5. Observability tools and OpenTelemetry
6. GPU infrastructure
7. Building an MCP server
8. Windows administration
9. Proxy and SDK debugging
10. Vulnerability management
11. Patch management
12. Cloud and storage cost
13. Object storage outside AWS
14. Distributed SQL internals
15. Data center facility data

Two topics were split in two sections each, because they are different skills that different jobs need: CI services and safe database releases; frontend basics and Django. That makes 17 sections.

## How the tags were set

- The task brief says: More important when the rounds of open applications test it, Less important when a posting names it but no known round tests it, Can skip only with evidence.
- The owner's own rule (given 2026-12-23) is stricter on the low end: when the evidence is thin, tag by the posting. More important if an open posting names the topic, otherwise Less important. No cap on More important. "Nothing found" is a fact about the search, not proof that a test skips a topic.
- Where the two differ, the owner's rule was used. So a topic an open posting of that role names is More important for that role, even when no candidate report shows a round that tests it.
- Study sheets are per job family, and one family holds many employers. A new subject goes on a family's round as More important when an open posting in that family names the topic, at the end of the More list so the items already there keep their order, with the employers named in its reason. Otherwise it goes on as Less important.
- Exceptions and judgment calls:
  - GPU clusters is More important on the support and data center technician tech rounds, because the Vultr Forward Deployed Engineer card sends its prep to those two sheets. No support or technician posting names GPUs, so for other support interviews it is extra reading; change it to Less important if that gets in the way.
  - A topic a posting names only as a plus, or as one of two choices, stays Less important: PowerShell for PointClickCare ("Bash or PowerShell", a plus), and Slurm or Kubernetes for Vultr's Forward Deployed Engineer (a plus). Under the owner's rule these could be More important.

## Corrections after the sections were written

The first counts came from keyword patterns. The section authors read each card and posting, and found these:

- CI: 21 open postings name CI/CD or a CI tool by hand count, not 27. Deepgram (158) matched by keyword only; its Missing items are people systems and onboarding, and Access lifecycle covers the identity part.
- Web app basics: Micron (46) matched only on a fab's "front end". Optum (47) lists "Angular basics", which Frontend basics now covers.
- Access lifecycle: Coinbase (138) names asset lifecycle operations, not access.
- Running Kubernetes yourself: NICE (184), Optum (47) and Zero Networks (198) have no Kubernetes item in their Missing lines. Zero Networks' Windows Firewall and service account items are in Windows administration.
- Observability: Spreedly (56) lists Sentry with Rails and Sidekiq stack traces, which no section covers. SentiLink (135) matched by keyword only.
- Building an MCP server: Databento (161) names MCP only in the owner's own experience, and Shopify's (24) Checkout MCP is a product, not a build skill.
- Patch management: Micron (46) and Nash (85) matched only because "dispatch" contains "patch". The cards it covers are RFA (149), Sardine (168), TherapyNotes (91) and Verisign (39).
- Object storage: Vantage (3) matched "minio" inside "Dominion"; its Missing line has nothing on object storage.
- GPU infrastructure: six cards have a GPU item in their Missing part (Backblaze 8, Nebius 97, Twilio 44, Verisign 39, and Vultr's Forward Deployed Engineer 100 and TPM 26), and the section covers all six, plus background for vCluster (64). The other cards in the first count name GPUs elsewhere on the card.

The order of the sections did not change.
