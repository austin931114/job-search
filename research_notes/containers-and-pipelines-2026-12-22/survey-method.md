# Posting survey: method and counts

Run on 2026-12-22 for `research/23-containers-and-pipelines-2026-12-22.md`.

## How the sample was made

- **Source:** the public job boards of Greenhouse, Lever and Ashby. The board list is the one the scanner in this repository uses (12,038 boards that were live).
- **Sample:** 6,000 boards drawn at random (seed 20261222). 5,565 answered. They listed 139,728 postings.
- **Kept:** US postings whose title fits one of two groups. Group 1: DevOps, SRE, platform, infrastructure, cloud, build and release engineers. Group 2: support engineers for software and cloud products.
- **Dropped:** hardware and vehicle jobs, IT help desk jobs, texts under 600 characters, and copies of the same job in another city or level (more than 85% of the word groups shared).
- **Result:** 856 postings at 496 companies: 721 in group 1 (431 companies) and 135 in group 2 (107 companies).
- **Counting:** a posting counts once per tool, if its title or text matches the pattern in the table below. Case is ignored.
- **Ranges:** the 95% range comes from redrawing whole companies 1,000 times, so one company with many postings does not decide the result.

## Limits

- These boards are used mostly by technology companies. Most large employers use other systems.
- A tool named in a posting is not a question asked in an interview.
- The Northern Virginia and DC group has 88 postings at 38 companies. Treat its numbers as a hint.
- A pattern can match the wrong thing. "Clearance" also matches "able to obtain a clearance". A random sample of matches was read by eye and was nearly all correct.
- `local-employers.csv` holds 27 Northern Virginia postings from nine large employers that use Workday. The employers were chosen by hand and the postings were found by searching for words like "devops" and "kubernetes", so tool counts there run high. 24 more postings could not be read because the sites limited requests.

## Counts

