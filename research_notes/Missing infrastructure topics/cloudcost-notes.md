# Notes for drafts/cloudcost.json (gaps-infra, 2026-12-23)

Section: Cloud and storage cost: allocation, showback and chargeback, shared clusters, and commitments (index item 11 of `index-acquia-to-ellkay.md`).
Validator: `OK: 6 questions, 8 terms, 2 exercises, quick review 597 words, deep dive 2005 words.`

## Sources opened (all read 2026-12-23)

AWS documentation:
- https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html : cost types (unblended, net unblended, amortized, net amortized, blended; Billed, Contracted, List, Public on-demand and Public equivalent billed cost added November 2026, values from November 2026 on). RI fees show as a spike on the day charged unless amortized; the RI example gives an effective daily rate. "Show only untagged resources".
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html : billing data is cash basis; a one-year All Upfront Savings Plan bought in September is charged in full in September and the amortized view spreads it across the term; invoices Issued when the period closes, Pending before; Cost Explorer splits EC2 into "EC2 - Instances" and "EC2 - Other" (NAT gateways and EBS sit in EC2 - Other).
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html : activation in the management or a standalone account, up to 24 hours, case-sensitive keys, 20 keys per API request.
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html : backfill applies activation status to the current month and up to 12 earlier months; it does not add tags to past usage; one request at a time, at most once every 24 hours.
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html : rule types, Is absent, inherited values, default value, effective from the start of the current month, up to 24 hours to process.
- https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html : proportional, fixed and even split; results show only on the cost categories details page, not in the CUR or Cost Explorer.
- https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html and https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html : EKS, ECS and AWS PCS; amortized instance cost; max of reserved and used CPU and memory; 9 to 1 weight from Fargate prices; unused cost given to pods in proportion; worked example.
- https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html : CUR 2.0, FOCUS 1.2 and 1.0 with AWS columns, carbon export.
- https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html, plan-types.html, sp-ris.html, sp-applying.html, sp-recommendations.html, ce-sp-cr-metrics.html : terms (365 and 1,095 days), payment options, four plan types and their maximum discounts, Database Savings Plans (announced 2025-12-02, one-year no upfront per https://aws.amazon.com/about-aws/whats-new/2025/12/database-savings-plans-savings), order of application, hourly use-it-or-lose-it, recommendations include plans you own, coverage formula with the 9 of 10 instances example.
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html : Standard against Convertible RIs.
- https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html : 13 months, 18-month forecast, 24-hour refresh, $0.01 per paginated API request.
- https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html : anomaly detection on net unblended cost, about three runs a day, up to 24 hours, 10 days of history for a new service, ranked root causes.
- https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html : budget types, up to three updates a day, budget actions.
- https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/measuring-tagging-effectiveness-and-driving-improvements.html : measure tagging by charges.
- https://wa.aws.amazon.com/saas.question.COST_2.en.html : cost per tenant from consumption percentages applied to infrastructure cost (used for background only).
- Prices: https://aws.amazon.com/s3/pricing/ (100 GB a month free out, free transfer to CloudFront) and the public price list files https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/us-east-1/index.json (published 2026-12-16) and https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/us-east-1/index.json (published 2026-12-14): S3 Standard $0.023 per GB-month for the first 50 TB; internet transfer out $0.09 per GB for the first 10 TB beyond the free tier, then $0.085 for the next 40 TB. The S3 pricing page renders no numbers without scripts, so the numbers come from the price list.
- https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/ (2024-03-05, updated 2026-10-08): transfer-out waiver when leaving AWS, through Support; 1 TB a month free out of CloudFront.
- re:Post (AWS community, used only to confirm the usage type name `NatGateway-Bytes` under EC2-Other): https://repost.aws/questions/QUuibeZLDnSmajtjKm1cAvEg/how-can-i-know-what-my-nat-gateway-consumption-is

FinOps Foundation:
- https://www.finops.org/framework/ (domains, capabilities, personas; poster v3, March 2026).
- https://www.finops.org/framework/capabilities/invoicing-chargeback/ , allocation/ , rate-optimization/ , anomaly-management/ , forecasting/ , unit-economics/
- https://www.finops.org/wg/percentage-of-costs-associated-with-untagged-csp-cloud-resources/ (updated 2026-03-17): untagged KPI, under 10 percent as an initial goal.
- https://focus.finops.org/ and https://www.finops.org/insights/introducing-focus-1-5/ (2026-12-10): FOCUS 1.5 ratified 2026-12-03; provider support list.

Other vendors and projects:
- https://www.opencost.io/docs/specification , https://opencost.io/docs/ , https://www.cncf.io/projects/opencost/ (incubating since 2024-10-25).
- https://www.ibm.com/products/kubecost (IBM Kubecost; began as open source). kubecost.com redirects to apptio.com. The IBM newsroom post of 2024-09-17 on the acquisition was seen in search only, so the draft says only that Kubecost is now an IBM product.
- CloudZero docs: https://docs.cloudzero.com/docs/splitting-shared-costs , https://docs.cloudzero.com/docs/cloudzero-glossary , https://docs.cloudzero.com/docs/cost-types.md (Real Cost: starts with discounted amortized cost and drops taxes, support fees and unused RI and Savings Plan portions), https://docs.cloudzero.com/docs/kubernetes.md , https://docs.cloudzero.com/docs/unit-economics.md
- https://www.backblaze.com/cloud-storage/pricing : $6.95 per TB a month, egress free up to three times the average stored, then $0.01 per GB, free through CDN and compute partners.

## What the site already had (not repeated)

- `ind-dc`: a line that commitments lower AWS prices; the Backblaze B2 bill drill (200 TB stored, 800 TB downloaded, $3,390). The draft compares B2 with S3 and links to `ind-dc` for the B2 bill.
- `ind-saas`: allocate by tags, divide by a business unit, FOCUS since 1.5 covers AI tokens (checked: consistent with FOCUS 1.5).
- `design-how`: where to look when a bill doubles; an 80 percent budget alert and tags. `design-cloud`: a commitment for the steady base comes later. `azure`: the `azure-budget` term.
- `k8s`: requests against use, "90% reserved and 20% busy", the cluster bill that doubled.
- `capex` and `pm-forecast`: the accrual entry and its reversal. `warehouse`, `aicost`: Snowflake and AI cost.
- Existing term ids used in `see`: `unit-economics`, `ddb-reserved-capacity`.

## What I added

The allocation method, tag coverage as a number and how to raise it, shared cluster splitting (AWS split cost allocation data, OpenCost, CloudZero), a worked $100,000 bill with a prepaid Savings Plan and a showback table, commitment types and sizing (coverage, utilization, order of use, 9-month break-even, effective savings rate), month-end accruals for usage bills, anomaly alert triage, a driver-based forecast and unit cost, storage egress (B2 against S3 with numbers), and a tools table. 6 questions, 8 terms (showback, chargeback, amortized-cost, savings-plan, reserved-instance, cost-allocation-tag, split-cost-allocation-data, focus-spec), 2 exercises.

## Things the lead should know

- The premise that "tags are not applied to past costs" is right about tags, but AWS has offered a backfill since March 2024 that applies a key's activation status to up to 12 past months. The draft says both.
- The Savings Plan example uses an hourly spread ($10 an hour, 720 hours in November, $7,200). The invoice page says the amortized view spreads a one-year plan "evenly across the 12 months", which would give $7,300; Cost Explorer's own RI example shows an effective daily rate, so the hourly figure is the one the data uses. Keep the wording "the hours it covers" if this is edited.
- The term `chargeback` is marked `local: true`, because the site already uses "chargebacks" for card disputes (`interview coding#reconcile`, exercise `pd-12`). The term's `vs` field says so.
- `focus-spec` matches only "focus data", "focus specification" and the full name, because "focus" is a common word on the site.
- Carrot (#55) and Roo (#201) in the lead's list name retirement savings plans, a benefit, not cloud cost. Twilio (#44, inference cost), Bold Orange (#84) and Boomi (#159, Snowflake cost) are data-ai and are covered by `aicost` and `warehouse`; tagged data-ai Less important here.
- Tier for solutions is More important because the Backblaze posting names pricing and free egress against AWS; the allocation parts are deeper detail for that role. Parts carry a single tier, set for the role that needs them most.

## Left out, and why

- SQL on CUR 2.0 columns: I did not open the CUR 2.0 data dictionary, so no column names are given.
- The FinOps Foundation's "utilization upper-waterline around 80% for steady-state usage" sentence (resource-based commitments): its meaning was unclear, so it is not used.
- GCP committed use discounts, Azure reservations and Snowflake capacity contracts: not opened; only Acquia mentions GCP and Snowflake, for accruals.
- AWS Compute Optimizer and rightsizing method: not opened; rightsizing is named only as removing waste and oversized requests.
- The CloudZero blog page on showback against chargeback returned 404; the FinOps Foundation page is used instead.

## After the site merge (2026-12-23, evening)

The site already has the subject `cloud-cost` from this draft, so the validator reported "subject id cloud-cost exists". I set `subject.fit` to `cloud-cost` and changed nothing else. The draft validates again: `OK: 6 questions, 8 terms, 2 exercises, quick review 597 words, deep dive 2005 words.`
