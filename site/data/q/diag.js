// Quiz questions, primary topic Fault diagnosis. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dg-01",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "On a Lenovo SR650 V3, the power LED blinks fast, about four times a second, and the power button does nothing. What is going on?",
    "o": [
      "The power supply failed",
      "The XCC management controller is still starting; wait until the LED blinks slowly, then power on",
      "The server is fully on",
      "The CPU is overheating"
    ],
    "a": [
      1
    ],
    "e": "Lenovo's front panel table says a fast blink (about 4 per second) means the server is off and the XCC is initializing, so the server is not ready to power on. A slow blink (about 1 per second) means standby, ready to power on. Solid means on. If the fast blink never stops, the table names a second cause: the power of the system board has failed.",
    "w": [
      "A failed power supply shows on its own LEDs, not as this blink pattern.",
      "",
      "Solid on means the server is on. Fast blinking is a start-up state.",
      "Overheating shows on the system error LED and in the event log."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/server_front_panel_leds",
    "from": [
      "technician-prep:dg-01"
    ]
  },
  {
    "id": "dg-02",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A Lenovo power supply shows input LED green, output LED off and error LED yellow. The second supply is normal. What is the most likely state?",
    "o": [
      "No AC input reaches the supply",
      "The supply has input power but has failed",
      "Everything is normal",
      "The supply is in standby for a firmware update"
    ],
    "a": [
      1
    ],
    "e": "Green input means AC is present. Output off with a yellow error LED means the supply is not delivering power and reports a fault. Since input is fine, the cord and feed are not the cause. Replace the supply as hot-swap, because the other supply carries the load.",
    "w": [
      "Input green rules out a missing feed. If input were lost, the input LED would be off.",
      "",
      "A yellow error LED is never normal.",
      "Lenovo shows standby with a blinking output LED, not with a yellow error LED."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/power_supply_leds",
    "from": [
      "technician-prep:dg-02"
    ]
  },
  {
    "id": "dg-03",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "On a Supermicro X14DBT system, the information LED blinks red once a second. What does the board manual say it means?",
    "o": [
      "Overheat",
      "Fan failure",
      "Power failure",
      "UID is on"
    ],
    "a": [
      1
    ],
    "e": "For this board, solid red means overheat, red blinking at 1 Hz means a fan failure, and red blinking at 0.25 Hz means a power failure. Blue patterns are UID and BMC states. The pattern differs between models, so always read the table for the exact board.",
    "w": [
      "Overheat is solid red on this board.",
      "",
      "Power failure is a slow blink, about once every 4 seconds.",
      "UID is shown in blue, not red."
    ],
    "s": "https://www.supermicro.com/en/support/manuals/product/motherboard/x14dbt-flap/Content/led-indicators/control-panel-led-x14dbt-fap.htm",
    "from": [
      "technician-prep:dg-03"
    ]
  },
  {
    "id": "dg-04",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "What is the difference between a corrected and an uncorrected memory error?",
    "o": [
      "There is none",
      "A corrected error was fixed by ECC and the system kept running; an uncorrected error could not be fixed by ECC",
      "Corrected errors come from the CPU, uncorrected from the disk",
      "Uncorrected errors are logged only on Windows"
    ],
    "a": [
      1
    ],
    "e": "The kernel EDAC documentation separates corrected errors (ECC fixed the bits) from uncorrected errors (ECC could not fix them; the kernel treats fatal errors as a separate level). One corrected error is not urgent. A rising count on one DIMM is a warning: follow the maker's step for that message, often a planned restart so that the memory can repair itself. An uncorrected error usually means the DIMM should be replaced after the usual checks.",
    "w": [
      "They are different classes with different urgency.",
      "",
      "Both are memory errors, reported by the memory controller.",
      "Linux EDAC and the BMC event log report both kinds."
    ],
    "s": "https://docs.kernel.org/driver-api/edac.html",
    "from": [
      "technician-prep:dg-04"
    ]
  },
  {
    "id": "dg-05",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Correctable errors keep appearing on DIMM A1. You swap the DIMMs in A1 and B1. Next day the errors are on B1. What does that tell you?",
    "o": [
      "The slot A1 is faulty",
      "The fault moved with the module, so the DIMM is faulty",
      "The processor is faulty",
      "Nothing; the test was wrong"
    ],
    "a": [
      1
    ],
    "e": "This is a swap test: you change one thing and see if the fault follows the part. If the errors follow the module, the module is the cause. If they stay at A1 with a different module, suspect the slot, the board or the processor memory controller. It is the \"test the theory\" step of the troubleshooting method.",
    "w": [
      "If the slot were faulty, the errors would stay at A1.",
      "",
      "A processor fault would not follow one module to another slot.",
      "The test gave a clear result: the errors moved with the module."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf",
    "from": [
      "technician-prep:dg-05"
    ]
  },
  {
    "id": "dg-06",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "In IPMI sensor output, what does the threshold column \"ucr\" stand for?",
    "o": [
      "Upper critical",
      "Unit cooling rate",
      "Uncorrectable reading",
      "User control request"
    ],
    "a": [
      0
    ],
    "e": "IPMI thresholds are lnr, lcr, lnc (lower non-recoverable, critical, non-critical) and unc, ucr, unr (upper non-critical, critical, non-recoverable). A temperature above ucr is a critical alarm. An event such as \"Lower Non-critical going low\" means a reading crossed the lnc line downward.",
    "w": [
      "",
      "There is no cooling rate threshold in IPMI.",
      "Correctable and uncorrectable describe memory errors, not sensor thresholds.",
      "This is not an IPMI term."
    ],
    "s": "https://www.ibm.com/docs/POWER8/p8eih/p8eih_ipmi_syshealth.htm",
    "from": [
      "technician-prep:dg-06"
    ]
  },
  {
    "id": "dg-07",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "You run `ipmitool chassis identify` with no number. How long does the identify (UID) light stay on?",
    "o": [
      "Until you turn it off",
      "15 seconds by default",
      "1 hour",
      "It turns the light off"
    ],
    "a": [
      1
    ],
    "e": "With no interval, `chassis identify` lights the identify LED for 15 seconds. Use `chassis identify force` to keep it on, and `chassis identify 0` to turn it off. Remote engineers use it so the technician on the floor can find the right server.",
    "w": [
      "That is the `force` option.",
      "",
      "The default is 15 seconds.",
      "`0` turns it off; no argument uses the default."
    ],
    "s": "https://linux.die.net/man/1/ipmitool",
    "from": [
      "technician-prep:dg-07"
    ]
  },
  {
    "id": "dg-08",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "CompTIA Server+ SK0-005 lists an 8-step troubleshooting method. Which step comes right before \"document findings, actions, and outcomes\"?",
    "o": [
      "Identify the problem",
      "Perform a root cause analysis",
      "Establish a theory of probable cause",
      "Notify impacted users"
    ],
    "a": [
      1
    ],
    "e": "The Server+ order is: identify the problem and scope, establish a theory, test the theory, establish a plan of action, implement the solution or escalate, verify full system functionality, perform a root cause analysis, then document. The A+ list has six steps and no separate root cause step.",
    "w": [
      "That is the first step.",
      "",
      "That is the second step.",
      "Notifying users is part of the plan of action step."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf",
    "from": [
      "technician-prep:dg-08"
    ]
  },
  {
    "id": "dg-09",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A link is down. You reseat the cable, swap the optic and move to another switch port all at once. The link comes up. What is wrong with this approach?",
    "o": [
      "Nothing, the link works",
      "You do not know which change fixed it, so the root cause is unknown and the ticket cannot say what failed",
      "You should have rebooted the server first",
      "Optics never fail"
    ],
    "a": [
      1
    ],
    "e": "Server+ says to make one change at a time and test it, and to reverse a change that did not help. Changing three things at once can fix the symptom but loses the evidence. The ticket should say which part failed, so the right part is returned and the fault is not repeated.",
    "w": [
      "The service is up, but the cause is unknown and may come back.",
      "",
      "A reboot is another blind change and adds risk.",
      "Optics do fail. That is why they are one of the things to test, one at a time."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf",
    "from": [
      "technician-prep:dg-09"
    ]
  },
  {
    "id": "dg-10",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Each time a server loses power, its clock goes back to a default date. What part is most likely failing?",
    "o": [
      "A DIMM",
      "The CMOS (coin cell) battery",
      "A power supply",
      "The boot drive"
    ],
    "a": [
      1
    ],
    "e": "The coin cell battery keeps the real-time clock running when the server has no power. Dell notes it also backs the chassis intrusion feature. A lost clock after power loss is the classic CMOS battery symptom, and Server+ lists CMOS battery failure as a hardware fault.",
    "w": [
      "Memory faults show as memory errors, not a reset clock.",
      "",
      "A power supply fault would not reset the clock while the server is unplugged.",
      "The boot drive stores the OS, not the hardware clock."
    ],
    "s": "https://www.dell.com/community/en/conversations/poweredge-hardware-general/14g-intel-poweredge-coin-cell-battery-changes/675171dfe3abe2116e829c94",
    "from": [
      "technician-prep:dg-10"
    ]
  },
  {
    "id": "dg-11",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "On a Linux server with rasdaemon, which command shows memory error counts per DIMM?",
    "o": [
      "`ras-mc-ctl --error-count`",
      "`lsblk`",
      "`ip link`",
      "`smartctl -H`"
    ],
    "a": [
      0
    ],
    "e": "`ras-mc-ctl --error-count` lists corrected and uncorrected counts per DIMM label. `--summary` and `--errors` give a summary and the stored events, and `--layout` shows the memory layout. Matching the label to the physical slot needs the vendor's slot map.",
    "w": [
      "",
      "`lsblk` lists block devices such as drives.",
      "`ip link` shows network interfaces.",
      "`smartctl -H` checks drive health, not memory."
    ],
    "s": "https://dyn.manpages.debian.org/bookworm/rasdaemon/ras-mc-ctl.8.en.html",
    "from": [
      "technician-prep:dg-11"
    ]
  },
  {
    "id": "dg-12",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The BMC event log shows \"Power Supply AC lost\" for PSU 2. The supply's LEDs are all off. What should you check first?",
    "o": [
      "Order a new power supply",
      "The power cord and the feed for PSU 2: is the cord seated, and is the PDU outlet or breaker live?",
      "Replace the system board",
      "Update the BIOS"
    ],
    "a": [
      1
    ],
    "e": "An input lost event with no LEDs points at the input side first. FreeIPMI names this event \"Power_Supply_Input_Lost_AC_DC\", which is different from \"Power_Supply_Failure_Detected\". Check the cord at both ends and whether the PDU feed is live before you call the supply bad. Start with the cheap and likely cause.",
    "w": [
      "A new supply will not help if the feed or cord is the problem.",
      "",
      "There is no evidence pointing at the board.",
      "Firmware does not explain a lost AC input."
    ],
    "s": "https://man.archlinux.org/man/freeipmi_interpret_sel.conf.5.en.txt",
    "from": [
      "technician-prep:dg-12"
    ]
  },
  {
    "id": "dg-13",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "After a memory upgrade, a server's fans spin but it never finishes POST and shows no video. Reseating the new DIMMs did not help. What is the next step?",
    "o": [
      "Strip it to the minimum configuration, such as one processor, one DIMM in the first slot and one power supply, then add parts back one at a time",
      "Replace the system board",
      "Reinstall the operating system",
      "Update the BMC firmware while the server is stuck"
    ],
    "a": [
      0
    ],
    "e": "Cut the server down to the fewest parts it needs to start. Dell's manuals call this the minimum configuration to POST, for example one processor in socket 1, one DIMM in socket A1, one power supply and the system board. If it POSTs like that, add parts back one at a time until the fault returns: the last part added is the suspect. Read the SEL and any diagnostic LEDs first, and record each step.",
    "w": [
      "",
      "Nothing yet points at the board, and a board swap is slow and costly. Prove it with the minimum configuration first.",
      "The operating system has not even started: the server fails before it loads.",
      "A firmware update during a fault adds a second change, and it can fail. Change one thing at a time."
    ],
    "s": "https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/minimum-configuration-to-post?guid=guid-2ae0356f-12c2-4de0-b6fb-51507857e022&lang=en-us",
    "from": [
      "dc-it-2026-12-23:dg-13"
    ]
  },
  {
    "id": "dg-14",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A server beeps in a pattern at power-on and stops. A coworker reads its meaning from a beep code chart for another brand of computer. What is wrong with that?",
    "o": [
      "Beep and POST codes differ by vendor and firmware, so look up the exact code in this server's own manual",
      "Nothing: beep codes are the same on all computers",
      "Beep codes only matter on desktop computers",
      "The pattern can be ignored, because only the operating system log matters"
    ],
    "a": [
      0
    ],
    "e": "POST codes and beep codes are set by the firmware vendor, and they differ between vendors and even between firmware generations. Write down the exact pattern or code, then look it up in the manual for this server or board, such as Supermicro's guide to the AMI POST codes on its boards. CompTIA Server+ lists POST codes among the signs of a hardware failure.",
    "w": [
      "",
      "Codes differ between firmware vendors and versions, so a chart for another brand can point you to the wrong part.",
      "Servers report POST errors too: by beeps, codes on the screen, LEDs, an LCD panel or the BMC log.",
      "The fault happens before the operating system starts, so the operating system has no log of it."
    ],
    "s": "https://www.supermicro.com/manuals/other/AMI_AptioV_BIOS_POST_Codes_for_SM_Motherboards.pdf",
    "from": [
      "dc-it-2026-12-23:dg-14"
    ]
  },
  {
    "id": "dg-15",
    "t": "diag",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The log names slot A3. The module in A3 was replaced yesterday, and the same error is back. What do you do?",
    "o": [
      "Exchange it with an equal module from another slot, and see whether the error moves",
      "Replace the module in A3 again",
      "Clear the log",
      "Replace all modules"
    ],
    "a": [
      0
    ],
    "e": "If the error stays with slot A3, the slot, the processor or the board is the suspect, and a third module won't help.",
    "w": [
      "",
      "The last repair didn't help, so the same one again is no test.",
      "That deletes the evidence.",
      "That costs a lot and proves nothing about the slot."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/memory_problems_rack_tower",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  }
]);
