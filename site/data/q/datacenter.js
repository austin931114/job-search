// Quiz questions, primary topic Data center and colocation basics. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dc-01",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A hall has two independent power paths, A and B. Facilities will shut down the A path for planned maintenance. Which equipment loses power?",
    "x": "Device       Power supplies   Cords plugged into\nServer 1     2                A and B\nServer 2     2                A and A\nSwitch 3     1                A (no transfer switch)\nServer 4     2                B and B",
    "o": [
      "Only Switch 3",
      "Server 2 and Switch 3",
      "Server 2, Switch 3 and Server 4",
      "Nothing, because the site has two paths"
    ],
    "a": [
      1
    ],
    "e": "Two paths protect a device only if its cords land on both. Server 2 has both cords on A, and the single-corded Switch 3 has no point-of-use transfer switch, so both go dark. Server 1 keeps running on B, and Server 4 is fed only by B, which stays live.",
    "w": [
      "Server 2 has two cords, but both are on A, so it loses both feeds at once.",
      "",
      "Server 4 is fed only from B. B stays on during A maintenance, so Server 4 keeps running. It would be at risk during B maintenance.",
      "Dual paths in the building do not help a device whose cords all sit on the path being shut down."
    ],
    "s": "https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf",
    "from": [
      "pm-prep:dc-01"
    ]
  },
  {
    "id": "dc-02",
    "t": "datacenter",
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A UPS nameplate says 100 kVA with an output power factor of 0.8. The planned IT load is 90 kW. Can this UPS carry it?",
    "o": [
      "Yes, because 90 is less than 100",
      "Yes, if the batteries are new",
      "No, because it can deliver at most 80 kW of real power",
      "No, because it can deliver at most 72 kW of real power"
    ],
    "a": [
      2
    ],
    "e": "Power factor is real power divided by apparent power, so real power (kW) = kVA x power factor = 100 x 0.8 = 80 kW. IT load is real power, and 90 kW is above 80 kW. Always compare the load in kW with the kW rating, not the kVA rating.",
    "w": [
      "This compares kW of load with kVA of rating, which are different quantities. The real power limit is 80 kW.",
      "Battery age affects runtime, not the real power the UPS can deliver.",
      "",
      "72 kW is 90 x 0.8, which applies the power factor to the load instead of to the rating."
    ],
    "s": "https://www.energy.gov/sites/prod/files/2014/04/f15/mc60405.pdf",
    "from": [
      "pm-prep:dc-02",
      "datacenter-ops-prep:pw-02"
    ]
  },
  {
    "id": "dc-03",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A colocation customer's cabinet draws a steady 6 kW for a 30-day month. Finance asks for the energy used that month. Which answer is right?",
    "o": [
      "6 kWh",
      "180 kWh",
      "4,320 kW",
      "4,320 kWh"
    ],
    "a": [
      3
    ],
    "e": "kW is power, a rate at one moment. kWh is energy, power multiplied by time. 6 kW x 24 hours x 30 days = 6 x 720 h = 4,320 kWh. Bills for energy use kWh; capacity contracts use kW.",
    "w": [
      "6 kWh is the energy for only one hour at 6 kW.",
      "180 kWh is 6 kW x 30, which multiplies by days instead of hours.",
      "The number is right but the unit is wrong. kW is power, not energy.",
      ""
    ],
    "s": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "pm-prep:dc-03"
    ]
  },
  {
    "id": "dc-04",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A hall needs 4 UPS modules to carry full IT load. It has 5 modules (N+1). One module is out for planned maintenance when a second module fails. What happens, and what design would have avoided it?",
    "o": [
      "Full load is still carried, because N+1 covers maintenance and a failure at once",
      "3 modules remain, below N = 4, so load is at risk; 2N (8 modules) would keep a full set",
      "Full load is still carried, because the UPS batteries make up for the missing module",
      "3 modules remain, which is fine, because N means the number of modules installed"
    ],
    "a": [
      1
    ],
    "e": "N is the capacity needed for full load. N+1 adds one spare, so it survives one module out, for maintenance or failure, but not two at once. 2N mirrors the whole set, here 8 modules, so an entire set can be down while the other set carries the load.",
    "w": [
      "N+1 has one spare. Maintenance uses it, so the second event drops capacity below N.",
      "",
      "Batteries ride through short gaps at the modules they serve. They do not add sustained module capacity.",
      "N is the capacity required for full load, not the number installed. 3 is below the 4 required."
    ],
    "s": "https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1",
    "from": [
      "pm-prep:dc-04"
    ]
  },
  {
    "id": "dc-05",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A 42U cabinet has a power budget of 8 kW. 3U are reserved for a switch, a patch panel and a cable manager. Each server is 2U tall and draws 0.65 kW at measured peak. How many servers fit, and what limits it?",
    "o": [
      "19 servers, limited by space",
      "12 servers, limited by power",
      "21 servers, limited by space",
      "13 servers, limited by power"
    ],
    "a": [
      1
    ],
    "e": "Space: (42 - 3) / 2 = 19.5, so 19 servers fit physically. Power: 8 / 0.65 = 12.3, so 12 servers fit the budget. The lower number wins, so the cabinet holds 12 servers and is power-limited. 1U = 1.75 inches, so the cabinet still has 15U of empty space to blank off.",
    "w": [
      "19 is the space limit, but 19 x 0.65 = 12.35 kW, well over the 8 kW budget.",
      "",
      "21 ignores the 3U reserved for network gear and the power limit.",
      "13 x 0.65 = 8.45 kW, which exceeds 8 kW. Round down, not up."
    ],
    "s": "https://www.techtarget.com/news/U-measurement/861935/",
    "from": [
      "pm-prep:dc-05"
    ]
  },
  {
    "id": "dc-06",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A site has a UPS system built to a Tier IV design. Its chilled water system meets only Tier II. Its other subsystems meet Tier III. What Tier rating does the site get?",
    "o": [
      "Tier II",
      "Tier III",
      "Tier III+",
      "Tier IV for power and Tier II for cooling, reported separately"
    ],
    "a": [
      0
    ],
    "e": "A site's Tier rating is the lowest of its subsystem ratings, not an average. A Tier IV UPS with a Tier II chilled water system yields a Tier II site. There are no fractional or \"plus\" Tiers.",
    "w": [
      "",
      "Tier III would require every subsystem, including chilled water, to meet Tier III.",
      "Incremental labels such as Tier III+ are not part of the standard and are considered misleading.",
      "The standard gives one site rating, set by the weakest subsystem that affects site operation."
    ],
    "s": "https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf",
    "from": [
      "pm-prep:dc-06"
    ]
  },
  {
    "id": "dc-07",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A customer says: \"Your site is Tier III, so a single unplanned equipment failure can never affect my servers.\" How do you correct this?",
    "o": [
      "The customer is right, because Tier III is the fault tolerant level",
      "Tier III only means the site has a UPS, dedicated cooling and a generator",
      "Tier III covers planned maintenance without IT impact; surviving any single failure is Tier IV",
      "Tier III instead means the site is guaranteed 99.982% availability each year"
    ],
    "a": [
      2
    ],
    "e": "Tier III is concurrently maintainable: every capacity component and distribution element can be removed on a planned basis without impacting IT, but an unplanned failure may still affect it. Tier IV adds fault tolerance: a single failure of any system, component or distribution element will not impact IT.",
    "w": [
      "Fault tolerance is the Tier IV requirement, not Tier III.",
      "A UPS, dedicated cooling and on-site power production describe Tier I, the basic level.",
      "",
      "Uptime Institute does not assign an availability percentage to any Tier."
    ],
    "s": "https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf",
    "from": [
      "pm-prep:dc-07"
    ]
  },
  {
    "id": "dc-08",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A vendor slide says: \"Tier II = 99.741% availability, Tier III = 99.982%, Tier 3.5 = 99.99%.\" What should you tell your stakeholders?",
    "o": [
      "The percentages are right, but Tier 3.5 should be written as Tier III+",
      "Neither is in the current standard: no Tier percentages since 2009 and no fractional Tiers",
      "The percentages are right as long as the site holds a Tier certification",
      "The percentages are right, but they apply to cooling only, not to power"
    ],
    "a": [
      1
    ],
    "e": "Since 2009 the Tier Standard assigns no availability prediction to any Tier. Tiers describe topology outcomes, not a percentage. The standard also rejects fractional or incremental Tiers such as 2.5 or III+.",
    "w": [
      "III+ is also an incremental label the standard calls misleading, and the percentages are not part of the standard.",
      "",
      "Certification checks the topology against the Tier requirements. It does not attach an availability number.",
      "The Tier Standard covers all site infrastructure subsystems and assigns no percentage to any of them."
    ],
    "s": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/",
    "from": [
      "pm-prep:dc-08"
    ]
  },
  {
    "id": "dc-09",
    "t": "datacenter",
    "topics": [
      "datacenter",
      "cooling"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Over one year a facility used 8,760 MWh in total. Meters at the PDU outputs show the IT equipment used 6,000 MWh. What are its PUE and DCiE?",
    "o": [
      "PUE 0.68, DCiE 146%",
      "PUE 1.46, DCiE 46%",
      "PUE 2.76, DCiE 36.2%",
      "PUE 1.46, DCiE 68.5%"
    ],
    "a": [
      3
    ],
    "e": "PUE = total facility energy / IT equipment energy = 8,760 / 6,000 = 1.46. DCiE is the inverse, IT / total = 6,000 / 8,760 = 0.685, or 68.5%. The 2,760 MWh difference is overhead such as cooling, power conversion losses and lighting.",
    "w": [
      "This puts IT energy on top of the PUE fraction. PUE can never be below 1.0.",
      "PUE is right, but DCiE is 1 / 1.46 = 68.5%, not 46%.",
      "2.76 is the overhead in thousands of MWh (8,760 - 6,000), not a ratio of total to IT.",
      ""
    ],
    "s": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "pm-prep:dc-09",
      "datacenter-ops-prep:cl-07"
    ]
  },
  {
    "id": "dc-10",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "After a server virtualization project, monthly PUE rose from 1.50 to 1.60. A manager says the project made the site less efficient. What is the best reading of the data?",
    "x": "Month    IT energy   Overhead   Total     PUE\nBefore   1,000 MWh   500 MWh    1,500 MWh  1.50\nAfter      800 MWh   480 MWh    1,280 MWh  1.60",
    "o": [
      "The manager is right. A higher PUE always means more energy was used",
      "The meters must be wrong, because virtualization always lowers PUE",
      "Total energy fell by 220 MWh. PUE rose because IT load dropped while the fixed overhead barely changed",
      "PUE rose because the IT equipment became less efficient"
    ],
    "a": [
      2
    ],
    "e": "Lowering IT load can raise PUE when the fixed overhead for power distribution and cooling stays about the same. Here total energy fell from 1,500 to 1,280 MWh. PUE measures how well energy reaches IT, not how productive the IT is, so read it next to total energy.",
    "w": [
      "Total energy went down, so a higher PUE did not mean more energy here.",
      "Virtualization often raises PUE for exactly this reason, so a rise is not evidence of bad meters.",
      "",
      "PUE says nothing about how efficient the IT equipment itself is. Fewer servers did the same work."
    ],
    "s": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "pm-prep:dc-10"
    ]
  },
  {
    "id": "dc-11",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "q": "A data hall holds Class A1 enterprise servers. A sensor at the server air inlets reads 29 C. Which statement is right under ASHRAE thermal guidelines?",
    "o": [
      "29 C is inside the recommended range, so no action is needed",
      "29 C is outside the A1 allowable range, so the servers will fail now",
      "Above recommended 18 to 27 C but inside A1 allowable 15 to 32 C: investigate airflow",
      "The guideline applies to room return air, so the inlet reading does not matter"
    ],
    "a": [
      2
    ],
    "e": "Facilities should be designed and operated to the recommended range, 18 to 27 C at the IT inlet. The allowable range for A1, 15 to 32 C, is where vendors test that equipment still functions. It is not a design target. 29 C is a warning to fix, not an outage. The allowable range is for short times: running there for long can cost reliability, fan power and noise.",
    "w": [
      "The recommended range tops out at 27 C, so 29 C is outside it.",
      "The A1 allowable range goes up to 32 C, so 29 C is still inside it.",
      "",
      "The guideline is for air entering the IT equipment, so the inlet reading is the one that counts."
    ],
    "s": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf",
    "from": [
      "pm-prep:dc-11",
      "datacenter-ops-prep:cl-02"
    ]
  },
  {
    "id": "dc-13",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your cage is in an Equinix data center. A carrier you want to reach terminates in the meet-me room of a third-party building nearby. You order an extended cross connect. What document will the order need?",
    "o": [
      "A remote hands work order",
      "A signed Uptime Tier certificate",
      "A letter of authorization (LOA) for the panel at the far end",
      "A firm fixed price contract with the carrier"
    ],
    "a": [
      2
    ],
    "e": "A cross connect is dedicated physical cabling between two parties, tested from the A-side demarcation to the Z-side demarcation. An extended cross connect to a third-party building requires a letter of authorization that permits connection to the panel at the far end.",
    "w": [
      "Remote hands is on-site technician labor. It does not authorize use of another party's panel.",
      "Tier certification rates site infrastructure topology. It has nothing to do with ordering a cross connect.",
      "",
      "A carrier contract covers the carrier service, not permission for the cross connect to land on a panel."
    ],
    "s": "https://docs.equinix.com/cross-connect/",
    "from": [
      "pm-prep:dc-13"
    ]
  },
  {
    "id": "dc-14",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "A suite has room for 100 cabinets. Its power system can deliver 600 kW to IT, and its cooling can remove 500 kW. Each new cabinet will run at 8 kW. How many cabinets can you actually deploy, and what is stranded?",
    "o": [
      "100 cabinets. Space is the limit",
      "75 cabinets, limited by power. 25 cabinet positions are stranded",
      "62 cabinets, limited by cooling. 38 cabinet positions and 104 kW of power are stranded",
      "62 cabinets, limited by cooling. 38 positions are stranded and power is fully used"
    ],
    "a": [
      2
    ],
    "e": "Usable capacity is set by the most restrictive resource. Space allows 100, power allows 600 / 8 = 75, cooling allows 500 / 8 = 62.5, so 62 cabinets. 62 x 8 = 496 kW, which leaves 600 - 496 = 104 kW of power and 38 positions installed but unusable: stranded capacity.",
    "w": [
      "100 cabinets would need 800 kW, more than both the power and the cooling.",
      "Power allows 75, but cooling runs out first at 62.",
      "",
      "62 x 8 = 496 kW, so 104 kW of the 600 kW power capacity is also stranded."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "pm-prep:dc-14"
    ]
  },
  {
    "id": "dc-15",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "On a data center build, when may the functional performance test of a cooling system start?",
    "o": [
      "As soon as the equipment is set in place and wired up on site",
      "When its construction checklists, startup and balancing are done",
      "Right after the integrated systems test of the whole site has passed",
      "Once the owner's operators have finished all of their training"
    ],
    "a": [
      1
    ],
    "e": "GSA's commissioning guide says functional performance testing takes over where the construction checklists end: the equipment must be installed, started and balanced first. The integrated systems test comes after the functional tests, and training usually runs alongside them.",
    "w": [
      "Set in place is not ready to test; installation checks, startup and balancing come first.",
      "",
      "The integrated test comes after the functional tests, not before them.",
      "Training matters for handover, but it is not what lets a functional test start."
    ],
    "s": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
    "from": [
      "pm-rounds-2026-12-23:dc-15"
    ]
  },
  {
    "id": "dc-16",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A contractor reports that an issue on a chilled water pump is fixed. What closes the item in the issues log?",
    "o": [
      "The contractor's written note that the fix is done",
      "A retest or inspection by the commissioning provider, recorded",
      "The general contractor's project manager agreeing it can be closed",
      "The item reaching its due date with no new complaints"
    ],
    "a": [
      1
    ],
    "e": "A reported fix is not a verified one. The commissioning provider verifies it, with a retest, an inspection or the trend data, and records the evidence and the final resolution. GSA's guide lists final resolution among the issues log's minimum fields, and the log becomes part of the commissioning record.",
    "w": [
      "A note says work was done, not that the problem is gone.",
      "",
      "Agreement is not evidence; the item still needs to be verified.",
      "Silence is not verification; the fault may simply not have come back yet."
    ],
    "s": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
    "from": [
      "pm-rounds-2026-12-23:dc-16"
    ]
  },
  {
    "id": "dc-17",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "Every system passed its own functional test. In the utility-loss test, the generators started and transferred on time, but cooling did not recover and room temperatures kept rising. What do you check first?",
    "o": [
      "Whether the generators are big enough for the whole facility load",
      "The handoffs, such as chiller restart time and backup power for pumps",
      "Whether the temperature sensors in the room are reading correctly",
      "Whether to cancel the test and repeat every functional test first, in full"
    ],
    "a": [
      1
    ],
    "e": "Each part did its own job, so look at how they worked together: an integration failure. After a power loss a chiller has to restart, typically in 10 to 15 minutes, or 4 to 5 for quick-start models, per Schneider Electric's white paper. If the pumps and air handler fans are not on UPS, or no chilled water storage covers the gap, temperatures rise during it.",
    "w": [
      "The generators started and transferred on time, so their size is not the first suspect.",
      "",
      "Possible, but a steady rise after a power loss fits a restart gap; check the handoffs first.",
      "Repeating every functional test costs days, and they already passed. Find the handoff that failed."
    ],
    "s": "https://www.sustainabilitymatters.net.au/content/sustainability/white-paper/data-centre-temperature-rise-during-a-cooling-system-outage-303657868/download",
    "from": [
      "pm-rounds-2026-12-23:dc-17"
    ]
  },
  {
    "id": "dc-18",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A functional test fails because of a contractor's installation error. Who should pay for the retest and the delay it causes?",
    "o": [
      "The owner, since testing is always part of the owner's own cost",
      "The contractor, as the specification should state",
      "The commissioning provider, since it directed and witnessed the test",
      "The owner and the contractor equally, to keep the peace on site"
    ],
    "a": [
      1
    ],
    "e": "GSA's commissioning guide says the cost of retests, and of the delays they cause, should be the contractor's, and that the specification should set out the failure protocol and who pays for retests. It is a common point of contention, so settle it in the specification, not on the day.",
    "w": [
      "The owner pays for commissioning, but not for retests caused by the contractor's error.",
      "",
      "The commissioning provider directs and records tests; it did not cause the failure.",
      "An even split has no basis when the cause is known and the specification assigns it."
    ],
    "s": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
    "from": [
      "pm-rounds-2026-12-23:dc-18"
    ]
  },
  {
    "id": "dc-19",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "You acknowledge an alarm in the monitoring system. What does that do?",
    "o": [
      "It tells the others that you have it",
      "It clears the alarm",
      "It resets the equipment",
      "It hides the alarm for a set time"
    ],
    "a": [
      0
    ],
    "e": "The fault is still there. The alarm clears when the value is back to normal, on some equipment only after a reset by hand.",
    "w": [
      "",
      "An alarm clears when the value is back to normal, not because somebody has taken it.",
      "It changes nothing at the equipment.",
      "That is called shelving. It is for planned work, such as maintenance."
    ],
    "s": "https://www.docs.inductiveautomation.com/docs/8.1/platform/alarming",
    "from": [
      "dc-ops-2026-12-24:dc-19"
    ]
  },
  {
    "id": "dc-20",
    "t": "datacenter",
    "topics": [
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "Forty alarms come in within a minute. Nobody is in danger, and the servers have power. How do you find the cause?",
    "o": [
      "Sort them by time, and start with the first one",
      "Start with the newest one",
      "Acknowledge them all, and see which come back",
      "Start with the system that you know best"
    ],
    "a": [
      0
    ],
    "e": "One failure can raise many alarms. If the clocks of the systems agree, the first one in time is usually closest to the cause, and most of the others are its results.",
    "w": [
      "",
      "The newest one is more likely a result than the cause.",
      "Then the list looks as if somebody works on all of it, and a second failure gets lost.",
      "What you know best does not have to be what failed."
    ],
    "s": "https://www.irecruit.co/insights/epms-alarms-power-quality-monitoring-critical-facilities-engineer",
    "from": [
      "dc-ops-2026-12-24:dc-20"
    ]
  }
]);
