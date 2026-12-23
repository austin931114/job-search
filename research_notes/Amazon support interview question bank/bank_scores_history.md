# Question bank scores at three states of the study site

Built 2026-12-23. The same 204 rows as bank_scores_before.md in this folder (ids B001 to B204), scored against the study site at three git commits. The scores at dc9caf9 are the ones in bank_scores_before.md. Times are EST.

| commit | date and time | state of the site |
|---|---|---|
| 790a612 | 2026-12-16, 15:54 | The day of the online assessment |
| f19cd33 | 2026-12-21, 23:04 | The last commit before 10:00 on 2026-12-22, so the site as it stood that morning, before the Deployment guide was written that afternoon |
| dc9caf9 | 2026-12-23, 12:13 | The site scored in bank_scores_before.md |

What the support role held at the two older commits:

- 790a612: 9 guide sections (Networking; Linux; Leadership Principles; Support practice and incident handling; Big data; Analytics; AI and machine learning; Databases; AWS core, access, and networking). Each is one page of short lines with 3 Check yourself questions. 166 quiz questions and 29 work simulation items. No interview guides, and nothing on deployment tools, containers, pipelines, API Gateway or SQS.
- f19cd33: the same 9 sections, unchanged, plus 3 new ones (Spark: how a job runs and why it fails; Hadoop, YARN, Hive and HBase; Networking in depth) and 113 more quiz questions, 279 in all. Still no interview guides and no deployment material.

How the scores were set. The rule is the one in bank_scores_before.md. Three points decided the older scores. A quiz question or Check yourself question counted as the deeper level only when it applied the guide's point to a case, not when it asked the same fact again. Items of other roles were not counted, because at both older commits the support pages hid them unless the reader turned on a switch. No row scores higher at an older commit than at a later one.

## Counts

| area | rows | 790a612 Covered | 790a612 Shallow | 790a612 Missing | f19cd33 Covered | f19cd33 Shallow | f19cd33 Missing | dc9caf9 Covered | dc9caf9 Shallow | dc9caf9 Missing |
|---|---|---|---|---|---|---|---|---|---|---|
| **All areas** | 204 | 68 | 45 | 91 | 80 | 42 | 82 | 164 | 35 | 5 |
| Deployment | 47 | 0 | 6 | 41 | 0 | 7 | 40 | 31 | 16 | 0 |
| Web | 42 | 12 | 9 | 21 | 12 | 10 | 20 | 40 | 2 | 0 |
| Networking | 28 | 19 | 3 | 6 | 23 | 2 | 3 | 26 | 1 | 1 |
| Linux and OS | 32 | 12 | 9 | 11 | 13 | 8 | 11 | 24 | 6 | 2 |
| Troubleshooting | 10 | 6 | 2 | 2 | 6 | 2 | 2 | 10 | 0 | 0 |
| Scripting | 4 | 0 | 2 | 2 | 0 | 2 | 2 | 3 | 1 | 0 |
| Data | 26 | 10 | 10 | 6 | 17 | 7 | 2 | 17 | 7 | 2 |
| Databases | 11 | 6 | 3 | 2 | 6 | 3 | 2 | 10 | 1 | 0 |
| AI and ML | 4 | 3 | 1 | 0 | 3 | 1 | 0 | 3 | 1 | 0 |

From 790a612 to f19cd33, 18 rows moved up: Deployment 1 (B007); Web 1 (B084); Networking 5 (B097, B102, B108, B111, B113); Linux and OS 1 (B125); Data 10 (B165, B167, B169, B172, B173, B174, B175, B179, B180, B186).

From f19cd33 to dc9caf9, 108 rows moved up: Deployment 46 (B001, B002, B003, B004, B005, B006, B007, B008, B009, B010, B011, B012, B013, B014, B015, B016, B017, B018, B019, B020, B021, B022, B023, B024, B025, B026, B027, B028, B029, B030, B031, B032, B033, B034, B035, B036, B037, B038, B039, B041, B042, B043, B044, B045, B046, B047); Web 30 (B048, B052, B053, B054, B055, B057, B058, B060, B061, B062, B064, B065, B066, B067, B068, B069, B070, B071, B072, B073, B076, B079, B080, B082, B083, B084, B085, B087, B088, B089); Networking 4 (B094, B095, B102, B116); Linux and OS 15 (B124, B126, B127, B128, B129, B132, B133, B134, B136, B137, B138, B139, B140, B145, B146); Troubleshooting 4 (B156, B157, B158, B159); Scripting 4 (B160, B161, B162, B163); Databases 5 (B191, B192, B193, B194, B196).