| Term | DevOps and platform | Not senior | Remote US | N. Virginia and DC | Support |
|---|---|---|---|---|---|
| Linux / Unix | 40% (35 to 44) | 46% (39 to 51) | 30% | 52% | 43% (33 to 53) |
| Networking (DNS, TCP/IP, VPC, load balancing) | 53% (49 to 58) | 55% (49 to 61) | 52% | 53% | 41% (32 to 51) |
| Troubleshoot / debug / root cause | 61% (56 to 65) | 66% (59 to 71) | 53% | 59% | 93% (89 to 97) |
| On-call / incident response | 55% (50 to 60) | 53% (46 to 61) | 61% | 34% | 52% (42 to 62) |
| Monitoring / observability | 76% (72 to 79) | 72% (67 to 77) | 83% | 67% | 43% (34 to 51) |
| Python | 66% (62 to 70) | 66% (60 to 71) | 69% | 69% | 56% (45 to 65) |
| Bash / shell | 29% (26 to 33) | 33% (27 to 38) | 22% | 41% | 27% (19 to 35) |
| Go | 31% (27 to 36) | 27% (22 to 32) | 39% | 27% | 9% (4 to 14) |
| SQL | 22% (19 to 25) | 19% (15 to 23) | 24% | 22% | 39% (28 to 49) |
| Containers (Docker or containers) | 55% (51 to 60) | 53% (48 to 59) | 50% | 75% | 24% (17 to 34) |
| Docker by name | 28% (24 to 32) | 31% (25 to 36) | 22% | 41% | 16% (9 to 25) |
| Kubernetes (any flavor) | 66% (61 to 70) | 62% (56 to 67) | 66% | 76% | 25% (16 to 34) |
| Helm | 15% (12 to 17) | 12% (8 to 16) | 12% | 24% | 5% (1 to 11) |
| Argo CD / Flux / GitOps | 22% (19 to 25) | 22% (16 to 27) | 19% | 26% | 1% (0 to 2) |
| Service mesh / Istio | 7% (6 to 10) | 6% (3 to 8) | 11% | 5% | 0% (0 to 0) |
| Infrastructure as code (any) | 68% (64 to 71) | 64% (59 to 70) | 67% | 77% | 11% (5 to 18) |
| Terraform / OpenTofu | 58% (53 to 62) | 52% (46 to 58) | 58% | 61% | 9% (3 to 16) |
| CloudFormation | 10% (7 to 13) | 11% (8 to 15) | 6% | 17% | 1% (0 to 4) |
| Pulumi | 6% (4 to 8) | 6% (4 to 9) | 10% | 1% | 0% (0 to 0) |
| Crossplane | 2% (1 to 4) | 3% (1 to 5) | 2% | 7% | 1% (0 to 2) |
| Ansible | 23% (19 to 27) | 28% (22 to 33) | 14% | 34% | 5% (2 to 9) |
| CI/CD (any wording or tool) | 63% (59 to 68) | 60% (53 to 66) | 61% | 73% | 9% (4 to 15) |
| GitHub Actions | 18% (15 to 21) | 17% (14 to 22) | 18% | 7% | 2% (0 to 5) |
| Jenkins | 14% (11 to 17) | 15% (11 to 20) | 10% | 22% | 2% (0 to 6) |
| GitLab | 17% (13 to 21) | 19% (13 to 25) | 8% | 27% | 0% (0 to 0) |
| Azure DevOps / Pipelines | 5% (3 to 7) | 6% (4 to 9) | 3% | 10% | 0% (0 to 0) |
| Secrets management / Vault | 18% (15 to 21) | 15% (11 to 19) | 17% | 20% | 1% (0 to 2) |
| AWS | 64% (59 to 68) | 60% (53 to 66) | 58% | 69% | 29% (20 to 38) |
| Azure | 31% (27 to 35) | 31% (26 to 37) | 24% | 39% | 24% (16 to 34) |
| GCP | 30% (26 to 34) | 26% (21 to 32) | 33% | 23% | 25% (17 to 35) |
| Any big cloud | 71% (67 to 76) | 66% (60 to 72) | 68% | 78% | 33% (23 to 43) |
| Ingress / API gateway / Gateway API | 6% (4 to 8) | 5% (3 to 7) | 7% | 11% | 2% (0 to 5) |
| RBAC / IAM / least privilege | 27% (23 to 30) | 23% (18 to 28) | 31% | 27% | 4% (1 to 9) |
| autoscaling | 7% (5 to 9) | 6% (4 to 9) | 11% | 5% | 1% (0 to 4) |
| operators / CRDs | 4% (2 to 6) | 3% (1 to 5) | 5% | 3% | 0% (0 to 0) |
| registry / image build / image scan | 8% (6 to 10) | 8% (5 to 11) | 6% | 17% | 1% (0 to 2) |
| secrets | 18% (16 to 21) | 15% (11 to 19) | 18% | 20% | 1% (0 to 2) |
| canary / blue-green / rollback | 12% (9 to 15) | 10% (7 to 14) | 12% | 7% | 1% (0 to 3) |
| Terraform modules | 6% (4 to 7) | 5% (3 to 8) | 6% | 3% | 0% (0 to 0) |
| drift | 6% (4 to 8) | 5% (3 to 7) | 7% | 3% | 1% (0 to 4) |
| state (Terraform) | 3% (2 to 4) | 2% (1 to 4) | 3% | 5% | 0% (0 to 0) |
| pipelines | 59% (55 to 63) | 57% (52 to 62) | 56% | 61% | 12% (6 to 18) |
| runbooks / documentation | 38% (34 to 42) | 39% (34 to 45) | 35% | 36% | 74% (66 to 83) |
| SLO / SLA / error budget | 21% (18 to 25) | 17% (12 to 21) | 24% | 15% | 24% (16 to 31) |
| Kafka / Spark / Airflow | 14% (11 to 18) | 12% (9 to 17) | 14% | 9% | 9% (3 to 15) |
| GPU / ML / LLM / inference | 36% (31 to 41) | 29% (23 to 36) | 40% | 26% | 25% (16 to 35) |
| Clearance wording | 22% (17 to 29) | 29% (19 to 38) | 7% | 78% | 8% (4 to 14) |

## Patterns

