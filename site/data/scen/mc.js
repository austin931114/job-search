// Scenario items of type mc. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "sup-m01",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Choose the severity",
    "scenario": "A customer's checkout API returns errors for about 20% of requests. Orders still go through on retry. No workaround removes the errors. Which AWS Support severity matches the official definition best?",
    "options": [
      {
        "t": "General guidance",
        "why": "This level is for a general development question or a feature request."
      },
      {
        "t": "System impaired",
        "why": "This level is for non-critical functions that behave abnormally, or a time-sensitive development question. Checkout is an important production function."
      },
      {
        "t": "Production system impaired",
        "why": "Correct. The definition is \"important functions of your application are impaired or degraded\". The function works in part."
      },
      {
        "t": "Business-critical system down",
        "why": "This level means the business is at risk and critical functions are not available. Here the function is degraded, not unavailable."
      }
    ],
    "a": 2,
    "src": "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    "from": [
      "aws-support-prep:m01"
    ]
  },
  {
    "id": "sup-m02",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Read the metrics",
    "scenario": "An application logs \"Too many connections\" every few minutes. The customer says the database is \"overloaded\" and wants a bigger instance. You have these one-hour averages for the RDS instance.",
    "exhibit": "Metric                 09:00   10:00   11:00   12:00\nCPUUtilization (%)        31      34      33      35\nFreeableMemory (GB)       11      11      10      11\nDatabaseConnections      148     150     150     150\nReadIOPS                 420     450     440     460\nmax_connections setting  150     150     150     150",
    "options": [
      {
        "t": "CPU is the bottleneck. Move to a larger instance class.",
        "why": "CPU stays near 33%. It is not the limit."
      },
      {
        "t": "Connections sit at the `max_connections` limit of 150. Look for a connection leak or missing pooling before you resize.",
        "why": "Correct. The only metric at its limit is the connection count. CPU and memory have room."
      },
      {
        "t": "Memory is exhausted. Add swap.",
        "why": "About 11 GB is free the whole time."
      },
      {
        "t": "Storage is slow. Raise provisioned IOPS.",
        "why": "Read IOPS is steady and nothing shows a storage limit."
      }
    ],
    "a": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:m02"
    ]
  },
  {
    "id": "sup-m03",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "The first question to ask",
    "scenario": "A customer writes one line: \"Our website is slow. Fix ASAP.\" No other detail. What is the most useful first reply?",
    "options": [
      {
        "t": "Ask when it started, which URL and Region, the resource IDs behind it, what changed just before, and what share of users see it.",
        "why": "Correct. These scoping questions decide where to look. Time, scope, and recent change narrow most problems."
      },
      {
        "t": "Ask the customer to upgrade the instance type.",
        "why": "A fix with no diagnosis is a guess."
      },
      {
        "t": "Ask for full administrator access to the account.",
        "why": "Support does not need or ask for customer credentials."
      },
      {
        "t": "Reply that \"slow\" is not enough information and wait.",
        "why": "True, but it does not tell the customer what you need."
      }
    ],
    "a": 0,
    "basis": "original",
    "from": [
      "aws-support-prep:m03"
    ]
  },
  {
    "id": "sup-m04",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Read the chart",
    "scenario": "A customer says: \"Traffic to our Kinesis stream must have spiked. Our dashboard is 2 hours behind.\" You look at two metrics for the last 6 hours. Each `#` is one unit.",
    "exhibit": "IncomingRecords (per minute, thousands)\n10:00  ##########\n11:00  ##########\n12:00  ###########\n13:00  ##########\n14:00  ##########\n15:00  ##########\n\nGetRecords.IteratorAgeMilliseconds (minutes behind)\n10:00  #\n11:00  #\n12:00  ####\n13:00  ############\n14:00  ####################\n15:00  ##############################",
    "options": [
      {
        "t": "Traffic spiked. Add shards.",
        "why": "Incoming records are flat at about 10 thousand per minute. No spike exists."
      },
      {
        "t": "Input is steady and iterator age climbs from 12:00. The consumer slowed down or is failing. Check the consumer application from 12:00.",
        "why": "Correct. Flat input with rising iterator age means the reader fell behind. Look at what changed in the consumer at 12:00."
      },
      {
        "t": "The stream is losing data. Raise the retention period first.",
        "why": "Raising retention can protect data, but the chart shows a slow consumer as the cause. Diagnose that first."
      },
      {
        "t": "The producer uses a bad partition key.",
        "why": "A skewed key causes write throttling on one shard. The chart shows a read delay, not write errors."
      }
    ],
    "a": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:m04"
    ]
  },
  {
    "id": "sup-m05",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Combine three sources",
    "scenario": "A customer reports: \"Users cannot log in since this morning. We changed nothing.\" You have three pieces of information.",
    "exhibit": "Source 1, customer monitoring: login errors start at 09:13 UTC.\nSource 2, application log: \"connect to auth-db:5432 timed out\".\nSource 3, API history: 09:12 UTC, user deploy-bot, RevokeSecurityGroupIngress on the database security group, port 5432.",
    "options": [
      {
        "t": "The database ran out of memory at 09:13.",
        "why": "Nothing in the three sources shows a memory problem."
      },
      {
        "t": "A security group rule for port 5432 was removed at 09:12, one minute before the timeouts. Show the customer this event and the steps to restore the rule.",
        "why": "Correct. A timeout matches dropped packets, the port matches, and the time matches."
      },
      {
        "t": "The users typed wrong passwords.",
        "why": "The log shows a network timeout to the database, not an authentication failure."
      },
      {
        "t": "DNS for auth-db failed.",
        "why": "A DNS failure gives a name resolution error. The log shows a connection timeout."
      }
    ],
    "a": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:m05"
    ]
  },
  {
    "id": "sup-m09",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "What a response target promises",
    "scenario": "A customer opened a \"Production system down\" case. Your first reply came 40 minutes later and asked for the error text and the instance ID. One hour after opening the case, the customer writes: \"Your plan promises a fix within one hour, and the hour is over.\" What is accurate to tell them?",
    "options": [
      {
        "t": "The one-hour target is for the first response to the case, not for the fix. Then say what you are doing now and when they will hear from you next.",
        "why": "Correct. AWS publishes first-response targets: it makes every reasonable effort to respond to the initial request within the time for that severity. After correcting the facts, move the case forward instead of arguing about the clock."
      },
      {
        "t": "Agree that the fix is late, and promise it within the next hour.",
        "why": "There was no fix time to miss, and you cannot promise one before you know the cause."
      },
      {
        "t": "Say that response targets apply only to the top severity, \"Business-critical system down\".",
        "why": "Every severity has a first-response target. Only the top one differs between the paid plans."
      },
      {
        "t": "Suggest they open a second case for the same problem, so that two engineers work on it.",
        "why": "A duplicate case splits the information and slows the work. One case with full details is faster."
      }
    ],
    "a": 0,
    "src": "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    "from": [
      "aws-support-prep:m09"
    ]
  },
  {
    "id": "sup-m07",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "After the incident",
    "scenario": "An outage is over. Your team writes the post-incident analysis. One engineer ran a wrong command during the incident. According to AWS Well-Architected guidance, how should the analysis treat this?",
    "options": [
      {
        "t": "Name the engineer as the root cause and close the analysis.",
        "why": "AWS lists \"a single root cause\" and blame as anti-patterns."
      },
      {
        "t": "Ask why the wrong command was possible, look for the missing check or safeguard, and list all contributing factors.",
        "why": "Correct. The guidance is blameless, looks for several contributing factors, and treats human error as a sign of a missing validation or fail-safe."
      },
      {
        "t": "Leave the command out of the document to protect the engineer.",
        "why": "Blameless does not mean hiding facts. The facts are needed to fix the process."
      },
      {
        "t": "Skip the analysis, because service is restored.",
        "why": "AWS recommends an analysis for every customer-impacting event."
      }
    ],
    "a": 1,
    "src": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
    "from": [
      "aws-support-prep:m07"
    ]
  },
  {
    "id": "sup-m08",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Playbook or runbook",
    "scenario": "An alarm fires and the cause is unknown. Which document do you open first, in the terms of the AWS Well-Architected Framework?",
    "options": [
      {
        "t": "A runbook, because it lists the steps to reach a known outcome.",
        "why": "A runbook is for a known procedure, such as a failover or a restore."
      },
      {
        "t": "A playbook, because it lists the investigation steps for a failure scenario.",
        "why": "Correct. A playbook guides the investigation. The result of each step decides the next one, until you find the issue or escalate."
      },
      {
        "t": "A correction of error document.",
        "why": "A correction of error is written after the incident."
      },
      {
        "t": "The service level agreement.",
        "why": "The agreement states commitments. It does not help you diagnose."
      }
    ],
    "a": 1,
    "src": "https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html",
    "from": [
      "aws-support-prep:m08"
    ]
  },
  {
    "id": "pm-m01",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-planning",
    "title": "Read the schedule",
    "scenario": "This is the task list for a cage build. Durations are in working days. Which path is critical, and how long is the project?",
    "exhibit": "Task  Duration  Depends on\nA     3         -\nB     5         A\nC     2         A\nD     4         C\nE     3         B, D\nF     1         E",
    "options": [
      {
        "t": "A-B-E-F, 12 days",
        "why": "A-B-E-F takes 3 + 5 + 3 + 1 = 12 days, but A-C-D-E-F takes 3 + 2 + 4 + 3 + 1 = 13 days, so it is longer and sets the end date."
      },
      {
        "t": "A-C-D-E-F, 13 days",
        "why": "Correct. The longest path through the network sets the project duration: 3 + 2 + 4 + 3 + 1 = 13. B has 1 day of float, because E cannot start until D finishes on day 9."
      },
      {
        "t": "A-B-E-F, 13 days",
        "why": "The duration is right, but the path is wrong: A-B-E-F sums to 12, so B has 1 day of float and is not critical."
      },
      {
        "t": "All tasks are critical, 18 days",
        "why": "18 is the sum of every duration, which assumes all work happens in sequence. B and the C-D chain run in parallel after A."
      }
    ],
    "a": 1,
    "src": "https://www.gao.gov/products/gao-16-89g",
    "from": [
      "pm-prep:pm-m01"
    ]
  },
  {
    "id": "pm-m02",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-cost",
    "title": "Read the earned value",
    "scenario": "At the end of month 4 of a fixed-scope tooling project, finance gives you these numbers. What do they say?",
    "exhibit": "Budget at completion (BAC)   $800,000\nPlanned value (PV)           $400,000\nEarned value (EV)            $320,000\nActual cost (AC)             $360,000",
    "options": [
      {
        "t": "Behind schedule and over budget: SPI = 0.80, CPI = 0.89.",
        "why": "Correct. SPI = EV / PV = 320 / 400 = 0.80, and CPI = EV / AC = 320 / 360 = 0.89. Both below 1 mean behind schedule and over budget for the work done."
      },
      {
        "t": "Ahead of schedule and under budget, because actual cost is below planned value.",
        "why": "Comparing AC with PV mixes cost and schedule. Earned value compares each with EV, the value of the work actually done."
      },
      {
        "t": "On budget, because $360,000 spent is less than half of the $800,000 budget.",
        "why": "Spend against the total budget says nothing about how much work that spend bought. EV shows only $320,000 of work for $360,000."
      },
      {
        "t": "Behind schedule but under budget: SPI = 0.80, CPI = 1.13.",
        "why": "The CPI is inverted. CPI = EV / AC = 0.89, not AC / EV."
      }
    ],
    "a": 0,
    "src": "https://www.gao.gov/products/gao-20-195g",
    "from": [
      "pm-prep:pm-m02"
    ]
  },
  {
    "id": "pm-m03",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "Which limit binds this hall",
    "scenario": "A team asks how many more racks of a new design fit in hall 2. Each new rack draws 12 kW. Read the hall data. How many new racks can the hall take?",
    "exhibit": "Hall 2 capacity report\nOpen rack positions          40\nUsable IT power left         300 kW\nCooling capacity left        360 kW\nNew rack draw                12 kW each",
    "options": [
      {
        "t": "40 racks, the number of open positions.",
        "why": "40 racks at 12 kW would need 480 kW, more than the 300 kW of power or the 360 kW of cooling left."
      },
      {
        "t": "30 racks, limited by cooling.",
        "why": "360 / 12 = 30 for cooling, but power allows only 300 / 12 = 25, which is lower."
      },
      {
        "t": "25 racks, limited by power.",
        "why": "Correct. Usable capacity is set by the most restrictive resource: power allows 25, cooling 30, space 40. The other 15 positions would be stranded space."
      },
      {
        "t": "55 racks, from adding power and cooling.",
        "why": "Power and cooling are not additive. Each rack needs both, so the smaller limit applies."
      }
    ],
    "a": 2,
    "src": "https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity",
    "from": [
      "pm-prep:pm-m03"
    ]
  },
  {
    "id": "pm-m04",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-risk",
    "title": "Read the risk register",
    "scenario": "You have time to work on one risk this week. Probability and impact are scored 1 to 5. Which one should you work first, and why?",
    "exhibit": "ID  Risk                                     P  I  Owner     Response\nR1  Generator delivery slips past test date  4  5  Vendor PM  none yet\nR2  Badge access delays for new staff        5  2  Security   tracked\nR3  Fiber route damage during civil work     2  5  Carrier    mitigated\nR4  Cooling unit firmware bug at commission  3  3  OEM        none yet",
    "options": [
      {
        "t": "R2, because it has the highest probability.",
        "why": "High probability alone is not the measure. Its impact is low, so its score of 10 is below R1's 20."
      },
      {
        "t": "R3, because fiber damage would be the most visible failure.",
        "why": "Its impact is high, but its probability is low and it already has a mitigation in place."
      },
      {
        "t": "R1, because it has the highest probability times impact and no response yet.",
        "why": "Correct. R1 scores 4 x 5 = 20, the highest, and it has no response. A high score with no plan is the first gap to close. The product only ranks risks on this scale; it is not a measured quantity."
      },
      {
        "t": "R4, because firmware problems are hard to predict.",
        "why": "It needs a response too, but it scores 9, well below R1."
      }
    ],
    "a": 2,
    "src": "https://www.nasa.gov/reference/6-4-technical-risk-management/",
    "from": [
      "pm-prep:pm-m04"
    ]
  },
  {
    "id": "pm-m05",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "dcc-power",
    "title": "Choose the redundancy",
    "scenario": "A hall has a design IT load that needs 4 UPS modules (N = 4). The owner wants the hall to keep full load if any one UPS module fails or is taken down for maintenance, at the lowest module count. How many modules?",
    "options": [
      {
        "t": "4 modules (N)",
        "why": "With exactly N modules, losing any one drops capacity below the load."
      },
      {
        "t": "5 modules (N+1)",
        "why": "Correct. N+1 adds one spare module, so any one module can fail or be maintained while 4 still carry the load."
      },
      {
        "t": "8 modules (2N)",
        "why": "2N survives much more, including the loss of a whole system, but the question asks for the lowest count that survives one module."
      },
      {
        "t": "6 modules (N+2)",
        "why": "N+2 survives two module losses at once. One is all the owner asked for."
      }
    ],
    "a": 1,
    "src": "https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf",
    "from": [
      "pm-prep:pm-m05"
    ]
  },
  {
    "id": "pm-m06",
    "type": "mc",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "dcc-cooling",
    "title": "A metric that went the wrong way",
    "scenario": "After a virtualization project, the IT load in a data center fell from 1,000 kW to 700 kW. Total facility power fell from 1,600 kW to 1,260 kW. A director asks why the efficiency report got worse. What is the best answer?",
    "options": [
      {
        "t": "PUE rose from 1.60 to 1.80 because cooling and power losses did not fall as fast as the IT load. The site uses less energy in total, which is the result that matters.",
        "why": "Correct. PUE = 1,600 / 1,000 = 1.60 before and 1,260 / 700 = 1.80 after. Lower IT load with a fixed overhead raises PUE even though total energy fell by 340 kW."
      },
      {
        "t": "The meters are wrong, because PUE cannot rise when total power falls.",
        "why": "PUE is a ratio. It rises when the overhead falls less, in proportion, than the IT load."
      },
      {
        "t": "PUE fell from 1.60 to 1.40, so the report is wrong.",
        "why": "1,260 / 700 = 1.80, not 1.40."
      },
      {
        "t": "The virtualization project failed and should be reversed.",
        "why": "Total energy fell by 340 kW. PUE measures overhead relative to IT load, not whether the site does more work per watt."
      }
    ],
    "a": 0,
    "src": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "pm-prep:pm-m06"
    ]
  },
  {
    "id": "ana-m01",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "topic": "credit",
    "who": "Freddie Mac",
    "title": "Two loan vintages",
    "scenario": "The chart shows the share of loans 60 or more days delinquent by months since origination, for loans made in 2024 and in 2025. What is the best reading?",
    "chart": {
      "kind": "line",
      "title": "60+ day delinquency by months since origination",
      "x": [
        "3",
        "6",
        "9",
        "12",
        "15",
        "18"
      ],
      "suffix": "%",
      "zero": true,
      "series": [
        {
          "name": "2024 vintage",
          "values": [
            0.1,
            0.25,
            0.4,
            0.55,
            0.65,
            0.72
          ]
        },
        {
          "name": "2025 vintage",
          "values": [
            0.12,
            0.34,
            0.58,
            0.81,
            null,
            null
          ]
        }
      ]
    },
    "options": [
      {
        "t": "The 2025 vintage is performing worse at the same age, so look at what changed in its loans, such as credit scores, LTV, or DTI mix.",
        "why": "Correct. Comparing at the same months since origination removes the effect of age. At 12 months, 2025 is at 0.81% against 0.55%."
      },
      {
        "t": "The 2024 vintage is worse, because its line goes further right.",
        "why": "The 2024 line is longer only because those loans are older. At every age both have, 2025 is higher."
      },
      {
        "t": "Both vintages are the same, because both lines rise.",
        "why": "Delinquency always rises with age at first. The question is how fast, and 2025 rises faster."
      },
      {
        "t": "Delinquency is falling, because the 2025 line stops at 12 months.",
        "why": "The line stops because the 2025 loans are only 12 months old."
      }
    ],
    "a": 0,
    "e": "Vintage curves compare loans at the same age, so a younger vintage that runs above an older one at every age is an early warning.",
    "src": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:m01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-m02",
    "type": "mc",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "stats"
    ],
    "topic": "stats",
    "who": "All roles",
    "title": "Before you read the lift",
    "scenario": "An A/B test was set to split users 50/50. Before reading the result, what should you check in this table?",
    "exhibit": "Group | Users | Purchases | Conversion\nControl | 50,210 | 2,410 | 4.80%\nTreatment | 44,950 | 2,337 | 5.20%",
    "options": [
      {
        "t": "Nothing: the treatment wins by 0.4 points, which is the answer.",
        "why": "The groups are far from equal in size, which suggests a problem in how users were assigned."
      },
      {
        "t": "The split: 44,950 against 50,210 is not 50/50. Find out why first.",
        "why": "Correct. With about 95,000 users, a true 50/50 split would give groups within a few hundred of each other. A gap of over 5,000 is a sample ratio mismatch: some users were lost or assigned unevenly, which can bias the comparison."
      },
      {
        "t": "Whether the conversion rate of both groups is above 5%.",
        "why": "The level of conversion does not show whether the test is valid."
      },
      {
        "t": "Whether the treatment group had more purchases in total.",
        "why": "Totals depend on group size. Rates are what you compare, and only once the split is trusted."
      }
    ],
    "a": 1,
    "e": "Check that the experiment ran as designed, starting with the split, before you read any effect.",
    "src": "https://www.itl.nist.gov/div898/handbook/prc/section2/prc24.htm",
    "from": [
      "analyst-prep:m02"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "more"
    }
  },
  {
    "id": "ana-m03",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "salesops"
    ],
    "topic": "salesops",
    "who": "Cisco",
    "title": "End-of-quarter pipeline",
    "scenario": "Six weeks remain in the quarter. The team needs $2.4 million more bookings to hit quota. The chart shows open pipeline closing this quarter by forecast category. Which statement is best supported?",
    "chart": {
      "kind": "bar",
      "title": "Open pipeline closing this quarter, $ thousands",
      "x": [
        "Pipeline",
        "Best Case",
        "Commit"
      ],
      "series": [
        {
          "name": "Open pipeline",
          "values": [
            3100,
            1400,
            1300
          ]
        }
      ]
    },
    "options": [
      {
        "t": "The team is safe: total pipeline is $5.8 million, more than twice the gap.",
        "why": "Most of it is early-stage Pipeline, which closes at a much lower rate than Commit."
      },
      {
        "t": "Commit alone ($1.3 million) does not cover the $2.4 million gap, so hitting quota depends on converting Best Case deals in six weeks.",
        "why": "Correct. Commit plus Best Case is $2.7 million, just above the gap, so most Best Case deals must close."
      },
      {
        "t": "The team will miss quota by exactly $1.1 million.",
        "why": "That assumes nothing outside Commit closes, which is too certain."
      },
      {
        "t": "Pipeline should be ignored at this point in the quarter.",
        "why": "Early-stage deals rarely close in six weeks, but they still matter for next quarter."
      }
    ],
    "a": 1,
    "e": "Weigh pipeline by category: Commit is most likely to close, then Best Case, then Pipeline.",
    "src": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:m03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-m04",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "govdata"
    ],
    "topic": "govdata",
    "who": "Fairfax County",
    "title": "Calls to a service line",
    "scenario": "A manager says call volume to a county service line \"jumped 30% in December, so we need more staff now\". The chart shows calls by month for two years. What is the best reading?",
    "chart": {
      "kind": "line",
      "title": "Calls per month",
      "x": [
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
      ],
      "zero": true,
      "series": [
        {
          "name": "2025",
          "values": [
            410,
            400,
            395,
            420,
            430,
            560
          ]
        },
        {
          "name": "2026",
          "values": [
            415,
            405,
            400,
            425,
            440,
            572
          ]
        }
      ]
    },
    "options": [
      {
        "t": "Demand has grown 30% and will stay high.",
        "why": "December was also about 30% above November last year, so the jump is seasonal."
      },
      {
        "t": "The December rise repeats every year; compared with last December, calls are up about 2%. Plan seasonal staffing rather than a permanent increase.",
        "why": "Correct. 572 against 560 is a 2.1% year-over-year rise. Comparing the same month a year earlier removes the seasonal pattern."
      },
      {
        "t": "Calls are falling, because 2026 is close to 2025.",
        "why": "Every 2026 month is slightly above the same month in 2025."
      },
      {
        "t": "Nothing can be read without a full year of data.",
        "why": "Two years of the same months are enough to see that December is high both times."
      }
    ],
    "a": 1,
    "e": "For seasonal data, compare with the same period last year before you call a change a trend.",
    "src": "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc443.htm",
    "from": [
      "analyst-prep:m04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-m05",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "govdata"
    ],
    "topic": "govdata",
    "who": "Fairfax County",
    "title": "A satisfaction score that rose",
    "scenario": "A program dashboard shows average client satisfaction up from 3.9 to 4.4 out of 5. The survey details are below. What is the main caution?",
    "exhibit": "Year | Clients served | Surveys returned | Response rate | Average score\n2025 | 1,200 | 480 | 40% | 3.9\n2026 | 1,250 | 150 | 12% | 4.4",
    "options": [
      {
        "t": "The response rate fell from 40% to 12%, so the 2026 average may reflect only the most satisfied clients.",
        "why": "Correct. When few people respond, those who do can differ from those who do not. The rise may come from who answered, not from better service."
      },
      {
        "t": "The score cannot rise above 4.",
        "why": "The scale runs to 5."
      },
      {
        "t": "More clients were served, so the score must be right.",
        "why": "The number served does not fix who answered the survey."
      },
      {
        "t": "150 surveys is too few to compute an average.",
        "why": "An average can be computed. The concern is whether the 150 represent all clients."
      }
    ],
    "a": 0,
    "e": "Before reading a change in a survey result, check whether the response rate or the way the survey was given changed.",
    "src": "https://www2.census.gov/about/policies/quality/quality-standards.pdf",
    "from": [
      "analyst-prep:m05"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-m06",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "ba"
    ],
    "topic": "ba",
    "who": "Navy Federal",
    "title": "An interest rate shock result",
    "scenario": "An asset liability model reports net economic value (NEV) under rate shocks. Using NCUA's revised NEV Supervisory Test thresholds, what is this credit union's classification in the +300 basis point shock?",
    "exhibit": "Scenario | NEV ratio | Change in NEV from base\nBase | 11.0% | 0%\n+100 bp | 9.8% | -12%\n+200 bp | 8.4% | -25%\n+300 bp | 6.6% | -42%",
    "options": [
      {
        "t": "Low",
        "why": "Low needs post-shock NEV above 7% and sensitivity below 40%. Here NEV is 6.6% and sensitivity 42%."
      },
      {
        "t": "Moderate",
        "why": "Correct. Post-shock NEV of 6.6% falls in the 4% to 7% band and sensitivity of 42% falls in the 40% to 65% band."
      },
      {
        "t": "High",
        "why": "High needs post-shock NEV below 4% or sensitivity above 65%."
      },
      {
        "t": "Extreme",
        "why": "NCUA removed the extreme classification in 2022."
      }
    ],
    "a": 1,
    "e": "The supervisory test reads the +300 bp shock: the NEV ratio after the shock and the percent change from base.",
    "src": "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0",
    "from": [
      "analyst-prep:m06"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "sol-m01",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Which question uncovers impact",
    "scenario": "Discovery call. The prospect says: \"Our deploys are slow.\" Which follow-up question best uncovers business impact?",
    "options": [
      {
        "t": "\"Which CI tool do you use today?\"",
        "why": "Useful later, but it asks about tools, not about what slow deploys cost the business."
      },
      {
        "t": "\"What happens to the business when a fix takes a week to reach production instead of a day?\"",
        "why": "Correct. It invites the prospect to describe the cost in their own terms, which is what a metric and a business case are built from."
      },
      {
        "t": "\"Would faster deploys be valuable to you?\"",
        "why": "A closed, leading question. The answer is always yes and tells you nothing."
      },
      {
        "t": "\"Did you know our customers deploy 10 times faster?\"",
        "why": "A pitch, not a question. It skips their situation entirely."
      }
    ],
    "a": 1,
    "src": "https://handbook.gitlab.com/handbook/sales/command-of-the-message/",
    "from": [
      "solutions-prep:m01"
    ]
  },
  {
    "id": "sol-m02",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Read the usage table",
    "scenario": "A customer bought 500 seats 5 months ago. Their sponsor says the rollout \"is going fine\". You have this monthly data.",
    "exhibit": "Month              1     2     3     4     5\nSeats assigned    120   260   410   470   480\nMonthly active     95   180   210   205   190\nSupport tickets     4     9    14    18    22",
    "options": [
      {
        "t": "Adoption is healthy: 480 of 500 seats are assigned.",
        "why": "Assigned seats are not use. Active users are 190, about 40% of assigned seats, and falling."
      },
      {
        "t": "Active use is flat and falling while seats and tickets grow. Ask what blocks the new users, starting with the ticket themes.",
        "why": "Correct. Seats assigned and actual use have split since month 3, and tickets rise as use falls, which points to a blocker the users hit."
      },
      {
        "t": "The customer needs more seats.",
        "why": "Most assigned seats are not in active use, so more seats would not help."
      },
      {
        "t": "Support is the problem, so escalate to the support manager.",
        "why": "Ticket volume is a symptom. You do not yet know the cause."
      }
    ],
    "a": 1,
    "src": "https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/",
    "from": [
      "solutions-prep:m02"
    ]
  },
  {
    "id": "sol-m03",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Plan a 45-minute panel demo",
    "scenario": "You must present a 45-minute demo to a panel acting as a prospect. The recruiter's brief names three pains: slow releases, security findings found late, and no view of team throughput. Which plan is best?",
    "options": [
      {
        "t": "Ten minutes of company slides, then a tour of every product area in menu order, then questions.",
        "why": "Slides and a menu tour do not connect to the three pains in the brief."
      },
      {
        "t": "Recap the three pains and agree the goal (3 min); show one workflow that solves all three, ending on the result (25 min); recap value per pain and propose a next step (7 min); questions (10 min).",
        "why": "Correct. It starts from their pains, shows the outcome, leaves time for questions, and ends with a next step."
      },
      {
        "t": "Show the most advanced feature first to impress the panel, then take questions.",
        "why": "Impressive features that solve none of their pains do not move a buyer."
      },
      {
        "t": "Skip the demo and spend 45 minutes asking discovery questions.",
        "why": "Discovery matters, but the brief asks for a demo. Confirm the pains briefly, then show."
      }
    ],
    "a": 1,
    "src": "https://handbook.gitlab.com/job-description-library/sales/customer-success-engineer/",
    "from": [
      "solutions-prep:m03"
    ]
  },
  {
    "id": "sol-m04",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Why the CRM record is missing",
    "scenario": "Onboarding a sales engagement platform connected to Salesforce. A rep created a new Contact in Salesforce 3 minutes ago and cannot find it in the platform. The integration is healthy. What is the most likely reason?",
    "options": [
      {
        "t": "The integration polls Salesforce for new records on an interval, 10 minutes by default, so the record has not been pulled yet.",
        "why": "Correct. Outreach documents that it pulls new records and updates from the CRM every 10 minutes by default."
      },
      {
        "t": "Contacts never sync from Salesforce.",
        "why": "Contacts are among the objects the documented integration syncs."
      },
      {
        "t": "The rep must re-enter the contact manually.",
        "why": "Manual entry creates duplicates. Wait for the next poll first."
      },
      {
        "t": "Salesforce Professional Edition blocks all syncing.",
        "why": "Edition affects API access, but the integration here is healthy and other records sync."
      }
    ],
    "a": 0,
    "src": "https://support.outreach.io/support/solutions/articles/159000426014",
    "from": [
      "solutions-prep:m04"
    ]
  },
  {
    "id": "sol-m05",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Where the checkout breaks",
    "scenario": "A merchant using a direct API integration with Affirm says customers finish checkout at Affirm and return to the store, but the orders never show as paid. Which step is most likely missing?",
    "options": [
      {
        "t": "The merchant never sends the returned `checkout_token` to Affirm to authorize the transaction.",
        "why": "Correct. Approval returns a `checkout_token` to the confirmation URL. The merchant must send it to Affirm to authorize and store the `transaction_id`."
      },
      {
        "t": "The customer did not see the promotional messaging.",
        "why": "Messaging affects whether shoppers choose Affirm, not whether a finished checkout is authorized."
      },
      {
        "t": "Affirm did not approve any customer.",
        "why": "The customers returned to the store after checkout, which happens after approval."
      },
      {
        "t": "The merchant must call `affirm.checkout.open()` again on return.",
        "why": "That opens a new checkout. The returned token is what completes this one."
      }
    ],
    "a": 0,
    "src": "https://docs.affirm.com/payments/docs/direct-api-overview",
    "from": [
      "solutions-prep:m05"
    ]
  },
  {
    "id": "sol-m06",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Which DORA number to show",
    "scenario": "A customer's VP of engineering asks: \"How long does it take a merged change to reach production?\" In GitLab terms, which metric answers that?",
    "options": [
      {
        "t": "Deployment frequency.",
        "why": "It counts deployments per day. It says nothing about how long one change waits."
      },
      {
        "t": "Lead time for changes.",
        "why": "Correct. GitLab measures it from merge request merge time to code running in production."
      },
      {
        "t": "Value stream analytics lead time, from issue created to issue closed.",
        "why": "That includes planning and coding time, so it answers a wider question."
      },
      {
        "t": "Change failure rate.",
        "why": "It measures how often deployments cause incidents, not speed."
      }
    ],
    "a": 1,
    "src": "https://docs.gitlab.com/user/analytics/dora_metrics/",
    "from": [
      "solutions-prep:m06"
    ]
  },
  {
    "id": "sol-m07",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Reimbursements in NetSuite",
    "scenario": "A Ramp customer's controller asks where employee reimbursements will appear in NetSuite after go-live. What should the implementer say, based on Ramp's documentation?",
    "options": [
      {
        "t": "As credit card transactions on the Ramp card account.",
        "why": "Ramp documents that card transactions sync as credit card transactions. Reimbursements are handled differently."
      },
      {
        "t": "As vendor bills, with the employee as the vendor, paid by a bill payment.",
        "why": "Correct. Ramp documents reimbursements as vendor bills with the employee as vendor; a batch produces one bill payment applied to them."
      },
      {
        "t": "As journal entries only.",
        "why": "Ramp uses journal entries for accruals of unsynced card transactions, not for reimbursements."
      },
      {
        "t": "They do not sync, and must be keyed in by hand.",
        "why": "They do sync. Keying them in would create duplicates."
      }
    ],
    "a": 1,
    "src": "https://support.ramp.com/netsuite-overview/",
    "from": [
      "solutions-prep:m07"
    ]
  },
  {
    "id": "dcc-m01",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "Choose a supplier from a weighted scorecard",
    "scenario": "You are comparing three bids for 24 medium-voltage transformers. Before the bids opened, the team agreed these weights: total cost 40%, lead time 30%, quality and warranty 20%, supplier risk 10%. Scores are 1 to 5, higher is better. The project needs the transformers on site in 60 weeks.",
    "exhibit": "Criterion (weight)          Bid X     Bid Y     Bid Z\nTotal cost, 10 yr (40%)       5         4         3\nLead time (30%)               2         4         5\n  quoted weeks               72        56        48\nQuality, warranty (20%)       4         4         3\nSupplier risk (10%)           3         4         2\n  note                  one plant  two plants  new to US\nWeighted score              3.7       4.0       3.7",
    "options": [
      {
        "t": "Bid X, because it has the lowest total cost.",
        "why": "Its 72 week lead time misses the 60 week need date. Lowest cost does not help if the hall opens 12 weeks late."
      },
      {
        "t": "Bid Y: highest weighted score, and its 56 weeks meets the 60 week need with 4 weeks of float. Ask Z to explain its risk if a second source is needed.",
        "why": "Best. It wins on the weights agreed before the bids, meets the date, and keeps a fallback."
      },
      {
        "t": "Bid Z, because it is the fastest.",
        "why": "Speed is one criterion. Z scores lowest on cost, quality, and risk, and is new to the US market, which matters for warranty service."
      },
      {
        "t": "Change the weights to 60% cost so that the cheapest bid wins.",
        "why": "Changing weights after seeing the bids makes the evaluation unfair and hard to defend in an audit."
      }
    ],
    "a": 1,
    "work": "Weighted score = sum of weight × score.\nX: 0.4 × 5 + 0.3 × 2 + 0.2 × 4 + 0.1 × 3 = 2.0 + 0.6 + 0.8 + 0.3 = 3.7\nY: 0.4 × 4 + 0.3 × 4 + 0.2 × 4 + 0.1 × 4 = 4.0\nZ: 0.4 × 3 + 0.3 × 5 + 0.2 × 3 + 0.1 × 2 = 1.2 + 1.5 + 0.6 + 0.2 = 3.5\nThe exhibit shows Z as 3.7. That total is wrong: Z is 3.5. It does not change the ranking here, but always recompute a scorecard you are handed.\n\nRecommendation (three lines): \"Award to Y. It scores highest on the agreed weights (4.0 against X 3.7 and Z 3.5) and its 56 week lead time meets our week 60 need with 4 weeks of float. X is cheaper over 10 years but arrives 12 weeks late; Z is fastest but carries the most risk. Next step: negotiate liquidated damages tied to the 56 week date and a milestone schedule.\"",
    "src": "https://www.acquisition.gov/far/15.305",
    "from": [
      "datacenter-ops-prep:m01"
    ]
  },
  {
    "id": "dcc-m02",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-mrp dcc-supply",
    "title": "The switchgear will ship late",
    "scenario": "The supplier of the main switchgear for a new hall writes that factory testing found a defect and shipment moves from week 40 to week 46. Commissioning starts in week 44, and the first customer is contracted to move in on week 52. What do you do first?",
    "options": [
      {
        "t": "Tell the customer the hall will open 6 weeks late.",
        "why": "Too early. You do not yet know whether the 6 weeks reach the customer date. Find the effect first."
      },
      {
        "t": "Find the effect on the critical path with the project team: what slips if the gear arrives in week 46, how much float exists between week 46 and week 52, and what can be resequenced. Then ask the supplier for a recovery plan with dates.",
        "why": "Best. You learn whether the delay matters, and you get options with a cost and a date for each before anyone escalates."
      },
      {
        "t": "Cancel the order and buy from another supplier.",
        "why": "A new order of switchgear takes far longer than 6 weeks. Cancelling turns a 6 week slip into a much larger one."
      },
      {
        "t": "Apply liquidated damages and wait.",
        "why": "Damages may apply under the contract, but they compensate; they do not recover the schedule. Recovery comes first."
      }
    ],
    "a": 1,
    "work": "1. Confirm the facts in writing: the defect, the new ship date, and the supplier's confidence in it.\n2. Map the effect: arrival week 46 + transport and setting + commissioning. Is there float before week 52?\n3. Options, each with a cost and a date: expedited freight, partial shipment of the sections that passed testing, second shift at the factory, resequencing commissioning, temporary power for testing.\n4. Decide with the project lead, then tell stakeholders what changed, the effect, and the plan.\n5. Record it for the supplier scorecard and check the contract for delay remedies.",
    "src": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
    "from": [
      "datacenter-ops-prep:m02"
    ]
  },
  {
    "id": "dcc-m03",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "Which room needs capacity first",
    "scenario": "You are asked which data hall will run out first. Each row shows how much of the hall's usable capacity is committed today, and its growth per month.",
    "exhibit": "Hall   Power used   Cooling used   Space used   Growth per month\nH1        78%           71%          88%       1% of each\nH2        84%           93%          70%       1% of each\nH3        90%           82%          65%       1% of each",
    "options": [
      {
        "t": "H1, because its space is 88% used.",
        "why": "H1 binds at 88% (space), 12 points from full."
      },
      {
        "t": "H2, because its cooling is 93% used.",
        "why": "Correct. H2 binds at 93% cooling, 7 points from full, so it runs out in about 7 months. Its free power is stranded by cooling."
      },
      {
        "t": "H3, because its power is 90% used.",
        "why": "H3 binds at 90% power, 10 points from full: second to run out."
      },
      {
        "t": "They all run out together, because growth is the same.",
        "why": "Same growth, different starting points. The highest single resource decides."
      }
    ],
    "a": 1,
    "src": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:m03"
    ]
  },
  {
    "id": "dcc-m04",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "An invoice is on hold",
    "scenario": "A supplier writes that its invoice has not been paid after 45 days, on net 30 terms. Accounts payable shows the invoice on hold. You pull the three records.",
    "exhibit": "Purchase order   PO-4471   40 rack PDUs   $1,200 each   $48,000\nGoods receipt    GR-9012   36 rack PDUs received\nInvoice          INV-338   40 rack PDUs   $1,200 each   $48,000",
    "options": [
      {
        "t": "The price on the invoice does not match the purchase order.",
        "why": "Both show $1,200 a unit."
      },
      {
        "t": "The invoice bills 40 units but only 36 were received, so the three-way match fails on quantity.",
        "why": "Correct. Find out whether 4 units are missing, still in transit, or were received but not entered. Then either correct the receipt or ask for a credit or a revised invoice for 36."
      },
      {
        "t": "Net 30 terms mean the invoice is not due yet.",
        "why": "Net 30 means due 30 days after the invoice date; 45 days is past due."
      },
      {
        "t": "The supplier is not set up in the system.",
        "why": "Nothing in the records suggests that. The match itself shows the problem."
      }
    ],
    "a": 1,
    "src": "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies",
    "from": [
      "datacenter-ops-prep:m04"
    ]
  },
  {
    "id": "dcc-m05",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-supply",
    "title": "Who bears the loss at sea",
    "scenario": "You bought a large transformer from an overseas maker on FOB, named port of loading, Incoterms 2020. The transformer was damaged by a storm during the ocean voyage. Under the Incoterms rule alone, who bears the risk of that loss?",
    "options": [
      {
        "t": "The seller, because the goods had not arrived.",
        "why": "Under FOB, delivery happens when the goods are on board the vessel at the port of loading, and risk passes then."
      },
      {
        "t": "The buyer, because risk passed when the goods were placed on board at the port of loading.",
        "why": "Correct. This is why buyers on FOB terms arrange their own cargo insurance for the ocean leg."
      },
      {
        "t": "The ocean carrier, always.",
        "why": "Carrier liability is limited by the carriage contract and law; the Incoterms rule decides risk between seller and buyer."
      },
      {
        "t": "Nobody, because Incoterms do not cover risk.",
        "why": "Risk of loss is one of the main things an Incoterms rule sets. Incoterms do not decide title or payment."
      }
    ],
    "a": 1,
    "src": "https://www.trade.gov/know-your-incoterms",
    "from": [
      "datacenter-ops-prep:m05"
    ]
  },
  {
    "id": "dct-m01",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag",
    "title": "Read the BMC event log",
    "scenario": "Ticket: \"Host rebooted twice overnight.\" You pull the BMC event log with `ipmitool sel elist`. What is the most likely cause, and what do you do first?",
    "exhibit": "Composed example log, shortened\n Time | Source | Event | Place\n 23:02 | Memory | Correctable ECC | DIMM A3\n 23:40 | Memory | Correctable ECC | DIMM A3\n 01:13 | Memory | Correctable ECC | DIMM A3\n 02:05 | Memory | Uncorrectable ECC | DIMM A3\n 02:05 | System | Boot | \n 04:31 | Memory | Uncorrectable ECC | DIMM A3\n 04:31 | System | Boot | ",
    "options": [
      {
        "t": "The memory module in slot A3 is failing. Save the log first.",
        "why": "Correct. Rising correctable errors on one DIMM, then uncorrectable errors right before each reboot, point at that module. Save the evidence before anything else. Then confirm the slot and the serial number, and replace the module with the server switched off."
      },
      {
        "t": "A power supply is failing. Change the first one, then watch.",
        "why": "No power supply event appears. The reboots line up with memory errors."
      },
      {
        "t": "The operating system crashes. Save the files, then install it again.",
        "why": "The hardware log shows an uncorrectable memory error seconds before each reboot. That is a hardware cause."
      },
      {
        "t": "Nothing is clear yet. Clear the log, and see what comes back.",
        "why": "Clearing destroys the evidence and the pattern is already clear."
      }
    ],
    "a": 0,
    "src": "https://docs.kernel.org/driver-api/edac.html",
    "from": [
      "technician-prep:m01"
    ]
  },
  {
    "id": "dct-m02",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-rack dct-diag",
    "title": "Read the power supply LEDs",
    "scenario": "A Lenovo SR650 V3 shows a yellow system error LED. At the rear you see the LEDs below. The server is still running. What do you conclude?",
    "exhibit": "PSU 1: input LED green, output LED green, error LED off\nPSU 2: input LED off,   output LED off,   error LED off",
    "options": [
      {
        "t": "Power supply 2 has failed. Order a new one of the same type.",
        "why": "The input LED is off, so the supply is getting no AC. That is a feed or cord problem until proven otherwise."
      },
      {
        "t": "Power supply 2 gets no power. Check its cord and its outlet.",
        "why": "Correct. Input off means no AC is reaching the supply. Check the cheap and likely causes first: a loose cord or a dead PDU outlet or feed."
      },
      {
        "t": "Both power supplies have failed. Switch the server off now.",
        "why": "PSU 1 shows normal input and output, and the server is running on it."
      },
      {
        "t": "The system board has failed. Plan a time to replace it.",
        "why": "Nothing points at the board. The evidence is on the input side of PSU 2."
      }
    ],
    "a": 1,
    "src": "https://pubs.lenovo.com/sr650-v3/power_supply_leds",
    "from": [
      "technician-prep:m02"
    ]
  },
  {
    "id": "dct-m03",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-stor",
    "title": "A degraded software RAID array",
    "scenario": "A Linux host alerts on its software RAID. You run `cat /proc/mdstat`. What is the state, and what is the safe next step?",
    "exhibit": "Composed example output\nPersonalities : [raid1]\nmd0 : active raid1 sdb1[1](F) sda1[0]\n      976630464 blocks super 1.2 [2/1] [U_]\n\nunused devices: <none>",
    "options": [
      {
        "t": "The array is healthy. Close the alert, and check it again tomorrow.",
        "why": "`[2/1]` means one of two members is working, and `[U_]` shows one missing. `(F)` marks sdb1 as failed."
      },
      {
        "t": "`sdb1` has failed. Find that drive by its serial number first.",
        "why": "Correct. The mirror has no redundancy left, so the next pull must be the right drive. Match the serial (`lsblk -o NAME,SERIAL`) to the label before removal. Then fail, remove, replace and add it back, under the change process."
      },
      {
        "t": "`sda1` has failed. Replace the drive `sda`, and add it back.",
        "why": "`(F)` is on sdb1, not sda1. Pulling sda would take the only working member and lose the array."
      },
      {
        "t": "The array is broken. Make a new one with `mdadm --create`.",
        "why": "Create builds a new array and can destroy the data. This is a member replacement."
      }
    ],
    "a": 1,
    "src": "https://archive.kernel.org/oldwiki/raid.wiki.kernel.org/index.php/Mdstat.html",
    "from": [
      "technician-prep:m03"
    ]
  },
  {
    "id": "dct-m04",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-fiber",
    "title": "Link down after a cable move",
    "scenario": "After a recabling job, one server port shows no link. The switch side shows the readings below for the 25G SR optic on that port. What is the most likely cause?",
    "exhibit": "Composed example DOM readings\nPort   Temp(C)  Tx(dBm)  Rx(dBm)  Rx Low Alarm  Rx Low Warn\nEth1/7  38.2    -1.1     -40.0     -13.9         -9.9",
    "options": [
      {
        "t": "The optic in the switch is too hot, so it switched its light off.",
        "why": "38 C is a normal module temperature."
      },
      {
        "t": "No light comes from the server side, for example because of swapped strands.",
        "why": "Correct. The switch transmits normally, but Rx is at the floor value. Light from the server is not arriving. A recabling job makes a swapped pair or wrong port likely. Check the patch at the server end, the order of the strands and the cleanliness, one at a time."
      },
      {
        "t": "The optic in the switch can't send any more and has to be replaced.",
        "why": "Tx is -1.1 dBm, which is a normal transmit level."
      },
      {
        "t": "The light is normal at -40 dBm, so the fault is in the settings.",
        "why": "-40 dBm is far below the low alarm of -13.9 dBm. It means no usable light."
      }
    ],
    "a": 1,
    "src": "https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/226619-troubleshoot-transceivers-in-cisco-ios.html",
    "from": [
      "technician-prep:m04"
    ]
  },
  {
    "id": "dct-m05",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-stor",
    "title": "A drive that is about to fail",
    "scenario": "A hard drive in a RAID 6 array logged read errors. You run `smartctl -a /dev/sdd`. What does the evidence say?",
    "exhibit": "Composed example output (abridged)\nSMART overall-health self-assessment test result: PASSED\nID# ATTRIBUTE_NAME          VALUE WORST THRESH RAW_VALUE\n  5 Reallocated_Sector_Ct   088   088   010    312\n197 Current_Pending_Sector  100   100   000    48\n198 Offline_Uncorrectable   100   100   000    48",
    "options": [
      {
        "t": "The drive is healthy, because the health test at the top says PASSED.",
        "why": "PASSED only means no attribute crossed its vendor threshold yet. Hundreds of reallocated sectors and 48 pending sectors show a drive that is wearing out."
      },
      {
        "t": "The drive is getting worse. Plan its replacement with the owner.",
        "why": "Correct. Attributes 5, 197 and 198 with non-zero raw values are classic early warnings. RAID 6 still has redundancy, so this is a planned swap, not a rush."
      },
      {
        "t": "The drive is fine, but its cable is bad. Replace the cable.",
        "why": "A cable fault shows as interface CRC errors (attribute 199), not as pending sectors on the media."
      },
      {
        "t": "The drive is dead. Pull it now, and tell the owner later.",
        "why": "Changes are coordinated. Pulling a drive without the owner knowing can collide with other work, such as a rebuild."
      }
    ],
    "a": 1,
    "src": "https://linux.die.net/man/8/smartctl",
    "from": [
      "technician-prep:m05"
    ]
  },
  {
    "id": "dct-m06",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag",
    "title": "Server does not power on",
    "scenario": "A server was just installed. You press the power button and nothing happens. The front power LED is blinking fast, about four times a second. Both power supplies show input LED green. What should you do?",
    "options": [
      {
        "t": "Replace both power supplies, because the server gets too little power.",
        "why": "Both supplies show input power, and the server was just plugged in, so the controller is probably still starting. If the fast blink does not stop after some minutes, suspect the power of the system board."
      },
      {
        "t": "Wait until the light blinks slowly, then press the button again.",
        "why": "Correct. On the Lenovo SR650 V3, a fast blink means the XCC is initializing and the server is not ready to power on. A slow blink means standby."
      },
      {
        "t": "Hold the power button for 30 seconds, then let it go.",
        "why": "A long press is a force-off on many servers. It does not speed up the controller start."
      },
      {
        "t": "Pull the cords, and seat all of the memory modules again.",
        "why": "Nothing points at memory yet. The server has not tried to start."
      }
    ],
    "a": 1,
    "src": "https://pubs.lenovo.com/sr650-v3/server_front_panel_leds",
    "from": [
      "technician-prep:m06"
    ]
  },
  {
    "id": "sup-m10",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "webbase"
    ],
    "title": "A CORS error that isn't one",
    "scenario": "Since noon, the shop's page can't load orders. The front-end team says: \"It's CORS. Please change the CORS settings.\" They send you the first message from the console. You make two calls with `curl`. What do you do first?",
    "exhibit": "Browser console, first message, https://shop.example.com\n  Access to fetch at 'https://api.example.com/orders' from origin 'https://shop.example.com'\n  has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the\n  requested resource.\n\n$ curl -si -H 'Origin: https://shop.example.com' https://api.example.com/orders\nHTTP/2 500\ncontent-type: text/html\nx-request-id: 7c1f09ab\n\n<h1>Internal Server Error</h1>\n\n$ curl -si -H 'Origin: https://shop.example.com' https://api.example.com/health\nHTTP/2 200\naccess-control-allow-origin: https://shop.example.com",
    "options": [
      {
        "t": "Look for request `7c1f09ab` in the API's log, and find the reason for the 500",
        "why": "Correct. `/health` sends the CORS header, so the settings work. The error page is made before the header is added, so the browser prints the CORS message first. The 500 is there too: in the next line in Chrome, at the end of the message in Firefox and Safari."
      },
      {
        "t": "Add `Access-Control-Allow-Origin: *` to the API, so that every page can read its answers",
        "why": "The CORS message would go away, but the 500 stays. The orders still wouldn't load, and every website could read the API's answers."
      },
      {
        "t": "Ask the users to empty the browser's cache, because old headers may still be stored there",
        "why": "`curl` has no such cache, and it gets the 500 too."
      },
      {
        "t": "Ask the front-end team to send the request without the `Origin` header",
        "why": "The browser adds this header by itself, and a page can't remove it."
      }
    ],
    "a": 0,
    "src": "https://repost.aws/knowledge-center/api-gateway-cors-errors",
    "from": [
      "support-reports:sup-m10"
    ]
  },
  {
    "id": "sup-m11",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "osbasics"
    ],
    "title": "Slow every afternoon",
    "scenario": "A server with 4 CPUs is slow every afternoon. The customer wants to buy faster CPUs. What does this tell you?",
    "exhibit": "$ vmstat 1 3\nprocs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\n r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n 1  4 3981212  71204   1020  88312 5120 6844  9210  7012 2911 4120  9  6 31 54  0\n 0  5 3990400  69980    980  87004 6012 7120  8804  7330 3010 4302  8  7 28 57  0\n 1  5 3998816  70112    964  86220 5904 6990  9120  7218 2980 4288 10  6 27 57  0",
    "options": [
      {
        "t": "Memory is short. The server keeps moving pages to and from the disk",
        "why": "Correct. `si` and `so` stay high in lines 2 and 3 (line 1 is the average since the start), hardly any memory is free, and the cache is small. The waiting for the disk comes from there."
      },
      {
        "t": "The CPUs are too slow: `wa` is above 50, so they can't keep up with the work",
        "why": "`wa` is time in which a CPU has nothing to do and a disk request is open. Faster CPUs would wait just as long."
      },
      {
        "t": "The disk is broken or too small, because four or five processes are waiting for it",
        "why": "They wait for swapping. A healthy disk looks like this too when memory runs out."
      },
      {
        "t": "The network is overloaded, because `in` is about 3,000",
        "why": "`in` counts interrupts of all kinds. About 3,000 per second is nothing special."
      }
    ],
    "a": 0,
    "e": "Next question: which process grew since the morning? Sort by memory with `ps aux --sort=-rss | head`.",
    "src": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
    "from": [
      "support-reports:sup-m11"
    ]
  },
  {
    "id": "sup-m12",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "osbasics"
    ],
    "title": "12% CPU, and still too slow",
    "scenario": "A nightly import takes six hours. The server has 8 CPUs, and the graph shows 12 to 13% CPU all night. The customer says: \"The CPU is bored, so it can't be the CPU.\" What do you answer?",
    "exhibit": "$ top -H -p 4121            (threads of the import)\n%Cpu(s): 12.4 us,  0.3 sy,  0.0 ni, 87.1 id,  0.1 wa,  0.0 hi,  0.1 si,  0.0 st\n\n    PID USER      PR  NI    VIRT    RES  S  %CPU  %MEM     TIME+ COMMAND\n   4121 shop      20   0 2210344 812004  R  99.7   5.0 341:12.08 import\n   4128 shop      20   0 2210344 812004  S   0.3   5.0   0:41.70 import\n   4129 shop      20   0 2210344 812004  S   0.0   5.0   0:02.11 import",
    "options": [
      {
        "t": "One thread is at its limit. Splitting the work helps, and more CPUs don't",
        "why": "Correct. One of eight CPUs is 12.5% of the total. The import can't go faster until it does parts of the work at the same time, does less work, or runs on a server with faster cores."
      },
      {
        "t": "The customer is right. The time must be lost on the disk or in the network",
        "why": "`wa` is 0.1, and the thread is in state `R`. It isn't waiting for a disk."
      },
      {
        "t": "The server needs 16 CPUs, because the graph can't rise above 13% with only eight",
        "why": "Then the graph would show 6%, and the import would still take six hours."
      },
      {
        "t": "The import has too little memory and has to read its data again and again",
        "why": "It uses 5%, and nothing points to swapping."
      }
    ],
    "a": 0,
    "src": "https://man7.org/linux/man-pages/man1/top.1.html",
    "from": [
      "support-reports:sup-m12"
    ]
  },
  {
    "id": "sup-m13",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "osbasics",
      "netdeep"
    ],
    "title": "From Windows to a database",
    "scenario": "An app on Windows can't reach a database on Linux since a change this morning. The database team says that the database is running. What does this output tell you?",
    "exhibit": "PS C:\\> Test-NetConnection db1.example.internal -Port 5432\n\nComputerName           : db1.example.internal\nRemoteAddress          : 10.20.4.17\nRemotePort             : 5432\nInterfaceAlias         : Ethernet\nSourceAddress          : 10.20.9.30\nPingSucceeded          : True\nPingReplyDetails (RTT) : 1 ms\nTcpTestSucceeded       : False",
    "options": [
      {
        "t": "Name and route are fine. The port is blocked, or nothing listens there",
        "why": "Correct. Ask the database team for `ss -tlnp` (does it listen on `10.20.4.17` or only on `127.0.0.1`?), and check the firewall rules between the two networks."
      },
      {
        "t": "The server is down",
        "why": "It answered the ping in 1 ms."
      },
      {
        "t": "DNS gives a wrong address, so the app talks to a server that isn't the database",
        "why": "It gives an address in the right network, and a server answers there. You could compare it with the database server's own address, but nothing points to DNS."
      },
      {
        "t": "The app uses a wrong password, so the database ends the connection at once",
        "why": "No connection was made, so no password was sent."
      }
    ],
    "a": 0,
    "src": "https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection",
    "from": [
      "support-reports:sup-m13"
    ]
  },
  {
    "id": "sup-m14",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "scripts"
    ],
    "title": "Two logs, one request, five hours apart",
    "scenario": "A customer writes: \"Our app logged the payment error five hours before the user clicked. Your clock is wrong!\" What is going on?",
    "exhibit": "load balancer:\n2026-12-21T14:06:07.412Z  POST /checkout  504  id=0f5b745a\n\napp log:\n2026-12-21 09:06:07,398  ERROR  id=0f5b745a  timeout after 30s calling payments.internal",
    "options": [
      {
        "t": "The app writes local time without a zone. Both lines are from the same moment",
        "why": "Correct. The difference is exactly five hours, which is New York against UTC in winter. The minutes and seconds agree."
      },
      {
        "t": "The app's clock is five hours slow, and nobody has set it since the server was installed",
        "why": "A wrong clock is rarely off by exactly five hours, to the second. Look at the zone first."
      },
      {
        "t": "These are two different requests that happen to look alike in the two logs",
        "why": "They have the same ID."
      },
      {
        "t": "The load balancer kept the request for five hours",
        "why": "It answered with a 504 after a timeout, and such a timeout is a matter of seconds."
      }
    ],
    "a": 0,
    "e": "Turn all times into UTC before you compare them, and suggest that the app writes the zone into its log, for example `2026-12-21T09:06:07-05:00`.",
    "basis": "original",
    "from": [
      "support-reports:sup-m14"
    ]
  },
  {
    "id": "sup-m15",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "scripts"
    ],
    "title": "The average looks bad, the 95th percentile looks fine",
    "scenario": "A customer asks how a page can have an average of 360 ms when 95% of its requests take less than 182 ms. What do you answer?",
    "exhibit": "/checkout, 1,491 requests\n\nmedian            67 ms\n95th percentile  182 ms\naverage          360 ms\nslowest       30,012 ms",
    "options": [
      {
        "t": "A few requests take very long and pull the average up. They are fewer than 5%",
        "why": "Correct. Fourteen requests of 30 seconds add about 280 ms to the average of 1,491 requests. They are less than 1%, so even the 99th percentile hides them. Look at the slowest requests."
      },
      {
        "t": "One of the numbers is wrong, because an average always lies below the 95th percentile",
        "why": "It often does, but not always. A few extreme values are enough."
      },
      {
        "t": "Most requests take about 360 ms",
        "why": "Half of them take 67 ms or less."
      },
      {
        "t": "The page got slower during the day, so the morning and the evening don't fit together",
        "why": "These numbers have no time in them. For that you would need a graph."
      }
    ],
    "a": 0,
    "e": "30,012 ms is also a hint: a round number of seconds usually means a timeout setting.",
    "basis": "original",
    "from": [
      "support-reports:sup-m15"
    ]
  },
  {
    "id": "sup-m16",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "api",
      "scripts"
    ],
    "title": "The export always has 100 orders",
    "scenario": "A customer exports orders every night with this script. The file always holds exactly 100 orders, although the shop has thousands. What is wrong?",
    "exhibit": "url = \"https://api.example.com/orders?limit=500\"\norders = []\nwhile url:\n    r = requests.get(url, headers=auth, timeout=10)\n    r.raise_for_status()\n    page = r.json()\n    orders += page[\"items\"]\n    if len(page[\"items\"]) < 500:\n        break\n    url = page[\"next\"]\n\n# first answer: {\"items\": [... 100 orders ...], \"next\": \"https://api.example.com/orders?limit=500&after=ord_100\"}",
    "options": [
      {
        "t": "The API gives at most 100 per page, and the script takes the short page for the last one",
        "why": "Correct. Only `next` tells you if there is more. Take out the two lines with the test, and the loop ends when `next` is empty."
      },
      {
        "t": "The API is broken, because it ignores `limit=500` and doesn't even answer with an error",
        "why": "Most APIs have a largest page size, and many cut a larger wish without an error. The documentation names it."
      },
      {
        "t": "The timeout of 10 seconds is too short, so the script stops after the first page of the export",
        "why": "Then the script would stop with an error, and there would be no file with 100 orders."
      },
      {
        "t": "The token may only see 100 orders",
        "why": "Rights rarely stop at a round number, and the answer names a next page."
      }
    ],
    "a": 0,
    "src": "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api",
    "from": [
      "support-reports:sup-m16"
    ]
  },
  {
    "id": "sup-m17",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "api"
    ],
    "title": "Peaks every 30 seconds",
    "scenario": "After a short outage at 14:00, an API doesn't recover. The log shows the number of requests per second. What do you think is happening?",
    "exhibit": "14:03:00   9,412   (8,900 answered with 503)\n14:03:01     311\n14:03:02     298\n ...\n14:03:29     305\n14:03:30   9,388   (8,871 answered with 503)\n14:03:31     302\n ...\n14:04:00   9,401   (8,866 answered with 503)",
    "options": [
      {
        "t": "Thousands of clients retry at the same second, every 30 seconds",
        "why": "Correct. They all failed at 14:00 and all wait the same time. Each peak knocks the API over again. Random waiting times spread the load."
      },
      {
        "t": "An attacker sends traffic at fixed times",
        "why": "Possible, but the peaks began with the outage, and they fit a fixed waiting time. Check the clients' user agents before you say it."
      },
      {
        "t": "A nightly job runs too often and starts again before it has finished",
        "why": "It would not start with the outage and send 9,000 requests in one second from many clients."
      },
      {
        "t": "The API needs 30 times more servers, so that it can take the peaks",
        "why": "Between the peaks it has almost nothing to do. The clients are the problem."
      }
    ],
    "a": 0,
    "e": "Two things help now: let the API answer with `Retry-After` and a different number for each client, and drop requests early while it's overloaded. For later: exponential waits with a random part in the client.",
    "src": "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
    "from": [
      "support-reports:sup-m17"
    ]
  },
  {
    "id": "sup-m18",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "scripts"
    ],
    "title": "The line that could delete everything",
    "scenario": "A customer wants to run this script as root every night and asks you to look over it. Which line worries you most?",
    "exhibit": "1  #!/bin/bash\n2  CONFIG=/etc/shop/backup.conf\n3  source $CONFIG                      # sets BACKUP_DIR and KEEP_DAYS\n4  cd $BACKUP_DIR\n5  rm -rf $BACKUP_DIR/old/*\n6  mysqldump shop | gzip > shop.sql.gz\n7  echo \"done\"",
    "options": [
      {
        "t": "Line 5: if `BACKUP_DIR` is empty, it deletes in the wrong place",
        "why": "Correct. If the settings file is missing, line 3 fails, the script goes on, and `/old/*` is deleted. With `rm -rf $BACKUP_DIR/*` it would be everything. `set -euo pipefail` at the top helps when the file or the variable is missing, but not when the variable is empty. `rm -rf \"${BACKUP_DIR:?}\"/old/*` stops in both cases."
      },
      {
        "t": "Line 1: it should be `#!/bin/sh`, so that it runs on every system",
        "why": "`bash` is fine here, and `sh` wouldn't protect line 5 either."
      },
      {
        "t": "Line 6: `gzip` makes the backup slow and may block the database",
        "why": "Compressing takes some time, and it isn't dangerous. A real problem in this line: a failing `mysqldump` goes unnoticed."
      },
      {
        "t": "Line 7: the message has no date, so nobody knows when it ran",
        "why": "That is worth fixing, but it breaks nothing. \"done\" is printed even when everything failed, though."
      }
    ],
    "a": 0,
    "e": "Also mention lines 4 and 6: if `cd` fails, the backup lands in the wrong folder, and without `pipefail` a failed dump looks like success.",
    "src": "https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html",
    "from": [
      "support-reports:sup-m18"
    ]
  },
  {
    "id": "sup-m19",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "webbase",
      "netdeep"
    ],
    "title": "The new address is there, and it isn't",
    "scenario": "A customer moved the shop to a new server at 14:00 and changed the DNS record at that moment. At 14:20 some visitors still land on the old server. What do you tell them?",
    "exhibit": "14:20  $ dig @ns1.example-dns.net shop.example.com +noall +answer       (the zone's own server)\n       shop.example.com.   3600  IN  A  203.0.113.80\n\n14:20  $ dig @resolver.provider.example shop.example.com +noall +answer (a visitor's provider)\n       shop.example.com.   1730  IN  A  198.51.100.10",
    "options": [
      {
        "t": "The change is correct. This provider keeps the old answer for up to 29 more minutes",
        "why": "Correct. The zone's own server gives the new address. The provider's copy has 1,730 seconds left, and then it asks again. Other providers may have asked just before 14:00. If the old record had the same TTL, they keep it until 15:00. So leave the old server running at least that long, and look into its log before you turn it off."
      },
      {
        "t": "The DNS change failed at this provider and has to be made again, this time with a new TTL",
        "why": "The zone's own server already gives the new address. A second change wouldn't reach the provider any sooner."
      },
      {
        "t": "It takes 24 to 48 hours until the whole internet knows the new address, so please wait",
        "why": "This is a saying from the time of long TTLs. Here the output names the exact time that is left."
      },
      {
        "t": "The visitors should restart their computers",
        "why": "The old answer is stored at the provider, and not only on their computers."
      }
    ],
    "a": 0,
    "e": "For the next move: lower the TTL to 60 seconds one day before, make the change, and raise it again afterwards.",
    "src": "https://www.rfc-editor.org/info/rfc1034/",
    "from": [
      "support-reports:sup-m19"
    ]
  },
  {
    "id": "sup-m20",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "websec",
      "webbase"
    ],
    "title": "Attack, sale, or bug?",
    "scenario": "A shop's API gets eight times more traffic than usual since 11:00, and the customer thinks of an attack. What do these numbers from the access log point to?",
    "exhibit": "since 11:00                      requests    addresses\nGET /api/v3/notifications         412,880        9,204\nall other paths                    61,020        9,877\n\nstatus of /api/v3/notifications   401: 412,102    200: 778\nuser agent of these requests      ShopApp/7.2.0: 411,950\ntime between two requests of one address: 2.0 s, 2.0 s, 2.0 s, 2.0 s ...\norders today                      normal",
    "options": [
      {
        "t": "A bug in the shop's own app: version 7.2.0 repeats a refused request every two seconds",
        "why": "Correct. The same version, the same path, always a 401, and exact two-second steps from real customers' addresses. Ask when 7.2.0 came out. Answer this path cheaply until the fix is there."
      },
      {
        "t": "An attack that tries stolen passwords, because almost all of the requests end in a 401",
        "why": "Guesses go to the sign-in page. Here one path is called again and again with a token that isn't accepted."
      },
      {
        "t": "A sale or a newsletter, because the requests come from thousands of real customers",
        "why": "Orders are normal, and visitors of a sale open many different pages."
      },
      {
        "t": "A DDoS attack from 9,204 computers, which should be blocked at the firewall right away",
        "why": "It has the same effect. But the addresses are those of customers, who also use the other paths. Blocking them would lock out the shop's own customers."
      }
    ],
    "a": 0,
    "e": "\"Whom does it come from, and what do they have in common?\" answers this faster than any security tool.",
    "basis": "original",
    "from": [
      "support-reports:sup-m20"
    ]
  },
  {
    "id": "sup-db-m1",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "The report gets the blame",
    "scenario": "A customer writes: \"The database has been at 96% CPU since Tuesday. It must be the nightly report, it is our slowest query. Which index does it need?\" You have four sources.",
    "exhibit": "Source 1, statement totals, last hour\n calls     | mean     | query\n 9,000,000 |     3 ms | SELECT ... FROM prices LEFT JOIN discounts ... WHERE sku = $1\n         0 | 40000 ms | (nightly report, runs once at 02:00)\n\nSource 2, the same hour last week\n calls     | mean     | query\n   200,000 |     3 ms | SELECT ... FROM prices LEFT JOIN discounts ... WHERE sku = $1\n\nSource 3, release notes, Tuesday\n - new product page\n - price cache removed, prices are now always fresh\n\nSource 4, the server\n - 8 cores\n - index on prices.sku: exists, and this query uses it",
    "options": [
      {
        "t": "Suggest an index for the nightly report, because it is the slowest query.",
        "why": "It runs once at 02:00 and takes 40 seconds. It cannot fill the CPU all day."
      },
      {
        "t": "Suggest an index on `prices.sku`, because the lookup searches by it.",
        "why": "The index is already there and in use. The lookup takes 3 ms, as before. There are just 45 times more of them."
      },
      {
        "t": "Show the jump in price lookups, and suggest to put the cache back.",
        "why": "Correct. The lookup runs 45 times more often since the release that removed the cache. 9 million times 3 ms is 7.5 hours of work in every hour. On 8 cores that is about 94%, which fits the CPU."
      },
      {
        "t": "Suggest a server with twice the CPU, because 96% leaves no room.",
        "why": "It hides the reason and costs money every month. It can help for a day while they prepare the fix, but it is not the answer."
      }
    ],
    "a": 2,
    "src": "https://www.postgresql.org/docs/current/pgstatstatements.html",
    "from": [
      "support-db:sup-db-m1"
    ]
  },
  {
    "id": "sup-db-m2",
    "type": "mc",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "Which side of the move is slow?",
    "scenario": "A database move with AWS DMS should end tonight. The full load is done. The customer sends these values and asks for a bigger DMS instance.",
    "exhibit": "metric                    18:00      19:00      20:00\nCDCLatencySource          4 s        6 s        5 s\nCDCLatencyTarget          3 h 10 m   3 h 25 m   3 h 41 m\nDMS instance CPU          14%        15%        14%\nnew database, CPU         97%        98%        98%\nnew database, indexes on orders: none, dropped for the full load\nold database, indexes on orders: 6",
    "options": [
      {
        "t": "Order the bigger DMS instance, so that the task writes faster.",
        "why": "DMS uses 14% of its CPU. It waits for the new database."
      },
      {
        "t": "Look for a long transaction on the old database, and ask its owner.",
        "why": "Then the source latency would grow. It stays at 5 seconds."
      },
      {
        "t": "Create the primary key and the other indexes on the new database.",
        "why": "Correct. Reading is quick and writing is slow. Without a key, DMS reads the whole table for each update, which fits the 98% CPU. Watch if the delay falls, and postpone the switch if it does not."
      },
      {
        "t": "Start the full load again, so that all rows are fresh.",
        "why": "All rows would be copied again, and the same delay would come back, because the indexes would still be missing."
      }
    ],
    "a": 2,
    "src": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting.html",
    "from": [
      "support-db:sup-db-m2"
    ]
  },
  {
    "id": "dcc-m06",
    "type": "mc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "Check a PO before it goes out",
    "scenario": "A requisition asks for 200 rack PDUs for a new hall, delivered to site by 14 March. You drafted the PO from the supplier's quote. Before you release it, you compare the three.",
    "exhibit": "Requisition   REQ-2218   200 rack PDUs, model RP-30   need on site 14 Mar   ship to: Hall 3, Site B\nQuote         Q-5580     model RP-30   $410 each   lead time 6 weeks   FCA supplier dock\nDraft PO      PO-7730    200 x model RP-30   $410 each   deliver 14 Mar   ship to: Hall 3, Site A   FCA supplier dock",
    "options": [
      {
        "t": "The unit price on the PO does not match the quote.",
        "why": "Both show $410 each."
      },
      {
        "t": "The ship-to site on the PO is wrong.",
        "why": "Correct. The requisition says Site B and the PO says Site A, so the PDUs would go to the wrong site. Fix the ship-to address before release, and check the date again: under FCA the supplier hands the PDUs over at its own dock, so add the transit to the site to the 6-week lead time, and the order must go out before 31 January."
      },
      {
        "t": "FCA is the wrong rule for a truck shipment, so the Incoterm must be changed to FOB.",
        "why": "FCA fits trucks and containers; FOB under Incoterms is for sea transport. The Incoterm matches the quote."
      },
      {
        "t": "The quantity on the PO does not match the requisition, so it needs a new approval.",
        "why": "Both say 200."
      }
    ],
    "a": 1,
    "src": "https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process",
    "from": [
      "supply-gaps-2026-12-23:dcc-m06"
    ]
  },
  {
    "id": "ana-m07",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "stats"
    ],
    "topic": "stats",
    "who": "Card issuers",
    "title": "Read two shares off one chart",
    "scenario": "The chart shows last month's card applications by channel: each channel's share of all applications, and the approval rate inside that channel. An application picked at random was approved. What is the chance it came through a branch?",
    "chart": {
      "kind": "bar",
      "title": "Card applications last month, by channel",
      "x": [
        "Online",
        "Branch",
        "Partner"
      ],
      "suffix": "%",
      "series": [
        {
          "name": "Share of all applications",
          "values": [
            55,
            25,
            20
          ]
        },
        {
          "name": "Approval rate in the channel",
          "values": [
            30,
            60,
            45
          ]
        }
      ],
      "note": "The two series measure different things: the first adds up to 100% across channels, the second does not."
    },
    "options": [
      {
        "t": "60%, the branch approval rate.",
        "why": "That is the chance of approval given a branch application. The question asks the other way round: the chance of a branch given an approval."
      },
      {
        "t": "25%, the branch share of applications.",
        "why": "That ignores that branch applications are approved more often, which raises their share among approvals."
      },
      {
        "t": "About 37%.",
        "why": "Correct. Approvals per 100 applications: online 55 x 0.30 = 16.5, branch 25 x 0.60 = 15, partner 20 x 0.45 = 9, so 40.5 in all. Branch is 15 of 40.5, about 37%."
      },
      {
        "t": "About 41%, the overall approval rate.",
        "why": "40.5% is the share of all applications that are approved. It does not say which channel an approval came from."
      }
    ],
    "a": 2,
    "e": "First say what each bar means: a share of the whole, or a rate inside a group. Then turn the shares into counts per 100 and divide. Written as Bayes' rule: P(branch | approved) = P(approved | branch) x P(branch) / P(approved).",
    "src": "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology",
    "from": [
      "data-ai-qbank-2026-12-23:ST-019"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-m08",
    "type": "mc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "case"
    ],
    "topic": "case",
    "who": "Card issuers",
    "title": "Every segment went up, the average went down",
    "scenario": "Average monthly spend per active card fell from $1,171 in 2025 to $1,020 in 2026. In the same year, spend per card rose in every segment. The chart shows each segment's share of active cards, and the table gives spend per card. Which reading is right?",
    "exhibit": "Segment | Spend per card 2025 | Spend per card 2026\nPremium | $2,300 | $2,400\nStandard | $850 | $900\nStarter | $280 | $300",
    "chart": {
      "kind": "bar",
      "title": "Share of active cards by segment",
      "x": [
        "Premium",
        "Standard",
        "Starter"
      ],
      "suffix": "%",
      "series": [
        {
          "name": "2025",
          "values": [
            30,
            50,
            20
          ]
        },
        {
          "name": "2026",
          "values": [
            20,
            50,
            30
          ]
        }
      ]
    },
    "options": [
      {
        "t": "The 2026 average should be $1,200, the average of the three segments, so the $1,020 figure is wrong.",
        "why": "($2,400 + $900 + $300) / 3 = $1,200 gives each segment the same weight. The company average weights each segment by its share of cards."
      },
      {
        "t": "The average fell because the mix moved from Premium to Starter cards. With the 2025 mix, 2026 spend would average $1,230.",
        "why": "Correct. 2026: 0.20 x 2,400 + 0.50 x 900 + 0.30 x 300 = $1,020. With the 2025 shares: 0.30 x 2,400 + 0.50 x 900 + 0.20 x 300 = $1,230. Spend per card rose; the shift to cheaper segments pulled the average down."
      },
      {
        "t": "The average fell because Premium customers spent less per card.",
        "why": "Premium spend per card rose from $2,300 to $2,400. What fell is the share of cards that are Premium, from 30% to 20%."
      },
      {
        "t": "The two numbers cannot both be true, so the data has an error.",
        "why": "They can. This is Simpson's paradox: every group rises while the total falls, because the group sizes changed."
      }
    ],
    "a": 1,
    "e": "When a total average moves, split it into the change within each segment and the change in mix. Hold one fixed and move the other.",
    "src": "https://plato.stanford.edu/entries/paradox-simpson/",
    "from": [
      "data-ai-qbank-2026-12-23:ST-094"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "dct-m07",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag dct-stor",
    "title": "The same drive bay again",
    "scenario": "Each new drive worked at first. Today S-31 reports a failed drive in bay 4 again. What do you do?",
    "exhibit": "Date     Server  Bay  Work done\nDec 2    S-31    4    failed drive replaced\nDec 9    S-18    1    failed drive replaced\nDec 11   S-31    4    failed drive replaced\nDec 20   S-31    4    failed drive replaced",
    "options": [
      {
        "t": "Replace the drive again and close the ticket.",
        "why": "The ticket is closed fast, and the fault will probably come back."
      },
      {
        "t": "Replace the drives in all bays of S-31.",
        "why": "The other bays show no fault, and every drive that you pull is a risk."
      },
      {
        "t": "Show your lead the pattern, and ask for a check of the bay.",
        "why": "Correct. Four failures in one bay suggest a shared cause, such as the connection behind the bay. The table alone doesn't prove which one."
      },
      {
        "t": "Ask for a better brand of drive for all servers.",
        "why": "Only one bay fails again and again. The brand doesn't explain that."
      }
    ],
    "a": 2,
    "src": "https://sre.google/sre-book/postmortem-culture/",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-m07"
    ]
  },
  {
    "id": "dct-m08",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-shift",
    "title": "The handover note and the screen disagree",
    "scenario": "It is 7:05 AM, and your shift begins. The handover note says: \"Server 18 is shut down for a fan replacement. The part arrives at 9:00.\" The colleague who wrote it is still at the door. What do you do?",
    "exhibit": "Monitoring, 7:05 AM\nServer 18   running\nServer 81   off since 6:40 AM\nAll others  running",
    "options": [
      {
        "t": "Ask the colleague now, and check both servers at the rack.",
        "why": "Correct. The digits may be swapped, so the wrong server may be off. The person who knows is still here."
      },
      {
        "t": "Shut down server 18, so that it matches the note.",
        "why": "Then two servers are off, and perhaps nobody approved either."
      },
      {
        "t": "Start server 81, because the note doesn't mention it.",
        "why": "This may bring a service back. But if somebody is working on that server, it is dangerous."
      },
      {
        "t": "Wait for the fan at 9:00, then look at both servers.",
        "why": "If the wrong server is off, its owner waits two hours for nothing."
      }
    ],
    "a": 0,
    "src": "https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-m08"
    ]
  },
  {
    "id": "dct-m09",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "oa#sjt",
    "title": "Read the table of a delivery station",
    "scenario": "Three teams sort packages. Which statement does the table support?",
    "exhibit": "Team    Packages sorted   Sent to a wrong route\nEarly   400               20\nLate    520               130\nNight   350               20",
    "options": [
      {
        "t": "Late is the most accurate team, because it sorted the most packages.",
        "why": "Its error rate is the highest: 130 of 520 is 25%. Early has 5% and Night about 6%."
      },
      {
        "t": "Without the wrong-route packages, Early and Late are almost equal.",
        "why": "Correct. 400 less 20 is 380, and 520 less 130 is 390."
      },
      {
        "t": "People on the Late team are careless and need more training.",
        "why": "The table shows no cause. Late may get the harder packages."
      },
      {
        "t": "Night is the least accurate team, because it sorted the fewest packages.",
        "why": "Fewer packages don't mean more errors. Its rate is about 6%."
      }
    ],
    "a": 1,
    "basis": "original",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-m09"
    ]
  },
  {
    "id": "dct-m10",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag dct-hw",
    "title": "Not all of the memory is there",
    "scenario": "A server got 8 memory modules of 32 GB. It starts, and nobody complains. Before you close the ticket, you run two commands. What do you say?",
    "exhibit": "Composed example output (abridged)\n$ free -h\n        total   used   free\nMem:    219Gi   3Gi    215Gi\n\n$ sudo dmidecode -t memory | grep -E \"Locator: DIMM|Size\"\nSize: 32 GB            Locator: DIMM_1\nSize: 32 GB            Locator: DIMM_2\nSize: 32 GB            Locator: DIMM_3\nSize: 32 GB            Locator: DIMM_4\nSize: 32 GB            Locator: DIMM_5\nSize: No Module Installed   Locator: DIMM_6\nSize: 32 GB            Locator: DIMM_7\nSize: 32 GB            Locator: DIMM_8",
    "options": [
      {
        "t": "All is well: `free` always shows a little less than what is installed.",
        "why": "It does show a little less, because the system keeps some. But 8 times 32 is 256, and here a whole module is missing."
      },
      {
        "t": "The module in slot 6 is missing. Plan a time to switch off.",
        "why": "Correct. Both commands agree: one module of 32 GB is missing. Often it is not seated well. If reseating does not help, exchange it with another one to find out whether the module or the slot is bad. The ticket stays open until all 256 GB show."
      },
      {
        "t": "The system needs a newer kernel before it can see 256 GB.",
        "why": "The second command reads what the firmware reports, and the firmware does not see the module either."
      },
      {
        "t": "Slot 6 has a loose module. Push it in now, while it runs.",
        "why": "Memory is not hot-swap in a normal server. Power off, and all cords out first."
      }
    ],
    "a": 1,
    "src": "https://pubs.lenovo.com/sr650-v3/memory_problems_rack_tower",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md#dct-m10"
    ]
  },
  {
    "id": "dct-m11",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-optic dct-fiber",
    "title": "Good light, but errors that rise",
    "scenario": "Users say that one server is slow. The link is up. You read the counters of its network card twice, one minute apart. What does the output say?",
    "exhibit": "Composed example output (abridged)\n$ ethtool eth0\n  Speed: 25000Mb/s\n  Link detected: yes\n\n$ ethtool -S eth0 | grep crc\n  rx_crc_errors: 10412\n\n(one minute later)\n  rx_crc_errors: 11873",
    "options": [
      {
        "t": "The link is up, so the network is fine. Send the ticket to the application team.",
        "why": "Link detected only means that both ends hear each other. About 1,400 damaged packets in one minute is not fine."
      },
      {
        "t": "The errors are old. They were counted since the last start, so ignore them.",
        "why": "That could be true for one reading. The second one is higher, so it happens now."
      },
      {
        "t": "Damaged packets arrive right now. Check the light, then clean and reseat both ends.",
        "why": "Correct. A CRC counter that rises often points at the cable, the optic, dirt or the port. One change at a time shows which one. If that does not help, swap one part at a time."
      },
      {
        "t": "The speed is wrong. Set it to 10 gigabit at the server, and close the ticket.",
        "why": "Both ends need the same speed, so the link would go down. And the cause would stay."
      }
    ],
    "a": 2,
    "src": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9500-series-switches/218397-troubleshoot-port-flaps-on-catalyst-9000.html",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md#dct-m11"
    ]
  },
  {
    "id": "dct-m12",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hot dct-diag",
    "title": "One hot server in a cool rack",
    "scenario": "A server reports that its processor is too hot. Its neighbors are normal. You read the sensors. Where do you look first?",
    "exhibit": "Composed example output (abridged)\n$ ipmitool sdr elist\nInlet Temp   | ok  | 22 degrees C\nCPU1 Temp    | cr  | 94 degrees C\nCPU2 Temp    | ok  | 58 degrees C\nFan 1        | ok  | 14800 RPM\nFan 2        | ok  | 14600 RPM\nFan 3        | ok  | 14700 RPM\nFan 4        | ok  | 14900 RPM",
    "options": [
      {
        "t": "At the cooling of the room: tell facilities that the air is too warm.",
        "why": "The air at the front has 22 degrees, and the neighbors are normal. The room is fine."
      },
      {
        "t": "At the fans: replace all four, because they turn too slowly.",
        "why": "All four turn, and fast. They work hard because processor 1 is hot."
      },
      {
        "t": "At processor 1: its heat sink, its paste and its air baffle.",
        "why": "Correct. Cool air comes in, all fans turn, and only one of two processors is hot. So the heat does not get from that chip into the air. Plan a time to switch the server off before you open it."
      },
      {
        "t": "At the sensor: a value of 94 degrees can only be a wrong reading.",
        "why": "It could be wrong, but fast fans fit a real problem. Treat it as real until you know better."
      }
    ],
    "a": 2,
    "src": "https://pubs.lenovo.com/st650-v3/fan_problems",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md#dct-m12"
    ]
  },
  {
    "id": "dct-m13",
    "type": "mc",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-cli dct-stor",
    "title": "The kernel log names one disk",
    "scenario": "A server is slow, and you read the kernel log. Which device do you look at next, and with what?",
    "exhibit": "Composed example output (abridged)\n$ sudo dmesg | tail -4\nsd 2:0:0:0: [sdc] Unrecovered read error\nI/O error, dev sdc, sector 48213504\nsd 2:0:0:0: [sdc] Unrecovered read error\nI/O error, dev sdc, sector 48213512\n\n$ lsblk -o NAME,SIZE,SERIAL\nsda  1.8T  ZX11A7Q2\nsdb  1.8T  ZX11B0M4\nsdc  1.8T  ZX11C9K8",
    "options": [
      {
        "t": "At the disk `sdc`: read its health, and check the state of the array.",
        "why": "Correct. The log names one disk, and `lsblk` gives the serial number to find it. The state of the array says whether it is safe to replace it now. Read its health with `smartctl -a /dev/sdc`."
      },
      {
        "t": "At the drive in bay 3, because c is the third letter. Pull it now.",
        "why": "The letter does not tell the bay, and it can change after a restart. The serial number tells which drive it is."
      },
      {
        "t": "At the network card, because a slow server often has a slow link.",
        "why": "Nothing in the log points there. The disk reports read errors."
      },
      {
        "t": "At no device yet: restart the server, and see if the errors come back.",
        "why": "The messages disappear from the screen, and the bad sectors stay. The restart also puts load on a drive that fails."
      }
    ],
    "a": 0,
    "src": "https://manpages.debian.org/unstable/smartmontools/smartctl.8.en.html",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md#dct-m13"
    ]
  }
]);