## Scores by row

| id | area | score at 790a612 | score at f19cd33 | score at dc9caf9 |
|---|---|---|---|---|
| B001 | Deployment | Missing | Missing | Covered |
| B002 | Deployment | Missing | Missing | Shallow |
| B003 | Deployment | Missing | Missing | Covered |
| B004 | Deployment | Missing | Missing | Covered |
| B005 | Deployment | Missing | Missing | Covered |
| B006 | Deployment | Missing | Missing | Covered |
| B007 | Deployment | Missing | Shallow | Covered |
| B008 | Deployment | Missing | Missing | Covered |
| B009 | Deployment | Missing | Missing | Covered |
| B010 | Deployment | Missing | Missing | Covered |
| B011 | Deployment | Shallow | Shallow | Covered |
| B012 | Deployment | Shallow | Shallow | Covered |
| B013 | Deployment | Missing | Missing | Covered |
| B014 | Deployment | Shallow | Shallow | Covered |
| B015 | Deployment | Missing | Missing | Shallow |
| B016 | Deployment | Missing | Missing | Shallow |
| B017 | Deployment | Missing | Missing | Shallow |
| B018 | Deployment | Missing | Missing | Covered |
| B019 | Deployment | Missing | Missing | Covered |
| B020 | Deployment | Missing | Missing | Covered |
| B021 | Deployment | Missing | Missing | Covered |
| B022 | Deployment | Missing | Missing | Covered |
| B023 | Deployment | Missing | Missing | Covered |
| B024 | Deployment | Missing | Missing | Shallow |
| B025 | Deployment | Missing | Missing | Shallow |
| B026 | Deployment | Missing | Missing | Covered |
| B027 | Deployment | Missing | Missing | Shallow |
| B028 | Deployment | Missing | Missing | Shallow |
| B029 | Deployment | Missing | Missing | Shallow |
| B030 | Deployment | Missing | Missing | Covered |
| B031 | Deployment | Missing | Missing | Shallow |
| B032 | Deployment | Missing | Missing | Shallow |
| B033 | Deployment | Missing | Missing | Covered |
| B034 | Deployment | Missing | Missing | Covered |
| B035 | Deployment | Missing | Missing | Covered |
| B036 | Deployment | Missing | Missing | Covered |
| B037 | Deployment | Missing | Missing | Shallow |
| B038 | Deployment | Missing | Missing | Shallow |
| B039 | Deployment | Missing | Missing | Covered |
| B040 | Deployment | Shallow | Shallow | Shallow |
| B041 | Deployment | Missing | Missing | Covered |
| B042 | Deployment | Missing | Missing | Covered |
| B043 | Deployment | Missing | Missing | Shallow |
| B044 | Deployment | Shallow | Shallow | Covered |
| B045 | Deployment | Missing | Missing | Covered |
| B046 | Deployment | Shallow | Shallow | Covered |
| B047 | Deployment | Missing | Missing | Shallow |
| B048 | Web | Missing | Missing | Covered |
| B049 | Web | Covered | Covered | Covered |
| B050 | Web | Covered | Covered | Covered |
| B051 | Web | Covered | Covered | Covered |
| B052 | Web | Missing | Missing | Covered |
| B053 | Web | Shallow | Shallow | Covered |
| B054 | Web | Missing | Missing | Covered |
| B055 | Web | Missing | Missing | Covered |
| B056 | Web | Covered | Covered | Covered |
| B057 | Web | Missing | Missing | Covered |
| B058 | Web | Shallow | Shallow | Covered |
| B059 | Web | Covered | Covered | Covered |
| B060 | Web | Missing | Missing | Covered |
| B061 | Web | Missing | Missing | Covered |
| B062 | Web | Shallow | Shallow | Covered |
| B063 | Web | Covered | Covered | Covered |
| B064 | Web | Missing | Missing | Covered |
| B065 | Web | Missing | Missing | Covered |
| B066 | Web | Missing | Missing | Shallow |
| B067 | Web | Missing | Missing | Covered |
| B068 | Web | Missing | Missing | Covered |
| B069 | Web | Missing | Missing | Covered |
| B070 | Web | Missing | Missing | Covered |
| B071 | Web | Shallow | Shallow | Covered |
| B072 | Web | Missing | Missing | Covered |
| B073 | Web | Missing | Missing | Covered |
| B074 | Web | Covered | Covered | Covered |
| B075 | Web | Covered | Covered | Covered |
| B076 | Web | Missing | Missing | Shallow |
| B077 | Web | Covered | Covered | Covered |
| B078 | Web | Covered | Covered | Covered |
| B079 | Web | Shallow | Shallow | Covered |
| B080 | Web | Shallow | Shallow | Covered |
| B081 | Web | Covered | Covered | Covered |
| B082 | Web | Missing | Missing | Covered |
| B083 | Web | Missing | Missing | Covered |
| B084 | Web | Missing | Shallow | Covered |
| B085 | Web | Shallow | Shallow | Covered |
| B086 | Web | Covered | Covered | Covered |
| B087 | Web | Shallow | Shallow | Covered |
| B088 | Web | Missing | Missing | Covered |
| B089 | Web | Shallow | Shallow | Covered |
| B090 | Networking | Covered | Covered | Covered |
| B091 | Networking | Covered | Covered | Covered |
| B092 | Networking | Covered | Covered | Covered |
| B093 | Networking | Covered | Covered | Covered |
| B094 | Networking | Missing | Missing | Covered |
| B095 | Networking | Shallow | Shallow | Covered |
| B096 | Networking | Covered | Covered | Covered |
| B097 | Networking | Missing | Covered | Covered |
| B098 | Networking | Covered | Covered | Covered |
| B099 | Networking | Covered | Covered | Covered |
| B100 | Networking | Covered | Covered | Covered |
| B101 | Networking | Covered | Covered | Covered |
| B102 | Networking | Missing | Shallow | Covered |
| B103 | Networking | Covered | Covered | Covered |
| B104 | Networking | Covered | Covered | Covered |
| B105 | Networking | Covered | Covered | Covered |
| B106 | Networking | Covered | Covered | Covered |
| B107 | Networking | Covered | Covered | Covered |
| B108 | Networking | Missing | Covered | Covered |
| B109 | Networking | Covered | Covered | Covered |
| B110 | Networking | Covered | Covered | Covered |
| B111 | Networking | Shallow | Covered | Covered |
| B112 | Networking | Covered | Covered | Covered |
| B113 | Networking | Shallow | Covered | Covered |
| B114 | Networking | Covered | Covered | Covered |
| B115 | Networking | Covered | Covered | Covered |
| B116 | Networking | Missing | Missing | Shallow |
| B117 | Networking | Missing | Missing | Missing |
| B118 | Linux and OS | Covered | Covered | Covered |
| B119 | Linux and OS | Covered | Covered | Covered |
| B120 | Linux and OS | Covered | Covered | Covered |
| B121 | Linux and OS | Shallow | Shallow | Shallow |
| B122 | Linux and OS | Covered | Covered | Covered |
| B123 | Linux and OS | Covered | Covered | Covered |
| B124 | Linux and OS | Missing | Missing | Covered |
| B125 | Linux and OS | Shallow | Covered | Covered |
| B126 | Linux and OS | Shallow | Shallow | Covered |
| B127 | Linux and OS | Shallow | Shallow | Covered |
| B128 | Linux and OS | Missing | Missing | Covered |
| B129 | Linux and OS | Shallow | Shallow | Covered |
| B130 | Linux and OS | Covered | Covered | Covered |
| B131 | Linux and OS | Covered | Covered | Covered |
| B132 | Linux and OS | Shallow | Shallow | Covered |
| B133 | Linux and OS | Missing | Missing | Shallow |
| B134 | Linux and OS | Missing | Missing | Shallow |
| B135 | Linux and OS | Covered | Covered | Covered |
| B136 | Linux and OS | Shallow | Shallow | Covered |
| B137 | Linux and OS | Missing | Missing | Covered |
| B138 | Linux and OS | Missing | Missing | Covered |
| B139 | Linux and OS | Missing | Missing | Covered |
| B140 | Linux and OS | Shallow | Shallow | Covered |
| B141 | Linux and OS | Covered | Covered | Covered |
| B142 | Linux and OS | Covered | Covered | Covered |
| B143 | Linux and OS | Covered | Covered | Covered |
| B144 | Linux and OS | Covered | Covered | Covered |
| B145 | Linux and OS | Missing | Missing | Shallow |
| B146 | Linux and OS | Missing | Missing | Shallow |
| B147 | Linux and OS | Shallow | Shallow | Shallow |
| B148 | Linux and OS | Missing | Missing | Missing |
| B149 | Linux and OS | Missing | Missing | Missing |
| B150 | Troubleshooting | Covered | Covered | Covered |
| B151 | Troubleshooting | Covered | Covered | Covered |
| B152 | Troubleshooting | Covered | Covered | Covered |
| B153 | Troubleshooting | Covered | Covered | Covered |
| B154 | Troubleshooting | Covered | Covered | Covered |
| B155 | Troubleshooting | Covered | Covered | Covered |
| B156 | Troubleshooting | Shallow | Shallow | Covered |
| B157 | Troubleshooting | Missing | Missing | Covered |
| B158 | Troubleshooting | Missing | Missing | Covered |
| B159 | Troubleshooting | Shallow | Shallow | Covered |
| B160 | Scripting | Shallow | Shallow | Covered |
| B161 | Scripting | Shallow | Shallow | Covered |
| B162 | Scripting | Missing | Missing | Covered |
| B163 | Scripting | Missing | Missing | Shallow |
| B164 | Data | Covered | Covered | Covered |
| B165 | Data | Missing | Shallow | Shallow |
| B166 | Data | Covered | Covered | Covered |
| B167 | Data | Missing | Covered | Covered |
| B168 | Data | Covered | Covered | Covered |
| B169 | Data | Shallow | Covered | Covered |
| B170 | Data | Missing | Missing | Missing |
| B171 | Data | Missing | Missing | Missing |
| B172 | Data | Shallow | Covered | Covered |
| B173 | Data | Shallow | Covered | Covered |
| B174 | Data | Shallow | Covered | Covered |
| B175 | Data | Missing | Shallow | Shallow |
| B176 | Data | Shallow | Shallow | Shallow |
| B177 | Data | Shallow | Shallow | Shallow |
| B178 | Data | Covered | Covered | Covered |
| B179 | Data | Shallow | Covered | Covered |
| B180 | Data | Missing | Shallow | Shallow |
| B181 | Data | Covered | Covered | Covered |
| B182 | Data | Shallow | Shallow | Shallow |
| B183 | Data | Covered | Covered | Covered |
| B184 | Data | Covered | Covered | Covered |
| B185 | Data | Covered | Covered | Covered |
| B186 | Data | Shallow | Covered | Covered |
| B187 | Data | Covered | Covered | Covered |
| B188 | Data | Shallow | Shallow | Shallow |
| B189 | Data | Covered | Covered | Covered |
| B190 | Databases | Covered | Covered | Covered |
| B191 | Databases | Missing | Missing | Covered |
| B192 | Databases | Shallow | Shallow | Covered |
| B193 | Databases | Shallow | Shallow | Covered |
| B194 | Databases | Shallow | Shallow | Covered |
| B195 | Databases | Covered | Covered | Covered |
| B196 | Databases | Missing | Missing | Shallow |
| B197 | Databases | Covered | Covered | Covered |
| B198 | Databases | Covered | Covered | Covered |
| B199 | Databases | Covered | Covered | Covered |
| B200 | Databases | Covered | Covered | Covered |
| B201 | AI and ML | Shallow | Shallow | Shallow |
| B202 | AI and ML | Covered | Covered | Covered |
| B203 | AI and ML | Covered | Covered | Covered |
| B204 | AI and ML | Covered | Covered | Covered |