| Term | Pattern (regular expression) |
|---|---|
| Linux / Unix | `\blinux\b\|\bunix\b\|\brhel\b\|red hat enterprise\|ubuntu` |
| Networking (DNS, TCP/IP, VPC, load balancing) | `\bdns\b\|tcp/?ip\|\bvpcs?\b\|load.?balanc\|networking\|firewall\|\bvpn\b` |
| Troubleshoot / debug / root cause | `troubleshoot\|debug\|root.?cause\|diagnos` |
| On-call / incident response | `on.?call\|incident` |
| Monitoring / observability | `monitoring\|observab\|prometheus\|grafana\|datadog\|splunk\|cloudwatch\|new relic\|opentelemetry` |
| Python | `\bpython\b` |
| Bash / shell | `\bbash\b\|shell script\|\bshell\b` |
| Go | `\bgolang\b\|\bgo\b(?=[,/;) ]+(?:python\|java\|rust\|ruby\|c\+\+\|or\|and\|bash\|typescript))\|(?:python\|java\|rust\|bash)[,/ ]+(?:or \|and )?go\b` |
| SQL | `\bsql\b\|postgres\|mysql` |
| Containers (Docker or containers) | `\bdocker\w*\|\bcontaineri[sz]\w*\|\bcontainers?\b\|\bpodman\b\|containerd` |
| Docker by name | `\bdocker\w*` |
| Kubernetes (any flavor) | `kubernetes\|\bk8s\b\|\beks\b\|\baks\b\|\bgke\b\|openshift\|rancher\|\bkubectl\b` |
| Helm | `\bhelm\b` |
| Argo CD / Flux / GitOps | `\bargo\s?cd\b\|\bargo\b\|\bflux(cd)?\b\|gitops` |
| Service mesh / Istio | `istio\|service mesh\|linkerd\|envoy` |
| Infrastructure as code (any) | `infrastructure.as.code\|\biac\b\|terraform\|opentofu\|cloudformation\|pulumi\|\bcdk\b\|\bbicep\b\|crossplane` |
| Terraform / OpenTofu | `terraform\|opentofu` |
| CloudFormation | `cloud\s?formation` |
| Pulumi | `pulumi` |
| Crossplane | `crossplane` |
| Ansible | `\bansible\b` |
| CI/CD (any wording or tool) | `\bci\s?/\s?cd\b\|\bcicd\b\|continuous (integration\|delivery\|deployment)\|github actions\|jenkins\|gitlab\|circle\s?ci\|azure devops\|azure pipelines\|teamcity\|buildkite\|bamboo\|tekton` |
| GitHub Actions | `github actions` |
| Jenkins | `jenkins` |
| GitLab | `gitlab` |
| Azure DevOps / Pipelines | `azure devops\|azure pipelines` |
| Secrets management / Vault | `\bvault\b\|secrets? manage` |
| AWS | `\baws\b\|amazon web services` |
| Azure | `\bazure\b` |
| GCP | `\bgcp\b\|google cloud` |
| Any big cloud | `\baws\b\|amazon web services\|\bazure\b\|\bgcp\b\|google cloud` |
| Ingress / API gateway / Gateway API | `\bingress\b\|api gateway\|gateway api` |
| RBAC / IAM / least privilege | `\brbac\b\|\biam\b\|least.privilege` |
| autoscaling | `auto.?scal` |
| operators / CRDs | `\bcrds?\b\|kubernetes operators?\|custom (resource\|controllers?\|operators?)` |
| registry / image build / image scan | `container registr\|\becr\b\|\bacr\b\|artifactory\|image (build\|scan\|pipeline\|registry\|harden)\|docker ?file\|\btrivy\b\|harbor` |
| secrets | `secrets?.{0,20}(manage\|rotat\|stor\|vault)\|\bvault\b` |
| canary / blue-green / rollback | `canary\|blue.?/?green\|roll.?backs?\|progressive delivery` |
| Terraform modules | `terraform.{0,60}modules?\|modules?.{0,40}terraform` |
| drift | `\bdrift\b` |
| state (Terraform) | `(terraform\|iac).{0,60}\bstate\b\|state (files?\|management\|lock)` |
| pipelines | `pipelines?` |
| runbooks / documentation | `run.?books?\|documentation\|knowledge base` |
| SLO / SLA / error budget | `\bslos?\b\|\bslas?\b\|\bslis?\b\|error budget` |
| Kafka / Spark / Airflow | `kafka\|spark\|airflow` |
| GPU / ML / LLM / inference | `\bgpus?\b\|machine learning\|\bllms?\b\|inference\|mlops\|\bml\b` |
| Clearance wording | `security clearance\|top secret\|\bts/sci\b\|secret clearance\|active clearance\|\bpolygraph\b\|public trust\|clearance` |

## More terms, counted on 2026-12-23

For the tags of three topics in the DevOps guide (`git`, `drain` and `windows`), the 721 DevOps and platform links were opened again through the job boards' public pages. 623 postings, at 391 companies, were still readable, 70 of them in Northern Virginia and DC. So these shares rest on fewer postings than the table above. As a check, six columns of the first count were repeated the same way, and at least 99.4% of the postings gave the same answer.

| Term | DevOps and platform | N. Virginia and DC | Pattern |
|---|---|---|---|
| Git by name | 77 of 623 (12%) | 11 of 70 | `\bgit\b` |
| Git, version control or source control | 103 of 623 (17%) | 14 of 70 | `\bgit\b\|version control\|source control` |
| Upgrades of a cluster | 23 of 623 (4%) | 3 of 70 | a word for a cluster and "upgrad" within 60 characters, in one sentence |
| PowerShell | 59 of 623 (9%) | 14 of 70 | `powershell` |

## Files

- `postings.csv`: the 856 postings with company, title, location, link and one column per term (1 = named). No posting text is stored.
- `local-employers.csv`: the 27 local postings, in the same form.
- `research-run.md`: the report of the automated research run.
- `fact-check.md`: what four independent checks of the guide found, and what was changed.
