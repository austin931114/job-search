# Counts for research/44 (generated 2026-12-23 from bank-all.tsv and the map-*.md files; regenerated after 3 rows were closed later the same day: SRE-94, TSEC-17, TSEA-38)

Columns of the score tables: group, rows, before Covered, before Shallow, before Missing, after Covered, after Shallow, after Missing.

```
bank 481 scored 481 unscored 0 

ALL
all	481	229	190	62	449	19	13

ROLE GROUP
TSE	177	105	44	28	164	6	7
SRE	116	36	63	17	109	3	4
DevOps-platform	93	49	43	1	87	6	0
TAM	48	20	18	10	45	2	1
IT	47	19	22	6	44	2	1

FAMILY
SUP	161	98	46	17	148	5	8
LINUX	115	43	61	11	110	5	0
DEVOPS	86	39	37	10	81	4	1
NET	61	25	27	9	55	2	4
DB	34	17	10	7	32	2	0
IT	24	7	9	8	23	1	0

SOURCE TYPE
glassdoor	158	88	48	22	146	5	7
vendor	113	57	39	17	111	1	1
blog	60	25	32	3	56	3	1
other	54	34	13	7	47	5	2
leetcode	36	3	23	10	31	3	2
medium	29	12	16	1	28	1	0
1p3a	15	4	10	1	15	0	0
blind	12	4	8	0	12	0	0
employer	4	2	1	1	3	1	0
```

## Source type by role group (rows)

```
source	TSE	TAM	DevOps-platform	SRE	IT	total
blog	0	0	29	31	0	60
blind	0	0	0	12	0	12
vendor	40	15	17	26	15	113
1p3a	0	0	0	15	0	15
medium	11	0	18	0	0	29
other	46	0	8	0	0	54
employer	4	0	0	0	0	4
glassdoor	76	33	17	0	32	158
leetcode	0	0	4	32	0	36
```

## Year of the report (rows)

```
2024	136
2025	220
2026	125
```

## Read how (rows)

```
page	163
browser	135
snippet	183
```

## Employers with 8 or more rows

```
59	Google
51	Microsoft
42	Meta
29	Not named
18	Cloudflare
17	not shown
14	Datadog
13	Snowflake
13	Apple
12	MongoDB
10	Bloomberg
10	Atlassian
9	Vendor guide
9	Siemens
9	Salesforce
9	Redis
8	New Relic
```

## Topics ranked by rows (a row counts in every topic whose tags it carries)

rank | topic | rows | role groups | before C/S/M | after C/S/M | rows not Covered after

```
1 | Troubleshooting a broken system out loud | 65 | TSE 30, SRE 13, IT 12, DevOps-platform 10 | 35/23/7 | 65/0/0 | 
2 | Kubernetes: architecture and broken pods | 38 | DevOps-platform 33, SRE 3, TSE 2 | 23/15/0 | 37/1/0 | DEV-67:S
3 | Linux commands, a slow server, a full disk | 38 | SRE 17, TSE 13, DevOps-platform 8 | 21/15/2 | 38/0/0 | 
4 | Walk me through your resume, yourself, a project | 37 | TSE 14, DevOps-platform 9, IT 6, SRE 5, TAM 3 | 32/4/1 | 37/0/0 | 
5 | The employer's own product | 36 | TSE 26, TAM 8, IT 2 | 7/11/18 | 25/5/6 | IT-14:S IT-16:M TAM-25:M TAM-32:S TAM-44:S TSEA-27:M TSEA-28:M TSEA-29:M TSEA-34:S TSEC-60:M TSED-48:S
6 | Practical scripts: parse a log or file, automate a task | 35 | SRE 19, DevOps-platform 9, TSE 6, TAM 1 | 16/15/4 | 32/1/2 | SRE-89:M SRE-90:M TSEA-34:S
7 | Docker and CI/CD pipelines | 35 | DevOps-platform 26, SRE 5, TSE 3, TAM 1 | 21/13/1 | 34/1/0 | DEV-68:S
8 | Behavioral stories: conflict, mistakes, hard projects | 33 | TAM 9, IT 8, TSE 7, SRE 6, DevOps-platform 3 | 15/15/3 | 33/0/0 | 
9 | Algorithm puzzles (easy to medium) | 32 | SRE 22, DevOps-platform 5, TSE 5 | 11/15/6 | 29/3/0 | DEV-68:S DEV-70:S SRE-34:S
10 | Monitoring, SLOs and incidents | 29 | SRE 12, TAM 7, DevOps-platform 4, IT 3, TSE 3 | 9/15/5 | 29/0/0 | 
11 | Windows, Active Directory, Microsoft 365, PCs | 29 | IT 18, TSE 9, TAM 2 | 8/12/9 | 28/1/0 | TAM-32:S
12 | Networking basics: DNS, TCP and UDP, the OSI layers, a URL | 28 | TSE 14, SRE 8, DevOps-platform 4, IT 2 | 13/13/2 | 26/2/0 | DEV-13:S SRE-49:S
13 | Cloud services: AWS, Azure, GCP; Terraform | 28 | DevOps-platform 23, TSE 3, TAM 2 | 12/13/3 | 24/3/1 | DEV-13:S DEV-15:S DEV-16:S TAM-25:M
14 | Infrastructure design and scale | 27 | SRE 14, DevOps-platform 8, TSE 3, TAM 2 | 8/15/4 | 25/2/0 | DEV-67:S SRE-93:S
15 | Network tools, load balancers and proxies | 26 | TSE 10, DevOps-platform 5, IT 5, SRE 5, TAM 1 | 7/17/2 | 24/0/2 | SRE-89:M SRE-90:M
16 | IP addressing, subnets, routing, VPN, DHCP, Wi-Fi | 25 | DevOps-platform 7, IT 7, TSE 6, SRE 5 | 6/14/5 | 23/2/0 | DEV-15:S DEV-16:S
17 | Linux internals and processes | 22 | SRE 19, DevOps-platform 2, TSE 1 | 3/18/1 | 22/0/0 | 
18 | SQL and database troubleshooting | 22 | TSE 20, SRE 1, TAM 1 | 14/7/1 | 22/0/0 | 
19 | Security and sign-in: encryption, TLS, SSO, OAuth | 21 | TSE 8, DevOps-platform 6, IT 3, TAM 3, SRE 1 | 10/7/4 | 19/1/1 | IT-16:M TSED-52:S
20 | A difficult or angry customer | 17 | TSE 7, IT 6, TAM 4 | 16/1/0 | 17/0/0 | 
21 | TAM account work: adoption, churn, reviews, presentations | 16 | TAM 16 | 3/10/3 | 16/0/0 | 
22 | Why this company and this job | 15 | DevOps-platform 4, TAM 4, IT 3, SRE 3, TSE 1 | 11/4/0 | 15/0/0 | 
23 | Prioritizing, escalating, many tickets | 13 | TSE 6, IT 4, TAM 3 | 7/4/2 | 13/0/0 | 
24 | Explaining to a non-technical person | 10 | IT 4, TAM 3, TSE 2, SRE 1 | 6/4/0 | 10/0/0 | 
```

Added by the review, 2026-12-23: the tag sets behind four topics whose names don't say them, found by recounting until all 24 rows matched. Topic 3 = linux-cmd, linux-perf, linux-disk, linux-logs. Topic 11 = win-ad, win-os, m365, hw-pc, it-remote, itil-ticket, it-security. Topic 12 = net-dns, net-tcp, net-osi, net-url (net-http is in none of the 15 most asked topics). Topic 15 = net-tools, net-lb. The "after" columns are the counts of the fill; the review changed some rows later the same day (research/44, section 11).
