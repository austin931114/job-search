// Study guide sections first written for technician-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "dct-hw",
    "title": "Server hardware and parts",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hardware"
    ],
    "order": 1,
    "from": "technician-prep/cheatsheet.html#hw",
    "sub": "What is inside a rack server, and which parts you may swap while it runs.",
    "when": "About 45 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 11,
    "check": [
      {
        "q": "Name three hot-swap parts and three cold-swap parts.",
        "a": "Hot: drives, redundant power supplies, fans. Cold: DIMMs, processors, system board."
      },
      {
        "q": "Why must an empty drive bay get a filler?",
        "a": "An open bay lets air bypass the parts it should cool. Lenovo limits an empty bay to two minutes."
      },
      {
        "q": "What is the BMC called at Dell, HPE and Lenovo?",
        "a": "iDRAC, iLO and XCC."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What are the main parts of a server, and which ones can you replace while it runs?",
        "p": "At the front are the drives, then the fans, then the processors with their memory. At the rear are the network and other PCIe cards, the power supplies and the ports. The BMC, a small management computer, shows faults even when the system is down. Drives, most fans, and one of two power supplies can change while the server runs: they are hot-swap. For memory, a processor or the system board, I shut down and pull every cord.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "From front to rear: drives, fans, processors with memory, then PCIe cards, power supplies and ports.",
          "Hot-swap means that a part can change while the server runs: drives, redundant power supplies and most fans.",
          "Cold-swap means power off and every cord out: memory modules (DIMMs), processors and the system board.",
          "I replace one power supply at a time and wait for the new unit's output LED before I touch the other.",
          "I confirm the target with the locate LED and the serial number, and I save the logs before I start."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you replace a processor or the system board?** Only when I am trained for that model. I write down the serial number, the addresses and the settings, save the event log, and note where each cable goes. Then power off, every cord out, wrist strap on. I never touch the pins of the socket or the contacts of the processor. On a new board, each part goes back into the same slot. At the end I enter the server's serial number and check the firmware.",
          "**How do you replace a DIMM, and which slot does it go in?** I power off, unplug, wait about 20 seconds and wear an ESD strap against static. Then I press both ends until both clips lock. The guide for the exact board names the slot: the order balances the memory channels, and it differs by vendor.",
          "**Which kinds of drive and memory do you know?** Hard disks spin, and SSDs have no moving parts and are faster. They connect by SATA, SAS or NVMe. NVMe is the fastest, because the drive talks to the processor directly. Server memory is ECC memory: it finds errors and fixes the small ones, at least every single-bit error. Memory is volatile: without power, its content is gone. Drives are non-volatile, so they keep it.",
          "**How long can you take on a live swap?** It depends on the vendor. On a Lenovo SR650 V3, a drive bay stays empty for at most two minutes, and a fan takes at most 30 seconds.",
          "**What can you do through the BMC?** The BMC is a small management computer on the board. I can power the server on or off, and read sensors and the event log. A remote console works too, if the server has the license for it.",
          "**What is an FPGA, and what is a GPU?** Both are chips that help the processor, usually on a card. A GPU does very many simple calculations at once, for example for AI. An FPGA is a chip whose circuits are set by a program after it was made, so a company can build a function of its own into it, for example for network traffic. For my work, both are cards: the right slot, enough power, free airflow, and the firmware that the site uses.",
          "**What is the BIOS, and what does it do when a server starts?** It is the first program that runs, and it is stored on a chip on the board. It tests the parts, which is called POST, sets them up, and then starts the system from a drive or from the network. Newer servers have UEFI, which does the same job with more functions. Its settings also say which device the server starts from.",
          "**What is SMART, and how do you see that a drive is failing?** SMART means Self-Monitoring, Analysis and Reporting Technology: the drive watches itself and can warn before it fails. `smartctl -H` shows its verdict. A failed verdict means: make sure there is a backup, and replace the drive soon, even if it still works. A good verdict is no promise. Without software, I look at the fault light of the bay. A hard disk that clicks is a warning too."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying \"Power supplies are hot-swap\" and stopping there. That is true only when a second supply carries the load. Replacing a single supply is a scheduled shutdown.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating hot-swap as \"just pull it\". Hot-swap parts still have rules: a backup, the right bay, one power supply at a time, and the vendor's time limits.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Parts and airflow:</b> a 2U server has drives at the front, a fan wall in the middle, two processors with their DIMMs, and risers, power supplies and ports at the rear. Air flows front to back, so every empty bay and slot gets a filler.</li>\n            <li><b>Hot-swap</b> parts (drives, redundant power supplies, most fans) can change while the server runs. <b>Cold-swap</b> parts (DIMMs, processors, system board) need power off and every cord out. A single power supply is never hot-swap.</li>\n            <li><b>Before any swap:</b> confirm the server and the part (locate LED and serial number), save the logs, and follow the vendor's steps and time limits.</li>\n          </ul>\n        </div>\n        <h3>What is inside a rack server <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"hw-inside\"></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through the main parts of a server.</b></p>\n          <p>From the front: the drive bays, with each drive in a carrier that plugs into a backplane. Behind them a row of fans pulls cool air in from the front. In the middle sit, usually, two processors under heat sinks, each with its own DIMM slots. At the rear are the riser cards that hold PCIe cards such as network cards and the RAID controller, two power supplies, and the ports, including the BMC's own management port. The BMC is a small computer on the board that keeps working when the operating system is down. Air goes front to back, so a missing filler or blanking panel lets hot air go where it should not. Before I replace anything, I check whether that part is hot-swap or needs the server shut down.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Backplane</b>: the board the drives plug into, which links them to the RAID controller. <b>DIMM</b>: a memory module; servers use ECC registered DIMMs. <b>Riser</b>: a card that turns a slot sideways so PCIe cards fit in a low server. <b>PSU</b>: the power supply unit; servers usually have two, one on each power feed. <b>BMC</b>: the management controller that works when the operating system is down (iDRAC at Dell, iLO at HPE, XCC at Lenovo).</p>\n        <h3>Hot-swap and cold-swap: the Lenovo SR650 V3 rules <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Part</th><th>Rule</th></tr>\n          <tr><td>Drive</td><td>Hot-swap. Back up data and the RAID configuration first. Do not run more than two minutes with a bay empty.</td></tr>\n          <tr><td>Power supply</td><td>Hot-swap only if another supply carries the load. Replace one at a time; wait for the new unit's output LED before touching the other.</td></tr>\n          <tr><td>Fan</td><td>Hot-swap. Finish within 30 seconds with power on.</td></tr>\n          <tr><td>DIMM</td><td>Cold. Power off, unplug, wait about 20 seconds, ESD strap. Press both ends until both clips lock.</td></tr>\n          <tr><td>Processor</td><td>FRU, trained technicians only. Never touch the socket or contacts.</td></tr>\n          <tr><td>System board</td><td>Trained technicians only. Record the serial number, the management address and the settings, save the event log, and label the memory modules and the cables. Afterwards enter the serial number and the model again, and check the firmware.</td></tr>\n          <tr><td>CMOS battery</td><td>CR2032, a consumable. Afterward, set the date, the time and any passwords again, and check the settings.</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"Power supplies are hot-swap\" is only true when there are two. A single supply is a scheduled shutdown.</p>\n        </div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Which parts can you replace while the server runs?</b></p>\n          <p>Hot-swap parts can change with the server running: drives, a power supply when a second one carries the load, and on most servers the fans. Cold-swap parts need the server shut down and every power cord out: memory, processors and the system board. Hot-swap still has rules. For a drive I check that the data and the RAID configuration are backed up and that I have the right bay, and on a Lenovo SR650 V3 I don't leave the bay empty for more than two minutes. For a power supply I check that the other one is healthy and carries the load, and I replace one at a time. A fan has to be done within 30 seconds. For a DIMM I shut down, unplug, wait about 20 seconds, wear an ESD strap, and press both ends until both clips lock.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Hot-swap</b>: replacing a part while the server runs, only where the server supports it. <b>Cold-swap</b>: replacing a part with the server off and unplugged. <b>Filler</b>: a blank that closes an empty bay so the air keeps its path. <b>FRU</b>: field replaceable unit, a part a technician replaces as a whole on site. <b>Redundant</b>: having a second part that carries the load when one fails.</p>\n        <h3>The BMC: iDRAC, iLO, XCC, IPMI and Redfish <span class=\"tier tier-less\">Less important</span></h3>\n        <p>The <b>BMC</b> (baseboard management controller) is a small computer on the system board with its own network port. It runs whenever the server has power, even when the server is off or the operating system has crashed. Through it you power the server on or off, read the sensors and the event log (SEL), and open a remote console. CompTIA Server+ calls this out-of-band management. Dell calls its BMC iDRAC, HPE iLO, and Lenovo XCC. Tools reach it in two ways. <b>IPMI</b> is the older standard, used with <code>ipmitool</code>. <b>Redfish</b> is the newer standard from the DMTF: a REST interface over HTTPS that returns JSON, which the DMTF describes as a secure replacement for IPMI over the network.</p>\n        <h3>Memory slot order <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Install DIMMs in the order the board's guide gives. The order balances the memory channels, and it differs by vendor. Supermicro X13 boards fill blue slots first. HPE ProLiant Gen11 servers fill the white slot of each channel first. Dell PowerEdge servers fill the sockets with white release tabs first, then black. Read the guide for the exact board before you add or move memory.</p>\n        <h3>Lenovo part tiers and orange marks <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p>Lenovo marks hot-swap parts in orange. Its parts lists use four tiers: Tier 1 CRU (the customer replaces it), Tier 2 CRU (the customer may choose to), F (FRU: trained technicians only) and C (consumable, such as the CMOS battery).</p>\n        <p class=\"small muted\">Sources: <a href=\"https://pubs.lenovo.com/sr650-v3/installation_guidelines\" target=\"_blank\" rel=\"noopener\">Lenovo installation guidelines</a>, <a href=\"https://pubs.lenovo.com/sr665/parts_list\" target=\"_blank\" rel=\"noopener\">Lenovo parts list tiers</a>, <a href=\"https://pubs.lenovo.com/sr650-v3/remove_a_memory_module\" target=\"_blank\" rel=\"noopener\">DIMM removal</a>, <a href=\"https://pubs.lenovo.com/sr650-v3/remove_the_processor_board\" target=\"_blank\" rel=\"noopener\">Remove the processor board</a>, <a href=\"https://pubs.lenovo.com/sr650-v3/install_the_processor_board\" target=\"_blank\" rel=\"noopener\">Install the processor board</a>, <a href=\"https://www.supermicro.com/support/resources/memory/X13_B13_memory_config_guide.pdf\" target=\"_blank\" rel=\"noopener\">Supermicro X13 memory guide</a>, <a href=\"https://www.hpe.com/psnow/downloadDoc/Server%20memory%20population%20rules%20for%20HPE%20ProLiant%20Gen11%20Servers%20with%20Intel%20Xeon%20E-2400%20processors-a50010188enw.pdf?id=a50010188enw\" target=\"_blank\" rel=\"noopener\">HPE Gen11 memory rules</a>, <a href=\"https://www.dmtf.org/sites/default/files/standards/documents/DSP2044_1.0.4.pdf\" target=\"_blank\" rel=\"noopener\">DMTF Redfish white paper</a>, <a href=\"https://csrc.nist.gov/glossary/term/volatile_memory\" target=\"_blank\" rel=\"noopener\">NIST: volatile memory</a>, <a href=\"https://www.intel.com/content/www/us/en/docs/oneapi-fpga-add-on/optimization-guide/2023-2/fpga-architecture-overview.html\" target=\"_blank\" rel=\"noopener\">Intel: what an FPGA is</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf\" target=\"_blank\" rel=\"noopener\">CompTIA Server+ SK0-005 objectives</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Name three hot-swap parts and three cold-swap parts.</summary><p class=\"ans\">Hot: drives, redundant power supplies, fans. Cold: DIMMs, processors, system board.</p></details>\n        <details><summary>Why must an empty drive bay get a filler?</summary><p class=\"ans\">An open bay lets air bypass the parts it should cool. Lenovo limits an empty bay to two minutes.</p></details>\n        <details><summary>What is the BMC called at Dell, HPE and Lenovo?</summary><p class=\"ans\">iDRAC, iLO and XCC.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=hardware&amp;count=all&amp;start=1\">Quiz me on hardware (14 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-diag",
    "title": "Fault diagnosis",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "diag"
    ],
    "order": 2,
    "from": "technician-prep/cheatsheet.html#diag",
    "sub": "Read the LEDs and the event log, then test one theory at a time.",
    "when": "About 50 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 8,
    "check": [
      {
        "q": "Errors on DIMM A1 move to B1 after you swap the modules. What failed?",
        "a": "The DIMM. The fault followed the module."
      },
      {
        "q": "Which Server+ step comes right before documentation?",
        "a": "Perform a root cause analysis."
      },
      {
        "q": "Power supply input LED is off. What do you check first?",
        "a": "The cord at both ends and whether the PDU outlet or feed is live."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A server is down or will not start. How do you troubleshoot it?",
        "p": "First: one server or many? Many at once points at power or the network. For one, I work from the outside in: outlet and cord, the lights on the power supply, the event log of the BMC, then the parts inside. If it runs but is offline: link light, cable, switch port. If it stops in its power-on checks, I look up the code, reseat what was touched last, and strip it to the minimum.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I start with the feed: the outlet on the rack's power strip (PDU), its breaker, and the cord at both ends.",
          "No input light on the power supply: the problem is before the supply. Input on but output off while the server runs: the supply is bad. With the server off, a dark output light is normal.",
          "If the BMC, the server's management controller, answers, I read its event log and save it in the ticket.",
          "I look up beep codes and the codes of the power-on checks (POST) in that vendor's own manual, because they differ by vendor and firmware.",
          "I change one thing at a time, undo what did not help, and record every step in the ticket."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**The lights are on, but there is no picture and no BIOS screen. What do you do?** It has power, but it does not finish its power-on checks (POST). I check the screen and its cable first. Then I read the diagnostic lights and the event log, and reseat what was added last, often memory or a card. If that fails, I take out everything it does not need to start, and add the parts back one at a time.",
          "**A hundred servers go offline at once. Where do you look?** At what they share, not at the servers: the same rack or row, the same power feed, the same switch. I report it at once, because many customers may be affected, and I look for a change that was made just before.",
          "**Which parts does a server need at the least to start, and how does that help you?** The system board, one processor, one memory module, one power supply and a way to cool the processor. No drives and no extra cards. The guide of the model has the exact list. If it starts like this, I add the parts back one at a time. The last one before the fault comes back is the suspect.",
          "**The log shows memory errors on one DIMM. What do you do?** I check whether they are corrected or uncorrected, and whether the count keeps rising. A rising count is a warning, so I follow the maker's step for that message. On many servers, that is a planned restart, so that the memory can repair itself. If that fails, or the errors come back, the DIMM is replaced.",
          "**The server runs but is offline. What do you check?** The port's link LED, `ip link` and `ethtool`, the switch port, the optic's light levels, then the cable. I change one thing at a time.",
          "**It works again. Are you done?** No. I check the whole system: it boots, the array is healthy and the links are up. Then I find the root cause and document it.",
          "**The last technician already replaced the memory module, and the error is still there. What now?** I don't replace it again. I exchange two equal modules and see whether the error moves. If it follows the module, the new module is bad. If it stays with the slot, I suspect the slot, the processor or the board. I also check that the last repair was done in the slot that the log names.",
          "**A failed drive, a dark rack, a rack on only one feed, a new server due today, and a vendor at the door. What comes first?** Danger to people always comes first, for example smoke or water. Then the dark rack, because customers are down now. Then what lost its reserve: the rack on one feed before the one drive, because more servers depend on it. Then the new server with its date. The vendor gets one minute: I say when I can come. I tell my lead the order, and I sort again when something new comes in."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Clearing the event log \"to see if it comes back\". That destroys the evidence. Save the log in the ticket before anyone clears it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Looking up a beep code in a list for another brand. Codes differ by vendor and by firmware, so the wrong list can point you the wrong way.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Replacing a DIMM after one corrected error. ECC memory fixed that error, and one means little. A count that keeps rising on one DIMM is the warning.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Read before you touch:</b> the front panel, the power supply LEDs and the BMC event log (SEL). Save the log in the ticket before anyone clears it.</li>\n            <li><b>Method:</b> identify the problem and its scope, form a theory, test it, plan, change one thing at a time, verify, find the root cause, document.</li>\n            <li><b>No power, no POST, offline:</b> work from the outside in: the feed and the cord, the power supply LEDs, the BMC, then the parts inside. A server that will not POST gets stripped to its minimum configuration. Beep and POST codes differ by vendor: look up the exact code in that vendor's manual.</li>\n            <li><b>Memory:</b> corrected errors were fixed by ECC, but a rising count is a warning: often a planned restart lets the memory repair itself, and if not, the DIMM is replaced. Uncorrected errors could not be fixed. Swap test: move the suspect part. If the fault follows it, the part is bad. If it stays, suspect the slot.</li>\n          </ul>\n        </div>\n        <div data-diagram=\"hw-panels\"></div>\n        <h3>The troubleshooting method (CompTIA Server+ SK0-005, objective 4.1) <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li>Identify the problem and scope: ask, check changes, collect logs, back up, escalate if needed.</li>\n          <li>Establish a theory of probable cause (question the obvious).</li>\n          <li>Test the theory. If it fails, form a new one.</li>\n          <li>Establish a plan of action and notify impacted users.</li>\n          <li>Implement the solution or escalate: one change at a time, reverse a change that did not help.</li>\n          <li>Verify full system functionality.</li>\n          <li>Perform a root cause analysis.</li>\n          <li>Document findings, actions and outcomes.</li>\n        </ol>\n        <p>CompTIA A+ 220-1201 prints a shorter, six-step version of the same method. It says the method itself is not tested on the exam, but interviewers often ask you to walk through it.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A server is down. Walk me through how you troubleshoot it.</b></p>\n          <p>First I find out exactly what is wrong and how far it reaches: one server or many, since when, and what changed. I read the front panel LEDs and the BMC event log, and I save the log in the ticket. Then I form the most likely theory, starting with the obvious, such as a loose cord or a failed power supply, and I test it. If it is wrong, I form a new one. Before I change anything, I tell the people who use the server and check that the work is approved. I change one thing at a time, and I undo a change that did not help. When it works, I check the whole system, not only the symptom: it boots, the array is healthy, the links are up. Then I look for the root cause and write down what I found, what I did and the result, so the next person does not start from zero.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Scope</b>: how far a problem reaches: one part, one server, one rack or a whole row. <b>Theory of probable cause</b>: your best guess at the cause, tested before you act on it. <b>Root cause</b>: the first cause that, once removed, stops the problem from coming back. <b>Escalate</b>: hand the problem to someone with more access or skill, together with what you found so far.</p>\n        <h3>No power, no POST, or offline: work from the outside in <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Symptom</th><th>Check in this order</th></tr>\n          <tr><td>No power at all, no LEDs</td><td>The PDU outlet or breaker and the feed. The cord at both ends. The power supply input LED. If the BMC answers, its event log for a power supply or power fault event.</td></tr>\n          <tr><td>Fans spin, but no POST and no video</td><td>The diagnostic LEDs or LCD and the SEL. Anything that changed, such as a new DIMM or card: reseat what was touched. Then the minimum configuration: Dell's manuals list, for example, one processor in socket 1, one DIMM in socket A1, one power supply and the system board. Everything else comes out, then goes back one part at a time until the fault returns.</td></tr>\n          <tr><td>Beeps, or a code on the screen or display</td><td>POST codes and beep codes differ by vendor and by firmware. Write down the exact code and look it up in that vendor's manual, such as Supermicro's AMI POST code guide. A list for another brand can point you the wrong way.</td></tr>\n          <tr><td>Running, but offline on the network</td><td>The port's link LED, <code>ip link</code> and <code>ethtool</code>, the switch port, the optic's light levels, then the cable: one change at a time.</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A server will not power on. What do you do?</b></p>\n          <p>I work from the outside in. First: is there power to give? Is the PDU outlet on, the breaker closed, and the cord seated at both ends? Then the power supply LEDs: no input light means the problem is before the supply. Input on and output off is also normal while the server is off, so I reseat the supply or try a good one. If the BMC answers on the network, I read its event log, which often names the fault. If the server powers on but does not finish POST, I write down any code or beep pattern and look it up in that vendor's manual, then reseat whatever was touched last. If that does not help, I strip the server to its minimum configuration, one processor, one DIMM and one power supply, and add parts back one at a time until the fault returns. Every step goes in the ticket.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>POST</b>: the checks the firmware runs at power-on before it loads the operating system. <b>Minimum configuration</b>: the fewest parts a server needs to start, used to find the part that stops it. <b>Beep code</b>: a pattern of beeps that reports a POST error; its meaning depends on the vendor and the firmware. <b>Out of band</b>: reaching the server through the BMC's own port, without the operating system.</p>\n        <h3>Memory errors and the swap test <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"diag-memory\"></div>\n        <p>ECC memory fixes small errors, at least every single-bit error, as they happen. A <b>corrected</b> error was fixed and the server ran on. An <b>uncorrected</b> error could not be fixed: data was lost, or the server stopped. One corrected error means little. A count that keeps rising on one DIMM is a warning. Follow the maker's step for that message before you move the DIMM: on many servers, a planned restart lets the memory repair itself (<a href=\"https://pubs.lenovo.com/sr650-v3/FQXSFMA0026G\" target=\"_blank\" rel=\"noopener\">Lenovo</a>). If that fails, or the errors come back, the DIMM is replaced. On Linux with rasdaemon, <code>ras-mc-ctl --error-count</code> shows the count for each DIMM.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>The log shows memory errors on one DIMM. What do you do?</b></p>\n          <p>I check whether the errors are corrected or uncorrected, and whether the count keeps rising. Corrected errors were fixed by ECC, so the server kept running, but a rising count on one module predicts that it will fail. Uncorrected errors mean data was lost or the server stopped, so that module gets replaced. If it is not clear whether the module or the slot is at fault, I shut the server down and swap the suspect DIMM with a matching healthy one in another slot, following the board's population rules. If the errors follow the module, the module is bad. If they stay with the slot, I suspect the slot, the processor or the board, and I escalate. I record the serial numbers of both modules.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>ECC</b>: memory that finds errors and fixes the small ones, at least every single-bit error. <b>Corrected error</b>: an error ECC fixed; the server kept running. <b>Uncorrected error</b>: an error ECC could not fix; data was lost or the server stopped. <b>Swap test</b>: moving a suspect part to see whether the fault follows it.</p>\n        <h3>Reading LEDs: examples from two vendors <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Lenovo front power LED:</b> fast blink (about 4 per second) = XCC starting, not ready, and if it never stops, the power of the system board has failed; slow blink (about 1 per second) = standby; solid = on.</li>\n          <li><b>Lenovo power supply:</b> input green = AC present; output green = normal; output blinking green = standby because the load is low, and no fault; error yellow = fault. Input off = check the cord and feed first. Output off = the server is off, or the supply is bad.</li>\n          <li><b>Supermicro X14DBT information LED:</b> red solid = overheat; red 1 Hz = fan fail; red 0.25 Hz = power fail.</li>\n          <li><b>Clock resets after power loss:</b> CMOS battery.</li>\n        </ul>\n        <h3>IPMI sensor thresholds <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p>In <code>ipmitool sensor</code> output, the thresholds below normal are lnr, lcr and lnc (lower non-recoverable, lower critical, lower non-critical), and those above are unc, ucr and unr (the same names, upper).</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Clearing the event log \"to see if it comes back\" destroys the evidence. Save it first.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf\" target=\"_blank\" rel=\"noopener\">CompTIA Server+ SK0-005 objectives</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1201 objectives</a>, <a href=\"https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/minimum-configuration-to-post?guid=guid-2ae0356f-12c2-4de0-b6fb-51507857e022&amp;lang=en-us\" target=\"_blank\" rel=\"noopener\">Dell R660 manual: minimum configuration to POST</a>, <a href=\"https://www.supermicro.com/manuals/other/AMI_AptioV_BIOS_POST_Codes_for_SM_Motherboards.pdf\" target=\"_blank\" rel=\"noopener\">Supermicro AMI POST codes</a>,<a href=\"https://pubs.lenovo.com/sr650-v3/server_front_panel_leds\" target=\"_blank\" rel=\"noopener\">Lenovo front panel LEDs</a>, <a href=\"https://pubs.lenovo.com/sr650-v3/power_supply_leds\" target=\"_blank\" rel=\"noopener\">Lenovo power supply LEDs</a>, <a href=\"https://docs.kernel.org/driver-api/edac.html\" target=\"_blank\" rel=\"noopener\">Linux EDAC</a>, <a href=\"https://www.ibm.com/docs/POWER8/p8eih/p8eih_ipmi_syshealth.htm\" target=\"_blank\" rel=\"noopener\">IBM IPMI health</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Errors on DIMM A1 move to B1 after you swap the modules. What failed?</summary><p class=\"ans\">The DIMM. The fault followed the module.</p></details>\n        <details><summary>Which Server+ step comes right before documentation?</summary><p class=\"ans\">Perform a root cause analysis.</p></details>\n        <details><summary>Power supply input LED is off. What do you check first?</summary><p class=\"ans\">The cord at both ends and whether the PDU outlet or feed is live.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=diag&amp;count=all&amp;start=1\">Quiz me on diagnosis (14 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-safe",
    "title": "Safety and procedure",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety"
    ],
    "order": 3,
    "from": "technician-prep/cheatsheet.html#safe",
    "sub": "ESD, electrical scope, lifting, media and following the written steps.",
    "when": "About 40 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 10,
    "check": [
      {
        "q": "Why does a wrist strap cord have a resistor?",
        "a": "To limit current through your body if you touch something live."
      },
      {
        "q": "A customer asks you to open a PDU. What do you say?",
        "a": "No: that is work for a qualified electrical worker. Record the issue, check the load display, escalate."
      },
      {
        "q": "Is degaussing purge or destroy?",
        "a": "Purge, under NIST SP 800-88 Rev. 2."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Something at the rack is not safe or does not match the ticket. What do you do?",
        "p": "I stop, and if the serial number does not match the ticket, I pull nothing. A wrong pull on an array that has already lost a drive can lose the data. I check the rack label, the locate LED, and the serial numbers of the server and the drive. If something is dangerous, I keep people away and call my lead. I write down what I see, and go on only when that is confirmed in writing.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I stop and pull nothing until the target is confirmed.",
          "I check the rack, the server and the bay by the label, the locate LED and both serial numbers.",
          "I write what I see in the ticket, with a photo if the site allows it.",
          "I ask the requester or my lead, and I continue only with a written confirmation.",
          "I follow the written steps in order, because staff failing to follow procedures is the most named human-error cause of outages."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you prevent damage from static (ESD), and why does it matter if you feel nothing?** I test my wrist strap, clip it to ground, keep the part in its antistatic bag until I install it, and hold its edges. Many parts are damaged below 100 volts, and in one study most people felt a discharge at 2,000. So I can damage a part and feel nothing. It may still work, and fail later.",
          "**Would you work on live parts in an emergency?** If I am not a qualified person for that equipment: no, also not in an emergency. I call the person who is. The rule is to switch off first. Working on live parts is allowed only when switching off would be more dangerous, or is not possible. Then only a qualified person does it, by the site's procedure and with the right protective equipment.",
          "**A colleague gets an electric shock. What do you do?** I don't touch a person who is still in contact with the power, because it can hit me too. I shout for help and have somebody call the emergency number. I switch the power off only if I can reach it safely. Then I tell my lead, and nobody works there until it is released.",
          "**A cable has turned black, and a red light shows. What do you do?** Black can mean heat, so safety comes first. I don't touch or pull it. With smoke or a burnt smell, I keep people away and follow the emergency procedure. I tell my lead and facilities, with the rack and the port. When it is safe and approved, the damaged cable is taken out of use, not taped. Then we look for the cause before a new one goes in.",
          "**A contractor breaks the safety rules and wears no protective equipment. What do you do?** I ask the person to stop, at once and politely, and say what is missing. The work goes on only with the right equipment. If they don't stop, I call my lead or the person who is responsible for safety at the site. I report it, also when nothing happened.",
          "**What is lockout/tagout?** Energy sources are shut down, isolated, locked and verified before servicing. Everyone who uses the equipment or works in that area is told before the lock goes on, and again after it comes off, before the power is back. Only the authorized employee applies the lock, and nobody removes another person's lock. If that person has gone home, only the employer can have it removed, by a written procedure: check that the person is not on site, try to reach them, and tell them before they start work again.",
          "**What happens to a failed drive?** It still holds data, so it stays in custody. I log its serial number and keep it in a locked bin until the site's process sanitizes or destroys it.",
          "**What do you say at a shift handover?** I say exactly what is half done: what is unplugged, drained or rebuilding, and what must not be touched. I do it face to face and in writing.",
          "**What is the difference between an SOP, a MOP and an EOP?** An SOP, a standard operating procedure, is for a normal task that is always done the same way, such as the daily round. A MOP, a method of procedure, is the script for one planned job on critical equipment while the site keeps running: every step in order, what is switched off and locked, who checks it, and how to go back. An EOP, an emergency operating procedure, is for one kind of emergency, such as a power failure. A site should have at least its 10 to 20 most important EOPs from the first day, and its operators should walk through every step before they need them.",
          "**Why does a failed drive not go back to the maker like other parts?** It may still hold data that somebody can read, and because it no longer answers, nobody can erase it with a command. A drive that leaves the building is out of our control. So the site's rule decides: often it is kept and destroyed, and the record names the serial number, the method, the person and the date."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I followed the ticket, so I followed procedure.\" Following a wrong ticket is not following procedure. When the serial number and the ticket disagree, stop and confirm.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Skipping the wrist strap because the site has no tested one. Damage from static may not show until the part fails later. Stop and get a tested strap.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Procedure:</b> confirm the target (rack, locate LED, serial number), follow the written steps in order, and stop and ask when the hardware and the ticket do not match. Failure to follow procedures is the human-error cause of outages that most operators name.</li>\n            <li><b>Scope:</b> only qualified persons work on live electrical parts (OSHA 1910.333). PDU internals, breakers, UPS: decline, explain, escalate.</li>\n            <li><b>ESD:</b> many parts are damaged below 100 V, far less than you feel: in one study, most people felt a discharge at 2,000 V. Wear a wrist strap tested that day (a 1 megohm resistor in the cord), keep parts in antistatic bags, hold them by the edges. No strap near circuits of 250 V or more.</li>\n          </ul>\n        </div>\n        <h3>Follow the procedure, confirm the target, stay in scope <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"bf-workflow\"></div>\n        <p>Uptime Institute's 2026 survey found human error a factor in about nine of ten outages, and 59% of respondents named staff failing to follow procedures, the most named cause. On a break-fix job that means: read the whole ticket or MOP first, confirm the target by location, locate LED and serial number, follow the steps in order, and stop and ask when anything does not match. Stay in scope: only qualified electrical workers open PDUs, replace breakers or work on UPS systems.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>The ticket says to pull a drive, but the serial number in that bay does not match. What do you do?</b></p>\n          <p>I stop and pull nothing. A wrong pull on a degraded array can lose the data, so the mismatch matters more than the deadline. I check that I am at the right rack, server and bay: the rack label, the locate LED, and the serial numbers of the server and the drive. If they still disagree with the ticket, I write in the ticket what I see, with a photo if the site allows it, and ask the requester or my lead to confirm. I go ahead only when the target is confirmed in writing. The same goes for work outside my scope: if a ticket asks me to open a PDU, I explain that it needs a qualified electrical worker, and escalate. A breaker that tripped is switched on again only by the person whom the site allows to do it, and only when the circuit is known to be safe.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>MOP</b>: method of procedure, the written steps for one job. <b>Target</b>: the exact rack, server and part that the work is for. <b>Locate LED</b>: a light you turn on to find one server or drive among many. <b>Qualified person</b>: under OSHA, someone trained to work on or near exposed live parts. <b>Stop work</b>: pausing a job when something is unsafe or does not match, until it is cleared.</p>\n        <h3>ESD: why you wear the strap <span class=\"tier tier-more\">More important</span></h3>\n        <p>Electrostatic discharge damages chips at levels you cannot feel. The ESD Association says many parts are damaged below 100 V. In a study with 11 people, most felt a discharge at 2,000 V. The damage is catastrophic (the part is dead) or latent (the part works but fails early). The cord of a wrist strap has a resistor, most often 1 megohm, that limits the current through you if you touch something live. Test a strap you wear every day each day, unless a monitor tests it all the time. CompTIA A+ 220-1202 (objective 4.4) lists ESD straps, ESD mats and antistatic bags.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you prevent ESD damage when you replace a part?</b></p>\n          <p>Static can kill a chip at voltages far below what I can feel, and the damage may not show until the part fails weeks later. So I test my wrist strap, put it on, and clip it to the server's ground point or the ESD mat before I open the part's bag. I keep the new part in its antistatic bag until I install it, hold it by the edges, and never touch the gold contacts or the pins. The old part goes into an antistatic bag too, because it may be returned or analyzed. If the site has no tested strap, I stop and get one instead of skipping it.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>ESD</b>: electrostatic discharge, a sudden flow of static charge. <b>Latent damage</b>: a part weakened by a discharge that still works but fails early. <b>Wrist strap</b>: a band and cord that drain static from your body to ground through a resistor. <b>Antistatic bag</b>: a bag that shields a part from static charge in storage and transport.</p>\n        <h3>The rules hold for contractors too <span class=\"tier tier-more\">More important</span></h3>\n        <p>OSHA asks for protective equipment wherever a hazard makes it necessary (29 CFR 1910.132). When an outside company locks out equipment, the site and that company have to tell each other their lockout procedures (29 CFR 1910.147). So a contractor who works without protection, or removes a lock of the site, is a reason to stop the work.</p>\n        <h3>Electrical work: qualified persons, lockout/tagout and arc flash <span class=\"tier tier-less\">Less important</span></h3>\n        <p>OSHA 1910.333 allows only qualified persons to work on live parts, and a server technician is usually not one. <b>Lockout/tagout</b> (OSHA 1910.147) is how energy sources are locked off for servicing: prepare, shut down, isolate, apply the lock or tag, release stored energy, and verify the isolation. Everyone who uses the equipment or works in that area is told before the locks go on, and again after they come off, before the power is back. Before anybody touches the parts, a qualified person tests with a meter that they are dead. The meter itself is checked on a known live source right before and right after that test. The safety standard NFPA 70E asks for this at every voltage, OSHA only above 600 V. Only the authorized employee who does the work applies the lock, and nobody removes another person's lock. If that person has gone home, only the employer can have it removed, by a written procedure: check that the person is not on site, try to reach them, and tell them before they start work again. The standard does not cover cord-and-plug equipment when unplugging it removes the hazard and the plug stays under the exclusive control of the person doing the work. So for server work, unplugging the cords and keeping them under your control is the usual way to make the server safe, while electrical rooms, PDUs and UPS systems need lockout/tagout by authorized staff. <b>Arc flash:</b> NFPA 70E puts the arc flash boundary where an arc would deliver 1.2 cal/cm2, enough for a second-degree burn. Stay outside a marked boundary unless you are qualified and wear the protection its label names. The 2027 edition also asks for one more person, trained for an emergency, to be present when the permit for live work calls for protective equipment against shock or arc flash.</p>\n        <h3>Data-bearing drives: custody and NIST SP 800-88 Rev. 2 <span class=\"tier tier-less\">Less important</span></h3>\n        <p>A failed drive still holds data. It stays in custody: logged with the ticket and its serial number, kept in a locked bin, and sanitized or destroyed by the site's process. By contract, data-bearing parts are often kept and destroyed instead of being returned to the vendor. NIST SP 800-88 Rev. 2 (September 2025) names three levels. <b>Clear</b>: overwrite or reset with the normal commands, which stops simple recovery. <b>Purge</b>: recovery becomes infeasible even in a lab, for example with the drive's own sanitize command or a cryptographic erase; degaussing counts only for magnetic media, needs a degausser that is strong enough for the drive, and never works on SSDs. <b>Destroy</b>: recovery is infeasible and the drive can no longer store data. Rev. 2 says that multi-pass overwrites are not needed and calls the old DoD 5220.22-M pass counts obsolete. Each sanitization is recorded, for example on a certificate of sanitization.</p>\n        <h3>Lifting and physical requirements <span class=\"tier tier-less\">Less important</span></h3>\n        <p>OSHA has no lifting limit standard. Postings in Northern Virginia ask technicians to lift 25 lb to 50 lb alone; NIOSH's voluntary lifting equation starts from 51 lb in ideal conditions. HPE asks for at least two people for any rack server install. Every posting states its lifting weight and its shifts, often 12-hour or night shifts, so be ready to confirm them with the recruiter.</p>\n        <h3>Jewelry, ladders and noise <span class=\"tier tier-skip\">Can skip</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Topic</th><th>Fact</th></tr>\n          <tr><td>Jewelry</td><td>OSHA 1910.333(c)(8): no conductive jewelry where it may touch live parts.</td></tr>\n          <tr><td>Ladders</td><td>Face the ladder, one hand on it, never stand on the top cap (1910.23).</td></tr>\n          <tr><td>Noise</td><td>Hearing conservation at 85 dBA 8-hour average; limit 90 dBA (1910.95).</td></tr>\n        </table></div>\n        <h3>Shift handover (HSE) <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Outgoing staff prepare, both sides exchange face to face, written plus verbal, and the incoming person cross-checks. Say exactly what is half done: what is unplugged, drained or rebuilding, and what must not be touched.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Following a wrong ticket is not \"following procedure\". When the serial number and the ticket disagree, stop and confirm.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://www.esda.org/assets/Documents/FundamentalsPart1.pdf\" target=\"_blank\" rel=\"noopener\">ESDA fundamentals</a>, <a href=\"https://aidic.it/electrostatics2025/programma/Viheriaekoski%201st.pdf\" target=\"_blank\" rel=\"noopener\">a study of 2025 on when people feel a discharge</a>, <a href=\"https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333\" target=\"_blank\" rel=\"noopener\">OSHA 1910.333</a>, <a href=\"https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147\" target=\"_blank\" rel=\"noopener\">OSHA 1910.147 lockout/tagout</a>, <a href=\"https://www.osha.gov/sites/default/files/publications/OSHA4474.pdf\" target=\"_blank\" rel=\"noopener\">OSHA on NFPA 70E arc flash</a>, <a href=\"https://community.nfpa.org/news/11532318\" target=\"_blank\" rel=\"noopener\">NFPA on the second person, 2026</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>, <a href=\"https://csrc.nist.gov/pubs/sp/800/88/r2/final\" target=\"_blank\" rel=\"noopener\">NIST SP 800-88 Rev. 2</a>, <a href=\"https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm\" target=\"_blank\" rel=\"noopener\">HSE shift handover</a>, <a href=\"https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf\" target=\"_blank\" rel=\"noopener\">Uptime 2026 outage analysis</a>, <a href=\"https://www.ecfr.gov/current/title-29/section-1910.132\" target=\"_blank\" rel=\"noopener\">29 CFR 1910.132, protective equipment</a>, <a href=\"https://www.facilitiesnet.com/datacenters/article/Developing-Validating-Emergency-Operational-Procedures-Reduces-Risk-In-Critical-Facilities--15189\" target=\"_blank\" rel=\"noopener\">Facilitiesnet on emergency procedures, 2014</a> (<a href=\"https://www.facilitiesnet.com/datacenters/article/Develop-Site-Specific-Emergency-Operating-Procedures-For-Critical-Facilities--15190\" target=\"_blank\" rel=\"noopener\">part 2</a>), <a href=\"https://www.panduit.com/en/about/blog/nfpa-70e-technical-committee.html\" target=\"_blank\" rel=\"noopener\">Panduit on the test for voltage in NFPA 70E, 2026</a>, <a href=\"https://open-exam-prep.com/study-guides/bicsi-dcdc/ch11-operations-maintenance/sec01-sop-mop-eop-documentation\" target=\"_blank\" rel=\"noopener\">study guide for the BICSI exam: SOP, MOP and EOP</a>, <a href=\"https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf\" target=\"_blank\" rel=\"noopener\">NIST, questions on SP 800-88 Rev. 2 (PDF)</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Why does a wrist strap cord have a resistor?</summary><p class=\"ans\">To limit current through your body if you touch something live.</p></details>\n        <details><summary>A customer asks you to open a PDU. What do you say?</summary><p class=\"ans\">No: that is work for a qualified electrical worker. Record the issue, check the load display, escalate.</p></details>\n        <details><summary>Is degaussing purge or destroy?</summary><p class=\"ans\">Purge, under NIST SP 800-88 Rev. 2.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=safety&amp;count=all&amp;start=1\">Quiz me on safety (14 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-stor",
    "title": "Drives and RAID",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "storage"
    ],
    "order": 4,
    "from": "technician-prep/cheatsheet.html#stor",
    "sub": "How many drives can fail, and how to swap one safely.",
    "when": "About 40 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 8,
    "check": [
      {
        "q": "Eight 4 TB drives in RAID 6: usable capacity?",
        "a": "24 TB: two drives' worth goes to parity."
      },
      {
        "q": "What do `[2/1] [U_]` in /proc/mdstat mean?",
        "a": "Two members expected, one working: the mirror is degraded."
      },
      {
        "q": "Which attributes does `smartctl` show rising as early warnings of a failing drive?",
        "a": "Attributes 5, 197 and 198. A failing health status is worse: the drive has failed or is failing within 24 hours."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Explain RAID, and how you replace a failed drive safely.",
        "p": "RAID spreads data over several drives, so that one failed drive doesn't lose it. RAID 1 keeps a full copy on each drive. RAID 5 survives one failure, RAID 6 any two, and RAID 10 is a set of mirrored pairs. RAID 0 is fast and survives none. To replace a drive, I confirm the right one twice, by its locate LED and its serial number, because a wrong pull can lose the array. Then I swap it and watch the rebuild.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "RAID 0 has no protection, RAID 1 and 10 keep copies, and RAID 5 and 6 store parity: extra data from which a lost drive can be calculated.",
          "RAID 5 with one failed drive: a second failure or a wrong pull loses the array.",
          "I confirm the bay by the locate LED, the fault LED and the serial number.",
          "One drive has failed, the rest are online, and the new one matches.",
          "I watch the rebuild to 100%, and record both serial numbers."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How many failures does each RAID level survive?** RAID 0 survives none, RAID 5 one, and RAID 6 any two. RAID 1 lasts while one copy is left, and RAID 10 survives one failure in each mirror pair.",
          "**Which RAID level would you use for two drives, and which for six?** For two, RAID 1, a mirror, because RAID 5 needs at least three. For six, RAID 6 or RAID 10. RAID 6 gives the space of four drives, and any two may fail. RAID 10 gives the space of three and is faster, because it writes no parity. So I ask first what matters more: space or speed.",
          "**What is parity?** It is extra calculated data that lets the array rebuild a lost drive. RAID 5 gives one drive's worth of space to it, and RAID 6 gives two.",
          "**A second drive shows errors while a RAID 5 rebuilds. Do you pull it?** No, I pull nothing. RAID 5 can lose only one drive, so during the rebuild it needs every drive that is left. I save the controller's log, and I tell the owner and my lead at once. I ask if there is a good backup. They decide if the data is copied first or if the rebuild goes on. I don't restart the server and I don't force a drive online. With RAID 6, one more failure is still covered, but I report it the same way.",
          "**What does a hot spare do?** It is an idle drive. When a member fails, the controller starts the rebuild onto it by itself.",
          "**Can you put a SAS drive on a SATA controller?** No. A SAS controller accepts SATA drives, but a SATA controller cannot run SAS drives.",
          "**A RAID 5 array has 12 drives. How many can fail?** One. The number of drives makes no difference. More drives only make it more likely that a second one fails during the rebuild. With 12 drives, I would rather see RAID 6, which survives two.",
          "**A server loses all its data drives at once. How do you find the cause?** Many drives rarely die in the same moment. So I suspect what they share: the backplane, its power or signal cable, or the controller. I read the log first, then check these parts one at a time, by the maker's steps. I don't create a new array and don't initialize anything, because that can destroy the data. Before each risky step, I ask the owner whether there is a backup.",
          "**The controller reports a \"foreign configuration\". What is that?** The drives carry the description of an array that this controller doesn't treat as its own, for example after drives were moved. Import reads the array from the drives. Clear deletes the description, so I don't choose it. I check that all drives are in their places, save the log, and ask the owner and my lead before I import.",
          "**What is the difference between local storage, a NAS and a SAN?** Local drives sit inside the server. A NAS is shared storage on the normal network, and it gives out files. A SAN is a separate fast network for storage, and it gives out blocks, so the server uses the space like a drive of its own. If the local drives are fine but the data is gone, I also check the path to the shared storage."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"We have RAID, so we have a backup.\" Redundancy helps when a drive fails, but a deleted or corrupted file is gone on every member.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Leaving or rebooting once the new drive is in. The array stays exposed until the rebuild reaches 100%, and large drives take hours.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>RAID levels:</b> RAID 0: none survive. RAID 1: mirror. RAID 5: 3 drives minimum, survives 1. RAID 6: 4 minimum, survives 2. RAID 10: 4 minimum, half the capacity.</li>\n            <li>A <b>degraded</b> array has lost redundancy. In a degraded RAID 5, a second failure or a wrong pull loses the array.</li>\n            <li><b>Swap safely:</b> confirm the target twice (locate LED and serial number), check the array state, replace, and watch the rebuild to 100%. Do not reboot or pull other drives during a rebuild.</li>\n            <li>RAID is not a backup.</li>\n          </ul>\n        </div>\n        <h3>RAID levels: what each one survives <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"raid-levels\"></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Explain RAID 0, 1, 5, 6 and 10.</b></p>\n          <p>RAID spreads data over several drives. RAID 0 stripes data across the drives for speed and has no redundancy: one failure loses everything. RAID 1 mirrors: each drive holds a full copy, so half the raw space goes to the copy, and it survives as long as one copy is left. RAID 5 stripes data with parity across at least three drives and survives one failure; one drive's worth of space goes to parity. RAID 6 keeps two sets of parity, needs at least four drives and survives any two failures. RAID 10 is a stripe of mirrors: at least four drives, half the capacity, and it survives one failure in each mirror pair. None of them is a backup: a deleted or corrupted file is gone on every member.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Stripe</b>: data split into blocks across drives so they work in parallel. <b>Mirror</b>: the same data written to two or more drives. <b>Parity</b>: extra calculated data that lets the array rebuild a lost drive. <b>Usable capacity</b>: the space left after mirrors or parity take their share.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>RAID is not a backup. A deleted file is deleted on every member.</p>\n        </div>\n        <h3>Degraded arrays and swapping the right drive <span class=\"tier tier-more\">More important</span></h3>\n        <p>A degraded array still serves data but has lost redundancy. A RAID 5 array with one failed drive has none left: a second failure, or a technician who pulls a healthy drive by mistake, loses the array. A rebuild copies or recalculates the data onto the replacement, and the array stays exposed until the rebuild reaches 100%. Large drives take hours. With a hot spare, the controller starts the rebuild by itself.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You are sent to replace a failed drive in a RAID 5 array. How do you do it safely?</b></p>\n          <p>I start by confirming the target, because the array has no redundancy left and a wrong pull loses it. I check the ticket against the server's location and serial number, turn on the drive's locate LED, and look for the fault LED on the same bay. I check the array's state in the controller, or with the remote engineer: one failed drive, the rest online. I check that the replacement matches: the same interface and the same or a larger size. Then I pull the failed drive, insert the new one within the vendor's time limit, and watch the rebuild start. I don't reboot the server or touch other drives until the rebuild reaches 100%. The old drive goes into custody because it still holds data, and both serial numbers go in the ticket.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Degraded</b>: an array that still serves data but has lost some or all of its redundancy. <b>Rebuild</b>: copying or recalculating data onto a replacement drive. <b>Hot spare</b>: an idle drive the controller uses at once to rebuild when a member fails. <b>Locate LED</b>: the light that marks one bay, so you pull the right drive.</p>\n        <h3>Drive types: SATA, SAS and NVMe, and their bays <span class=\"tier tier-less\">Less important</span></h3>\n        <p><b>SATA</b> drives are the cheapest. <b>SAS</b> drives are built for servers, with two ports so that two controllers can reach them. A SAS controller accepts SATA drives, but a SATA controller cannot run SAS drives. <b>NVMe</b> SSDs talk to the processor directly over PCIe, without a SAS or SATA controller, which makes them much faster. Server NVMe drives come in front-bay form factors: <b>U.2</b> (2.5 inch, SFF-8639 connector), <b>U.3</b> (a tri-mode bay that takes an NVMe, SAS or SATA drive in the same slot) and <b>E1.S</b> (a slim EDSFF drive made for 1U servers). M.2 cards often serve as boot drives inside the server. Check the bay and the backplane before you order or insert a replacement.</p>\n        <h3>Storage tools: mdadm, StorCLI and smartctl <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Linux md:</b> <code>cat /proc/mdstat</code>; replace with <code>mdadm --fail</code>, <code>--remove</code>, then <code>--add</code>. <code>mdadm --detail --test</code> exits 0 OK, 1 degraded, 2 unusable.</li>\n          <li><b>Broadcom StorCLI:</b> <code>/c0/eall/sall show</code>, <code>start locate</code>, <code>show rebuild</code>.</li>\n          <li><b>smartctl:</b> a failing health status means failed or failing within 24 hours. Attributes 5, 197, 198 rising are early warnings.</li>\n        </ul>\n        <h3>Drive carrier LEDs <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p>Blink patterns differ by vendor and model. One example, the Supermicro SYS-822GA-NGR3 carrier LED: red solid = failed; red 1 Hz = rebuild; red 4 Hz = identify. Read the manual of the exact server.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.redhat.com/en/blog/raid-intro\" target=\"_blank\" rel=\"noopener\">Red Hat RAID intro</a>, <a href=\"https://man.archlinux.org/man/mdadm.8.en\" target=\"_blank\" rel=\"noopener\">mdadm</a>, <a href=\"https://docs.broadcom.com/doc/12352476\" target=\"_blank\" rel=\"noopener\">StorCLI reference</a>, <a href=\"https://linux.die.net/man/8/smartctl\" target=\"_blank\" rel=\"noopener\">smartctl</a>, <a href=\"https://www.seagate.com/support/kb/connecting-sata-drive-to-sas-controller-006170en/\" target=\"_blank\" rel=\"noopener\">Seagate: SATA drives on SAS controllers</a>, <a href=\"https://www.storagereview.com/news/evolving-storage-with-sff-ta-1001-u-3-universal-drive-bays\" target=\"_blank\" rel=\"noopener\">StorageReview: U.3 bays</a>, <a href=\"https://www.storagereview.com/what-is-edsff-form-factor\" target=\"_blank\" rel=\"noopener\">StorageReview: EDSFF</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1201 objectives</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Eight 4 TB drives in RAID 6: usable capacity?</summary><p class=\"ans\">24 TB: two drives' worth goes to parity.</p></details>\n        <details><summary>What do <code>[2/1] [U_]</code> in /proc/mdstat mean?</summary><p class=\"ans\">Two members expected, one working: the mirror is degraded.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=storage&amp;count=all&amp;start=1\">Quiz me on drives and RAID (14 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-rack",
    "title": "Rack, power, and cabling",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "power"
    ],
    "order": 5,
    "from": "technician-prep/cheatsheet.html#rack",
    "sub": "Units, weight, two feeds, airflow, copper cables and labels.",
    "when": "About 40 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 10,
    "check": [
      {
        "q": "How tall is a 2U server?",
        "a": "3.5 in (88.9 mm)."
      },
      {
        "q": "How far does Cat6 carry 10GBASE-T, and how far does Cat6A?",
        "a": "Cat6 carries it only about 55 m, and as little as 37 m in bundles with heavy interference. Cat6A carries it the full 100 m."
      },
      {
        "q": "How do you label a cable?",
        "a": "At both ends, with both termination points. Then update the record."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you install a server in a rack, and why does it have two power supplies?",
        "p": "First I check the plan: which rack, which position, and whether power, ports and weight fit. I set both rails at the same height, and lift the server with a second person or a lift, heavy gear low. The two power supplies go to two different feeds, A and B, so that the server keeps running when one supply or one feed fails. Each side has to be able to carry everything alone. Then I connect and label the cables, check that both supplies show input power, and update the record.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Check first: the right rack and position, free power, ports and weight capacity. Two people or a lift, and heavy gear low.",
          "Each rack gets two power paths, A and B. Each supply of a server goes to a different one, and each side must be able to carry everything alone.",
          "In the US, a normal breaker carries at most 80% of its rating all day: 24 A on a 30 A circuit. With A and B feeds that is the limit for both together, about 12 A each.",
          "Most servers use power cords with the plug type C13/C14, and high-power gear uses the larger C19/C20.",
          "After cabling, I label the cords and check in the BMC, the server's management controller, that both supplies show input power."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you rack a new 2U server?** I check power, ports and weight capacity, set both rails in the same U, and lift it with at least one more person. The maker's manual says how many. The front faces the cold aisle. Heavy gear goes low.",
          "**Why does a server have two network cables, and what if one is down?** So that one cable, port or switch can fail. Linux can join both ports into one, called a bond. The server often stays online with one link, so a dead one is easy to miss. `cat /proc/net/bonding/bond0` shows the state of each port, if the bond has that name. Then I check the cable, the optic and the switch port of the dead link. I don't touch the other one, because it carries everything.",
          "**Which copper cable do you use, and how do you label it?** Cat6A for 10 gigabit, because it carries that over the full 100 meters, and Cat6 only over about 55. Each end gets a label that names both ends of the cable. After the work I update the record, so that the next person can follow the cable without pulling it.",
          "**A rack PDU breaker tripped. What do you do?** I check what lost power: servers with one cord are down, and those with two run on the other side. I report it, and nobody switches it back on yet. I look for the cause: too much load, or a fault, such as a burnt smell. Once the circuit is known to be safe, the person allowed to do it resets it by the site's procedure. If it trips again, I stop and call for help.",
          "**Why close empty rack units?** A blanking panel stops hot exhaust from looping back to the server inlets and raising their temperature.",
          "**A whole rack is dark. Where do you look?** At the power strips, the PDUs, and not at the servers. If only side A is dark, servers with two cords still run on side B. If both sides are dark, the fault is further up, so I call facilities and my lead at once. If the lights are on but nobody reaches the servers, I look at the switch of that rack.",
          "**What do volts, amps and watts mean here?** Volts push, amps flow, and watts are the work: about volts times amps. A server that draws 624 watts takes 3 amps at 208 volts. A 30 amp circuit carries 24 amps all day. With A and B feeds, 12 on each side is the limit, because one side has to carry both when the other fails."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Plugging both power cords into the same PDU. The server looks redundant, but it is not, because one PDU or one feed can still take it down.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Pulling out two servers on their rails at once. The rack can tip over. Only one device comes out at a time, and heavy gear sits low.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Racking:</b> 1U = 1.75 in (44.45 mm). Heaviest gear at the bottom, two people to lift a server, extend only one device at a time. Server fronts face the cold aisle; empty U get blanking panels.</li>\n            <li><b>Power:</b> each server's two power supplies go to two independent feeds, A and B, through different PDUs. C13/C14 cords for most servers, C19/C20 for high-power gear. In the US, a normal breaker carries at most 80% of its rating all day.</li>\n            <li><b>Copper and labels:</b> Cat6A carries 10 gigabit over 100 m, Cat6 only about 55 m. Label each cable at both ends, and update the record after every change.</li>\n          </ul>\n        </div>\n        <h3>Racking a server safely <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"rack-elevation\"></div>\n        <p>A rack unit (U) is 1.75 in (44.45 mm), so a 2U server is 3.5 in tall. Heavy gear goes at the bottom so the rack does not tip, a server takes two people to lift onto its rails, and only one device is pulled out on its rails at a time. Air enters at the front and leaves at the back, so server fronts face the cold aisle and exhaust goes to the hot aisle. A blanking panel closes every empty U so that hot exhaust does not loop back to the inlets.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you rack a new 2U server?</b></p>\n          <p>First I check the plan: which rack and which U, and that the rack has the power, the network ports and the weight capacity for it. I install the rails at the right height, with both sides in the same U, and I get a second person, because a server is too heavy and awkward to lift onto rails alone. Heavy gear goes low in the rack so it does not tip. We slide the server in and lock it, and I never have more than one device pulled out at a time. The front faces the cold aisle so it draws cool air. I plug the power supplies into the A and B feeds, connect the network cables and label them at both ends, fill empty U with blanking panels, and update the record of what is in the rack.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Rack unit (U)</b>: 1.75 in of rack height. <b>Rails</b>: the slides that hold a server in the rack and let it come out for service. <b>Cold aisle</b>: the aisle the server fronts face, where cool air is supplied. <b>Hot aisle</b>: the aisle behind the racks that takes the exhaust. <b>Blanking panel</b>: a plate that closes an empty U so hot air does not loop back to the front.</p>\n        <h3>Power: A and B feeds, PDUs and plugs <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"power-ab\"></div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Topic</th><th>Fact</th></tr>\n          <tr><td>A and B feeds</td><td>Two independent power paths to each rack. Each of a server's power supplies goes to a different feed, through a different PDU.</td></tr>\n          <tr><td>Rack PDUs</td><td>Basic: no load reading. Metered: shows the load on its display or over the network. Switched: also turns single outlets on and off remotely.</td></tr>\n          <tr><td>Connectors</td><td>IEC 60320 C13/C14: 10 A under IEC, 15 A under UL in North America. C19/C20: 16 A under IEC, 20 A in North America, for high-power servers and switches.</td></tr>\n          <tr><td>208 V</td><td>Servers in North American data centers often run on 208 V. A 208 V single-phase circuit uses two of the three legs of a 120/208 V supply. A three-phase rack PDU groups its outlets in banks on the three pairs of legs (L1-L2, L2-L3, L3-L1), so the load should be spread across the banks.</td></tr>\n          <tr><td>Power math</td><td>Single-phase kVA = volts x amps / 1,000. Three-phase kVA = volts x amps x 1.732 / 1,000. A 208 V, 30 A three-phase circuit at 80% gives about 8.6 kVA; a 208 V, 30 A single-phase circuit at 80% about 5 kVA.</td></tr>\n          <tr><td>80 percent rule</td><td>A 30 A circuit carries at most 24 A continuously. With A and B feeds that is the limit for both sides together, about 12 A on each, because one side has to carry everything when the other fails.</td></tr>\n          <tr><td>A tripped rack PDU breaker</td><td>The servers on that bank lose one feed: dual-corded servers stay up on the other, and single-corded servers are down. Report it, and leave it off until the cause is known: too much load on the bank, or a fault, such as a burnt smell or one device that trips it. Once the circuit is known to be safe, the person allowed to do it resets it by the site's procedure.</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Plugging both power cords into the same PDU makes the server look redundant but it is not.</p>\n        </div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Why does a server have two power supplies, and how do you cable them?</b></p>\n          <p>Two supplies let the server survive the loss of one supply or one power feed, but only if they are on different feeds. Each rack gets power from two independent paths, A and B, through different PDUs. I plug supply 1 into the A-side PDU and supply 2 into the B-side PDU, never both into the same one, which only looks redundant. Each feed must be able to carry the whole server alone, because when one side fails, the other takes all the load. I use the cord that the outlet and the supply take, usually C13 to C14, or C19 to C20 for high-power gear, and after plugging in I check the load displays of both PDUs: together they have to stay under 80% of one breaker, about 40% on each side. Then I label the cords and check in the BMC that both supplies show input power.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>A and B feeds</b>: two independent power paths to a rack. <b>Rack PDU</b>: the power strip in the rack that the servers plug into. <b>C13/C14 and C19/C20</b>: the IEC 60320 plug and socket pairs on server power cords; C19/C20 carry more current. <b>Three-phase</b>: power on three conductors that peak at different times, which delivers more power per circuit. <b>Continuous load</b>: a load that runs 3 hours or more, limited to 80% of the breaker rating.</p>\n        <h3>Copper: Cat6 and Cat6A <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Fiber has an answer of its own: <a href=\"guide.html#dct-fiber\">A fiber link is down. What do you check?</a></p>\n        <p>A copper Ethernet channel is at most 100 m: a 90 m permanent link in the wall or tray plus patch cords. Cat6A carries 10GBASE-T the full 100 m. Cat6 carries 10GBASE-T only about 55 m, and as little as 37 m in bundles with heavy alien crosstalk (interference between neighboring cables). Wire both ends to the same standard, T568A or T568B.</p>\n        <h3>Labels and the cable record <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Label each cable at both ends with both termination points (TIA-606 practice), and update the record after every change, so the next person can trace a cable without pulling it.</p>\n        <h3>Inlet temperature (ASHRAE) <span class=\"tier tier-less\">Less important</span></h3>\n        <p>ASHRAE recommends 18 to 27 C (64.4 to 80.6 F) at the server inlet, measured at the front. Missing blanking panels let exhaust loop back and raise it.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://opencompute.org/documents/open-rack-base-specification-version-3-pdf\" target=\"_blank\" rel=\"noopener\">OCP Open Rack V3</a>, <a href=\"https://www.ibm.com/docs/en/STAKKZ/safety_rack.html\" target=\"_blank\" rel=\"noopener\">IBM rack safety</a>, <a href=\"https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/What_are_AC_power_cables_and_common_IEC_60320_connector_types\" target=\"_blank\" rel=\"noopener\">NetApp IEC connectors</a>, <a href=\"https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html\" target=\"_blank\" rel=\"noopener\">Interpower C13 and C19 ratings</a>, <a href=\"https://en.wikipedia.org/wiki/Rack_unit\" target=\"_blank\" rel=\"noopener\">Rack unit (EIA-310)</a>, <a href=\"https://upsite.com/wp-content/uploads/2024/10/ABCs-of-rPDU.pdf\" target=\"_blank\" rel=\"noopener\">Upsite: rack PDU types</a>, <a href=\"https://synaccess.com/resources/power-distribution-guide-for-power-redundant-servers\" target=\"_blank\" rel=\"noopener\">Synaccess: load on two feeds</a>, <a href=\"https://tripplite.eaton.com/12-6kw-3-phase-metered-pdu-208v-outlets-36-c13-9-c19-hubbell-50a-cs8365c-6ft-cord-0u-vertical-taa~PDU3MV6H50\" target=\"_blank\" rel=\"noopener\">Eaton three-phase 208 V PDU</a>, <a href=\"https://www.panduit.com/content/dam/panduit/en/copper-systems/documents/coat9-sa-eng-extending-reach-copper-cabling-white-paper/extending-reach-copper-cabling-white-paper-coat9-sa-eng.pdf\" target=\"_blank\" rel=\"noopener\">Panduit copper reach</a>, <a href=\"https://www.ecfr.gov/current/title-29/section-1910.334\" target=\"_blank\" rel=\"noopener\">29 CFR 1910.334 on tripped breakers</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>How tall is a 2U server?</summary><p class=\"ans\">3.5 in (88.9 mm).</p></details>\n        <details><summary>How do you label a cable?</summary><p class=\"ans\">At both ends, with both termination points. Then update the record.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=rack&amp;count=all&amp;start=1\">Quiz me on rack, power and cabling (18 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-fiber",
    "title": "Fiber: types, light levels and cleaning",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack"
    ],
    "order": 5,
    "from": "technician-prep/cheatsheet.html#rack",
    "sub": "Does light arrive, does the fiber fit the optic, and is the connector clean.",
    "when": "About 15 minutes",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 10,
    "check": [
      {
        "q": "A link is down after recabling and switch Rx is -40 dBm. Where do you look?",
        "a": "The path into the switch: the patch at the server end, Tx and Rx swapped, dirt. One change at a time."
      },
      {
        "q": "Which fiber is yellow, and what is it for?",
        "a": "Single-mode, for long runs."
      },
      {
        "q": "What do you do before you plug in a fiber connector?",
        "a": "Inspect it, clean it, and inspect it again."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What do you know about fiber, and what do you check when a link is down?",
        "p": "Multimode fiber is for short runs in a building, single-mode for long ones, and the optics at both ends must fit the type. When a link is down, I read how much light the optic receives: near minus 40 dBm means none, and a weak value points at dirt or a bad patch cord. I check that both ends are seated and that transmit goes to receive. Then I clean the connectors, swap the patch cord, then the optic, and note each step.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Light first: the optic reports how much light it sends and receives, so nobody has to look into a fiber.",
          "Transmit on one side has to reach receive on the other. Swapped strands are a common cause after recabling.",
          "The fiber has to fit the optic: multimode (aqua) for short-reach optics, called SR, and single-mode (yellow) for long-reach ones, called LR.",
          "Inspect, clean, inspect again, then connect. Use a video scope, or check with a power meter first that the fiber is dark: a scope without a screen can send its light into your eye.",
          "One change at a time, and each step goes into the ticket."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which types of fiber are there?** Multimode for short runs inside a building: aqua for OM3 and OM4, lime green for OM5, orange for older types. Single-mode for long runs: yellow. The optics at both ends have to fit the type.",
          "**When do you use fiber, and when copper?** Copper for short links, often inside the rack: it costs less. Cat6A carries 10 gigabit over at most 100 meters. Fiber for longer or faster links between racks and halls: short-reach optics carry 10 gigabit over 300 to 400 meters, LR optics over 10 kilometers. Fiber also needs less power than Cat6A.",
          "**How do you clean a fiber connector?** First I check with a power meter that no light comes out. Then I look at the end with a scope, best one with a screen, because any other one would send the light into my eye. I clean it with a cleaner made for fiber, or with a lint-free pad and pure alcohol, and dry it. Then I look again, and connect it only when it is clean. Never cotton swabs or cloth, because they leave threads. A dust cap stays on every open end.",
          "**A copper port is down. What do you check?** One port or many? For one, I look at the link light at both ends and push the plug in. Then I try a good cable, and after that a good port. On the server, `ip link` and `ethtool` show the link. On a Cisco switch, `notconnect` points at the cable or the other end, `disabled` means that somebody switched the port off, and `err-disabled` means that the switch did it because of a problem. Then the cause comes first. Settings go to the network team.",
          "**A link goes up and down all the time. What do you do?** I look in the log since when, how often, and what changed. Then I read the light and the error counters at both ends. Light can look normal while the link is up, and drop only at the moment when it fails. I clean and reseat both ends, then swap the patch cord, then the optic, one at a time. If the fault moves with a part, that part is bad. If it stays with the port, I hand it to the network team. It is fixed when the log stays quiet and the counters stop rising.",
          "**Do you know dark fiber, and DS1 and DS3 lines?** Dark fiber is fiber that is in the ground, but without the equipment that sends light. The customer rents the strands, puts its own optics at both ends and decides on the speed. With lit service, the carrier supplies the equipment and sells a speed. DS1 and DS3 are older lines of this second kind: a DS1, also called T1, carries about 1.5 megabits per second, and a DS3 about 45, as much as 28 DS1.",
          "**Which tool shows what?** A power meter shows how much light arrives. A visual fault locator sends red light into the fiber, so that I can find a break or the right strand. A scope shows whether the connector is clean. For copper, a simple cable tester shows whether each wire reaches the right pin, but not whether the cable can carry the speed."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Looking into a fiber to see whether it is live. Never look into a fiber end or an optic port. Read the optic's light levels instead.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Plugging in a fiber connector without checking it. Dirt weakens the light: a grain of dust is about as big as the core of a single-mode fiber. Inspect, clean and inspect again, then connect, and never use cotton swabs or cloth.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Light first:</b> read the receive power of the optic. Near -40 dBm means that no light arrives. Never look into a fiber.</li>\n            <li><b>Type:</b> multimode (aqua) for short runs, single-mode (yellow) for long ones. Keep transmit to receive.</li>\n            <li><b>Clean:</b> inspect, clean and inspect again before every connection.</li>\n          </ul>\n        </div>\n        <h3>Types, colors, connectors and light levels <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"diag-link\"></div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Topic</th><th>Fact</th></tr>\n          <tr><td>Types and colors</td><td>Multimode for short runs: OM3 and OM4 aqua, OM5 lime green, the older OM1 and OM2 orange. Single-mode (OS2) for long runs: yellow. Connector bodies on single-mode: UPC blue, APC green. Never mate APC with UPC.</td></tr>\n          <tr><td>Reach</td><td>10GBASE-SR 300 m on OM3, 400 m on OM4. 10GBASE-LR 10 km on single-mode.</td></tr>\n          <tr><td>Connectors</td><td>LC duplex (two fibers, one transmit and one receive) on most optics. MPO, also sold as MTP, holds 12, 16 or 24 fibers in one connector, for parallel optics from 40G to 400G and for trunk cables. Polarity has to line up so that each transmit reaches a receive.</td></tr>\n          <tr><td>Cleaning</td><td>Inspect, clean, re-inspect, then connect. Never cotton swabs or cloth. Dust caps stay on unused ends.</td></tr>\n          <tr><td>Light levels</td><td>DOM shows transmit and receive power in dBm. Receive near -40 dBm means no light arrives. Compare readings with the range on the optic's data sheet.</td></tr>\n          <tr><td>Eye safety</td><td>Never look into a fiber end or an optic port. Check with a power meter that the fiber is dark before you use a scope. A video scope is safer, because it shows the end on a screen.</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A fiber link is down. What do you check?</b></p>\n          <p>First: is light arriving? I read the optic's light levels on the switch or the server, the DOM readings. A receive power near minus 40 dBm means no light gets there at all, while a weak but present reading points at dirt or a bad patch cord. I never look into the fiber to check. Then I check the physical path, one change at a time: both ends seated, the fiber type matching the optics, multimode aqua for short-reach SR optics and single-mode yellow for LR, and transmit going to receive, because swapped strands are a common cause after recabling. I inspect the connector ends with a video scope, or make sure first that the fiber is dark. I clean them, and inspect again before I reconnect. If it is still down, I swap the patch cord, then the optic, and I record each step and reading in the ticket.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Multimode</b>: fiber for short runs inside a building; aqua for OM3 and OM4. <b>Single-mode</b>: fiber for long runs; yellow, OS2. <b>LC</b>: the small two-fiber connector on most optics. <b>MPO</b>: a connector that holds 12, 16 or 24 fibers, for parallel optics from 40G to 400G and for trunk cables. <b>DOM</b>: digital optical monitoring, the optic's own readings of light power and temperature.</p>\n        <h3>Fiber or copper <span class=\"tier tier-more\">More important</span></h3>\n        <p>Inside one rack the links are short, so copper is common there: it costs less. Links to other racks are often fiber, because they are longer. Cat6A carries 10 gigabit over 100 m, but it needs more power than fiber and thicker cables. The lines that come in from outside are single-mode fiber.</p>\n        <h3>A link that goes up and down <span class=\"tier tier-more\">More important</span></h3>\n        <p>A signal that is just strong enough can hold for a while and then drop. So the light level comes first, then cleaning and reseating. To find the bad part, swap one thing at a time with a good one: the patch cord, then the optic. Does the fault move with the part, or does it stay with the port? A different speed or error correction (FEC) setting at the two ends can also stop a link from staying up, and that is a case for the network team.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html\" target=\"_blank\" rel=\"noopener\">Cisco fiber cleaning</a>, <a href=\"https://thefoa.org/tech/ref/termination/cleaning.html\" target=\"_blank\" rel=\"noopener\">FOA cleaning</a>, <a href=\"https://www.thefoa.org/tech/ColCodes.htm\" target=\"_blank\" rel=\"noopener\">FOA color codes</a>, <a href=\"https://www.thefoa.org/tech/ref/testing/test/scope.html\" target=\"_blank\" rel=\"noopener\">FOA on scopes and eye safety</a>, <a href=\"https://www.thefoa.org/tech/ref/testing/test/test-MPO.html\" target=\"_blank\" rel=\"noopener\">FOA MPO</a>, <a href=\"https://networkingdocs.hpe.com/documentation/us/en/hardware/400g-optics-cables-guide/optics/topics/concept/400g-connector-types.html\" target=\"_blank\" rel=\"noopener\">HPE: connectors for 400G</a>, <a href=\"https://docs.nvidia.com/networking-ethernet-software/cumulus-linux-516/Monitoring-and-Troubleshooting/Troubleshooting-Network-Interfaces/Troubleshoot-Layer-1/\" target=\"_blank\" rel=\"noopener\">NVIDIA: troubleshoot layer 1</a>, <a href=\"https://www.thefoa.org/tech/ref/appln/datacenters.html\" target=\"_blank\" rel=\"noopener\">FOA on data centers</a>, <a href=\"https://www.law.cornell.edu/cfr/text/47/51.319\" target=\"_blank\" rel=\"noopener\">47 CFR 51.319: dark fiber, DS1 and DS3</a>, <a href=\"https://www.usac.org/wp-content/uploads/e-rate/documents/ESL-Glossary.pdf\" target=\"_blank\" rel=\"noopener\">USAC: lit and dark fiber (PDF)</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A link is down after recabling and switch Rx is -40 dBm. Where do you look?</summary><p class=\"ans\">The path into the switch: the patch at the server end, Tx and Rx swapped, dirt. One change at a time.</p></details>\n      </div>"
  },
  {
    "id": "dct-request",
    "title": "Customer requests: cross-connects, remote hands and returns",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "datacenter"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/66-check-datacenter-supply.md#R3",
    "sub": "What to check before you touch a customer's equipment, what to test, and what goes into the ticket.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What does a letter of authorization (LOA) tell you?",
        "a": "That the party at the other end allows the connection, and for which port, panel or cage. It runs out, often after 90 days."
      },
      {
        "q": "Where does the data center's part of a cross-connect end?",
        "a": "At the panel on each side, the demarcation point. Behind it, each side runs its own cable to its own device."
      },
      {
        "q": "What do you write down when a failed part goes back?",
        "a": "The return number (RMA), the serial numbers of the old and the new part, and the tracking number."
      }
    ],
    "sources": [
      {
        "title": "Equinix: Cross Connect",
        "url": "https://docs.equinix.com/cross-connect/",
        "why": "What a cross-connect is, the A-side and the Z-side, and the test from one demarcation point to the other (read 2026-12-24)."
      },
      {
        "title": "Equinix: Order a cross connect with a letter of authorization",
        "url": "https://docs.equinix.com/cross-connect/ordering/xc-order-cc-with-loa/",
        "why": "What an order names, and the light reading after the work (read 2026-12-24)."
      },
      {
        "title": "Equinix: Issue a digital letter of authorization",
        "url": "https://docs.equinix.com/digital-loa/xc-loa-create/",
        "why": "What the letter names, and that it runs out after three months unless another date is set (read 2026-12-24)."
      },
      {
        "title": "Equinix: Order a cross connect without a letter of authorization",
        "url": "https://docs.equinix.com/cross-connect/ordering/xc-order-cc-without-loa/",
        "why": "An order can come without the letter. Then it has to say everything about both sides (read 2026-12-24)."
      },
      {
        "title": "Equinix: Demarcations",
        "url": "https://docs.equinix.com/cross-connect/installation/xc-demarcations/",
        "why": "Every cross-connect ends at a demarcation point. From there to the device, the customer does the cabling (read 2026-12-24)."
      },
      {
        "title": "Equinix: Remove a cross connect",
        "url": "https://docs.equinix.com/cross-connect/managing/xc-remove-cc/",
        "why": "What happens when there is still live traffic (read 2026-12-24)."
      },
      {
        "title": "Equinix: Smart Hands order types",
        "url": "https://docs.equinix.com/smart-hands/ordering/order-types/",
        "why": "What customers order as remote hands (read 2026-12-24)."
      },
      {
        "title": "Equinix: How a Smart Hands order is processed",
        "url": "https://docs.equinix.com/smart-hands/ordering/sh-order-process-standard/",
        "why": "An order waits when information is missing, and the customer hears about a new time (read 2026-12-24)."
      },
      {
        "title": "Equinix: Return Material Authorizations (RMA)",
        "url": "https://docs.equinix.com/smart-hands/shipping-receiving/sh-rma-shipments/",
        "why": "The old part goes back in the packaging of the new one (read 2026-12-24)."
      },
      {
        "title": "AWS: Requesting cross connects at Direct Connect locations",
        "url": "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html",
        "why": "The letter runs out after 90 days (read 2026-12-24)."
      },
      {
        "title": "Dell: Limited Hardware Warranty",
        "url": "https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties",
        "why": "The old part has to be back within 10 days, or Dell can charge for it. The customer removes confidential data (read 2026-12-23)."
      },
      {
        "title": "Oracle: Customer Data and Device Retention (2026, PDF)",
        "url": "https://www.oracle.com/a/ocom/docs/data-retention-ds-405152.pdf",
        "why": "A support service that lets the customer keep a failed drive (read 2026-12-24)."
      },
      {
        "title": "The Fiber Optic Association: Testing the installed cable plant",
        "url": "https://www.thefoa.org/tech/ref/basic/test.html",
        "why": "After it is installed, every cable is tested from end to end. Check with a power meter that there is no light before you look into a connector (read 2026-12-24)."
      },
      {
        "title": "The Fiber Optic Association: Fiber optic link polarity",
        "url": "https://www.thefoa.org/tech/ref/install/polarity.html",
        "why": "Swapped fibers are one of the most common faults in a new link (read 2026-12-24)."
      },
      {
        "title": "Digital Realty: Remote Hands Data Center Technician III (posting of 2026-12-02)",
        "url": "https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9192",
        "why": "An employer names this work: requests by ticket within an agreed time, and cross-connects in copper and fiber (read 2026-12-24)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A customer orders a cross-connect. How do you do the work?",
        "p": "A cross-connect is a cable from a customer's equipment to another party in the same building, such as a carrier. First I read the order: panel and port at both ends, the cable type, and the other party's permission, often a letter of authorization (LOA). On site I check that the labels match and both ports are free. Then I run the cable and label both ends. With fiber, I check that no light comes out, then inspect and clean the connectors. I plug it in, test from panel to panel, and write the result into the ticket. If the order and the rack don't match, I stop and ask.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Every request goes the same way: read it, check that it is allowed and complete, find the equipment by its labels, do only what it says, test, and write it down.",
          "A cross-connect has two ends: the A-side belongs to the customer who orders, the Z-side to the other party. The data center's part ends at a panel on each side, the demarcation point.",
          "The letter of authorization (LOA) says what it covers on the Z-side: one port, a panel or a whole cage. It runs out, often after 90 days. If there is none, the order itself has to say everything about both ends.",
          "Remote hands is work that you do on the customer's own equipment, because the customer is not there. Touch only what the ticket names.",
          "Each request has an agreed time. The customer hears from you before that time is over, also when something is missing."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**What is remote hands, and what do you need to know before you start?** The customer is not on site, so I do the work for them: restart a device, move a cable, swap a part or send a photo. I need the cabinet, the label or serial number of the device, the port, the steps in order, and a person I can reach while I work. If something is missing, the ticket waits and I ask. I don't guess on somebody else's equipment.",
          "**A failed part has to go back to the maker. What do you do?** Before I pull it, I check that its serial number is the one that the maker approved for the return. The approval has a number, the RMA. The old part goes into the box of the new one. I note both serial numbers and the tracking number. It has to leave soon: under its basic warranty, Dell can charge if the old part is not back 10 days after the new one came. A drive still holds data, so I lock it up and ask whether it may leave.",
          "**The port in the order is already in use. What do you do?** I unplug nothing. I compare the label with the record, write down what is in the port, and put the order on hold. The owner of that panel then names a free port. If that is the other party, the LOA has to cover the new port too.",
          "**The cable is in, but the link stays down. What do you check?** First our part: does the light get from panel to panel, and does transmit at one end reach receive at the other? Swapped fibers are one of the most common faults in a new link. If our part is good, I tell the customer what I measured. Behind the panels are their patch cord (the short cable to the device), their optic (the small module that sends the light) and their port. I touch those only when an order says so.",
          "**A customer cancels a cross-connect. How do you take it out?** I find both ends by their labels and the record, and check that nothing runs over it any more. If there is still traffic, I stop and ask the customer. Then I take the cable out, put caps on the open ports, and update the record, so that the ports are free for the next order.",
          "**You can't finish in the agreed time. What do you do?** I say so before the time is over: what is done, what is missing, and when it will be ready. I write it into the ticket and tell my lead, who can send help or decide what comes first."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Pulling a cable because it has no link light.** It can be somebody's second path, or the device behind it is only switched off. Check the label and the record, and ask.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Doing a little more because you are there anyway.** On a customer's equipment, only what the ticket says is allowed. Write down what else you saw, and let the customer decide.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Three requests side by side",
        "tier": "more",
        "table": {
          "head": [
            "Request",
            "Check before you start",
            "Write into the ticket"
          ],
          "rows": [
            [
              "Cross-connect",
              "The other party's permission (LOA), panel and port at both ends, type of cable and connector",
              "Test result, both labels, the time"
            ],
            [
              "Remote hands",
              "Cabinet, device, port, every step, and whom to call",
              "What you did and when, and a photo if the customer asked for one"
            ],
            [
              "Return of a failed part",
              "Return number (RMA), serial number, and whether a drive may leave",
              "Old and new serial number, tracking number"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-vlan",
    "title": "VLANs: separate networks on one switch",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 6,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "What a VLAN is, access and trunk ports, and why a server with a link light can still reach nothing.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Two servers are on one switch and in the same range, but in different VLANs. Can they talk?",
        "a": "No. Each one looks for the other only in its own VLAN, so nobody answers."
      },
      {
        "q": "What does a trunk port do that an access port doesn't?",
        "a": "It carries several VLANs over one cable. A tag in each frame says which VLAN it belongs to."
      },
      {
        "q": "Does a link light show that the server is in the right VLAN?",
        "a": "No. It shows only that the two ports have a link."
      }
    ],
    "sources": [
      {
        "title": "HPE Juniper: Bridging and VLANs",
        "url": "https://networkingdocs.hpe.com/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html",
        "why": "What a VLAN is, its number, access and trunk ports, tags, and routing between VLANs."
      },
      {
        "title": "RFC 826: Address Resolution Protocol",
        "url": "https://www.rfc-editor.org/rfc/rfc826",
        "why": "The question \"who has this address?\" goes to every machine in the network, and the owner answers."
      },
      {
        "title": "lldpd: usage",
        "url": "https://lldpd.github.io/usage.html",
        "why": "`lldpctl` shows what the neighbors on the cable say about themselves."
      },
      {
        "title": "CISA and NSA: Hardening the BMC (2023)",
        "url": "https://www.cisa.gov/news-events/alerts/2023/06/14/cisa-and-nsa-release-joint-guidance-hardening-baseboard-management-controllers-bmcs",
        "why": "The management ports of servers belong in a network segment of their own, which is often forgotten."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What is a VLAN, and can two servers in different VLANs reach each other?",
        "p": "A VLAN, a virtual LAN, is a separate network inside a switch. One switch can hold many of them, each with its own number, and a machine in one VLAN doesn't hear the machines in another. That keeps customers apart without a switch for each. So two servers in different VLANs can't reach each other directly, even on the same switch. Between them there has to be a router, or a switch that can route, and each VLAN needs its own range of addresses. So I also think of the VLAN when a new server has a link light but reaches nothing.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "A VLAN is a network of its own inside a switch, with a number, the VLAN ID. A message to everyone (a broadcast) stays inside it.",
          "An access port belongs to one VLAN. It is the usual port for a server, and the server doesn't notice the VLAN.",
          "A trunk port carries several VLANs over one cable, for example between two switches. A tag in each frame, the packet on the cable, says which VLAN it belongs to.",
          "From one VLAN to another, traffic goes through a router, or through a switch that can route. Each VLAN has its own range of addresses.",
          "A link light says nothing about the VLAN. Compare the switch and the port with the ticket, and with a server next to it that works."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Two servers are on the same switch and have addresses from the same range, but they are in different VLANs. Can they talk?** No. Because the range is the same, each server thinks that the other is in its own network. So it asks there: who has this address? This question, called ARP, stays inside its VLAN. The other server never hears it, and nobody answers. A router doesn't help, because a server sends it only the traffic for other ranges. Either both ports go into the same VLAN, or each VLAN gets its own range, with a router in between.",
          "**What is the difference between an access port and a trunk port?** An access port belongs to one VLAN, and the server behind it doesn't notice. A trunk port carries several: from switch to switch, or to a server whose virtual machines are in different networks. A tag in each frame says which VLAN it belongs to. If one VLAN was forgotten on a trunk, only that one is cut off, and the others work.",
          "**A new server has a link light, but it reaches nothing. What do you check?** On the server: is the address right, and is the cable in the network port that was set up? At the switch: is it the port from the ticket, and is that port in the right VLAN? Then I test whether the server reaches its router, and whether the server next to it does. If only mine doesn't, the VLAN is a good guess. If I am not allowed to change the port, I give the network team the switch, the port and what I tested.",
          "**How do you find out which switch port a server is plugged into?** First I read the labels at both ends, and the record. On the server, `lldpctl` shows the switch and the port, if the service for it (LLDP) runs there and the switch announces itself. On the switch, the table of MAC addresses, the hardware addresses of the network cards, shows behind which port the server is. If none of that helps, I follow the cable by hand, without pulling it.",
          "**Why do data centers use VLANs?** To keep networks apart without a separate switch for each. Each customer can have one. The management ports of the servers belong in a network of their own too, so that no customer gets there. And a broadcast reaches only the machines of its VLAN, so a large network stays quiet."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"The link light is on, so the network is fine.\"** The light shows only that the two ports have a link. The VLAN, the address or the router can still be wrong.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Moving the cable to a free port to see if it works there.** That port can belong to the VLAN of another customer. Then the server stands in a network where it must not be. Ask which port is right, and write down the change.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Can these two servers talk?",
        "tier": "more",
        "table": {
          "head": [
            "Where they are",
            "Can they talk?",
            "Why"
          ],
          "rows": [
            [
              "Same switch, same VLAN, same range",
              "Yes",
              "The switch passes the frames on"
            ],
            [
              "Same switch, different VLANs, same range",
              "No",
              "Each one asks for the other only in its own VLAN"
            ],
            [
              "Different VLANs, each with its own range",
              "Only through a router",
              "Each server sends the traffic to its router, and the router passes it on"
            ],
            [
              "Two switches, same VLAN, same range",
              "Yes, if the trunk between the switches carries this VLAN",
              "The tag says which VLAN a frame belongs to"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-switch",
    "title": "Connecting to a switch: console port, SSH, and what a leaf is",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet",
      "rack"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 6,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "The cable and the settings for a switch without an address, the way in over the network, and commands that only read.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Why do you use the console port for a new switch?",
        "a": "It works without a network. The new switch has no address yet that you could log in to."
      },
      {
        "q": "Strange characters appear in the terminal program. What is the usual cause?",
        "a": "The speed doesn't match. Many Cisco devices use 9600, others 115200."
      },
      {
        "q": "What does err-disabled mean?",
        "a": "The switch turned the port off by itself, because something was wrong. Find the cause before you turn it on again."
      }
    ],
    "sources": [
      {
        "title": "Cisco: Terminal settings for console connections",
        "url": "https://www.cisco.com/c/en/us/support/docs/dial-access/asynchronous-connections/9321-terminal-settings.html",
        "why": "The settings, other speeds, and what you see when they are wrong."
      },
      {
        "title": "Cisco: Catalyst 9300 installation guide, console port",
        "url": "https://www.manualslib.com/manual/1774408/Cisco-Catalyst-9300-Series.html?page=36",
        "why": "The console port has the shape of a network port, and the cable goes to a serial port."
      },
      {
        "title": "PuTTY manual: serial lines",
        "url": "https://the.earth.li/~sgtatham/putty/latest/htmldoc/Chapter3.html",
        "why": "How a terminal program uses a serial line, and why to press Enter first."
      },
      {
        "title": "Cisco: Guide to harden IOS devices",
        "url": "https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html",
        "why": "SSH in the place of Telnet, and a second way in for the case that the network is down."
      },
      {
        "title": "Cisco: Ports in the state err-disabled",
        "url": "https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/69980-errdisable-recovery.html",
        "why": "What it means, the causes, and why to find the cause before the port goes on again."
      },
      {
        "title": "Cisco: Spine and leaf with Nexus 9000",
        "url": "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html",
        "why": "Every leaf is connected to every spine, and the servers to the leaves."
      },
      {
        "title": "TechTarget: Spine-leaf architecture",
        "url": "https://www.techtarget.com/news/Spine-leaf-spine-leaf-architecture/860945/",
        "why": "The same number of devices on every way, and more than one way."
      },
      {
        "title": "Digi: Console servers",
        "url": "https://www.digi.com/products/networking/console-servers",
        "why": "A way to the console ports that doesn't depend on the network."
      },
      {
        "title": "Wikipedia: KVM switch",
        "url": "https://en.wikipedia.org/wiki/KVM_switch",
        "why": "One keyboard, screen and mouse for many computers, also over the network."
      },
      {
        "title": "Linux kernel documentation: KVM",
        "url": "https://docs.kernel.org/virt/index.html",
        "why": "The other meaning: Kernel-based Virtual Machine."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do you connect to a new switch in a rack?",
        "p": "A new switch has no address that I know, so I can't log in over the network yet. I use its console port. I connect it to my laptop with a console cable and open a terminal program, such as PuTTY. The settings have to match. On many Cisco switches they are 9600 bits per second, 8 data bits, no parity, 1 stop bit and no flow control. I press Enter, and the login appears. Once the switch has an address, I log in over the network with SSH. First I only read, and I change only what the plan for this switch says.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "The console port works without a network. So it is the way into a new switch, and into one that nobody can reach any more.",
          "What you need: a console cable that fits, which is a USB cable for some switches, an adapter from USB to serial if your laptop has no serial port, and a terminal program.",
          "The settings have to match, above all the speed. The usual ones at Cisco are 9600, 8 data bits, no parity, 1 stop bit and no flow control.",
          "Over the network, log in with SSH, which is encrypted. Telnet sends the password as readable text.",
          "Start with commands that only read. One wrong line can cut off every server that hangs on this switch."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**You see strange characters, or nothing at all. What do you check?** Strange characters usually mean a wrong speed, so I try the others, such as 115200. If nothing comes, I press Enter a few times. Then I check that the cable is in the console port, and not in a network port of the same shape, and that the program uses the right port of my laptop. If text comes but my keys do nothing, I compare all settings again, try another cable, and make sure that Scroll Lock is off.",
          "**What is a leaf in a spine-leaf network?** A leaf is a switch that the servers are plugged into, often at the top of the rack. Above the leaves are a few large switches, the spines, and every leaf has a cable to every spine. So the way between two racks is always the same: leaf, spine, leaf. There are several such ways, one through each spine, so the traffic can be shared out, and one spine can fail.",
          "**What are a GUI, a CLI and a KVM?** A GUI is a graphical interface, with windows and buttons. A CLI is a command line: I type commands, and I can save and repeat them. A KVM switch connects one keyboard, one screen and one mouse to many computers, and some work over the network too. In Linux, the same three letters stand for Kernel-based Virtual Machine, the part that runs virtual machines. If it isn't clear which one is meant, I ask.",
          "**The network is down, and the switch is in another building. How do you get in?** I need a second way that doesn't use this network. It is called out-of-band. Many sites have a console server: a box that is connected to the console ports of many devices, and that I reach over a line of its own, for example over the mobile network. If there is none, somebody on site has to plug in a laptop.",
          "**A port doesn't work. What do you look at on the switch?** On a Cisco switch, `show interfaces status` lists each port with its state, its VLAN and its speed. \"notconnect\" means no link: look at the cable, the optic and the other end. \"disabled\" means that somebody switched the port off. \"err-disabled\" means that the switch did it by itself, because something was wrong, such as a loop. Then the cause comes first. If I only switch the port on again, it goes off again."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Plugging the console cable into the wrong port.** The console port, the management port and a normal network port often have the same shape. Read the label on the switch.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Changing something because you are in anyway.** Many servers hang on one switch. A change needs a plan that was approved, a time that was agreed, and a way back.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Three ways into a switch",
        "tier": "more",
        "table": {
          "head": [
            "Way",
            "When",
            "What you need"
          ],
          "rows": [
            [
              "Console port",
              "The switch is new, or nobody can reach it any more",
              "A console cable, a laptop and the right settings"
            ],
            [
              "Over the network, with SSH",
              "The switch has an address",
              "The address and an account. Many switches have a management port for this"
            ],
            [
              "Console server",
              "You are not on site, or the network is down",
              "Access to the console server, and the list that says which line leads to which switch"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Commands on a Cisco switch that only read",
        "tier": "more",
        "table": {
          "head": [
            "Command",
            "What it shows"
          ],
          "rows": [
            [
              "`show interfaces status`",
              "Each port with its state, its VLAN and its speed"
            ],
            [
              "`show vlan brief`",
              "Each VLAN and the ports that belong to it"
            ],
            [
              "`show mac address-table`",
              "Behind which port each hardware address (MAC address) is"
            ],
            [
              "`show cdp neighbors`",
              "Which Cisco devices are at the other end of the cables"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-pxe",
    "title": "Installing an operating system on a new server",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet",
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 6,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "A USB stick, a disc image over the management port, or the network, and what to check before and after.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What does DHCP give a server that starts from the network?",
        "a": "An IP address. DHCP or a separate PXE server also names the boot file, and TFTP delivers it."
      },
      {
        "q": "What is an answer file?",
        "a": "A file with the answers to everything that the installer would ask, so nobody has to type. Kickstart and autoinstall are two kinds."
      },
      {
        "q": "What do you check right before you start the installer?",
        "a": "The serial number against the ticket. The installer erases the disks."
      }
    ],
    "sources": [
      {
        "title": "Microsoft: Understand PXE boot",
        "url": "https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/os-deployment/understand-pxe-boot",
        "why": "The steps of a network boot, and boot programs that differ for BIOS and UEFI."
      },
      {
        "title": "Intel Boot Agent: messages",
        "url": "https://cs.uwaterloo.ca/~brecht/servers/docs/PowerEdge-2600/en/IntelNIC/bootagnt/ba_msgs.htm",
        "why": "What the messages mean: no link, no answer from DHCP, no name of a boot file."
      },
      {
        "title": "Broadcom: List of PXE error codes",
        "url": "https://knowledge.broadcom.com/external/article/152549/complete-list-of-pxe-error-codes-and-the.html",
        "why": "More messages, also for a file that doesn't arrive."
      },
      {
        "title": "Pykickstart: Kickstart documentation",
        "url": "https://pykickstart.readthedocs.io/en/latest/kickstart-docs.html",
        "why": "One file with the answers to all questions of the installer."
      },
      {
        "title": "Ubuntu: Introduction to autoinstall",
        "url": "https://canonical-subiquity.readthedocs-hosted.com/en/latest/intro-to-autoinstall.html",
        "why": "The same idea in Ubuntu."
      },
      {
        "title": "Dell: Virtual media with iDRAC",
        "url": "https://www.dell.com/support/kbdoc/en-us/000124001/using-the-virtual-media-function-on-idrac-6-7-8-and-9",
        "why": "How the BMC shows a disc image to the server."
      },
      {
        "title": "ipmitool manual",
        "url": "https://manpages.debian.org/bookworm/ipmitool/ipmitool.1.en.html",
        "why": "`chassis bootdev pxe` asks for the next start from the network."
      },
      {
        "title": "Microsoft: Boot to UEFI or legacy BIOS mode",
        "url": "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode",
        "why": "A system starts in the mode in which it was installed."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do you install an operating system on a new server?",
        "p": "For one server, I use a USB stick, or I do it from my desk: the BMC, the small management computer in the server, can show it a disc image. For many servers, I use the network. The server starts from its network card, which is called PXE boot. It gets an address and the name of a boot file, downloads the file and starts the installer. An answer file fills in everything that the installer would ask. Before I start, I compare the serial number with the ticket, because the installer erases the disks. At the end I check the address, the disks and the updates.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Three ways: a USB stick at the server, a disc image through the BMC (virtual media), or the network (PXE) for many servers.",
          "Network boot, in order: DHCP gives the address, DHCP or a separate PXE server names the boot file, TFTP delivers it, and the file starts the installer.",
          "An answer file answers what the installer would ask: disks, network, users, packages. Red Hat calls it Kickstart, Ubuntu calls it autoinstall.",
          "The installer erases the disks. So compare the serial number with the ticket before you start it.",
          "The server is ready when it starts from its own disk, has the right name and address, and shows all disks and all memory."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**The server doesn't start from the network. What do you check?** The message on the screen says where it stops. \"Media test failure\" means no link: look at the cable, the optic and the switch port. No answer from DHCP: the port may be in the wrong VLAN, or the DHCP server has no address left. An address, but no file: the name of the file is wrong, or a firewall blocks TFTP. I also check the settings of the server: is network boot switched on, and does the boot file fit its firmware, BIOS or UEFI?",
          "**How do you install a hundred servers?** The same way for all of them. A list has the serial number, the hardware address of the network card (MAC address), the name and the IP address of each server. All of them start from the network and use the same answer file. I install one first and check it, then a small group, then the rest, so that a mistake hits one server and not a hundred. At the end, a script compares each server with the list.",
          "**What do you set before the installation?** The things that the installer needs: the RAID level, so that it finds the disks as planned, the boot order, and the address of the BMC. I also bring the firmware to the version that the site uses, because that is easier before anybody works on the server.",
          "**Why does it matter if a server uses BIOS or UEFI?** Both are the firmware that starts the server, and UEFI is the newer one. The boot file from the network has to be made for the one that the server uses. And a system starts in the mode in which it was installed, so I don't change the mode afterwards.",
          "**The installation is done. When do you hand the server over?** When it has started once from its own disk, and I have compared it with the ticket: version, name, address, all disks, all memory, both network links. The updates are in, the clock is right, monitoring sees the server, and no password from the installation is left. Then the record gets the serial number, the rack position and the date.",
          "**When would you start a server from a USB stick?** When it can't start from its own disk or from the network: to install a system, to repair one, or to run the maker's test. I choose the stick once in the boot menu, and don't change the fixed order. It can also happen by mistake: the stick was left in and comes first in the boot order, or the server doesn't find its own disk any more. So I take the stick out afterwards. I use only one that the site allows, because a strange one can carry harmful software."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Starting the installer on the wrong server.** It erases the disks. Compare the serial number with the ticket, also when you work through the BMC, and switch on the locate light if somebody stands at the rack.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Leaving the network first in the boot order.** After the next restart, the installer can start again and erase the server. Start from the network once: `ipmitool chassis bootdev pxe` counts for the next start. On a UEFI server, add `options=efiboot`, and watch the screen to see that it worked.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Three ways to install a server",
        "tier": "more",
        "table": {
          "head": [
            "Way",
            "Good for",
            "What you need"
          ],
          "rows": [
            [
              "USB stick",
              "One server, and you stand in front of it",
              "The stick with the right version, a screen and a keyboard"
            ],
            [
              "Disc image through the BMC (virtual media)",
              "One server that is far away",
              "The address and login of the BMC, and the image as an ISO file"
            ],
            [
              "Network (PXE)",
              "Many servers",
              "DHCP, a server with the boot files, an answer file, and a port in the right VLAN"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-parts",
    "title": "Shipments, stock and spare parts",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "safety"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "What to check before you sign, where a new part goes, and why every part that is taken gets booked.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "A shock label is red. Do you send the delivery back?",
        "a": "No. You note it on the delivery paper and check what is inside."
      },
      {
        "q": "What do you do before you sign for a delivery?",
        "a": "Count the boxes, look for damage, write it on the delivery paper, and take photos."
      },
      {
        "q": "The count and the record differ. What comes first?",
        "a": "The reason. If you only change the number, the same mistake happens again."
      }
    ],
    "sources": [
      {
        "title": "HP: Installation guide with the inspection of a delivery",
        "url": "https://www.manualslib.com/manual/457142/Hp-Rp7420.html?page=31",
        "why": "Look at each carton, take photos of damage, and call the carrier at once."
      },
      {
        "title": "AWS Outposts: Inspect the server",
        "url": "https://docs.aws.amazon.com/outposts/latest/install-server/install-inspect.html",
        "why": "Dents, holes, moisture, shock sensors, and what has to be in the box."
      },
      {
        "title": "ShockWatch: What to do with a red label (PDF)",
        "url": "https://spotsee.io/wp-content/uploads/2018/08/shockwatch-label-mounting-instructions-1.pdf",
        "why": "Do not refuse the shipment. Note it on the delivery receipt, and look for damage."
      },
      {
        "title": "Old Dominion: Claims for freight",
        "url": "https://www.odfl.com/us/en/resources/freight-knowledge/claims-faq.html",
        "why": "Hidden damage within five working days, and keep the packaging."
      },
      {
        "title": "Oracle: Receiving and unpacking a server",
        "url": "https://docs.oracle.com/en/servers/x86/x8-8/install-guide/receiving-and-unpacking-requirements.html",
        "why": "A separate place for unpacking, so that no particles get into the data center."
      },
      {
        "title": "Shopify: Cycle counts",
        "url": "https://www.shopify.com/blog/cycle-count",
        "why": "Counting a few items at a time, and looking for the cause before the record is changed."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A pallet of servers arrives. What do you do?",
        "p": "Before I sign, I look at the outside: are boxes crushed, wet or open, and has a shock label turned red? I count the boxes, write any damage on the delivery paper, and take photos. Then I unpack outside the data hall, because packaging brings dust. I compare what is in the boxes with the order: model, number of pieces and serial numbers. Everything goes into the stock record, with its place on the shelf. If something is missing or broken, I report it the same day and keep the packaging, because the time to report hidden damage is short, often five working days.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Look, count and write before you sign. \"One box crushed\" on the delivery paper is your proof later.",
          "A red shock label is no reason to send the delivery back. Note it on the paper, and check what is inside.",
          "Compare three things: the order, the delivery paper and what is in the box, down to the serial numbers.",
          "Each part has one place and one state in the record: new, in use, failed, or on its way back.",
          "Unpack outside the data hall, and keep the packaging until everything is checked."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**One box is damaged on the outside. Do you accept the delivery?** Usually yes, with a note on the delivery paper that says which box it is and what is wrong with it. I take photos before anybody opens it. If the whole pallet has fallen over or is wet, I call my lead before I sign. What I never do is sign without a note, because then it looks as if everything arrived in good condition.",
          "**How do you know what is in stock?** Each part has a number, a shelf and a count in the system. Whoever takes one books it at once, with the number of the ticket. And we count: a few shelves every week in the place of everything once a year, which is called cycle counting. If the count and the record differ, I look for the reason before I change the number. Often a part went into a repair and nobody booked it.",
          "**A server has failed, and the spare part isn't in stock. What do you do?** I tell the owner of the ticket at once what is missing, and when it can be here. Then I look for a way to bridge the time: another site, the service contract with the maker, or moving the work to another server. I don't take the part out of a server that works, unless the owner agrees. Afterwards I ask whether we should keep more of this part.",
          "**How many spare parts should a site keep?** Three numbers decide it: how many are in use, how many fail, and how long a new one takes. An example: with 1,000 drives, of which 1 in 100 fails in a year, about 10 fail each year, so one every five weeks. If a new one takes four weeks, one on the shelf is too few: in about one of five such periods, two or more drives fail. Two or three are safe.",
          "**Why do you write down serial numbers?** The model says which kind of part it is. The serial number says which one. The maker asks for it before a repair under warranty or a return. For a drive, it also tells me whose data was on it. So I note the old and the new number at every swap, with the rack and the position."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Signing first and looking later.** A signature without a note says that everything arrived complete and in good condition. After that, you have to prove that it didn't.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Taking a part without booking it, because it is urgent.** The next person trusts the record, finds an empty shelf, and a server stays down longer than it has to.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "What to check, and what to write down",
        "tier": "more",
        "table": {
          "head": [
            "Moment",
            "Check",
            "Write down"
          ],
          "rows": [
            [
              "At the loading dock",
              "Number of boxes, damage, shock labels",
              "Damage on the delivery paper, photos, date"
            ],
            [
              "Unpacked",
              "Model, number of pieces, serial numbers, broken parts",
              "Serial numbers and the shelf in the stock record"
            ],
            [
              "Taken for a repair",
              "The right part for this model",
              "Ticket, old and new serial number"
            ],
            [
              "Sent back",
              "Return number (RMA), and whether a drive may leave",
              "Tracking number and date"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-decom",
    "title": "Taking racks and servers out of service",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety",
      "rack"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "A list with owners first, then off, then the drives, then the hardware, and at the end everything is given back.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What is a scream test?",
        "a": "You switch a server off, but leave it in the rack. If somebody complains, it is still in use, and it can go on again."
      },
      {
        "q": "Why does a rack get emptied from the top down?",
        "a": "So that the weight stays low. A rack that is heavy at the top can tip over."
      },
      {
        "q": "What do you write down for each drive?",
        "a": "The serial number, how it was erased or destroyed, by whom and when."
      }
    ],
    "sources": [
      {
        "title": "Microsoft: A scream test for unused servers",
        "url": "https://www.microsoft.com/insidetrack/blog/microsoft-uses-a-scream-test-to-silence-its-unused-servers/",
        "why": "Servers that looked unused were turned off, to see if anybody complains."
      },
      {
        "title": "TechTarget: How to decommission a data center",
        "url": "https://www.techtarget.com/it-infrastructure/feature/How-to-decommission-a-data-center-A-step-by-step-guide",
        "why": "The inventory first, the owners and what depends on what, and the certificate for destroyed drives."
      },
      {
        "title": "NIST SP 800-88 Rev. 2: Media sanitization (2025)",
        "url": "https://csrc.nist.gov/pubs/sp/800/88/r2/final",
        "why": "What it means to erase a drive, and the levels clear, purge and destroy."
      },
      {
        "title": "IBM: Rack safety",
        "url": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
        "why": "Devices come out from the top, only one drawer at a time, and all power cords are off."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You have to take five racks out of service. How do you do it?",
        "p": "I start with a list, not with the cables: every device in the five racks, its serial number, its owner, and what depends on it. Each owner confirms in writing that it may go. A server that nobody claims is switched off first, and stays in the rack for a while. If somebody misses it, it can go on again. On the agreed day, I compare each serial number with the list, switch off, and take out the drives, which go into a locked bin. The hardware comes out from the top down. At the end I give back ports, addresses and power, and update the records.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "The list comes first: device, serial number, owner, and what depends on it. Each owner confirms in writing.",
          "Off before out: what nobody claims is switched off and stays in the rack for an agreed time. This is called a scream test.",
          "Drives never leave without a record: serial number, how they were erased or destroyed, by whom and when.",
          "Empty a rack from the top down, one device at a time, so that it can't tip over.",
          "At the end, everything is given back: switch ports, addresses, power, monitoring, contracts and the entry in the inventory."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**How do you find out if somebody still uses a server?** I ask the owner, and I look: logins, network traffic and jobs of the last weeks. Something that runs once a month or once a year won't show there, so I ask about that too. Then the server is switched off, but it stays in the rack. Microsoft did this with its unused servers: they turned them off, and if somebody complained, the server was still in use.",
          "**What happens to the drives?** Deleting files is not enough. The guide of NIST, the US institute for standards, has three levels: clear, which means to overwrite, purge, after which a laboratory can't get the data back either, and destroy. The site says which level counts for which data. I note the serial number of each drive, and keep the record of what was done with it.",
          "**In which order do you empty a rack?** First the power is off, and then every power cord comes out. I take the network cables out next, after I have followed each one to its other end. Then the devices, from the top down and only one at a time, because a rack that is heavy at the top can tip over. Heavy devices take two people or a lift.",
          "**Who has to know, and what else is switched off?** Monitoring first, or it sends alarms all night. Then the backups, the names and addresses in the network, the switch ports, lines to a carrier, service contracts that still cost money, and the power that was reserved for the racks. Each of these has an owner, so I put them on the list from the start.",
          "**One server on the list still has traffic. What do you do?** It stays on. I compare the serial number with the list, write down what I see, and ask the owner. Until there is an answer, I go on with the others."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Trusting the list.** Lists are old, and devices move. If a serial number doesn't match, stop and ask. A server that was switched off by mistake is an outage that you caused.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Cutting old cables to be faster.** A cable from an old rack can end somewhere else than you think. Follow it to both ends first.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Five steps, and when you may go on",
        "tier": "more",
        "table": {
          "head": [
            "Step",
            "Go on when"
          ],
          "rows": [
            [
              "List of devices and owners",
              "Each device has an owner who agreed in writing"
            ],
            [
              "Switched off, still in the rack",
              "The agreed time is over, and nobody missed it"
            ],
            [
              "Drives out",
              "Each serial number is on the list, and the bin is locked"
            ],
            [
              "Hardware out",
              "The rack is empty, and nothing else lost power or its link"
            ],
            [
              "Given back",
              "Ports, addresses, power and contracts are free, and the records are right"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-shift",
    "title": "Shifts, nights and being on call",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hiring",
      "safety"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 7,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "What to say about nights and weekends, and how to show that you know what the work asks of you.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What do you do if you can't work one of the shifts?",
        "a": "Say it in the interview, and say which shifts you can work."
      },
      {
        "q": "What makes a good handover?",
        "a": "Face to face and in writing: what is open, what is half done, and what nobody may touch. The other person says it back."
      },
      {
        "q": "What does being on call mean?",
        "a": "You can be reached, you answer within the agreed time, and you know whom to call next."
      }
    ],
    "sources": [
      {
        "title": "HSE: Shift handover",
        "url": "https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm",
        "why": "Face to face, spoken and written, both sides responsible, and repairs that end within one shift if possible."
      },
      {
        "title": "OSHA: Preventing fatigue at work",
        "url": "https://www.osha.gov/worker-fatigue/prevention",
        "why": "Seven to nine hours of sleep, at the same time every day, and breaks."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "Are you willing to work shifts, nights and weekends?",
        "p": "Yes. I have read the posting, and I know that a data center runs day and night. [Say which shifts you can work, and one true reason why that works for you.] I also know what it takes: a fixed time for sleep, coming to a night shift rested, and a handover that is so clear that nobody has to call me at home. When I am on call, I answer within the agreed time, and I know whom to call next. How do the shifts change here, and how often is one person on call?",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Read the posting first. Of 22 postings for technicians that we read in December 2026, 19 name shifts or being on call.",
          "Say yes only to what you can really do. If one shift doesn't work for you, say so now, and say which ones do.",
          "Show that you know what it takes: planned sleep, a safe way to work at night, and a good handover.",
          "Being on call means: the phone is on, you answer within the agreed time, and you know whom to call next.",
          "Ask how it works there: how long a shift is, how it changes, and how many people are there at night."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**How do you hand over to the next shift?** Face to face and in writing. I say what is open, what is half done, what nobody may touch, and what I expect to happen next. The other person asks, and says the important points back to me, so we both know that they arrived. I plan my work so that a repair ends before my shift does, if that is possible.",
          "**Do you prefer to work alone or in a team?** I can do both, and I can say when. Work with clear steps I do alone, and I finish it. For heavy equipment, for work with a risk, and for a fault that I still don't understand after a while, I want a second person. At night there are often only a few people, so I need to know when to call somebody. [One true example of each.]",
          "**How do you stay awake and safe at night?** I sleep seven to nine hours, at the same time every day, in a dark and quiet room, and I come to work rested. At work, I take my breaks, and I do the difficult work when I am most awake. If I notice that I start to make mistakes, I stop, and ask a second person to check.",
          "**Your phone rings at three in the morning: a rack is down. What do you do?** I write down who calls, what is down and since when. I look at the monitoring: one rack, or more? Then I follow the procedure for this case, and go there if it needs hands. The people who have to know hear from me within the agreed time. If I can't solve it in that time, I call the next person on the list. In the morning, the day shift gets a full handover.",
          "**How do you deal with the same check every night?** I do it as if it were the first time, with the list in my hand, because the one night when something is different is the reason for the check. I write down the value, and not only \"OK\". Then the next person can see if it slowly changes.",
          "**Could you work 12-hour shifts, and how would you get here?** [Say what is true for you, and how long the way takes, also at night and in snow.] Then ask how the shift is built: how many days in a row, when the breaks are, and how long you stay on nights before it changes.",
          "**Could you also work at another site, and travel for training?** [Say what is true for you.] Some postings ask for it, because a new building isn't always ready on your first day. Ask how far the other sites are, how long the training takes, and who pays for the way.",
          "**Can you do the physical part?** [Say what is true for you, after you have read the numbers in the posting.] Postings name lifting, ladders, noise, narrow places and many hours on your feet. Then say how you lift: with a second person or a lift for heavy servers, and never alone because it is faster."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Saying yes to everything, and asking for other shifts in the second week.** The team plans with you. Say the truth in the interview, also when it is less than they hoped for.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"Nothing special\" as a handover.** Then the next shift doesn't know if nothing happened, or if nobody looked. Say what you checked.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "What to ask about shifts",
        "tier": "more",
        "table": {
          "head": [
            "Question",
            "Why it helps you"
          ],
          "rows": [
            [
              "How long is a shift, and how does it change between day and night?",
              "You can say honestly whether it works for you"
            ],
            [
              "How many people are on site at night?",
              "You know when you work alone, and who helps"
            ],
            [
              "How often is one person on call, and how fast do they have to be there?",
              "It decides how far away you can live"
            ],
            [
              "How are nights, weekends and calls paid?",
              "This is a question for the recruiter"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-cli",
    "title": "Linux and network commands",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet",
      "linux"
    ],
    "order": 6,
    "from": "technician-prep/cheatsheet.html#cli",
    "sub": "The crash cart commands. Read-only first.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 12,
    "check": [
      {
        "q": "How do you find which physical port is eth3?",
        "a": "`ethtool -p eth3` blinks its LED."
      },
      {
        "q": "What does NO-CARRIER mean?",
        "a": "There is no physical link. Look at the cable, the optic and the switch port."
      },
      {
        "q": "Which command still reads a log when the system does not start?",
        "a": "`ipmitool sel elist`, sent to the BMC over the network."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which Linux commands do you use to find a fault on a server?",
        "p": "I start with commands that only read. `dmesg` shows what the kernel says about the hardware, such as disk errors. `ip link` and `ethtool` show whether the network port has a link. `lsblk` lists the drives, and `smartctl` says whether a drive is healthy. `lspci` shows whether the system sees a card. `ipmitool` reads the event log of the BMC, also when the system is down. Only then do I decide which part to touch.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Read first. Commands that change something come later, and only when the ticket says so.",
          "`dmesg` or `journalctl -k`: the messages of the kernel, such as disk errors and links that went down.",
          "`ip link show` and `ethtool eth0`: NO-CARRIER means that there is no physical link. Look at the cable, the optic and the switch port.",
          "`lsblk -o NAME,SIZE,SERIAL` and `smartctl -H /dev/sda`: which drive is which, and whether it is healthy. Behind a hardware RAID controller, use its own tool, such as StorCLI, because Linux sees only the array.",
          "`ipmitool sel elist`: the event log of the BMC, the small management computer in the server."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A server has no network. Which commands do you run?** `ip link show` first. With NO-CARRIER I go to the cable, the optic and the switch port. `ethtool` shows the speed and whether it detects a link, and `ethtool -m` the light level of the optic. If the port is not there at all, `lspci` says whether the system sees the card.",
          "**Which command shows the health of a drive, and which ones list the hardware?** `smartctl -H /dev/sda` gives the verdict on the drive, and `smartctl -a` all of its values. For the hardware: `lscpu` for the processor, `lsblk` for the drives, `lspci` for the cards, and `dmidecode -t memory` for the memory modules. `lshw -short` lists all of it.",
          "**Which card is in which PCI slot?** `dmidecode -t slot` lists the slots of the board, and what is in use. `lspci -vmm` names the physical slot of each card, when the system knows it.",
          "**You stand at the rack. Which port is eth3, and which drive is sdb?** `ethtool -p eth3` blinks the light of that port. For the drive, I compare the serial number from `lsblk` with the label, and switch on its locate LED.",
          "**What is TTL, and what does spanning tree do?** TTL is a number in each packet. Each router lowers it by one, and at zero the packet is dropped, so that it can't travel in circles for ever. Between switches, spanning tree prevents loops: it blocks extra links until they are needed.",
          "**A file has the name `-f`. How do you delete it?** `rm -f` does nothing, because `rm` reads `-f` as an option. I put the folder in front: `rm ./-f`. Or I write `rm -- -f`: after the two dashes, everything is a name. `find . -maxdepth 1 -name '-f' -delete` works too, and so does a file manager. Before that, `ls -l ./-f` shows that it is the right file.",
          "**The server crashed last night and runs again. Where do you look?** At the log of the start before this one: `journalctl -k -b -1 -p err` shows the errors of the kernel before the crash, if the system keeps old logs. Then `ipmitool sel elist`, because the BMC writes down power, heat and memory faults even when the system can't.",
          "**What does `fsck` do?** It checks a Linux file system and can repair it, for example after a crash. I never let it repair a file system that is mounted, because that can damage it. If the log also shows disk errors, I check the drive first and ask about a backup. The file system XFS has its own tool, `xfs_repair`."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Changing something while you still look for the fault. `ipmitool sel clear` deletes the evidence, and `ip link set down` cuts off whoever uses that port. Read first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Typing the password of the BMC into the command after `-P`. The manual of ipmitool advises against it. Let the tool ask for it, or read it from a file with `-f`.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Read before you change:</b> on a crash cart, start with commands that only read: link state, drives with their serials, cards on the bus, kernel messages, the BMC event log.</li>\n            <li><b>No link:</b> <code>ip link</code> shows NO-CARRIER and <code>ethtool</code> shows no link detected. Look at the cable, the optic and the switch port first. If the light is good, compare the speed and the error correction (FEC) at both ends.</li>\n            <li><b>Find the right part:</b> <code>ethtool -p</code> blinks a port's LED, and <code>lsblk -o NAME,SIZE,SERIAL</code> matches drives to their labels.</li>\n          </ul>\n        </div>\n        <h3>Crash cart commands: read first <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Command</th><th>Use</th></tr>\n          <tr><td><code>ip link show eth0</code></td><td>NO-CARRIER and state DOWN: no physical link.</td></tr>\n          <tr><td><code>ethtool eth0</code></td><td>Speed, duplex, link detected. <code>-S</code> counters, <code>-m</code> optic data, <code>-p</code> blink the port LED.</td></tr>\n          <tr><td><code>lsblk -o NAME,SIZE,SERIAL</code></td><td>Drives with serials, to match labels.</td></tr>\n          <tr><td><code>smartctl -H /dev/sda</code></td><td>The health verdict of a drive. Failing means that it has failed, or may fail within 24 hours: save the data first.</td></tr>\n          <tr><td><code>lspci</code></td><td>Is the card on the PCI bus?</td></tr>\n          <tr><td><code>dmidecode -t memory</code>, <code>-t slot</code></td><td>The memory modules and the slots of the board, as the firmware reports them.</td></tr>\n          <tr><td><code>dmesg</code>, <code>journalctl -k</code></td><td>Kernel messages: link changes, I/O errors.</td></tr>\n          <tr><td><code>ipmitool -I lanplus -H &lt;bmc&gt; -U &lt;user&gt; sel elist</code></td><td>The BMC event log. Avoid <code>-P</code> on the command line.</td></tr>\n          <tr><td><code>ipmitool fru print</code></td><td>Serial and part numbers.</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p><code>ipmitool sel clear</code>, <code>ethtool -r</code> and <code>ip link set down</code> change state. Use read-only commands unless the ticket says otherwise.</p>\n        </div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A server has no network. Which commands do you run, and what do they tell you?</b></p>\n          <p>I start with commands that only read. <code>ip link show</code> tells me whether the interface sees a carrier: NO-CARRIER and state DOWN mean no physical link, so I look at the cable, the optic and the switch port. <code>ethtool</code> on the interface shows the speed, the duplex and whether a link is detected, and <code>ethtool -m</code> shows the optic's light levels. If the card does not appear at all, <code>lspci</code> tells me whether the system sees it on the PCI bus, and <code>dmesg</code> or <code>journalctl -k</code> shows link changes and driver errors. To find the physical port, <code>ethtool -p</code> blinks its LED. I don't run commands that change state, such as setting a link down or clearing the BMC log, unless the ticket says so.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Crash cart</b>: a cart with a monitor and keyboard that you plug into a server's console. <b>NO-CARRIER</b>: the interface sees no signal from the other end. <b>Kernel log</b>: the messages the Linux kernel writes about hardware and drivers, read with <code>dmesg</code>. <b>Read-only command</b>: a command that reports state without changing it.</p>\n        <h3>Linux beyond the crash cart <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Technician interviews also ask basic Linux: where the logs are, how full the disks are, which services run. The <a href=\"interview.html?guide=linux\">topics on Linux</a> explain these; start with \"Logs: journalctl, /var/log and app logs\", \"File system layout: what is where\" and \"Disk full and inodes full\".</p>\n        <h3>Spanning tree and TTL <span class=\"tier tier-less\">Less important</span></h3>\n        <p>One report from an interview for a data center technician at Amazon names both words. It was read only as a search summary.</p>\n        <ul>\n          <li><b>Spanning tree</b> (STP) cuts the loops that redundant links between switches create. With the classic timers, a port spends 15 seconds listening and 15 seconds learning before it forwards traffic, and a port that STP blocked can take about 50 seconds (<a href=\"https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/10556-16.html\" target=\"_blank\" rel=\"noopener\">Cisco</a>). So a computer on a new link may fail to get a DHCP address or to sign in to the domain. The fix is PortFast, which sends a port straight to forwarding, on ports to a single host only: on a port to another switch, hub or router it can create a loop (<a href=\"https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/10553-12.html\" target=\"_blank\" rel=\"noopener\">Cisco</a>). The switch belongs to the network team, so you report what you saw.</li>\n          <li><b>TTL</b> (time to live) is a number in every IP packet. Each router on the path lowers it by one, and the router that brings it to zero drops the packet and sends back an ICMP time exceeded message. <code>traceroute</code> sends probes with a TTL of 1, then 2, then 3, so that each router answers in turn; a <code>*</code> means no reply within the timeout (<a href=\"https://man7.org/linux/man-pages/man8/traceroute.8.html\" target=\"_blank\" rel=\"noopener\">traceroute</a>). A DNS record has a TTL too: how long a resolver may keep the answer.</li>\n        </ul>\n        <p>What a switch does, and how it differs from a router, is in the topic <a href=\"interview.html?guide=network#t-switch\">Switch, router and MAC address</a>.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://man.archlinux.org/man/ethtool.8.en\" target=\"_blank\" rel=\"noopener\">ethtool</a>, <a href=\"https://man7.org/linux/man-pages/man8/lsblk.8.html\" target=\"_blank\" rel=\"noopener\">lsblk</a>, <a href=\"https://man7.org/linux/man-pages/man8/lspci.8.html\" target=\"_blank\" rel=\"noopener\">lspci</a>, <a href=\"https://linux.die.net/man/1/ipmitool\" target=\"_blank\" rel=\"noopener\">ipmitool</a>, <a href=\"https://man.archlinux.org/man/smartctl.8.en\" target=\"_blank\" rel=\"noopener\">smartctl</a>, <a href=\"https://man.archlinux.org/man/dmidecode.8.en\" target=\"_blank\" rel=\"noopener\">dmidecode</a>, <a href=\"https://man.archlinux.org/man/lshw.1.en\" target=\"_blank\" rel=\"noopener\">lshw</a>, <a href=\"https://man7.org/linux/man-pages/man1/lscpu.1.html\" target=\"_blank\" rel=\"noopener\">lscpu</a>, <a href=\"https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/10556-16.html\" target=\"_blank\" rel=\"noopener\">Cisco on spanning tree</a>, <a href=\"https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/10553-12.html\" target=\"_blank\" rel=\"noopener\">Cisco on PortFast and startup delays</a>, <a href=\"https://man7.org/linux/man-pages/man8/traceroute.8.html\" target=\"_blank\" rel=\"noopener\">traceroute</a>, <a href=\"https://man7.org/linux/man-pages/man1/rm.1.html\" target=\"_blank\" rel=\"noopener\">rm</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>How do you find which physical port is eth3?</summary><p class=\"ans\"><code>ethtool -p eth3</code> blinks its LED.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=linuxnet&amp;count=all&amp;start=1\">Quiz me on Linux and network (11 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-hire",
    "title": "How hiring works",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hiring"
    ],
    "order": 7,
    "from": "technician-prep/cheatsheet.html#hire",
    "sub": "What employers publish, and what only candidates report.",
    "when": "About 20 minutes",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 13,
    "check": [
      {
        "q": "Which question do candidate reports name most often?",
        "a": "A troubleshooting scenario: a server that will not power on, will not POST, or is offline. Practice the outside-in order out loud."
      },
      {
        "q": "What did the expired 2024 EZSVS posting list as an asset, not a requirement?",
        "a": "A+ and CCNA certifications, and power and airflow knowledge."
      },
      {
        "q": "What do candidates report about Google's rounds?",
        "a": "A phone screen on hardware, networking and Linux, then about 3 interviews of 45 minutes. Some also had an online multiple-choice test."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Why do you want to work in a data center?",
        "p": "I like work where the result is clear: a server that was down is back up, and the ticket shows why. Data centers run on careful, repeatable work, and that is how I like to work: [one example where you found a fault step by step and documented it]. I also want to keep learning hardware, networking and Linux at this scale. I've read the posting, and I'm fine with the shifts and the lifting.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I like work with a clear result, such as a server that is back up and a ticket that shows why.",
          "I follow the procedure, confirm the target and write down what I did, and I have one true example of it.",
          "I want to keep learning hardware, networking and Linux at a data center's scale.",
          "I have read the posting, and I accept its shifts, its lifting and the time on my feet.",
          "I name the next role I would like to grow toward, such as network or operations engineer."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What does a data center do?** It is a building for computers that have to run day and night. It gives them space, power with a second source, cooling, a network, and protection against fire and strangers. A company can own one, rent space in one for its own servers, which is called colocation, or rent the servers too, as a cloud service.",
          "**What do Amazon's interviews look like?** Candidates at Amazon report a first round of about an hour, then 3 to 4 interviews of 45 to 60 minutes. Nearly every one asks for true stories. Technicians name these Leadership Principles: Customer Obsession, Ownership, Dive Deep, Bias for Action, Earn Trust, Insist on the Highest Standards, and Learn and Be Curious. Prepare one story for each, and be ready for \"why?\", \"how did they react?\" and \"what was the result?\"",
          "**What is a STAR answer?** It is the order for a behavioral answer: the situation, the task, what you did, and the result.",
          "**Which topics come up most after troubleshooting?** Behavioral questions, then Linux basics and server parts. RAID, DNS and DHCP, fiber, and power and cooling follow.",
          "**Do you need a certification?** Postings name A+, Network+ or Server+ as preferred, not required. Their objectives are still a good map of the topics.",
          "**What if the interview is at the data center itself?** Ask the recruiter which ID you need at the gate, what to wear, and if there is a tour or a practical part. At Equinix, every visitor shows a government photo ID, and photos need permission first. Wear long pants and closed shoes: C Spire, another operator, forbids shorts and open sandals. The topic \"The interview day: in person, or on camera\" has the rest.",
          "**How would you show the work to a new colleague?** I explain what the step is for, and do it once while they watch. Then they do it, and I watch. At the end they tell me when they would stop and call somebody. That shows me more than \"Is everything clear?\" [One true example of something you taught.]",
          "**What do you set up before a phone or video interview at Amazon?** Amazon uses Zoom or Chime, also for phone interviews. It asks you to test it before, on a computer if you can, and it recommends a headset with a microphone. Keep the posting, your resume and the recruiter's number beside you.",
          "**May you use notes in a video interview at Amazon?** Yes, a short sheet with facts is fine, but don't read your answers from it. For an interview in person, AWS recruiters advise against looking at notes. Don't use an AI tool during the talk. Amazon may ask whether it can transcribe the interview. You can say no, and Amazon says that this doesn't change how you are judged.",
          "**Two interviewers ask for the same kind of story. What do you do?** Amazon calls it a common mistake to give every interviewer the same examples. Prepare eight different stories, and mark which one you told to whom. If you have to repeat one, say so: \"I told your colleague about this project. May I tell another part of it, or would you like a different example?\""
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Preparing only technical answers. Candidates report behavioral questions about as often as troubleshooting ones, and Amazon tells you to prepare its Leadership Principles and STAR answers.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying you are fine with the shifts and the lifting before you read the posting. Postings ask for lifting 25 lb to 50 lb and for 12-hour or night shifts, so read yours first.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Rounds:</b> an online application and assessments, a phone screen, then a loop of interviews. Candidates describe 3 to 4 interviews of 45 to 60 minutes at Amazon, each on one area, and about 3 of 45 minutes at Google. Amazon asks you to prepare its Leadership Principles and STAR answers.</li>\n            <li><b>What they ask most:</b> a troubleshooting scenario (a server that will not power on, POST or connect), behavioral questions, Linux basics, server parts, then RAID, DNS and DHCP, fiber and cabling, and power and cooling.</li>\n            <li><b>Postings:</b> lifting 25 lb to 50 lb, 12-hour or night shifts, A+, Network+ or Server+ preferred. Some Amazon data center postings in Virginia require a security clearance, so read each posting.</li>\n          </ul>\n        </div>\n        <h3>The rounds, and what they ask <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>Employer</th><th>What is published or reported</th></tr>\n          <tr><td>Amazon (data center technician and operations roles)</td><td>Amazon's hiring page lists an online application, assessments, a phone screen and an interview loop. Its loop page says each interviewer assesses different parts of your skills and experience, and tells you to prepare the Leadership Principles, behavioral questions and the STAR method. Candidates report a first round of about an hour that mixes behavioral, technical and Leadership Principle questions, then 3 to 4 interviews of 45 to 60 minutes, each on one area, over 2 to 5 weeks in all.</td></tr>\n          <tr><td>Google</td><td>Candidates report a phone screen on hardware, networking and Linux, then about 3 interviews of 45 minutes on behavior, networking and hardware, and in some cases an online multiple-choice test on Linux and troubleshooting.</td></tr>\n          <tr><td>Microsoft</td><td>Candidates report questions on networking and cabling, and an interview that is mostly behavioral.</td></tr>\n          <tr><td>Equinix</td><td>Candidates report a recorded video interview, then a panel of about 30 minutes.</td></tr>\n          <tr><td>DataBank</td><td>One candidate (January 2026) reports about 1.5 hours at the data center with the site manager and a lead technician: first the resume, then technical questions, then a short tour.</td></tr>\n        </table></div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><th>What they ask</th><th>Reports</th><th>Where to study</th></tr>\n          <tr><td>A troubleshooting scenario: no power, no POST, a server offline</td><td>8 to 10</td><td><a href=\"guide.html?role=dc-tech#dct-diag\">Fault diagnosis</a></td></tr>\n          <tr><td>Behavioral questions, answered in STAR form</td><td>8 or more</td><td><a href=\"behavioral.html\">Behavioral drill</a></td></tr>\n          <tr><td>Linux: commands, file systems, where the logs are</td><td>5 to 8</td><td><a href=\"guide.html?role=dc-tech#dct-cli\">Linux and network commands</a></td></tr>\n          <tr><td>Server parts</td><td>4 to 5</td><td><a href=\"guide.html?role=dc-tech#dct-hw\">Server hardware and parts</a></td></tr>\n          <tr><td>Amazon Leadership Principles</td><td>3 to 4, and Amazon's own pages</td><td><a href=\"guide.html?role=support#sup-lp\">Leadership Principles</a></td></tr>\n          <tr><td>RAID</td><td>3</td><td><a href=\"guide.html?role=dc-tech#dct-stor\">Drives and RAID</a></td></tr>\n          <tr><td>DNS and DHCP</td><td>3</td><td><a href=\"subject.html?id=dns\">DNS</a></td></tr>\n          <tr><td>Fiber and cabling</td><td>3, and 2 more on cabling in general</td><td><a href=\"guide.html?role=dc-tech#dct-rack\">Rack, power, and cabling</a></td></tr>\n          <tr><td>Networking past the OSI model: switch or router, TCP/IP, TTL, spanning tree</td><td>3</td><td><a href=\"subject.html?id=ip\">Layers, IP addresses and subnet math</a></td></tr>\n          <tr><td>Power and cooling: a UPS outage, N+1 and 2N, PUE, hot and cold aisles, a tripped PDU breaker</td><td>3</td><td><a href=\"subject.html?id=dc-power\">Data center power and cooling</a></td></tr>\n          <tr><td>The OSI model itself</td><td>1 to 2, and named in an Amazon posting</td><td><a href=\"subject.html?id=ip\">Layers, IP addresses and subnet math</a></td></tr>\n          <tr><td>Safety</td><td>1</td><td><a href=\"guide.html?role=dc-tech#dct-safe\">Safety and procedure</a></td></tr>\n          <tr><td>A hands-on hardware test</td><td>none found</td><td></td></tr>\n        </table></div>\n        <p class=\"small muted\">The counts are of candidate reports on Glassdoor and similar sites, read as search summaries in December 2026, so treat them as rough. No report gave real test questions, and none are used here.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Why do you want to work in a data center?</b></p>\n          <p>I like work where the result is clear: a server that was down is back up, and the ticket shows why. Data centers run on careful, repeatable work: following the procedure, confirming the target, writing down what was done. That is how I like to work. In my past jobs I [one example where you found a fault step by step and documented it]. I also want to keep learning, and a data center teaches hardware, networking and Linux at a scale I can't get anywhere else. I've read the posting: I'm fine with the shifts, the lifting and the time on my feet, and I'd like to grow toward [the next role, such as a network or operations engineer].</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Phone screen</b>: the first call, with a recruiter or a technician, on basics and logistics. <b>Loop</b>: the set of interviews after the screen, each on one area. <b>STAR</b>: situation, task, action, result: the order for a behavioral answer. <b>Leadership Principles</b>: Amazon's 16 written values; each interviewer checks some of them.</p>\n        <h3>Postings: what they require <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Amazon</b>, read in December 2026: a technician posting in Louisa lists hardware repair, networking and cabling, A+, CND, Network+ or Security+, lifting 40 lb, $30.91 to $54.18 an hour, and a TS/SCI clearance. A Stevensburg posting asks for knowledge of the OSI model, lifting 49 lb, and a clearance. A Herndon operations technician posting lists Linux, networking, hardware, racking, copper and fiber, and ticketing. A data center engineering operations posting in Chantilly is facilities work (UPS, generators, switchgear, cooling units, building management systems), $37.64 to $65.91 an hour. None of these postings names RAID, BMC tools, ESD, lockout/tagout or arc flash.</li>\n          <li><b>Microsoft</b>: a high school diploma and basic hardware knowledge; A+, Server+, Network+ or Basic Structured Cabling preferred; lifting 25 lb to 50 lb; 12-hour and night shifts. Microsoft also runs a Datacenter Academy program.</li>\n          <li><b>Google</b> (Reston and Leesburg): 2 years of diagnosing operating system, hardware or network faults; lifting 50 lb. A server operations posting in Reston pays $78,500 to $110,000 a year.</li>\n          <li><b>Equinix</b> (Ashburn): cross-connects, racking and stacking, structured cabling and fiber testing.</li>\n          <li><b>EZSVS USA</b> publishes no hiring steps. Its careers page values learning agility, communication and customer focus. An expired 2024 Sterling posting asked for server and component installation, troubleshooting, networking basics, power and airflow knowledge as an asset, A+ and CCNA as an asset, fluent English and preferred Mandarin. The two current postings were not found.</li>\n          <li><b>Across employers</b>, postings also ask for following written instructions, a safety culture, documentation and escalation, and 12-hour or 24/7 shifts.</li>\n        </ul>\n        <h3>Certifications: A+, Network+ and Server+ <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Postings name these as preferred, not required, and their objectives are the public topic maps closest to this work.</p>\n        <ul>\n          <li><b>A+</b> (version V15, launched March 25, 2025): two exams, 220-1201 (Core 1: mobile devices, networking, hardware, virtualization and cloud, hardware and network troubleshooting) and 220-1202 (Core 2: operating systems, security, software troubleshooting, operational procedures). Each has up to 90 questions in 90 minutes; the pass marks are 675 and 700 on a scale of 100 to 900.</li>\n          <li><b>Network+ N10-009</b> (launched June 20, 2024): up to 90 questions in 90 minutes, pass mark 720.</li>\n          <li><b>Server+ SK0-005</b> (launched May 18, 2021): up to 90 questions in 90 minutes, pass mark 750. CompTIA runs a beta of the next version from November 12, 2026 to February 4, 2027 and plans the launch for summer 2027; its announcement gives the new exam code both as SK0-006 and as SK1-006.</li>\n        </ul>\n        <p class=\"small muted\">Sources: <a href=\"https://www.ezsvs.com/careers/\" target=\"_blank\" rel=\"noopener\">EZSVS careers</a>, <a href=\"https://www.career.com/job/ezsvs-usa-inc/data-center-technician/j202409080203322593649\" target=\"_blank\" rel=\"noopener\">expired EZSVS posting (mirror)</a>, <a href=\"https://atoz.amazon/en-us/jobs/hiring-process\" target=\"_blank\" rel=\"noopener\">Amazon hiring process</a>, <a href=\"https://atoz.amazon/en-us/jobs/hiring-process/interview-loop\" target=\"_blank\" rel=\"noopener\">Amazon interview loop</a>, <a href=\"https://www.comptia.org/en-us/certifications/a/core-1-v15/\" target=\"_blank\" rel=\"noopener\">CompTIA A+ Core 1</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>, <a href=\"https://www.comptia.org/en-us/certifications/network/\" target=\"_blank\" rel=\"noopener\">CompTIA Network+</a>, <a href=\"https://www.comptia.org/en-us/certifications/server/\" target=\"_blank\" rel=\"noopener\">CompTIA Server+</a>, <a href=\"https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/\" target=\"_blank\" rel=\"noopener\">CompTIA Server+ beta</a>, <a href=\"https://www.glassdoor.com/Interview/DataBank-Holdings-Interview-Questions-E863987.htm\" target=\"_blank\" rel=\"noopener\">DataBank interviews on Glassdoor</a>, <a href=\"https://docs.equinix.com/visiting-an-ibx/ecp-data-center-tours\" target=\"_blank\" rel=\"noopener\">Equinix: data center tours</a>, <a href=\"https://www.cspire.com/content/dam/final/documents/terms-and-conditions/CSB_DataCenterRulesandRegulationsDocumentation_202510.pdf\" target=\"_blank\" rel=\"noopener\">C Spire: rules for visitors (PDF, October 2025)</a>, <a href=\"https://aws.amazon.com/what-is/data-center/\" target=\"_blank\" rel=\"noopener\">AWS: what a data center is</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>Which question do candidate reports name most often?</summary><p class=\"ans\">A troubleshooting scenario: a server that will not power on, will not POST, or is offline. Practice the outside-in order out loud.</p></details>\n        <details><summary>What did the expired 2024 EZSVS posting list as an asset, not a requirement?</summary><p class=\"ans\">A+ and CCNA certifications, and power and airflow knowledge.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"behavioral.html\">Practice the behavioral drill <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-hire",
    "title": "County IT jobs: the panel and the checks",
    "roles": [
      "support"
    ],
    "topics": [
      "hiring"
    ],
    "order": 41,
    "from": "dc-it-2026-12-23",
    "sub": "How Northern Virginia counties screen, interview and check IT technicians and IT analysts.",
    "when": "About 20 minutes",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 7,
    "check": [
      {
        "q": "What makes a panel interview structured?",
        "a": "Every candidate gets the same prepared questions, and each panel member scores each answer against set benchmarks."
      },
      {
        "q": "Why must the work history back every supplemental answer?",
        "a": "Prince William County credits only the answers that it can verify in the education and work history, and Fairfax County requires them to be substantiated in the application."
      },
      {
        "q": "When does Fairfax County check references, and when the background?",
        "a": "References before the offer; the background check after the offer, before the first day."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Tell us about a time you helped a user who was upset.",
        "p": "[Who it was, what broke, and why it mattered to them, in one sentence.] First I let them finish, repeated the problem back, and said what I would check and when they would hear from me. [What you found, the fix or whom you escalated to, and the result.] The next day I checked that it still worked, and I wrote the steps in the ticket.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I open with who the user was, what broke and why it mattered to them.",
          "I let the user finish, then repeated the problem back so they knew I had understood it.",
          "I told them what I would check first and when they would hear from me.",
          "I say what I did myself: what I checked, what I found, and the fix or the escalation.",
          "I end with the result, the check the next day, and the note that helps the next person."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How have you handled several urgent requests at once?** I tell a true story in STAR order: the situation, the task, what I did, and the result.",
          "**Why do you want to work for the county?** I give two or three sentences on why this county and why this department.",
          "**You have not used RecTrac. How would you learn it?** I name a similar system I supported, then how I learn a new one: the vendor's documentation, a test account, and the staff who use it every day.",
          "**How many people are on a county panel?** Fairfax County says that a panel of three or more people usually conducts its interviews."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Giving a vague answer and waiting for the panel to help. In a structured interview the questions are set in advance, so you may not get a second chance. Make each answer complete on its own.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Writing \"See resume\" on the application. Loudoun County does not consider applications that say it, and Prince William County credits only answers it can verify in your work history.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>The panel:</b> usually three or more people. The counties do not publish how they score, so prepare as for a structured interview: bring true stories with your own part and the result, and short spoken answers to the common tickets.</li>\n            <li><b>The application:</b> HR scores the application and the supplemental questions first, and an answer counts only if the work history backs it. A resume alone, or \"See resume\", is not enough.</li>\n            <li><b>The checks come late:</b> references before the offer, and a background check (fingerprints, criminal record, and for some jobs credit and driving record) before the first day. Expect weeks, not days.</li>\n          </ul>\n        </div>\n        <h3>The panel interview <span class=\"tier tier-more\">More important</span></h3>\n        <p>Fairfax County writes that its interviews are \"usually conducted by a panel of three or more people\", and that at least half plus one of the applicants on its referred list are interviewed. Some of its hiring processes add a job-related exercise, a written test, an oral exam or a performance test (<a href=\"https://www.fairfaxcounty.gov/hr/hiring-process-overview\" target=\"_blank\" rel=\"noopener\">Fairfax County</a>). Prince William County gives its typing test only to candidates whom the hiring department has invited to interview (<a href=\"https://pwcva.gov/department/human-resources/job-portal-faqs-neogov\" target=\"_blank\" rel=\"noopener\">Prince William County</a>). Two candidate reviews of Prince William County describe the rounds: one a phone screen and then a panel of three, the other a panel of three, each member asking about five questions, in about an hour (<a href=\"https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW99471750.htm\" target=\"_blank\" rel=\"noopener\">Glassdoor</a>, <a href=\"https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW101053877.htm\" target=\"_blank\" rel=\"noopener\">Glassdoor</a>). They were read only as search summaries, so treat them as thin evidence.</p>\n        <p>A panel with set questions is what the US Office of Personnel Management calls a <b>structured interview</b>: every candidate gets the same prepared questions and follow-ups, and each panel member scores each answer against set benchmarks. The questions are <b>behavioral</b> (what you did in a past situation) or <b>situational</b> (what you would do), and OPM finds that more structure makes the ratings more valid and more consistent (<a href=\"https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/\" target=\"_blank\" rel=\"noopener\">OPM</a>). So make each answer complete on its own: the situation, what you did, and the result. A vague answer may not get a second chance.</p>\n        <p>What to prepare:</p>\n        <ul>\n          <li>Two true stories each for: an upset user, a problem you had not seen before, explaining something technical to someone who is not technical, and several urgent requests at once. Use the STAR form, and practice them in the <a href=\"behavioral.html\">behavioral drill</a>.</li>\n          <li>Short spoken answers to the common tickets: someone who cannot sign in (<a href=\"guide.html#it-accounts\">User accounts: sign-in problems, password resets and groups</a>), a computer that will not start and a printer that will not print (<a href=\"guide.html#it-pc\">Desktops, laptops, printers and devices</a>), and which ticket you work on first (<a href=\"guide.html#it-tickets\">Tickets, priorities and changes</a>).</li>\n          <li>Why you want to work for the county, and for this department, in two or three sentences.</li>\n          <li>The duty list of your own posting. It is the best guess at the panel's topics (see the two postings below).</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Tell us about a time you helped a user who was upset.</b></p>\n          <p>[One sentence: who it was, what broke, and why it mattered to them, for example a front desk that could not take payments.] First I let them finish and repeated the problem back, so they knew I had understood it. I told them what I would check first, and when they would hear from me. [What you checked and what you found, in one or two sentences.] [The fix, or whom you escalated to and what you handed over.] The next day I checked back that it still worked, and I wrote the steps into the ticket [or a tip sheet], so that the next person could fix it faster. [The result: the user back at work, how long it took, a repeat ticket avoided.]</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Structured interview</b>: the same prepared questions for every candidate, each answer scored against set benchmarks. <b>Panel</b>: three or more interviewers who each score your answers. <b>Behavioral question</b>: \"Tell us about a time...\", answered with what you did. <b>Situational question</b>: \"What would you do if...\", answered with what you would do. <b>STAR</b>: situation, task, action, result.</p>\n        <h3>The application and the supplemental questions <span class=\"tier tier-less\">Less important</span></h3>\n        <p>The form decides who is interviewed at all. <a href=\"interview.html?guide=oa#t-county\">County and city jobs: the form is the first test</a> shows how to fill it in.</p>\n        <h3>References, background checks and the wait <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li>Fairfax County checks references before it makes an offer, and runs a background check on most people it offers a job, before they start. Applicants who are not interviewed hear at the end of the process, after 6 to 8 weeks (<a href=\"https://www.fairfaxcounty.gov/hr/hiring-process-overview\" target=\"_blank\" rel=\"noopener\">Fairfax County</a>).</li>\n          <li>The Loudoun County IT Technician posting requires fingerprinting and criminal, credit and DMV (driving record) checks (<a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>).</li>\n          <li>The Prince William County IT Analyst posting requires a background check with criminal and credit history and a valid driver's license, and verifies employment dates for the last three years, with a reference from the current or most recent employer (<a href=\"https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758\" target=\"_blank\" rel=\"noopener\">Prince William County posting</a>).</li>\n        </ul>\n        <h3>What two county postings ask for <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Posting</th><th>Duties</th><th>Asked for</th></tr>\n          <tr><td>Loudoun County, IT Technician, Parks, Recreation and Community Services (grade 119, $59,418.63 to $101,011.68)</td><td>Password resets for internal applications such as RecTrac and Jotform; installing printers, credit card readers, cash drawers and barcode readers; laptops, desktops, tablets and smartphones; the local network; training staff, and updating tip sheets and FAQs; the inventory of shared devices</td><td>High school diploma and four years of related technical experience. Preferred: SharePoint, Teams, ServiceNow, and a recreation management database such as RecTrac</td></tr>\n          <tr><td>Prince William County, IT Analyst, Human Capital Management team of the Department of Information Technology (hiring range $83,272.80 to $112,663.20)</td><td>Helping the team run Oracle Workforce Management for HR and Payroll; user account audits; data for public records (FOIA) requests; complex reports; user guides, test cases and test scripts</td><td>5 years of progressive experience in IT systems administration, network management or technical infrastructure; a bachelor's degree counts for 4 of them. Candidates should show SQL and Fast Formula skills. Preferred: custom reports in Oracle SQL, and support of an HR system such as Oracle, UKG, Workday, SAP or ADP</td></tr>\n        </table></div>\n        <p>The two jobs differ. The Loudoun technician supports people and devices, so study the topics on accounts, PCs and tickets. The Prince William analyst runs one business system, so study <a href=\"guide.html#it-apps\">Application analyst jobs: reports, account audits, testing and records requests</a> and SQL first. The Loudoun posting also prefers RecTrac, a recreation management database. If you have not used it, name a similar system that you supported (its users, permissions, records and reports), and say how you learn a new application: the vendor's documentation, a test account, and the staff who use it every day.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.fairfaxcounty.gov/hr/hiring-process-overview\" target=\"_blank\" rel=\"noopener\">Fairfax County hiring process</a>, <a href=\"https://pwcva.gov/department/human-resources/job-portal-faqs-neogov\" target=\"_blank\" rel=\"noopener\">Prince William County job portal FAQ</a>, <a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County IT Technician posting</a>, <a href=\"https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758\" target=\"_blank\" rel=\"noopener\">Prince William County IT Analyst posting</a>, <a href=\"https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/\" target=\"_blank\" rel=\"noopener\">OPM on structured interviews</a>, and the two Glassdoor reviews above.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>What makes a panel interview structured?</summary><p class=\"ans\">Every candidate gets the same prepared questions, and each panel member scores each answer against set benchmarks.</p></details>\n        <details><summary>Why must the work history back every supplemental answer?</summary><p class=\"ans\">Prince William County credits only the answers that it can verify in the education and work history, and Fairfax County requires them to be substantiated in the application.</p></details>\n        <details><summary>When does Fairfax County check references, and when the background?</summary><p class=\"ans\">References before the offer; the background check after the offer, before the first day.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"behavioral.html\">Practice the behavioral drill <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-accounts",
    "title": "User accounts: sign-in problems, password resets and groups",
    "roles": [
      "support"
    ],
    "topics": [
      "itsupport"
    ],
    "order": 42,
    "from": "dc-it-2026-12-23",
    "sub": "The tickets an IT desk gets most, one level deeper than the help desk part of Operating system basics.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 17,
    "check": [
      {
        "q": "A user was added to a group and still cannot open the share. Why?",
        "a": "An open session keeps the groups it had at sign-in. The user signs out and back in, and `whoami /groups` then shows the new group."
      },
      {
        "q": "A new policy reached every computer but one. What do you run on it?",
        "a": "`gpupdate /force`, then `gpresult /r` to see which policies applied. Then check that the computer is in the right OU."
      },
      {
        "q": "A computer can browse the web but can't sign in to the domain. What do you check first?",
        "a": "Which DNS servers it uses. It finds domain controllers through SRV records in the domain's DNS, so a DNS server without those records leaves it unable to find one."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A user calls and says they cannot sign in. What do you do?",
        "p": "First I confirm who is calling, the way our procedure says, because attackers call help desks to get passwords reset. Then I ask for the exact message and what changed, and I check in Active Directory whether the account is locked, disabled or expired, or the password has expired. Each one has its own fix. I apply the right one and write what I found and did in the ticket.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I confirm the caller's identity before I unlock or reset anything.",
          "I ask for the exact message, on which computer or app, and what changed, such as a new password this morning.",
          "I find out whether the account is locked, disabled or expired, or the password has expired, before I change anything.",
          "For a reset, I give a temporary password privately and make the user change it at the next sign-in.",
          "I write what I found and what I did in the ticket."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are Active Directory, organizational units and Group Policy?** Active Directory is Microsoft's directory of a company's users, computers and groups, and its domain controllers check each sign-in. An organizational unit (OU) is a folder in it, so each department can have its own rules and admins. Group Policy is a set of settings, such as a screen lock or a mapped drive. Each computer fetches them when it starts, when somebody signs in, and about every 90 minutes. The OU closest to the user or computer usually wins.",
          "**The account keeps locking again. Why?** A phone or a saved password probably still sends the old one. I find that device and update it.",
          "**The account is disabled. Do you turn it on?** Not yet. I find out who disabled it and why, because it may be on purpose, for example when someone left.",
          "**Security group or distribution group?** A security group gives permissions to folders, printers and applications. A distribution group only delivers email.",
          "**Why give permissions to groups, not to people?** A new hire needs only the right groups, and a person who leaves loses everything at once.",
          "**What is a Kerberos ticket?** It is proof of identity that a domain controller issues, so a server never needs to see the user's password."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I turn the disabled account back on so they can work.\" Someone may have disabled it on purpose, for example when a person left. Ask first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Tell me your password, or the code on your phone, and I'll test it.\" Never ask for either. Attackers pose as IT staff to get these codes.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Identity first:</b> confirm who is calling, the way your employer prescribes, before you unlock or reset anything. Attackers call help desks to get exactly this.</li>\n            <li><b>Four reasons a sign-in fails:</b> the account is locked, disabled or expired, or the password has expired. Each one has its own fix, so find out which it is before you change anything.</li>\n            <li><b>A safe reset:</b> a temporary password that the user must change at the next sign-in, given privately, and a note in the ticket.</li>\n            <li><b>Groups give access:</b> security groups carry permissions; distribution groups only deliver email. A new membership works after the user signs in again.</li>\n          </ul>\n        </div>\n        <p>The basics, with a 60-second answer on an account that locks again and again, are in the part \"Help desk and IT jobs: accounts, policies and PCs\" of <a href=\"guide.html#sup-osbasics\">Operating system basics</a>. This section adds what an IT technician interview asks next.</p>\n        <h3>Someone cannot sign in <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>The account is</th><th>What happened</th><th>Find it</th><th>What to do</th></tr>\n          <tr><td>Locked out</td><td>Too many wrong passwords. It stays locked for the time the lockout policy sets, or until someone unlocks it</td><td><code>Search-ADAccount -LockedOut</code></td><td><code>Unlock-ADAccount NAME</code>. If it locks again, find the device that still sends the old password</td></tr>\n          <tr><td>Disabled</td><td>Someone turned it off, often when a person leaves, or as a security step</td><td><code>Search-ADAccount -AccountDisabled</code></td><td>Find out who disabled it and why before you turn it back on. It may be on purpose</td></tr>\n          <tr><td>Expired</td><td>The account had an end date, as accounts of temporary staff often do</td><td><code>Search-ADAccount -AccountExpired</code></td><td>Extend it only with the approval that your process asks for</td></tr>\n          <tr><td>Password expired</td><td>The password is older than the domain allows</td><td><code>Search-ADAccount -PasswordExpired</code></td><td>The user sets a new one at the sign-in screen, or you reset it</td></tr>\n        </table></div>\n        <p>The same facts are on the account's tabs in <b>Active Directory Users and Computers</b> (<a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). The lockout policy sets how many wrong tries lock an account and for how long; a threshold of 0 means that accounts never lock (<a href=\"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-threshold\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). To reset a password in PowerShell, <code>Set-ADAccountPassword NAME -Reset -NewPassword (Read-Host -AsSecureString)</code> sets a new one without the old one, and <code>Set-ADUser NAME -ChangePasswordAtLogon $true</code> makes the user choose their own at the next sign-in (<a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-adaccountpassword\" target=\"_blank\" rel=\"noopener\">Microsoft</a>, <a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-aduser\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Where Entra Connect copies the accounts to Microsoft 365, passwords sync to the cloud by a process of their own, apart from the 30-minute cycle for other changes, so a new password may not work in Outlook or Teams at the same moment (<a href=\"https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A user calls and says they cannot sign in. What do you do?</b></p>\n          <p>First I confirm who is calling, the way our procedure says, because attackers call help desks to get passwords reset. Then I ask what they see: the exact message, on which computer or app, and whether anything changed, such as a new password this morning. In Active Directory I check whether the account is locked, disabled or expired, or the password has expired, because each one has a different fix. If it is locked, I unlock it and ask whether it keeps happening, because a phone or a saved password with the old one will lock it again. If they need a reset, I set a temporary password, give it to them privately, and make them change it at the next sign-in. A disabled or expired account I don't just turn back on; I find out why first. Then I write what I found and did in the ticket.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Locked out</b>: blocked after too many wrong passwords, for a set time or until unlocked. <b>Disabled</b>: turned off by an administrator. <b>Expired</b>: past an end date set on the account. <b>Temporary password</b>: a reset password that the user must change at the next sign-in. <b>Active Directory Users and Computers</b>: the Windows tool for the accounts, groups and computers of a domain.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <ul>\n            <li>\"I turn the disabled account back on so they can work.\" It may have been disabled on purpose, for example when someone left. Ask first.</li>\n            <li>\"Tell me your password, or the code on your phone, and I'll test it.\" Never ask for either. Attackers pose as IT staff to get these codes, and they call help desks to have passwords and MFA reset (<a href=\"https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a\" target=\"_blank\" rel=\"noopener\">CISA</a>).</li>\n          </ul>\n        </div>\n        <h3>Groups: who may open what <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Security groups</b> give permissions to shared folders, printers and applications. <b>Distribution groups</b> are email lists only, and carry no permissions. <b>Scopes</b> (domain local, global and universal) set where a group can be used and who can be in it (<a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>Give permissions to groups rather than to single people, so that a new hire needs only the right groups, and a person who leaves loses everything at once.</li>\n          <li><b>\"I was added to the group, and I still can't open the folder.\"</b> A change in group membership does not reach a session that is already open (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/group-membership-changes-not-updating-over-some-vpn-connections\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). The user signs out and back in; then <code>whoami /groups</code> on that computer lists the groups the new session has.</li>\n        </ul>\n        <h3>Group Policy: why a setting did not arrive <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Order:</b> the local policy first, then the policies linked to the site, the domain and the OUs, a parent OU before its child. A later one can override an earlier one, so the OU closest to the user or computer usually wins. <b>Enforced</b> on a link stops later policies from overriding it, and <b>Block Inheritance</b> on an OU keeps out the policies from above, except enforced ones (<a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Timing:</b> computers refresh policy in the background every 90 minutes, plus a random delay of up to 30 minutes (same source). <code>gpupdate /force</code> applies it now. Some settings, such as software installation and folder redirection, apply only at sign-in or at a restart, which is why gpupdate may ask for one (<a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpupdate\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Proof:</b> <code>gpresult /r</code> lists the policies applied to the computer and the user, and <code>gpresult /h report.html</code> writes the full report (<a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Shared computers:</b> loopback processing applies the user settings that belong to the computer, whoever signs in, which suits kiosks and reception desks (<a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n        </ul>\n        <h3>Under the domain sign-in: DNS, domain controllers and Kerberos <span class=\"tier tier-less\">Less important</span></h3>\n        <p><b>Key terms.</b> <b>Domain controller (DC)</b>: a server that runs Active Directory. Every DC in a domain holds a complete copy of that domain's directory and takes part in replication, so a change made on one reaches the others. <b>Global catalog</b>: lets users and admins find directory information whichever domain holds it. <b>Schema</b>: the rules for which kinds of objects and attributes the directory may hold (<a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). <b>Kerberos ticket</b>: proof of identity that a DC issues, so that a server never needs to see your password.</p>\n        <ul>\n          <li><b>Finding a DC is a DNS lookup.</b> When a computer signs in to the domain, it asks DNS for SRV records such as <code>_ldap._tcp.</code> followed by the domain name, and the DCs register those records (<a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). So check first which DNS servers the computer uses, with <code>ipconfig /all</code>: they must be servers that hold the domain's records, or the computer finds no DC however good the network is. On the DC side, Microsoft's checklist runs <code>dcdiag /v</code> to test the DC, <code>ipconfig /registerdns</code> to register its host record in DNS again, a restart of the Netlogon service to register its domain controller (SRV) records again, and <code>nltest /dbflag:0x2000ffff</code> to turn on the Netlogon debug log (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/troubleshoot-domain-controller-location-issues\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Kerberos, in order.</b> At sign-in the computer gets a ticket-granting ticket (TGT) from the Key Distribution Center (KDC), which runs on every DC. It keeps the TGT in a cache and reuses it until it expires. For each service it then uses, such as a file share, it shows the TGT and gets a service ticket for that one service, with no new password prompt. Both ends can check who the other is, which is called mutual authentication. The older NTLM made the server contact a DC for every client it signed in (<a href=\"https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Seeing the tickets.</b> <code>klist</code> lists the tickets of the current sign-in, and <code>klist tgt</code> shows the TGT, including TimeSkew, the time difference with the KDC. A large skew points to the clock, which by default may differ by at most 5 minutes (<a href=\"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj852172%28v=ws.11%29\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). <code>klist purge</code> deletes all the tickets of the session; Microsoft warns that this can stop access to resources until the user signs out and back in (<a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/klist\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n        </ul>\n        <p class=\"small muted\">Sources: <a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount\" target=\"_blank\" rel=\"noopener\">Search-ADAccount</a>, <a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-adaccountpassword\" target=\"_blank\" rel=\"noopener\">Set-ADAccountPassword</a>, <a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-aduser\" target=\"_blank\" rel=\"noopener\">Set-ADUser</a>, <a href=\"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-threshold\" target=\"_blank\" rel=\"noopener\">Account lockout threshold</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups\" target=\"_blank\" rel=\"noopener\">Active Directory security groups</a>, <a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/group-membership-changes-not-updating-over-some-vpn-connections\" target=\"_blank\" rel=\"noopener\">Group membership changes</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing\" target=\"_blank\" rel=\"noopener\">Group Policy processing</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpupdate\" target=\"_blank\" rel=\"noopener\">gpupdate</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult\" target=\"_blank\" rel=\"noopener\">gpresult</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler\" target=\"_blank\" rel=\"noopener\">Entra Connect Sync scheduler</a>, <a href=\"https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a\" target=\"_blank\" rel=\"noopener\">CISA AA23-320A</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview\" target=\"_blank\" rel=\"noopener\">AD DS overview</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator\" target=\"_blank\" rel=\"noopener\">Locating domain controllers</a>, <a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/troubleshoot-domain-controller-location-issues\" target=\"_blank\" rel=\"noopener\">Troubleshoot domain controller location</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview\" target=\"_blank\" rel=\"noopener\">Kerberos overview</a>, <a href=\"https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj852172%28v=ws.11%29\" target=\"_blank\" rel=\"noopener\">Kerberos clock tolerance</a>, <a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/klist\" target=\"_blank\" rel=\"noopener\">klist</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>One account is locked, another is disabled. Why do you treat them differently?</summary><p class=\"ans\">A lockout happens by itself after wrong passwords, so you unlock it once you know who is calling. Someone disabled the other one, maybe on purpose, so find out why before you turn it back on.</p></details>\n        <details><summary>A user was added to a group and still cannot open the share. Why?</summary><p class=\"ans\">An open session keeps the groups it had at sign-in. The user signs out and back in, and <code>whoami /groups</code> then shows the new group.</p></details>\n        <details><summary>A new policy reached every computer but one. What do you run on it?</summary><p class=\"ans\"><code>gpupdate /force</code>, then <code>gpresult /r</code> to see which policies applied. Then check that the computer is in the right OU.</p></details>\n        <details><summary>A computer can browse the web but can't sign in to the domain. What do you check first?</summary><p class=\"ans\">Which DNS servers it uses. It finds domain controllers through SRV records in the domain's DNS, so a DNS server without those records leaves it unable to find one. Then the clock, because Kerberos by default allows a difference of at most 5 minutes.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=itsupport&amp;count=all&amp;start=1\">Quiz me on IT support <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-pc",
    "title": "Desktops, laptops, printers and devices",
    "roles": [
      "support"
    ],
    "topics": [
      "itsupport"
    ],
    "order": 43,
    "from": "dc-it-2026-12-23",
    "sub": "How to work a hardware ticket at a desk, blue screens and crashing apps, plus Windows 11, BitLocker, new PCs and slow Macs.",
    "when": "About 45 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 27,
    "check": [
      {
        "q": "A laptop shows the BitLocker recovery screen after a firmware update. What do you need, and where is it?",
        "a": "The 48-digit recovery password, kept in Entra ID or Active Directory. Confirm who the user is before you give it."
      },
      {
        "q": "One person cannot print; everyone else can. Where do you look first?",
        "a": "At that person's computer: its print queue, its driver, and which printer it is mapped to."
      },
      {
        "q": "An app crashes at launch, but works after a clean boot. What does that tell you, and what next?",
        "a": "Another program, service or startup app conflicts with it. Turn them back on half at a time until it crashes again, to find which one."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A user says their computer is not working. Walk me through what you do.",
        "p": "I start with questions: what exactly happens, what is on the screen, when it started, and what changed. Then I check the simple things first, such as power, cables, the monitor's input and a restart. After that I test one likely cause at a time, so that I know what fixed it. When it works, the user confirms it, and I write the cause and the fix in the ticket.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I ask what happens, what is on the screen, when it started and what changed.",
          "I check power, cables, the monitor's input and a restart before anything complex.",
          "I change only one thing at a time, so that I know what fixed it.",
          "I escalate a hardware fault under warranty, or a change I'm not allowed to make, with what I already checked.",
          "The user confirms the fix, and I write the cause and the fix in the ticket."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**The user gets a blue screen. What do you do?** I write down the stop code and ask what changed. I check the System log in Event Viewer, then roll back or update the driver that changed.",
          "**An application keeps crashing. What do you do?** I ask when it crashes and what changed. Then I look in Event Viewer, in the Application log, which names the program and often the part that failed.",
          "**The computer is slow. What do you check?** Task Manager shows what uses the CPU, the memory or the disk. Then I check startup apps, free disk space, pending updates and signs of malware.",
          "**It says \"No boot device\". What do you check?** Whether the firmware setup lists the drive, and whether the boot order is right. A USB stick left in can cause it.",
          "**What does Windows 11 need?** TPM 2.0, UEFI firmware that can do Secure Boot, and a supported processor."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Blaming Windows for every blue screen. Microsoft says about 70 percent of stop errors come from other companies' drivers, and about 5 percent from its own code. Look at what changed first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Reading out a BitLocker recovery password to whoever asks. It unlocks all the data on that drive. Confirm who is asking first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Changing several things at once to save time. If the computer works again, you don't know which change fixed it, and you can't write the cause in the ticket.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Method:</b> ask what happens and what changed, check the simple things first (power, cables, the screen's input, a restart), change one thing at a time, and write down the cause and the fix.</li>\n            <li><b>Blue screens and crashes:</b> note the stop code and what changed; most stop errors come from drivers. Dump files and Event Viewer show the cause; a clean boot finds a program that conflicts with an app.</li>\n            <li><b>BitLocker recovery:</b> usually after a firmware update, a hardware change or a changed boot order. The 48-digit recovery password is kept in Entra ID or Active Directory. Confirm who is asking before you read it out.</li>\n            <li><b>Windows:</b> Windows 10 support ended on October 14, 2025. Windows 11 needs TPM 2.0, UEFI firmware that can do Secure Boot, and a supported processor.</li>\n            <li><b>New PCs:</b> Microsoft retired MDT; Windows Autopilot with Intune, or Configuration Manager, sets them up now.</li>\n          </ul>\n        </div>\n        <h3>A computer will not start, or is slow <span class=\"tier tier-more\">More important</span></h3>\n        <p>CompTIA A+ prints a six-step method: identify the problem, form a theory of the likely cause (question the obvious), test it, plan and carry out the fix, verify the whole system and prevent a repeat, and document what you found, did and learned. The exam does not test the steps, but CompTIA keeps them in the objectives for people who apply for their first IT job (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">A+ 220-1201 objectives</a>). The longer version for servers is in <a href=\"guide.html#dct-diag\">Fault diagnosis</a>.</p>\n        <div class=\"tw\"><table>\n          <tr><th>The user says</th><th>Check first</th></tr>\n          <tr><td>\"It won't turn on\"</td><td>The outlet, the power strip and the cable, and the switch on the power supply. On a laptop, the charger and its light, and the battery</td></tr>\n          <tr><td>\"It turns on, but the screen stays black\"</td><td>Is the monitor on, set to the right input, with its cable seated? Listen for a beep pattern, and look it up in the maker's manual</td></tr>\n          <tr><td>\"No boot device\" or \"No operating system found\"</td><td>Is the drive listed in the BIOS or UEFI setup, and is the boot order right? A USB stick left in can cause it</td></tr>\n          <tr><td>\"It's slow\"</td><td>Task Manager: which process uses the CPU, the memory or the disk. Then the startup apps, free disk space, pending updates, and signs of malware such as pop-ups</td></tr>\n          <tr><td>\"The date is wrong every morning\"</td><td>The CMOS battery on the system board, if the clock resets each time the power is cut</td></tr>\n          <tr><td>A blue screen</td><td>Write down the stop code, then look at what changed: a new driver, an update, a new device</td></tr>\n        </table></div>\n        <p class=\"small\">These symptoms are on CompTIA's lists for A+ 220-1201, objectives 5.1 to 5.3, and 220-1202, objective 3.1 (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">220-1201</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">220-1202</a>).</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A user says their computer is not working. Walk me through what you do.</b></p>\n          <p>I start with questions: what exactly happens, what is on the screen, when it started, and what changed, such as an update, a move or a new device. If I can, I see it myself, at the desk or in a remote session. I check the simple things first: power, cables, the monitor's input, and a restart. Then I test one likely cause at a time, and I change only one thing at a time, so that I know what fixed it. If it is a hardware fault under warranty, or something I'm not allowed to change, I escalate it with what I already checked. When it works, I have the user confirm it, and I write the cause and the fix in the ticket, so that the next person can find it.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>POST</b>: the checks a computer runs when it starts, before Windows loads. <b>BIOS or UEFI setup</b>: the firmware screen where the drives and the boot order are set. <b>Task Manager</b>: the Windows tool that shows what uses the CPU, the memory and the disk. <b>Remote session</b>: seeing and using the user's screen over the network, with their permission. <b>Warranty</b>: the maker's promise to repair or replace a part for a set time.</p>\n        <h3>Blue screens and apps that crash <span class=\"tier tier-more\">More important</span></h3>\n        <p>Four reported questions in IT support and vendor support interviews ask about this, with follow-ups on Event Viewer, dump files and software conflicts. Microsoft says that about 70 percent of stop errors come from drivers written by other companies, about 10 percent from hardware, and about 5 percent from Microsoft's own code (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</p>\n        <ul>\n          <li><b>A blue screen (a stop error):</b> write down the stop code, then ask what changed: a new driver, an update, a new device. Look in Event Viewer, in the System log, for errors just before the crash. Remove new hardware, roll back or update the driver that changed, and install the Windows and firmware updates. Microsoft also asks for 10 to 15 percent free space on the system drive, and for the maker's hardware and memory tests. If Windows does not stay up long enough, start it in Safe Mode, which loads only the basic drivers (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Dump files:</b> when Windows stops, it can save what was in memory to a file. A small memory dump, 256 KB, goes to <code>%SystemRoot%\\Minidump</code>; a kernel or complete dump goes to <code>%SystemRoot%\\MEMORY.DMP</code>. In WinDbg, the debugger, <code>!analyze -v</code> names the driver that most likely caused it. At a help desk you usually collect the dump and the stop code and send them on with the ticket. Driver Verifier, built into Windows, puts drivers under extra checks so that a faulty one shows itself (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>An app that crashes:</b> ask what changed (an update of the app or of Windows, a new add-in, new security software), and look in Event Viewer, in the Application log, at the time of the crash. Try it under another user account: if it works there, the user's profile or settings are the problem, not the computer.</li>\n          <li><b>Software conflicts:</b> another program that hooks into the app, a startup program or a service can make it crash at launch. A clean boot finds them: in <code>msconfig</code>, on the Services tab, select Hide all Microsoft services, then Disable all; in Task Manager, turn off the startup apps; restart. If the app now works, turn half of them back on at a time until it breaks again (<a href=\"https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Damaged Windows files:</b> from a command prompt run as administrator, run <code>DISM.exe /Online /Cleanup-image /Restorehealth</code>, then <code>sfc /scannow</code>. SFC writes what it found to <code>%windir%\\Logs\\CBS\\CBS.log</code> (<a href=\"https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>The registry:</b> the database where Windows and programs keep their settings, under five root keys: HKEY_LOCAL_MACHINE (HKLM) for the computer, HKEY_CURRENT_USER (HKCU) for the signed-in user, HKEY_USERS, HKEY_CLASSES_ROOT and HKEY_CURRENT_CONFIG. Most of its files, the hives, are in <code>%SystemRoot%\\System32\\Config</code>. Microsoft warns that a wrong change can cause serious problems, so export the key in Registry Editor before you change it, to be able to put it back. <code>reg.exe</code> does the same work from a command prompt or a script, and a <code>.reg</code> file imports keys with a double-click (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>A dump for the app's developer:</b> Windows Error Reporting can keep a dump of each crashed app, but this is off by default. An administrator creates the registry key <code>HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting\\LocalDumps</code>; the dumps then go to <code>%LOCALAPPDATA%\\CrashDumps</code>, and the newest 10 are kept unless <code>DumpCount</code> says otherwise. A key under it with the program's name, such as <code>app.exe</code>, limits it to that app (<a href=\"https://learn.microsoft.com/en-us/windows/win32/wer/collecting-user-mode-dumps\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A customer's application keeps crashing. How do you debug it?</b></p>\n          <p>First I find out when it crashes: at launch, after a certain action, or at random, and since when. Then I ask what changed, such as an update of the app or of Windows, a new add-in, or new security software. I look in Event Viewer, in the Application log, at the time of the crash, because it names the program and often the part that failed. Next I narrow it down. Does it crash for another user on the same computer? Then it's the profile or the settings. Does it still crash after a clean boot? If not, another program conflicts with it, and I turn the others back on half at a time to find it. If Windows files may be damaged, I run DISM and then SFC. If it still crashes, I collect a crash dump and send it to the developer, with the steps to repeat it, the versions, and what I already ruled out.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Stop code</b>: the name or number on a blue screen that says what kind of failure stopped Windows. <b>Dump file</b>: a copy of what was in memory at the crash, for a debugger. <b>WinDbg</b>: Microsoft's debugger, which reads dump files. <b>Safe Mode</b>: Windows started with only the basic drivers and services. <b>Clean boot</b>: Windows started without other companies' services and startup apps, to find a conflict. <b>SFC and DISM</b>: tools that check Windows system files and repair them from a good copy.</p>\n        <h3>Printers and other devices <span class=\"tier tier-less\">Less important</span></h3>\n        <p>A+ 220-1201 objective 5.6 lists the printer faults: paper jams, faded prints, lines or specks on the page, garbled print, a frozen queue or many jobs waiting, and connection problems (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">A+ 220-1201 objectives</a>).</p>\n        <ul>\n          <li><b>One user or everyone?</b> If only one person cannot print, look at that computer: its queue, its driver, and which printer it is mapped to. If nobody can, look at the printer and the print server.</li>\n          <li><b>A stuck queue:</b> clear it and restart the print spooler, as in <a href=\"guide.html#sup-osbasics\">Operating system basics</a>.</li>\n          <li><b>A network printer:</b> print its configuration page, and compare its address with the one that the queue uses.</li>\n          <li><b>A USB printer that will not connect:</b> is it on, with the cable seated at both ends? Try another USB port on the computer itself, not a hub, and another cable. Then see whether Device Manager lists it. If Windows sees it but nothing prints, install the maker's driver and look at the queue and the spooler.</li>\n          <li><b>Card readers, cash drawers and barcode readers</b>, which the Loudoun County IT Technician posting names (<a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>): check the cable or the pairing, whether Device Manager shows the device, and the maker's setup guide.</li>\n        </ul>\n        <h3>BitLocker recovery <span class=\"tier tier-less\">Less important</span></h3>\n        <p>BitLocker encrypts the drive, and the computer asks for the recovery password when something about the way it starts has changed: for example too many wrong PINs, a BIOS or UEFI firmware update, a cleared TPM, a new system board, a changed boot order, or docking and undocking some laptops. Suspend BitLocker before a planned firmware update. The <b>recovery password</b> is a 48-digit number, usually kept in Entra ID or Active Directory, where the help desk can look it up, for example in the Intune admin center; users may also find their own (<a href=\"https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Confirm who is asking before you read one out: it unlocks all the data on that drive.</p>\n        <h3>Windows 11, and setting up new PCs <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Why UEFI replaced BIOS:</b> the old BIOS starts from MBR disks, which hold only four partition entries. UEFI starts from GPT disks, on which Windows allows up to 128 partitions, and 64-bit Windows starts from a GPT disk only on UEFI (<a href=\"https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). UEFI also brings Secure Boot: when the PC starts, the firmware checks the signature of each piece of boot software, including the operating system, so a tampered boot loader does not run (<a href=\"https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Windows 11 needs UEFI firmware that is Secure Boot capable.</li>\n          <li><b>Secure Boot certificates, 2026:</b> the Microsoft certificates from 2011 that Secure Boot trusts expired during 2026: two in June, and the one that signs the Windows boot loader on October 19. Certificates from 2023 replace them. Microsoft says most Windows PCs get the new ones automatically, and some also need a firmware update from the PC maker. A PC that never gets them still starts and runs, but it gets no new security fixes for the start-up process (<a href=\"https://support.microsoft.com/en-us/servicing/os/secure-boot/2025/06/windows-secure-boot-certificate-expiration-and-ca-updates\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Windows 10</b> reached the end of support on October 14, 2025, and version 22H2 was its last (<a href=\"https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-and-education\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Organizations can pay for Extended Security Updates on PCs that run 22H2, a year at a time, for up to three years after that date (<a href=\"https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Windows 11</b> needs a compatible 64-bit processor of 1 GHz or more with 2 or more cores, 4 GB of memory, 64 GB of storage, UEFI firmware that is Secure Boot capable, TPM 2.0, a DirectX 12 graphics card with a WDDM 2.0 driver, and a 720p display of 9 inches or more (<a href=\"https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>New PCs:</b> Microsoft retired the Microsoft Deployment Toolkit (MDT), and points to Windows Autopilot and Configuration Manager instead (<a href=\"https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/mdt/mdt-retirement\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). With Autopilot, a new PC enrolls in Intune by itself, and Intune then manages it (<a href=\"https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>A+ 220-1202 objective 4.1 lists a setup checklist for new users and an off-boarding checklist for people who leave, among the documents an IT team keeps (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">A+ 220-1202 objectives</a>).</li>\n          <li><b>One image for many PCs:</b> Sysprep with <code>/generalize</code> removes what ties a Windows installation to one computer, such as its security identifier (SID) and installed drivers. A common run is <code>sysprep.exe /generalize /shutdown /oobe</code>, and the next start goes to the first-run setup screens. One image can be generalized up to 1001 times. Installing or updating Microsoft Store apps before you generalize makes Sysprep fail, and its logs are in <code>%WINDIR%\\System32\\Sysprep\\Panther</code>. DISM then captures the image (<a href=\"https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n        </ul>\n        <h3>A Mac that is slow <span class=\"tier tier-less\">Less important</span></h3>\n        <p>A reported support engineer interview asks for the common causes of a slow Mac and how to fix them. Work through them in this order.</p>\n        <ul>\n          <li><b>Activity Monitor first.</b> The CPU tab shows what keeps the processor busy. The Memory tab has a Memory Pressure graph: green means the Mac uses its memory well, yellow that it might eventually need more, red that it needs more (<a href=\"https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac\" target=\"_blank\" rel=\"noopener\">Apple</a>). Swap Used is how much it moves out to the startup disk. The Energy tab shows each app's Energy Impact, a relative measure in which lower is better; that matters on a laptop's battery (<a href=\"https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac\" target=\"_blank\" rel=\"noopener\">Apple</a>, <a href=\"https://support.apple.com/guide/activity-monitor/view-energy-consumption-actmntr43697/mac\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n          <li><b>A nearly full startup disk.</b> On macOS Ventura 13 or later, Apple menu, System Settings, General, Storage shows what takes the space and offers ways to free it (<a href=\"https://support.apple.com/en-us/102624\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n          <li><b>Apps that start at login or run in the background.</b> System Settings, General, Login Items &amp; Extensions lists both. Remove the login items the user doesn't need, and turn off background running for apps that don't need it (<a href=\"https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/mac\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n          <li><b>Right after an update or a move to a new Mac.</b> Spotlight, the Mac's search, indexes the disk after a software update or upgrade, and Apple says indexing can take hours or even days. A Mac that feels slow the day after an update may simply be indexing (<a href=\"https://support.apple.com/en-us/102321\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n          <li><b>kernel_task at the top of the CPU list.</b> It is not the cause. Apple says it makes the CPU less available to processes that use it heavily, to manage the CPU's temperature. Look for what makes the Mac hot, such as an app that uses a lot of CPU (<a href=\"https://support.apple.com/en-us/102172\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n          <li><b>Safe Mode, then Apple Diagnostics.</b> Safe Mode keeps some software from loading at startup and checks the startup disk, so a Mac that is fast in Safe Mode points to software. On Apple silicon, hold the power button until the startup options appear, then hold Shift and click Continue in Safe Mode; on an Intel Mac, hold Shift as it starts (<a href=\"https://support.apple.com/en-us/116946\" target=\"_blank\" rel=\"noopener\">Apple</a>). If you suspect hardware, Apple Diagnostics helps find which part might be at fault: on Apple silicon, from the startup options, hold Command-D; on Intel, hold D as it starts (<a href=\"https://support.apple.com/en-us/102550\" target=\"_blank\" rel=\"noopener\">Apple</a>).</li>\n        </ul>\n        <p class=\"small muted\">Sources: <a href=\"https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1201 objectives</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>, <a href=\"https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview\" target=\"_blank\" rel=\"noopener\">BitLocker recovery</a>, <a href=\"https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-and-education\" target=\"_blank\" rel=\"noopener\">Windows 10 lifecycle</a>, <a href=\"https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements\" target=\"_blank\" rel=\"noopener\">Windows 11 requirements</a>, <a href=\"https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/mdt/mdt-retirement\" target=\"_blank\" rel=\"noopener\">MDT retirement</a>, <a href=\"https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune\" target=\"_blank\" rel=\"noopener\">What is Intune</a>, <a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>, <a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting\" target=\"_blank\" rel=\"noopener\">Troubleshoot stop errors</a>, <a href=\"https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows\" target=\"_blank\" rel=\"noopener\">Clean boot</a>, <a href=\"https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files\" target=\"_blank\" rel=\"noopener\">System File Checker</a>, <a href=\"https://learn.microsoft.com/en-us/windows/win32/wer/collecting-user-mode-dumps\" target=\"_blank\" rel=\"noopener\">Collecting app crash dumps</a>, <a href=\"https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq\" target=\"_blank\" rel=\"noopener\">Windows and GPT FAQ</a>, <a href=\"https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot\" target=\"_blank\" rel=\"noopener\">Secure Boot</a>, <a href=\"https://support.microsoft.com/en-us/servicing/os/secure-boot/2025/06/windows-secure-boot-certificate-expiration-and-ca-updates\" target=\"_blank\" rel=\"noopener\">Secure Boot certificate expiration</a>, <a href=\"https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates\" target=\"_blank\" rel=\"noopener\">Windows 10 Extended Security Updates</a>, <a href=\"https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users\" target=\"_blank\" rel=\"noopener\">Windows registry</a>, <a href=\"https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation\" target=\"_blank\" rel=\"noopener\">Sysprep generalize</a>, Apple on <a href=\"https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac\" target=\"_blank\" rel=\"noopener\">memory use</a>, <a href=\"https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac\" target=\"_blank\" rel=\"noopener\">memory pressure</a>, <a href=\"https://support.apple.com/guide/activity-monitor/view-energy-consumption-actmntr43697/mac\" target=\"_blank\" rel=\"noopener\">energy use</a>, <a href=\"https://support.apple.com/en-us/102624\" target=\"_blank\" rel=\"noopener\">storage</a>, <a href=\"https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/mac\" target=\"_blank\" rel=\"noopener\">login items</a>, <a href=\"https://support.apple.com/en-us/102321\" target=\"_blank\" rel=\"noopener\">Spotlight indexing</a>, <a href=\"https://support.apple.com/en-us/102172\" target=\"_blank\" rel=\"noopener\">kernel_task</a>, <a href=\"https://support.apple.com/en-us/116946\" target=\"_blank\" rel=\"noopener\">Safe Mode</a> and <a href=\"https://support.apple.com/en-us/102550\" target=\"_blank\" rel=\"noopener\">Apple Diagnostics</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>A desktop's clock goes back to a default date every time it loses power. What do you replace?</summary><p class=\"ans\">The CMOS battery on the system board.</p></details>\n        <details><summary>A laptop shows the BitLocker recovery screen after a firmware update. What do you need, and where is it?</summary><p class=\"ans\">The 48-digit recovery password, kept in Entra ID or Active Directory. Confirm who the user is before you give it.</p></details>\n        <details><summary>One person cannot print; everyone else can. Where do you look first?</summary><p class=\"ans\">At that person's computer: its print queue, its driver, and which printer it is mapped to.</p></details>\n        <details><summary>An app crashes at launch, but works after a clean boot. What does that tell you, and what next?</summary><p class=\"ans\">Another program, service or startup app conflicts with it. Turn them back on half at a time until it crashes again, to find which one.</p></details>\n        <details><summary>Where does a small memory dump go after a blue screen, and what reads it?</summary><p class=\"ans\">To %SystemRoot%\\Minidump. WinDbg reads it, and <code>!analyze -v</code> names the likely driver.</p></details>\n        <details><summary>A Mac is slow, and kernel_task uses most of the CPU. Is kernel_task the problem?</summary><p class=\"ans\">No. It holds the CPU back from busy processes to manage the temperature. Find what makes the Mac hot, such as an app that uses a lot of CPU, in Activity Monitor.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=itsupport&amp;count=all&amp;start=1\">Quiz me on IT support <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-m365",
    "title": "Microsoft 365, Entra ID and Intune",
    "roles": [
      "support"
    ],
    "topics": [
      "itsupport"
    ],
    "order": 44,
    "from": "dc-it-2026-12-23",
    "sub": "Outlook and Exchange Online, accounts in the cloud, MFA prompts and phishing, managed devices, and Teams and Power Platform for customer success roles.",
    "when": "About 40 minutes",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 24,
    "check": [
      {
        "q": "How often does Entra Connect Sync run by default, and how do you start it now?",
        "a": "Every 30 minutes. `Start-ADSyncSyncCycle -PolicyType Delta` on the sync server starts a sync of the changes."
      },
      {
        "q": "MDM or MAM for a personal phone with work email?",
        "a": "MAM: it manages only the work apps and their data, and leaves the rest of the phone alone."
      },
      {
        "q": "A user emptied Deleted Items yesterday and wants a message back. Can they do it themselves?",
        "a": "Usually yes: the message is in Recoverable Items for 14 days by default, and Recover Deleted Items in Outlook or Outlook on the web brings it back."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A user's phone keeps asking them to approve sign-ins they never started. What do you do?",
        "p": "Someone has their password and is trying to get past MFA, the second proof at sign-in, so I treat it as a security incident. I tell the user to deny every prompt and report it, and I ask whether they approved any. Then the password is reset and the open sessions are revoked, because apps already signed in keep working. Last, the sign-in logs show where the attempts came from and whether any succeeded.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Prompts the user did not start mean that someone else has the password.",
          "The user denies every prompt, reports it, and tells me whether they approved any.",
          "I raise it as a security incident, the way the team's procedure says.",
          "The password is reset and the sessions are revoked, because a new password stops only new sign-ins.",
          "I check the sign-in logs for where the attempts came from and whether any succeeded."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How does number matching help?** The user must type the number shown on the sign-in screen. Someone who did not start the sign-in does not have that number.",
          "**What are the signs of a phishing message?** A sender address that is slightly wrong, false urgency, a request for account details, a link that does not match its text, or an unexpected attachment.",
          "**A new employee cannot open Teams. What do you check?** Whether the account has synced to the cloud, whether a license is assigned, and whether MFA registration or a Conditional Access rule blocks the sign-in.",
          "**What does Autodiscover do?** It tells Outlook where the mailbox is and how to connect. It also gives the address for free/busy times, so I check it when those fail.",
          "**What is Conditional Access?** It is a set of rules that allow or block a sign-in by user, device and place. It can block a device that breaks the Intune rules."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I reset the password, so the attacker is out.\" Apps that are already signed in hold tokens, and a refresh token gets new ones without a password. Revoke the sessions too.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Replacing a user's MFA method because they say they have a new phone. Attackers call help desks for exactly this. Confirm who is calling first, as with a password reset.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>Entra ID</b> is Microsoft's cloud directory, called Azure Active Directory until July 2023. Microsoft 365 accounts live there.</li>\n            <li><b>Sync:</b> Entra Connect copies changes from Active Directory every 30 minutes by default, and passwords by a process of their own. <code>Start-ADSyncSyncCycle -PolicyType Delta</code> starts a sync now.</li>\n            <li><b>Self-service reset:</b> with password writeback, a reset in the cloud goes back to Active Directory at once, and must meet its password rules.</li>\n            <li><b>Intune:</b> MDM manages a whole device, MAM only the work apps on it. A device that breaks the rules can be kept away from work data.</li>\n          </ul>\n        </div>\n        <p>No candidate report found for county IT jobs asks about Entra ID, Intune or MFA. A 2026 question list for IT support jobs from an interview-prep company does: approval prompts the user did not start, mail deleted from Deleted Items, and enrolling a device in Intune. Exchange support interviews add Autodiscover and free/busy. A Loudoun County IT technician posting names Microsoft 365 tools, SharePoint and Teams (<a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>), and A+ 220-1202 objective 1.11 lists identity synchronization and license assignment for cloud tools (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">A+ 220-1202 objectives</a>). So know the words and the common tickets.</p>\n        <h3>Outlook and Exchange Online: deleted mail, cached mode, Autodiscover and free/busy <span class=\"tier tier-more\">More important</span></h3>\n        <p>Three reported questions, from IT support and Exchange support interviews, ask about these.</p>\n        <ul>\n          <li><b>Mail deleted from Deleted Items:</b> deleting it from Deleted Items, or pressing Shift+Delete anywhere, moves it to the Recoverable Items folder, which the user does not see in the folder list. The user gets it back with Recover Deleted Items in Outlook or in Outlook on the web. Exchange Online keeps it there for 14 days by default, and an admin can raise that to 30. Once the user purges it from there, only an admin can find it, with an eDiscovery search, and only if single item recovery or a hold is on (<a href=\"https://learn.microsoft.com/en-us/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Exchange Online turns single item recovery on for each new mailbox, so an admin can usually still recover a purged message until the retention period ends (<a href=\"https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/enable-or-disable-single-item-recovery\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Cached or online mode:</b> in Cached Exchange Mode, Outlook keeps a copy of the mailbox on the computer, so the user can keep working when the network is slow or down; by default it keeps 12 months of mail offline. Without it, in online mode, Outlook works only with the copy on the server. It is set under File, Account Settings, Account Settings, Change, Use Cached Exchange Mode, and Outlook must restart. The new Outlook for Windows does not have it (<a href=\"https://support.microsoft.com/en-us/outlook/turn-on-cached-exchange-mode\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Autodiscover:</b> lets Outlook set itself up from only the email address and password. With Exchange Server, a domain-joined computer finds it through a record in Active Directory, a service connection point; from outside, Outlook uses DNS, usually a CNAME record such as <code>autodiscover.contoso.com</code>. For Exchange Online, that CNAME points to <code>autodiscover.outlook.com</code> (<a href=\"https://learn.microsoft.com/en-us/microsoft-365/networking/external-domain-name-system-records\" target=\"_blank\" rel=\"noopener\">Microsoft 365 DNS records</a>). It returns the mailbox's connection settings and the addresses for free/busy, the offline address book and Out of Office. Without the DNS record those features fail, and Outlook also asks Autodiscover again when, for example, a mailbox moves. The Microsoft Remote Connectivity Analyzer tests it (<a href=\"https://learn.microsoft.com/en-us/exchange/architecture/client-access/autodiscover\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Free/busy:</b> whether a person is free or busy at each time, as their calendar shows it, so that others can find a meeting time without seeing the details. Sharing it with another organization needs an organization relationship, set up by admins. A sharing policy decides what a user may share with people outside: free/busy time only; time, subject and location; or all of it (<a href=\"https://learn.microsoft.com/en-us/exchange/sharing/sharing\" target=\"_blank\" rel=\"noopener\">Microsoft</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/sharing/sharing-policies/sharing-policies\" target=\"_blank\" rel=\"noopener\">sharing policies</a>). If one user's free/busy fails, Autodiscover is a good first check, because it hands Outlook that address.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A user deleted an important email, and it is gone from Deleted Items too. What do you do?</b></p>\n          <p>First I ask what it was and when it was deleted: the sender, the subject, roughly the date. If it was within the last 14 days, the default in Exchange Online, the user can usually get it back themselves, because it sits in the Recoverable Items folder. I walk them through Recover Deleted Items in Outlook or Outlook on the web, find the message, and restore it. If it isn't there, it was purged or it is older than the retention period. Then it is an admin task. If it was purged but is still inside that period, single item recovery, on by default, lets an admin find it with an eDiscovery search. If it is older, only a hold helps. So I escalate with the details. I tell the user honestly whether it can come back, and how long it may take. And I note it in the ticket, in case the retention period should be longer for that team.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Recoverable Items</b>: a hidden folder of each mailbox that keeps deleted mail for a time. <b>Cached Exchange Mode</b>: Outlook keeps a copy of the mailbox on the computer. <b>Autodiscover</b>: the service that tells Outlook where the mailbox is and how to connect. <b>Free/busy</b>: the free or busy times in a calendar that others can see. <b>Hold</b>: a setting that keeps a mailbox's items from being purged, for legal or compliance reasons.</p>\n        <h3>Accounts in the cloud: Entra ID and the sync <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li>Microsoft renamed Azure Active Directory to Microsoft Entra ID on July 11, 2023 (<a href=\"https://learn.microsoft.com/en-us/entra/fundamentals/new-name\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>Where the accounts start in Active Directory, Microsoft Entra Connect Sync copies the changes to the cloud every 30 minutes by default, and passwords have a sync process of their own. On the sync server, <code>Get-ADSyncScheduler</code> shows the schedule, <code>Start-ADSyncSyncCycle -PolicyType Delta</code> syncs the latest changes now, and <code>-PolicyType Initial</code> runs a full sync (<a href=\"https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>So a new hire created in Active Directory this morning may not be in Teams until the next cycle, and still needs a Microsoft 365 license before the mailbox and the apps work.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A new employee has an account in Active Directory but cannot open Teams. What do you check?</b></p>\n          <p>First, whether the account has reached the cloud yet. Entra Connect syncs every 30 minutes by default, so I look the user up in the Microsoft 365 admin center, and if the account isn't there and I'm allowed to, I start a sync of the changes on the sync server. Then I check that a license is assigned, because without one there is no Teams and no mailbox. Then the sign-in itself: does MFA ask them to register a method, and does the error name a Conditional Access policy, for example because the device isn't enrolled? I fix what I'm allowed to fix, escalate the rest with what I found, and tell the user when to try again.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Entra ID</b>: Microsoft's cloud directory for Microsoft 365 accounts. <b>Entra Connect Sync</b>: the tool that copies accounts from Active Directory to Entra ID. <b>License</b>: what gives a user Outlook and the other apps, and Teams when the suite includes it. A suite sold without Teams needs a separate Teams license. <b>MFA</b>: a second proof at sign-in, such as an app on the phone. <b>Conditional Access</b>: rules that allow or block a sign-in by user, device and place.</p>\n        <h3>Self-service password reset and MFA <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>SSPR</b> (self-service password reset) lets users reset their own password in the cloud. With <b>password writeback</b>, through Entra Connect or Cloud Sync, the reset goes back to Active Directory in real time, and Active Directory's password policy applies to it. A reset by an administrator in the Microsoft Entra admin center is written back; one made in the Microsoft 365 admin center is not (<a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-writeback\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>MFA</b> (multifactor authentication) asks for a second proof, such as a code or an approval in an app on the phone. A user with a new phone needs the old method replaced. Treat that request like a password reset: attackers call help desks to have passwords and MFA reset, so confirm who is calling first (<a href=\"https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a\" target=\"_blank\" rel=\"noopener\">CISA</a>).</li>\n        </ul>\n        <h3>A sign-in prompt nobody asked for, and phishing <span class=\"tier tier-more\">More important</span></h3>\n        <p>Two reported questions from one 2026 IT support question list ask about this, and the help desk usually gets these calls first.</p>\n        <ul>\n          <li><b>Approval prompts the user did not start:</b> someone else has the password and is trying to sign in, often by sending prompt after prompt until one is approved. Tell the user to deny them and report them. With Report suspicious activity turned on, the report marks the user as high risk, and the sign-in log shows the attempt as MFA denied (<a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-mfasettings\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). Number matching is on for all Microsoft Authenticator push prompts: the user has to type the number shown on the sign-in screen, which someone who did not start the sign-in does not have (<a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Why a password reset is not enough:</b> a new password stops new sign-ins, but apps that are already signed in hold tokens. Access tokens last an hour by default, and a refresh token gets new ones without a password. So also revoke the sessions: Revoke sessions on the user's page in the Microsoft Entra admin center, or <code>Revoke-MgUserSignInSession</code>. In a hybrid setup, disable or reset the account in Active Directory as well; Microsoft says to reset the password twice there if the account may be compromised (<a href=\"https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Signs of phishing:</b> a sender address that imitates a known one by a few characters, a false sense of urgency, a request for account details, a link whose real address (hover over it) does not match its text, and an attachment nobody expected. Check through a channel you already know, not the contact details in the message, and report it the way the organization asks. If the user already typed a password into the page, treat it as a stolen sign-in (<a href=\"https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks\" target=\"_blank\" rel=\"noopener\">CISA</a>).</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A user's phone keeps asking them to approve sign-ins they never started. What do you do?</b></p>\n          <p>That means someone has their password and is trying to get past MFA, often by asking again and again until somebody taps approve. I tell the user to deny every prompt and report it, and I ask whether they approved any. Then I raise it as a security incident, the way the team's procedure says. The fix has two parts. A new password stops the attacker from signing in again, but a session that already got in keeps its tokens, so the sessions have to be revoked too, in the Entra admin center or with PowerShell. Then I look at the sign-in logs: where the attempts came from, and whether any succeeded. If one did, the security team checks what the attacker touched. Last, I talk with the user about how the password may have leaked, often through a phishing page, so that it doesn't happen again.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>MFA fatigue</b>: sending approval prompts again and again until the user approves one. <b>Number matching</b>: the user types a number from the sign-in screen into the app to approve. <b>Access token and refresh token</b>: what an app holds after sign-in; the refresh token gets new access tokens. <b>Revoke sessions</b>: make the existing tokens invalid, so every app has to sign in again. <b>Phishing</b>: a message that pretends to be someone trusted to steal a password or plant malware.</p>\n        <h3>Intune: managed devices and apps <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>MDM</b> (mobile device management) enrolls the whole device, by the user through the Company Portal app or automatically through Windows Autopilot. <b>MAM</b> (mobile app management) manages only the work apps and their data, which suits personal phones (<a href=\"https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>Intune uses Entra ID for Conditional Access: a device that does not meet the compliance rules can be kept from work data (same source).</li>\n          <li><b>Enrolling a device:</b> enrollment puts an MDM certificate on the device, and from then on Intune applies its policies: enrollment restrictions (how many devices, and which kinds), compliance policies and configuration policies. A user enrolls a personal device in the Company Portal app; a company Windows PC is usually enrolled by Windows Autopilot while it is set up (<a href=\"https://learn.microsoft.com/en-us/intune/device-enrollment/guide\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Configuration and compliance:</b> configuration policies set features and settings on the device. Compliance policies are rules the device must meet, such as a minimum OS version; a device that fails is marked noncompliant, and further actions can follow, such as an email to the user, a remote lock, or after some time marking it to be retired (<a href=\"https://learn.microsoft.com/en-us/intune/device-security/compliance/overview\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>With Conditional Access:</b> Intune reports each device's compliance to Entra ID. A Conditional Access policy set to Require device to be marked as compliant then blocks email and other work resources on a noncompliant device. Devices with no compliance policy count as compliant by default, so set Mark devices with no compliance policy assigned as to Not compliant when you rely on this. A device that has not reported within 30 days, the default validity period, counts as noncompliant (same source).</li>\n        </ul>\n        <h3>Skype and Teams Free <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Microsoft retired Skype on May 5, 2025, and moved its users to Microsoft Teams Free, the free version of Teams. That notice was about Skype itself, not Skype for Business (<a href=\"https://support.microsoft.com/en-us/skype/skype-is-retiring-in-may-2025-what-you-need-to-know\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</p>\n        <h3>Teams adoption and Power Platform, for customer success roles <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Two reported questions from customer success interviews at Microsoft: helping a customer roll out Teams, and Power Platform. Learn these for customer success or account manager jobs, and skip them for a help desk.</p>\n        <ul>\n          <li><b>A Teams rollout:</b> Microsoft's adoption guide has three phases. Start: a core team sets up its first teams and plans the adoption in Teams itself. Experiment: bring in champions and early adopters, find business scenarios that gain from Teams, gather feedback, and decide on governance and lifecycle rules. Scale: turn Teams on for everyone, at once or by region or business unit, with training. Each phase depends on technical readiness, such as installed clients and assigned licenses (<a href=\"https://learn.microsoft.com/en-us/microsoftteams/teams-adoption-get-started\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Power Platform</b> is Microsoft's low-code family, including Power Apps, Power Automate and Copilot Studio. An <b>environment</b> holds an organization's apps, flows, chatbots and data, and keeps apart, for example, test and production, or two departments. Every tenant has a default environment in which all licensed users can make apps, and Microsoft advises renaming it and securing it (<a href=\"https://learn.microsoft.com/en-us/power-platform/admin/environments-overview\" target=\"_blank\" rel=\"noopener\">Microsoft</a>). <b>Data policies</b>, for data loss prevention, decide which connectors apps and flows may use. An app or flow that breaks a new policy is suspended; full enforcement can take up to 24 hours, and usually takes under an hour (<a href=\"https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you help a customer get real use out of Teams, not just licenses?</b></p>\n          <p>I'd start with why they bought it: which business problem it should solve, and how they will know it worked. Then I'd follow the phases Microsoft describes. First a small core team uses Teams to plan the rollout itself, so they learn it. Then a pilot with champions and early adopters in two or three teams with a clear scenario, such as running a project or replacing a long email thread, and I collect their feedback. That is also when the customer decides the rules: who can create teams, guest access, and what happens to old teams. Then the wide rollout, by department if the organization is large, with short training and the champions as local help. Throughout, I'd check the usage reports with the customer and adjust, and I'd make sure the technical side is ready before each step: clients, licenses and the network.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Champion</b>: a user who learns a tool early and helps colleagues. <b>Governance</b>: the rules for who may create what, and how it is kept tidy. <b>Environment</b>: a container in Power Platform for apps, flows and data. <b>Connector</b>: the piece that links a Power Platform app or flow to a service. <b>Data policy</b>: an admin rule on which connectors may be used together.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://learn.microsoft.com/en-us/entra/fundamentals/new-name\" target=\"_blank\" rel=\"noopener\">The Microsoft Entra ID name</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler\" target=\"_blank\" rel=\"noopener\">Entra Connect Sync scheduler</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-writeback\" target=\"_blank\" rel=\"noopener\">Password writeback</a>, <a href=\"https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune\" target=\"_blank\" rel=\"noopener\">What is Intune</a>, <a href=\"https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a\" target=\"_blank\" rel=\"noopener\">CISA AA23-320A</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>, <a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder\" target=\"_blank\" rel=\"noopener\">Recoverable Items folder</a>, <a href=\"https://support.microsoft.com/en-us/outlook/turn-on-cached-exchange-mode\" target=\"_blank\" rel=\"noopener\">Cached Exchange Mode</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/architecture/client-access/autodiscover\" target=\"_blank\" rel=\"noopener\">Autodiscover</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/sharing/sharing\" target=\"_blank\" rel=\"noopener\">Sharing in Exchange Online</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/sharing/sharing-policies/sharing-policies\" target=\"_blank\" rel=\"noopener\">Sharing policies</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-mfasettings\" target=\"_blank\" rel=\"noopener\">Report suspicious activity</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match\" target=\"_blank\" rel=\"noopener\">Number matching</a>, <a href=\"https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access\" target=\"_blank\" rel=\"noopener\">Revoke user access</a>, <a href=\"https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks\" target=\"_blank\" rel=\"noopener\">CISA on phishing</a>, <a href=\"https://learn.microsoft.com/en-us/intune/device-enrollment/guide\" target=\"_blank\" rel=\"noopener\">Intune enrollment guide</a>, <a href=\"https://learn.microsoft.com/en-us/intune/device-security/compliance/overview\" target=\"_blank\" rel=\"noopener\">Intune compliance policies</a>, <a href=\"https://learn.microsoft.com/en-us/microsoftteams/teams-adoption-get-started\" target=\"_blank\" rel=\"noopener\">Teams adoption</a>, <a href=\"https://learn.microsoft.com/en-us/power-platform/admin/environments-overview\" target=\"_blank\" rel=\"noopener\">Power Platform environments</a>, <a href=\"https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention\" target=\"_blank\" rel=\"noopener\">Power Platform data policies</a>, <a href=\"https://support.microsoft.com/en-us/skype/skype-is-retiring-in-may-2025-what-you-need-to-know\" target=\"_blank\" rel=\"noopener\">Skype retirement</a>, <a href=\"https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/enable-or-disable-single-item-recovery\" target=\"_blank\" rel=\"noopener\">Single item recovery</a>, <a href=\"https://learn.microsoft.com/en-us/microsoft-365/networking/external-domain-name-system-records\" target=\"_blank\" rel=\"noopener\">Microsoft 365 DNS records</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>What is Entra ID?</summary><p class=\"ans\">Microsoft's cloud directory, called Azure Active Directory until July 2023. Microsoft 365 accounts live there.</p></details>\n        <details><summary>How often does Entra Connect Sync run by default, and how do you start it now?</summary><p class=\"ans\">Every 30 minutes. <code>Start-ADSyncSyncCycle -PolicyType Delta</code> on the sync server starts a sync of the changes.</p></details>\n        <details><summary>MDM or MAM for a personal phone with work email?</summary><p class=\"ans\">MAM: it manages only the work apps and their data, and leaves the rest of the phone alone.</p></details>\n        <details><summary>A user emptied Deleted Items yesterday and wants a message back. Can they do it themselves?</summary><p class=\"ans\">Usually yes: the message is in Recoverable Items for 14 days by default, and Recover Deleted Items in Outlook or Outlook on the web brings it back.</p></details>\n        <details><summary>Why is a password reset not enough after a stolen sign-in?</summary><p class=\"ans\">Apps already signed in keep their tokens. Revoke the sessions too, so that every app has to sign in again.</p></details>\n        <details><summary>A device has no compliance policy. Does Conditional Access treat it as compliant?</summary><p class=\"ans\">Yes, by default. Set Mark devices with no compliance policy assigned as to Not compliant if you rely on compliance.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=itsupport&amp;count=all&amp;start=1\">Quiz me on IT support <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-tickets",
    "title": "Tickets, priorities and changes",
    "roles": [
      "support",
      "dc-tech"
    ],
    "topics": [
      "itsupport"
    ],
    "order": 45,
    "from": "dc-it-2026-12-23",
    "sub": "What a good ticket holds, how priority is set, helping users remotely or by phone, and how a change is approved.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 7,
    "check": [
      {
        "q": "A user asks for access to a shared folder. Incident or service request?",
        "a": "A service request: nothing is broken, it is a normal ask. It becomes an incident if access they had stops working."
      },
      {
        "q": "What must a change plan hold before it is approved?",
        "a": "The purpose and the scope, the systems affected and the impact, the risk, a rollback plan, the time window and the approval."
      },
      {
        "q": "Ten users report the same app crashing. What is a problem record for?",
        "a": "To find and fix the one cause behind all ten incidents, so that it stops happening."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "You have several open tickets. How do you decide which one to work on first?",
        "p": "The priority comes from impact and urgency. Impact is how many people, or how important a service, is affected, and urgency is how fast the harm grows. So a front desk that cannot take payments on a busy morning comes before one person's new monitor. I follow the team's priority matrix and target times, tell each user when to expect help, and escalate a ticket before it misses its target.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Priority comes from impact, which is how many people or how important a service, and urgency, which is how fast the harm grows.",
          "I follow the team's own priority matrix and the target times in the service-level agreement (SLA).",
          "If two tickets look equal, I ask my lead rather than guess.",
          "I tell each user when to expect help, and I escalate before a target is missed.",
          "While one ticket waits, for example for a part, I keep the others moving."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What goes into a good ticket?** The user, the device, what happens and since when, the category and the severity. Then notes on what I checked, what I did and how it ended.",
          "**How do you walk a user through a fix by phone?** I confirm who is calling and ask what they see. I give one step at a time in plain words, and after each one I ask what changed.",
          "**Which ticketing tools have you used?** I name the tools I have really used and what I did in them. If I have not used theirs, I say so and explain how I would learn it.",
          "**Quick Assist or Remote Help?** Microsoft suggests Remote Help inside one organization. Both people sign in with its accounts, admins control who may help whom, and sessions are logged.",
          "**What are the three types of change?** Standard is low-risk and pre-authorized. Normal is assessed and authorized through a process. Emergency must be made as soon as possible."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Writing \"Printer broken. Fixed.\" in the ticket. The next person learns nothing from it. Write what failed, since when, what you did, how you confirmed it, and the cause.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Starting a remote session with someone who did not expect it. Scammers pretend to be IT support this way. Connect only when the user contacted IT or the ticket arranged it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Escalating a ticket after it has missed its target. Escalate before that, and hand over what you checked.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>A good ticket</b> says who, which device, what happens and since when, with its category and severity, and then notes as you go: what you checked, what you did, how it ended.</li>\n            <li><b>Priority</b> comes from impact (how many people, or how important a service) and urgency (how fast the harm grows). Each team sets its own matrix and target times.</li>\n            <li><b>The words:</b> an incident is something broken, a service request is a normal ask, a problem is the cause behind incidents, and a change is a planned change that is approved first.</li>\n            <li><b>A change</b> has a purpose, a scope, a risk, a rollback plan, an approval and a time window.</li>\n          </ul>\n        </div>\n        <h3>A ticket that the next person can use <span class=\"tier tier-more\">More important</span></h3>\n        <p>CompTIA A+ 220-1202 objective 4.1 lists what a ticket holds: the user, the device, a description of the issue, the category, the severity and the escalation level, and clear, short notes on the issue, the progress and the resolution. The same objective lists knowledge base articles, service-level agreements (SLAs) with users and with vendors, asset tags and inventory lists, and checklists for new users and for people who leave (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">A+ 220-1202 objectives</a>). The Loudoun County IT Technician posting asks for status updates on service requests, and for updated tip sheets and FAQs (<a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>).</p>\n        <div class=\"tw\"><table>\n          <tr><th>Weak</th><th>Useful</th></tr>\n          <tr><td>\"Printer broken. Fixed.\"</td><td>\"Front desk printer at the community center: jobs stuck in the queue since 9:10, all staff affected. Cleared the queue and restarted the print spooler on the print server at 9:25. Test page printed; two staff confirmed. Cause: one damaged print job. If it happens again, check the queue first.\"</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You have several open tickets. How do you decide which one to work on first?</b></p>\n          <p>By priority, which comes from impact and urgency. Impact is how many people, or how important a service, is affected; urgency is how fast the harm grows. A front desk that cannot take payments on a busy morning comes before one person's new monitor. I follow the team's priority matrix and the target times in our service-level agreement, and if two tickets look equal, I ask my lead rather than guess. I tell each user when to expect help, and if a ticket will miss its target, I escalate it before it does, not after. While I wait on one ticket, for example for a part, I keep the others moving.</p>\n        </div>\n        <div class=\"callout\">\n          <span class=\"label\">If they ask about ticketing software</span>\n          <p>A reported desktop support question asks about your experience with help desk ticketing software, and the Loudoun County posting prefers ServiceNow. Answer truthfully: name the tools you have used and what you did in them. If you have not used one at work, say so, and show that you know what the tool is for: logging every request, setting its category and priority, assigning it to a person or a queue, timers for the service-level targets, notes that the next person can use, linking a knowledge article, and closing it once the user confirms the fix. Then say how you would learn their tool quickly, for example from the team's own tickets and articles.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Incident</b>: an unplanned interruption to a service, or a drop in its quality. <b>Service request</b>: a request from a user for a normal service action, such as access or a new device. <b>Priority</b>: the order of work, set from impact and urgency. <b>SLA</b>: a service-level agreement on response and resolution times. <b>Escalation</b>: handing a ticket to a higher level or a specialist team, with what you checked.</p>\n        <h3>Helping a user remotely or over the phone <span class=\"tier tier-more\">More important</span></h3>\n        <p>Reported questions and one test ask for this: walking someone through a fix by phone, and a hands-on test in which the candidate connects to a PC remotely and works through a set of tickets.</p>\n        <ul>\n          <li><b>By phone:</b> confirm who is calling first. Ask the user to read out what they see, not what they think is wrong. Give one step at a time, in plain words (\"the Windows logo on the taskbar\" rather than \"Start\"), wait for them to say what changed, and repeat back what you heard. Write each step in the ticket as you go.</li>\n          <li><b>Quick Assist</b>, built into Windows (Ctrl + Windows + Q): the helper selects Help someone, signs in, and gets a security code that works for a limited time, then reads it to the user. The user enters it and selects Allow to share the screen, and Allow again if the helper requests control. The helper then has the same rights as the user; for an administrator prompt (User Account Control), the user may have to respond (<a href=\"https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>Remote Help</b>, part of Intune: helper and user both sign in with accounts of the same organization, admins decide who may help whom and with which actions, the helper sees a warning if the device is not compliant, and sessions are kept in reports and audit logs. With elevation allowed, the helper can answer User Account Control prompts. Microsoft suggests it instead of Quick Assist inside one organization (<a href=\"https://learn.microsoft.com/en-us/intune/remote-help/\" target=\"_blank\" rel=\"noopener\">Microsoft</a>, <a href=\"https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist\" target=\"_blank\" rel=\"noopener\">Quick Assist</a>).</li>\n          <li><b>Scams:</b> attackers pretend to be IT support and ask users to start a remote session. Connect only when the user contacted IT, or the session was arranged through the ticket, and tell users never to let in someone who called them out of the blue (<a href=\"https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li><b>A hands-on remote test:</b> treat each ticket like a real one: read it, reproduce the problem, fix it, check the fix, and write the note. Say what you are doing as you go, so that whoever reviews it can follow your method.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you walk a user through a fix over the phone?</b> If you have a real case of your own, tell that one; this shows the shape.</p>\n          <p>Say a user can't connect to the Wi-Fi in a new office. First I confirm who they are, then I ask what they see on the screen, in their own words. I don't assume they know the names of things, so I describe what to look for, such as the Wi-Fi symbol at the right end of the taskbar. I give one step at a time, and after each one I ask what they see now. I'd have them check that Wi-Fi is on, choose the right network, and if it still fails, forget the network and join it again. If they get stuck or tired, I offer a remote session, with their permission, rather than make them repeat steps. When it works, I have them open a work site to prove it. Then I write the steps in the ticket, and if other people are likely to hit the same thing, I suggest a short article for the knowledge base.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Quick Assist</b>: Windows' built-in tool for sharing a screen with a helper. <b>Remote Help</b>: Intune's remote support tool for one organization, with roles and logs. <b>User Account Control (UAC)</b>: the Windows prompt that asks for permission before an administrator action. <b>Tech support scam</b>: a fake helper who talks a user into giving remote access.</p>\n        <h3>ITIL words: incident, request, problem and change <span class=\"tier tier-less\">Less important</span></h3>\n        <p>ITIL is the common vocabulary of IT service management. Cornell University's IT glossary defines an <b>incident</b> as \"an unplanned interruption to a service or reduction in the quality of a service\", a <b>major incident</b> as one that requires an elevated level of response, a <b>problem</b> as \"a cause, or potential cause, of one or more incidents\", and a <b>service request</b> as a request from a user that starts a service action (<a href=\"https://tdx.cornell.edu/TDClient/189/Portal/KB/Article/7719/Glossary-of-Terms\" target=\"_blank\" rel=\"noopener\">Cornell IT glossary</a>). So a broken laptop is an incident, a laptop for a new hire is a service request, and ten tickets about the same failing app point to one problem.</p>\n        <p>Priority from impact and urgency is a matrix that each organization fills in for itself, for example from critical to low (<a href=\"https://support.atlassian.com/jira-service-management-cloud/docs/how-do-i-create-a-matrix-using-impact-and-urgency-values/\" target=\"_blank\" rel=\"noopener\">Atlassian</a>, <a href=\"https://wiki.en.it-processmaps.com/index.php/Checklist_Incident_Priority\" target=\"_blank\" rel=\"noopener\">IT Process Maps</a>). None of the county postings read for this guide names ITIL, so learn the words, and skip the certificate unless a posting asks for it.</p>\n        <h3>Changes: approval before the work <span class=\"tier tier-less\">Less important</span></h3>\n        <p>A+ 220-1202 objective 4.2 lists what a change needs: a request form, the purpose and the scope, the systems affected and the impact, a risk analysis and a risk level, a rollback plan and a backup plan, a test in a sandbox, the people responsible, a date and time inside a maintenance window and outside a change freeze, approval by the change board, a peer review, and the users' acceptance at the end. It names three types: standard, normal and emergency (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">A+ 220-1202 objectives</a>). In Cornell's glossary a <b>standard change</b> is \"a low-risk, pre-authorized change that is well understood and fully documented\", a <b>normal change</b> is scheduled, assessed and authorized through a process, an <b>emergency change</b> must be made as soon as possible, and the <b>change advisory board</b> (CAB) helps the change manager assess, prioritize and schedule changes (<a href=\"https://tdx.cornell.edu/TDClient/189/Portal/KB/Article/7719/Glossary-of-Terms\" target=\"_blank\" rel=\"noopener\">Cornell IT glossary</a>). In a data center the same idea is the written procedure: see \"Follow the procedure, confirm the target, stay in scope\" in <a href=\"guide.html#dct-safe\">Safety and procedure</a>.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>, <a href=\"https://tdx.cornell.edu/TDClient/189/Portal/KB/Article/7719/Glossary-of-Terms\" target=\"_blank\" rel=\"noopener\">Cornell IT glossary</a>, <a href=\"https://support.atlassian.com/jira-service-management-cloud/docs/how-do-i-create-a-matrix-using-impact-and-urgency-values/\" target=\"_blank\" rel=\"noopener\">Atlassian on impact, urgency and priority</a>, <a href=\"https://wiki.en.it-processmaps.com/index.php/Checklist_Incident_Priority\" target=\"_blank\" rel=\"noopener\">IT Process Maps priority checklist</a>, <a href=\"https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384\" target=\"_blank\" rel=\"noopener\">Loudoun County posting</a>, <a href=\"https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist\" target=\"_blank\" rel=\"noopener\">Quick Assist</a>, <a href=\"https://learn.microsoft.com/en-us/intune/remote-help/\" target=\"_blank\" rel=\"noopener\">Remote Help</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>A user asks for access to a shared folder. Incident or service request?</summary><p class=\"ans\">A service request: nothing is broken, it is a normal ask. It becomes an incident if access they had stops working.</p></details>\n        <details><summary>What must a change plan hold before it is approved?</summary><p class=\"ans\">The purpose and the scope, the systems affected and the impact, the risk, a rollback plan, the time window and the approval.</p></details>\n        <details><summary>Ten users report the same app crashing. What is a problem record for?</summary><p class=\"ans\">To find and fix the one cause behind all ten incidents, so that it stops happening.</p></details>\n        <details><summary>In Quick Assist, who gives the code, and what must the user do before the helper can take control?</summary><p class=\"ans\">The helper gets the code and reads it to the user. The user enters it, allows screen sharing, and then allows control when the helper requests it.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=itsupport&amp;count=all&amp;start=1\">Quiz me on IT support <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "it-apps",
    "title": "Application analyst jobs: reports, account audits, testing and records requests",
    "roles": [
      "support"
    ],
    "topics": [
      "itsupport"
    ],
    "order": 46,
    "from": "dc-it-2026-12-23",
    "sub": "Some county IT analysts run one business system, such as Oracle HCM for HR and payroll, instead of the help desk. What that job is asked about.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 7,
    "check": [
      {
        "q": "In OTBI, where does an analysis of salaries start?",
        "a": "From a subject area, here a Compensation one. Subject areas are built around a fact, such as salary or headcount."
      },
      {
        "q": "How long does a Virginia public body have to respond to a records request?",
        "a": "Five working days. If it cannot in that time, it says so in writing and gets seven more working days."
      },
      {
        "q": "What are you looking for in a user account audit?",
        "a": "People who left and still have access, people who changed jobs and kept old roles, shared accounts, and accounts nobody has used for months."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you test a change to the HR or payroll system before it goes live?",
        "p": "I write test cases from what the change should do, run them in a test environment, and have the users sign off before release. They cover the normal case, edge cases such as someone hired in the middle of a pay period, and what must not change. I compare each result with what HR or Payroll expects. After it goes live, I check the first real results, such as the first payroll run.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I find out what the change should do and whom it affects, and I write the test cases from that.",
          "I test the normal case, the edge cases and the cases that must not change.",
          "I run every test in the test environment, never in production.",
          "I compare each result with an expected one, for example a result worked out by hand, and I record it.",
          "The daily users sign off, and it goes live in the agreed window with a way to undo it."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is the difference between a test case and a test script?** A test case is one situation with the result you expect. A test script is the written steps, so that anyone can repeat the test.",
          "**You have not used Oracle HCM. What carries over?** SQL, checking a report against a second source, testing, and the way I learned the last system I supported.",
          "**What is Fast Formula?** It is Oracle's simple way to write formulas with English words and basic math. Payroll uses it to validate entries and calculate values.",
          "**An audit finds access that should not be there. What next?** I fix it through the normal request and approval, record what I changed, and fix the cause, such as a missing off-boarding step.",
          "**Who decides what to withhold from a public records request?** HR and Payroll do. The analyst pulls exactly the data that was asked for, quickly and correctly."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Testing only the normal case. The test cases also need the edge cases, such as a part-time worker or a hire in the middle of a pay period, and what must not change.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Claiming Oracle HCM experience you do not have. Say that you have not used it, then name what carries over, such as SQL, testing and checking a report against a second source.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li><b>The job:</b> run one business system for the people who use it: their accounts, their reports, their changes and their questions.</li>\n            <li><b>Reports:</b> SQL, plus the system's own tools. In Oracle HCM, OTBI analyses start from a subject area, and BI Publisher reports from a data model.</li>\n            <li><b>Account audits:</b> compare who has access with who should have it, and fix the difference through the normal approval.</li>\n            <li><b>Testing:</b> try every change in a test environment with written test cases, have the users sign off, then release it.</li>\n            <li><b>Records requests:</b> under Virginia's FOIA, a public body must respond within five working days, so the data pull must be quick and right.</li>\n          </ul>\n        </div>\n        <h3>What the posting asks for <span class=\"tier tier-more\">More important</span></h3>\n        <p>The Prince William County IT Analyst posting on the Human Capital Management team lists these duties: supporting the team that runs Oracle Workforce Management across the \"Hire to Retire\" lifecycle, user account audits, data for the FOIA (public records) requests of HR and Payroll, and complex reports. Candidates should show SQL and Fast Formula skills, operational support of cloud systems, and the writing of user guides, test cases, test scripts and process diagrams. Its supplemental questions ask for years of SQL reports, of HR system support, and of enterprise IT. It names no certification, and no interview or test step (<a href=\"https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758\" target=\"_blank\" rel=\"noopener\">Prince William County posting</a>).</p>\n        <p>So prepare: SQL first (the topic <a href=\"subject.html?id=sql\">SQL</a>), a true story about a report you built and how you checked its numbers, a story about a change you tested before release, and the Oracle words below.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you test a change to the HR or payroll system before it goes live?</b></p>\n          <p>First I find out what the change should do and whom it affects, and I write test cases from that: the normal case, the edge cases, such as someone hired in the middle of a pay period or a part-time worker, and the cases that must not change. I run them in the test environment, never in production, and I compare each result with what HR or Payroll expects, for example a result worked out by hand. I record every result in the test script, so that someone else could repeat it. Then the people who use the system every day try it and sign off. It goes live in the agreed window, with a way to undo it, and afterwards I check the first real results, such as the first payroll run.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Test case</b>: one situation to try, with the result you expect. <b>Test script</b>: the written steps of a test, so that anyone can repeat it. <b>Test environment</b>: a copy of the system, apart from the one people use, where changes are tried first. <b>User acceptance testing</b>: the users try the change and confirm that it does what they need. <b>Production</b>: the system that people use for real work.</p>\n        <h3>Oracle HCM words to know <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>OTBI</b> (Oracle Transactional Business Intelligence): \"Information in OTBI is grouped into subject areas\", each built around a fact, a number such as headcount or salary. Their names end in \"Real Time\". An analysis of salaries starts from a Compensation subject area (<a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fahca/hcm-subject-areas-for-transactional-business-intelligence.html\" target=\"_blank\" rel=\"noopener\">Oracle</a>).</li>\n          <li><b>BI Publisher</b> builds formatted reports from a data model, which can join subject areas. Creating a data model needs the BI Administration role (same source).</li>\n          <li><b>Fast Formula</b> is \"a simple way to write formulas using English words and basic mathematical functions\". In payroll it validates entries, calculates values such as proration after a mid-period change, and converts data for loading (<a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fapuk/overview-of-using-fast-formulas.html\" target=\"_blank\" rel=\"noopener\">Oracle</a>).</li>\n          <li><b>HCM Data Loader</b> loads data in bulk: a .zip file that holds .dat files, each for one business object, such as Worker or Location (<a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fahdl/hcm-data-loader-data-and-zip-files.html\" target=\"_blank\" rel=\"noopener\">Oracle</a>).</li>\n        </ul>\n        <p>If you have not used Oracle HCM, say so, and say what carries over: SQL, checking a report against a second source, testing, and the way you learned the last system you supported.</p>\n        <h3>User account audits <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li>Compare the accounts and their roles in the system with HR's list of current staff and their jobs. Look for people who have left and still have access, people who changed jobs and kept their old roles, shared accounts, and accounts that nobody has used for months.</li>\n          <li>In Active Directory, <code>Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly</code> lists the user accounts that have not signed in for 90 days, and <code>-PasswordNeverExpires</code> those whose password never expires (<a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount\" target=\"_blank\" rel=\"noopener\">Microsoft</a>).</li>\n          <li>Fix each difference through the normal request and approval, keep a record of what you found and changed, and fix the cause too, for example a step missing from the off-boarding checklist, one of the documents that A+ 220-1202 objective 4.1 lists (<a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">A+ 220-1202 objectives</a>).</li>\n        </ul>\n        <h3>Records requests under Virginia's FOIA <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li>Virginia's Freedom of Information Act opens public records to citizens of Virginia and to the press. A public body must respond \"promptly, but in all cases within five working days\": with the records, or in writing, that it withholds all or part of them, that they do not exist, or that it needs more time, which gives it seven more working days. It may charge only its actual cost of finding and copying the records, and a request does not have to mention the law to count (<a href=\"https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/\" target=\"_blank\" rel=\"noopener\">Code of Virginia, section 2.2-3704</a>).</li>\n          <li>In the posting, HR and Payroll handle the requests and the analyst pulls the data. So the query must be quick and exactly what was asked for, and the decision on what to withhold is theirs, not yours.</li>\n        </ul>\n        <p class=\"small muted\">Sources: <a href=\"https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758\" target=\"_blank\" rel=\"noopener\">Prince William County IT Analyst posting</a>, <a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fahca/hcm-subject-areas-for-transactional-business-intelligence.html\" target=\"_blank\" rel=\"noopener\">Oracle: HCM subject areas for OTBI</a>, <a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fapuk/overview-of-using-fast-formulas.html\" target=\"_blank\" rel=\"noopener\">Oracle: using Fast Formulas</a>, <a href=\"https://docs.oracle.com/en/cloud/saas/human-resources/fahdl/hcm-data-loader-data-and-zip-files.html\" target=\"_blank\" rel=\"noopener\">Oracle: HCM Data Loader files</a>, <a href=\"https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount\" target=\"_blank\" rel=\"noopener\">Search-ADAccount</a>, <a href=\"https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/\" target=\"_blank\" rel=\"noopener\">Code of Virginia 2.2-3704</a>, <a href=\"https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538\" target=\"_blank\" rel=\"noopener\">CompTIA A+ 220-1202 objectives</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>In OTBI, where does an analysis of salaries start?</summary><p class=\"ans\">From a subject area, here a Compensation one. Subject areas are built around a fact, such as salary or headcount.</p></details>\n        <details><summary>How long does a Virginia public body have to respond to a records request?</summary><p class=\"ans\">Five working days. If it cannot in that time, it says so in writing and gets seven more working days.</p></details>\n        <details><summary>What are you looking for in a user account audit?</summary><p class=\"ans\">People who left and still have access, people who changed jobs and kept old roles, shared accounts, and accounts nobody has used for months.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=itsupport&amp;count=all&amp;start=1\">Quiz me on IT support <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dct-hot",
    "title": "A server that runs too hot",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "cooling",
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "One server or the whole aisle, then the way of the air from the front to the chip.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "The air at the front is cool, but the processor is hot. Where do you look?",
        "a": "Inside the server: fan, dust, air baffle, heat sink."
      },
      {
        "q": "Why does a server need its top cover?",
        "a": "It leads the air over the hot parts."
      }
    ],
    "sources": [
      {
        "title": "Lenovo SR635 V3: Observable problems",
        "url": "https://pubs.lenovo.com/sr635-v3/observable_problems_rack_tower",
        "why": "What to check when a server runs hot: room, fans, fillers, firmware and the event log."
      },
      {
        "title": "Oracle X9-2: Troubleshooting system cooling issues",
        "url": "https://docs.oracle.com/en/servers/x86/x9-2/exa-database/troubleshooting-system-cooling-issues.html",
        "why": "The four kinds of cause, and why the cover stays on."
      },
      {
        "title": "Lenovo ST650 V3: Fan problems",
        "url": "https://pubs.lenovo.com/st650-v3/fan_problems",
        "why": "Fans that spin fast: blocked openings, air baffles and thermal grease."
      },
      {
        "title": "ipmitool manual",
        "url": "https://manpages.debian.org/unstable/ipmitool/ipmitool.1.en.html",
        "why": "The commands for sensors and for the event log."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A server runs too hot. What can cause it, and what do you check?",
        "p": "First I ask whether it is one server, or its neighbors too. If several are hot, the cause is the air in the aisle, so I tell facilities. If it is one, I read three values in the BMC, its small management computer: the temperature of the air at the front, the temperature of the processor, and the speed of the fans. Warm air at the front points at the room, or at hot air that comes back around. Cool air at the front but a hot processor points inside: a failed fan, dust, a missing cover or air baffle, or a heat sink that sits badly.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Scope first: one server, or everything around it?",
          "There are four kinds of cause: the room is too warm, the air is blocked, a cover or filler is missing, or a part such as a fan has failed.",
          "Read before you open: `ipmitool sdr type Temperature` shows the sensors, and `ipmitool sel elist` the event log.",
          "Never run a server without its top cover. The cover makes the air flow over the hot parts.",
          "After the repair, check that the alarm is gone and that the temperature stays normal."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**All fans are very loud, but nothing is broken. Why?** The server speeds up its fans when it needs more air. I look for a blocked front, dust in the heat sinks, a missing filler, or an air baffle that does not sit right. Old or dirty thermal paste under the heat sink is another cause.",
          "**One of several fans has failed. How urgent is that?** The other fans carry on, but there is no reserve left. I replace it soon, by the maker's steps. Many fans can change while the server runs, but the maker sets a time limit. On a Lenovo SR650 V3 it is 30 seconds.",
          "**What does a missing blanking panel do?** Hot air from the back flows through the hole to the front, and the servers take it in again. So their air gets warmer, although the cooling of the room works.",
          "**At which temperature does a server switch off?** That differs by model, so I don't guess a number. The BMC shows the limits for each sensor, and the maker's guide has them too.",
          "**Would you switch a hot server off?** Not on my own. I tell the owner and my lead what I see and how fast it rises. They decide, unless there is smoke or a burnt smell. Then the emergency procedure of the site applies.",
          "**How is a liquid-cooled server different, and what do you do with a leak?** AI chips can get too hot for fans. So a metal plate with liquid in it, a cold plate, sits on the chip, and the liquid carries the heat away in a closed loop. If I see liquid or a leak alarm, I don't reach in, because water and electricity together are dangerous. I keep people away, and call my lead and facilities at once. Trained people switch off the power and the liquid by the site's procedure. The server below needs a check too."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Leaving the cover off \"so that it gets more air\".** Without the cover, the air takes the easy way and misses the hot parts.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Replacing the fan at once.** A fast fan is often the answer to the heat, and not its cause. Look at the air first.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "What the values tell you",
        "table": {
          "head": [
            "Air at the front",
            "Processor",
            "Look at"
          ],
          "rows": [
            [
              "Warm, also at the neighbors",
              "Hot",
              "The cooling of the room: tell facilities"
            ],
            [
              "Warm, only here",
              "Hot",
              "Hot air that comes back: missing panels, or a cable bundle in the way"
            ],
            [
              "Cool",
              "Hot",
              "Inside: fan, dust, air baffle, heat sink"
            ],
            [
              "Cool",
              "Normal",
              "The alarm: is it old, or is one sensor wrong?"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-board",
    "title": "Replacing a system board",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "Write everything down, move each part to the same slot, then give the new board its identity.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What does a new board not know?",
        "a": "The serial number, the BMC address, the license and the settings."
      },
      {
        "q": "Why ask about encryption first?",
        "a": "The key can be in the TPM on the old board."
      }
    ],
    "sources": [
      {
        "title": "Lenovo SR650 V3: Install the processor board",
        "url": "https://pubs.lenovo.com/sr650-v3/install_the_processor_board",
        "why": "Which parts go back, and that the serial number is written into the new board."
      },
      {
        "title": "Lenovo SR650 V3: Install the processor and heat sink",
        "url": "https://pubs.lenovo.com/sr650-v3/install_the_microprocessor",
        "why": "Thermal grease, and how to tighten the heat sink."
      },
      {
        "title": "Lenovo SD650 V3: Update the vital product data",
        "url": "https://pubs.lenovo.com/sd650-v3/update_vpd",
        "why": "The fields that identify a server."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do you replace the system board of a server?",
        "p": "Only with the maker's guide for that model, and only if I am trained for it. Before I start, I confirm the server and that its owner has moved the work away. I write down the serial number, the address of the BMC and the settings, and save the event log. Then power off, all cords out, wrist strap on. Each part goes into the same slot on the new board, and the processor gets fresh thermal paste. At the end I enter the serial number, bring the firmware to the site's version, and check that every part is seen and that the log is clean.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Be sure that it is the board. It is the last suspect, after power, memory, cards and the processor.",
          "Before: serial number, address of the BMC, settings, event log, and photos of the cables if the site allows them.",
          "Never touch the pins of the processor socket or the contacts of the processor.",
          "Clean off old thermal paste, put on new paste, and tighten the heat sink in the order on its label.",
          "After: the serial number, firmware, BMC address and license. Then count: all memory, drives, cards and both power supplies."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Why does the new board need the serial number?** Without it, the server has no identity: the warranty, the inventory and the monitoring know it by this number. On a Lenovo server, you write the machine type and the serial number into the new board with the maker's tool. A Dell server offers to restore its service tag, license and settings by itself. If that fails, you type the tag, and you can do that only once, so read it twice.",
          "**The disks are encrypted. What do you ask first?** Whether the key is kept in the TPM, a security chip on the board. A new board has another chip, so the owner needs the recovery key before I start.",
          "**The server does not start with the new board. What do you do?** I check what I touched: power cables, memory, processor, cards. Then I go down to the parts that it needs at the least, and add the others one at a time. The old board stays on the bench until the server runs.",
          "**How much thermal paste do you use?** What the maker says for that processor. For the Lenovo SR650 V3 it is four small dots of about 0.1 ml. A new heat sink often comes with paste, and then nothing is added.",
          "**One screw is left over. What now?** The server stays off until I know where the screw belongs. A loose screw on a board can cause a short circuit.",
          "**How do you update the firmware of a server?** Only with a plan or a ticket, to the version that the site approved, and not simply to the newest. I check the exact model, write down the old version, and follow the order in the maker's guide. While it runs, I leave the power alone. Many updates need a restart, so I ask for a time for it. Afterwards I check the version, the log, and that all parts are there. If it stops halfway, I don't switch it off. I read the log and call my lead."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Starting without the old settings.** When the old board is dead, nobody can read them any more. Look for them in the inventory or in the backup before you take it out.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Forgetting the firmware.** A spare board can carry an older version than the other servers. Bring it to the version that the site uses.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "Before, during, after",
        "table": {
          "head": [
            "When",
            "What"
          ],
          "rows": [
            [
              "Before",
              "Ticket and serial number match, the owner agrees, settings and log are saved"
            ],
            [
              "Power",
              "Off, every cord out, wait, wrist strap on"
            ],
            [
              "Parts",
              "Processor and heat sink, memory, cards, battery, cables: each into the same place"
            ],
            [
              "Identity",
              "Serial number, BMC address, license, TPM"
            ],
            [
              "Proof",
              "It starts, every part is seen, the log is clean, the ticket has both board numbers"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-optic",
    "title": "Optics and cables: SFP, QSFP, DAC, and two ends that don't link",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "linuxnet"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "The name tells the speed. Both ends have to match in speed, light, fiber and settings.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Can an SR optic link with an LR optic?",
        "a": "No. They use different light and different fiber."
      },
      {
        "q": "What has to be set before a breakout cable works?",
        "a": "Split mode on the switch port."
      }
    ],
    "sources": [
      {
        "title": "NVIDIA: Cable and connector definitions",
        "url": "https://networking-docs.nvidia.com/cablemanagfaq/cable-and-connector-definitions",
        "why": "Lanes, plugs, DAC, AOC and split cables."
      },
      {
        "title": "Cisco: Troubleshoot fiber links on Catalyst 9000",
        "url": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html",
        "why": "The checks when two optics don't link."
      },
      {
        "title": "Cisco: 10GBASE SFP+ data sheet",
        "url": "https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.html",
        "why": "Reach, light levels and cable lengths."
      },
      {
        "title": "Cisco: Troubleshoot port flaps on Catalyst 9000",
        "url": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9500-series-switches/218397-troubleshoot-port-flaps-on-catalyst-9000.html",
        "why": "FEC has to be the same at both ends."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You plug in two new optics, and the link stays down. What do you check?",
        "p": "I compare the two ends, because they have to match. Is it the same speed and the same type, such as SR with SR? Is it the right fiber for that type? Does transmit go to receive, and are the connectors clean? Then I read how much light arrives. No light means a wrong path, a dead optic or a port that is switched off. If the light is good but the link is still down, I think of the settings: the speed, the error correction called FEC, or a port that has to be split first. Those I check with the network team.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "The names tell the speed: SFP+ is 10 gigabit, SFP28 is 25, QSFP+ is 40, and QSFP28 is 100. OSFP is for 200 and more.",
          "QSFP28 is four lanes of 25 gigabit side by side. That is why one 100 gigabit port can be split into four links of 25.",
          "SR is for short runs over multimode fiber, LR for long runs over single-mode. An SR and an LR optic can't link with each other.",
          "DAC is a copper cable with fixed ends, for a few meters. AOC is a fiber cable with fixed ends, for longer runs.",
          "Change one thing at a time: patch cord, then optic, then port."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**How much light is normal?** The data sheet of the optic says it. A Cisco 10 gigabit SR optic can receive from about -10 to -1 dBm, and an LR optic from about -14 to 0.5. A value near -40 means no light. Too much light is a fault too: strong optics for long runs need an attenuator on a short one.",
          "**The light is good at both ends, but the link is down. Why?** Then it is probably a setting. Both ends need the same speed and the same FEC, a way to correct errors on fast links. Some switches also refuse an optic that they don't support, and say so in their log.",
          "**What is a breakout cable?** One QSFP plug on one side and four SFP plugs on the other. It turns one port of 100 gigabit into four of 25. The switch port has to be set to split mode first, or no link comes up.",
          "**When do you take a DAC, and when an optic with fiber?** DAC inside one rack: it is one simple cable, and the usual passive kind has no active parts. For the next rack or further, fiber. The limit depends on the maker and the speed: passive copper for 10 gigabit goes up to about 5 meters, and faster links often reach less.",
          "**The link light is on. What does that prove, and what not?** It proves that both ends hear each other. It doesn't prove the right VLAN, the right address, the right speed, or a link without errors. So I also look at the speed and the error counters.",
          "**One end sees light and the other sees none. What is broken?** One direction only. I follow that one strand: from the transmitter of the good end to the receiver that is dark. Often it is dirt, a broken strand, or a patch in the wrong hole.",
          "**How can one fiber carry both directions?** With two colors of light. A BiDi optic sends on one wavelength and receives on another, so the two optics are a matched pair: what one sends, the other receives. Two equal ones give no link. WDM, wavelength division multiplexing, is the general idea: several colors share one fiber."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Looking only at your own end.** The fault can just as well be at the other one. Ask somebody there to read the type, the light and the state of the port.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Mixing optics because both fit into the hole.** The shape says nothing about the light. Read the label: speed, SR or LR, and the wavelength.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "The plugs side by side",
        "table": {
          "head": [
            "Name",
            "Lanes",
            "Speed"
          ],
          "rows": [
            [
              "SFP+",
              "1",
              "10 gigabit"
            ],
            [
              "SFP28",
              "1",
              "25 gigabit"
            ],
            [
              "QSFP+",
              "4",
              "40 gigabit"
            ],
            [
              "QSFP28",
              "4",
              "100 gigabit"
            ],
            [
              "QSFP56",
              "4",
              "200 gigabit"
            ],
            [
              "QSFP-DD (double density)",
              "8",
              "200 to 800 gigabit"
            ],
            [
              "OSFP",
              "8",
              "200 to 800 gigabit"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dct-many",
    "title": "The same change on many servers by a deadline",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "Count, try a few, then work in groups, with a rule for when to stop.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What is the first group for?",
        "a": "It shows the real time and the real problems before many servers are touched."
      },
      {
        "q": "What is a stop rule?",
        "a": "A limit that was agreed before: when it is reached, the work stops until the cause is known."
      }
    ],
    "sources": [
      {
        "title": "Google SRE book: Effective troubleshooting",
        "url": "https://sre.google/sre-book/effective-troubleshooting/",
        "why": "Look for what the failures have in common, and write down what was tried."
      },
      {
        "title": "Google SRE workbook: Canarying releases",
        "url": "https://sre.google/workbook/canarying-releases/",
        "why": "Why a change goes to a small part first."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You have to add memory to 1,600 servers, and there is a deadline. How do you plan it?",
        "p": "I start with numbers. How many servers can be off at the same time, how long does one take, and how many people do we have? Then I do a small first group, for example ten servers, and measure the real time. After that we work in groups, and never take all servers of one customer at once. Each server gets the same short list: confirm, drain, switch off, fit, start, check the amount of memory, sign off. We also agree on when to stop, such as two equal failures in one group. Every day I report the count, and I say early if the date is in danger.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Work out the speed first: servers left, divided by days left, is what has to be done each day.",
          "Ask for the limit: how many servers may be off at once, and in which hours.",
          "A small first group shows the real time and the real problems.",
          "The parts come before the date: count them, check that they fit, and have spares.",
          "Agree on a stop rule before you start, and keep a list of what is done, open and failed."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Do the math for 1,600 servers in 20 working days.** That is 80 a day. If one takes 20 minutes, 80 take about 27 hours of work. With six useful hours in a shift, that is between four and five people each day. The numbers are examples, so I would measure them with the first group.",
          "**After three days you are behind. What do you do?** I say it at once, with the number: how many we did, and how many it takes. Then I offer choices: more people, more servers off at the same time, or a later date for the least important group. What I don't do is skip the check at the end.",
          "**Two servers in a group don't start afterwards. Do you go on?** I stop the group and look at what they have in common: the same kind of module, the same slot, the same person, the same firmware. If it is one bad module, I go on. If it could hit every server, I wait until the cause is known.",
          "**How do you make sure that nobody forgets a server?** One list for all, with the serial number, the state and the name of the person. At the end a command or the inventory counts the memory of every server, so that we don't depend on ticks.",
          "**How do you keep the work safe when it is the same all day?** The list stays in the hand, also for the hundredth server. We change tasks, take breaks, and a second person checks some of them."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Starting with all servers of one customer.** If something is wrong with the new parts, all of them are down. Spread the first groups.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Counting only the time for the screws.** Draining, starting and checking often take longer than fitting the module.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-mistake",
    "title": "The wrong cable, drive or server: the first minutes",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety",
      "storage"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "Stop, say it at once, and put back only what is safe to put back.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What are the first two steps after a mistake?",
        "a": "Stop, and tell the lead and the owner."
      },
      {
        "q": "Why is a mistake reported when everything still works?",
        "a": "The reserve may be gone, and nobody sees it."
      }
    ],
    "sources": [
      {
        "title": "Google SRE book: Emergency response",
        "url": "https://sre.google/sre-book/emergency-response/",
        "why": "Stay calm, stop what does harm, call others early, and write it up."
      },
      {
        "title": "Google SRE book: Postmortem culture",
        "url": "https://sre.google/sre-book/postmortem-culture/",
        "why": "Look for the cause, not for somebody to blame."
      },
      {
        "title": "Linux kernel: md (software RAID)",
        "url": "https://www.kernel.org/doc/html/latest/admin-guide/md.html",
        "why": "A degraded array that was not stopped cleanly does not start by itself, because data could be damaged."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You pulled the wrong drive, or switched off the wrong server. What do you do?",
        "p": "I stop, and touch nothing else. Then I tell my lead and the owner at once, in plain words: what I did, when, to which device, and what I see now. I don't try to repair it in secret, because the owner may have to check the data. A cable goes back into the same port if I am sure where it came from. A drive or a server waits until we have looked at its state together. I write the times into the ticket, and afterwards I help to find out how it could happen.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Stop first. The second mistake is often worse than the first one.",
          "Report it in the first minute, before anybody asks.",
          "Write down the device, the bay or port, the serial number and the time.",
          "Put back only what is surely safe. For a drive or a server, the owner or the lead decides.",
          "Look for the cause afterwards: the label, the list, the light, the hurry. Then change that."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Why not just push the drive back in?** Because it depends on the array and on its controller. If the array still runs, it may start to rebuild. If it is down, a wrong step can lose the data. So I look at the state of the array first, with the person who is responsible for it.",
          "**You switched off the wrong server. Why not start it again at once?** The owner may want to check something first, such as a database that was cut off in the middle of its work. I tell them, and they say when it may start. If there is a written procedure for this case, I follow it.",
          "**How do you prevent it?** I read the rack, the position and the serial number out loud, and compare them with the ticket. I switch on the locate light. I check that the device is in the state that the ticket says. Before a step that can't be undone, a second person reads the numbers too, from the device and not from my note.",
          "**Nobody noticed, and everything still works. Do you report it?** Yes. The array may have lost its reserve without anybody seeing it, and the next fault would then be an outage. The report also helps the next person, because the same label will mislead others.",
          "**Your colleague made the mistake, and asks you to say nothing. What do you do?** I help them to report it, now, and I go with them if they like. If they don't, I tell the lead myself. I say what happened, and I don't judge the person."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Pulling a second drive to compare.** With RAID 5, one drive out is the limit. A second one takes the array down.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Saying \"it was only for a second\".** Say the exact time and the device. The owner needs both to look for damage.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-practice",
    "title": "Hands-on practice without server hardware",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/89-technician-learning-kit-2026-12-28.md",
    "sub": "A 3D server, a small Linux machine and an old PC teach most of what an interviewer asks a beginner.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What do you say about a part that you have never seen?",
        "a": "That you have not worked with it, and how you would find out: the guide, the label, a colleague."
      },
      {
        "q": "What does a virtual machine not show?",
        "a": "Real drives, fans, power and light levels."
      }
    ],
    "sources": [
      {
        "title": "Google: Interview prep guide for data center technicians",
        "url": "https://www.google.com/about/careers/applications/candidate-prep/dcto",
        "why": "The topics that Google names itself: hardware, operating systems, networking, and reading the output of commands."
      },
      {
        "title": "Lenovo: 3D tour of the ThinkSystem SR650 V4",
        "url": "https://lenovopress.lenovo.com/lp2138-3d-tour-thinksystem-sr650-v4",
        "why": "A server that you can turn and open on the screen, without an account."
      },
      {
        "title": "Canonical: Multipass tutorial",
        "url": "https://canonical.com/multipass/docs/latest/tutorial/getting-started/",
        "why": "A small Ubuntu machine on macOS, Windows or Linux."
      },
      {
        "title": "Cisco Packet Tracer",
        "url": "https://www.netacad.com/cisco-packet-tracer",
        "why": "A simulator for switches and routers, with a free account."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What have you done to learn the hands-on side of this work?",
        "p": "I practiced with what anybody can get. [Say only what you really did, for example:] I went through a server part by part in the maker's 3D model, and I can say what each part does and whether it can change while the server runs. I ran the commands that show hardware faults on a small Linux machine. I took a PC apart and built it again. [Name one thing that went wrong, and what you learned from it.] What I have not touched yet, I say openly: I would read the maker's guide and do it the first time with somebody who knows it.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Say only what you did. The follow-up question comes at once: \"What went wrong?\"",
          "One small thing that you really did is worth more than ten videos.",
          "Say what you have not done, and how you would do it safely: the guide, the procedure, a second person.",
          "Practice the answers out loud. People who got an offer for this job name spoken practice as what helped them most."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**The interviewer asks about a part that you have never seen. What do you say?** I say that I have not worked with it. Then I say what I would do: read the maker's guide, look at the label and the log, and ask before I touch it. A guess would be the wrong answer, because on the floor a guess can cause an outage.",
          "**Do you need a certificate first?** Not always. In videos of 2026, two people with an offer from Amazon or Google for this job say that they had none. Postings name A+, Network+ or Server+ as a plus. Their lists of topics are a good map either way.",
          "**Do you need to write scripts?** Reports differ. One candidate at Google failed on it in about 2019, and another one prepared it and was not asked. Google's own guide for this job doesn't name it, and no report from Amazon that we found does. So basic commands come first."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Making practice sound like a job.** Say \"I practiced this at home\". An interviewer notices the difference with the second question.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Only watching.** Stop the video, and say the next step before it comes.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "Exercise 1: name the parts (20 minutes, no account)",
        "ol": [
          "Open the 3D tour of a Lenovo SR650 server. The link is under Sources. It works with a finger on an iPad.",
          "Turn it, and open the views one by one.",
          "Say for each part: what it does, whether it can change while the server runs, and what you see when it fails.",
          "Goal: ten parts without help, and the way of the air from the front to the back."
        ]
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "Exercise 2: read a machine (20 minutes, a Linux machine)",
        "ol": [
          "Start a small virtual Linux machine on your computer, for example with Multipass from Canonical, which is free.",
          "Run `ip link`, `lsblk`, `free -h`, `sudo dmesg | tail -50` and `journalctl -k -p err`.",
          "Say one sentence for each: \"This is healthy, because ...\"",
          "Goal: you know how a healthy machine looks, so that a bad line stands out. A virtual machine has no real drives, fans or light, so for those use the tasks of this site."
        ]
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "Exercise 3: a PC that shows no picture (30 minutes, an old PC)",
        "ol": [
          "Pull the power cord, and touch bare metal of the case first.",
          "Take out all memory, plug the cord in, and start it. Expect no picture. Many boards also beep or show a light, and some show nothing.",
          "Look up the signal in the manual of that board.",
          "Pull the cord again, press one module back in until it clicks, and start it.",
          "Goal: you have seen a failed self-test, and found it by adding parts back. Never open the power supply: it can hold a dangerous charge."
        ]
      },
      {
        "part": "deep",
        "tier": "more",
        "h": "Exercise 4: two networks on one switch (30 minutes, free account)",
        "ol": [
          "Cisco Packet Tracer draws a network on your screen. It needs a free account at Cisco Networking Academy.",
          "Connect two PCs to one switch, with the addresses 10.0.5.10 and 10.0.5.20, both with the mask 255.255.255.0. Ping from one to the other. It has to work before you go on.",
          "Put the second port into VLAN 20, and wait about 30 seconds. Now the ping fails, although both lights are green.",
          "Goal: you have seen that a green light doesn't prove the right VLAN."
        ]
      }
    ]
  },
  {
    "id": "dct-change",
    "title": "Planned work: before, during and after a change",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety",
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/90-technician-fact-check-2026-12-28.md",
    "sub": "Approval, the right device, a way back, one step at a time, and a check at the end.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which three things have to be approved?",
        "a": "The change, the device and the time window."
      },
      {
        "q": "When do you plan the way back?",
        "a": "Before the first step."
      }
    ],
    "sources": [
      {
        "title": "AWS Well-Architected: Plan for unsuccessful changes",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_plan_for_unsucessful_changes.html",
        "why": "Plan the way back to a known good state before the change. The page is about software."
      },
      {
        "title": "NIST SP 800-128: Configuration management",
        "url": "https://csrc.nist.gov/pubs/sp/800/128/upd1/final",
        "why": "A change is requested, checked, approved, tested and recorded."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You have a planned change tonight. What do you do before, during and after it?",
        "p": "Before, I read the whole procedure, and check that the change is approved, for which device and in which hours. I get the parts ready, and I know the way back if it goes wrong. I tell the people who have to know. During the work, I compare the device with the ticket, follow the steps in order, and check after each one. If something doesn't match, I stop and ask. Afterwards, I check that everything works as before, write down what I did, and close the ticket.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "A change needs three things before it begins: the approval, the right device and the time window.",
          "Plan the way back before the first step, with the point at which you stop and use it.",
          "The right device: rack, position and serial number, compared with the ticket.",
          "One step at a time, with a check after each one.",
          "At the end: check the service, tell the people, write the record."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**You are halfway, and the time window ends in 20 minutes. What do you do?** I compare the time that is left with the time that the way back needs. If I can't finish safely, I tell the owner now, and not when the time is over. They decide between more time and going back. I don't hurry through the checks.",
          "**A step in the procedure doesn't fit what you see. Do you go on?** No. I leave everything in a safe state, and ask the owner of the procedure. I don't invent a step on my own. Afterwards the text gets corrected, so that the next person doesn't stop at the same place.",
          "**You see a second fault during the work. Do you repair it too?** Not in this change, because nobody checked or approved it. I write it down with a photo, if photos are allowed, and open a new ticket. If it is dangerous, I tell my lead at once.",
          "**What is a rollback?** The way back to the last state that worked, such as putting the old part or the old cable back. It is planned before the change, and it has a point at which you decide to use it.",
          "**Why are changes often done at night?** Because fewer people use the service then. But there are also fewer people to help, so the plan has to say whom I call."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Beginning because the ticket \"looks clear\".** Read it to the end first. A step on page two can change what you do on page one.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Ending with the last screw.** The change ends when the service is checked and the record is right.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-escalate",
    "title": "Escalation: when to call somebody, and what to say",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety",
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/90-technician-fact-check-2026-12-28.md",
    "sub": "At once for danger, and otherwise by a time limit. With facts, not only with \"it is broken\".",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which five facts belong to an escalation?",
        "a": "What is affected, since when, what you saw, what you tested, and what you need."
      },
      {
        "q": "When do you escalate at once?",
        "a": "With danger, many customers, possible loss of data, or work that you are not allowed to do."
      }
    ],
    "sources": [
      {
        "title": "AWS Well-Architected: Define escalation paths",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_event_response_define_escalation_paths.html",
        "why": "Decide before an incident when to escalate, and to whom."
      },
      {
        "title": "Google SRE book: Managing incidents",
        "url": "https://sre.google/sre-book/managing-incidents/",
        "why": "One person leads at a time, and a handover counts only when the other person confirms it."
      },
      {
        "title": "HSE: Shift handover",
        "url": "https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm",
        "why": "Face to face, spoken and written, and both sides are responsible."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You can't find the fault. When do you escalate, and what do you tell the next person?",
        "p": "At once, if somebody is in danger, if customers are affected and I can't stop it, or if the next step is not mine to do. Otherwise I give myself a limit, such as the time that the ticket or the team sets, and I call before it is over. I say what is affected, since when, what I saw, what I tested and what came out, and what I need from them. Then I stay on it until the other person says that they have it, and I write it all into the ticket.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Escalate at once with danger, many affected customers, possible loss of data, or work that is not yours to do.",
          "Otherwise, escalate by time: the limit of the ticket counts, and not your feeling.",
          "Give five facts: what is affected, since when, what you saw, what you tested, and what you need.",
          "Stay on it until the other person says that they have it.",
          "Ask afterwards what it was, so that you can solve the next one."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Isn't it a weakness to call somebody?** No. It is a weakness to call too late, or without facts. A senior technician can help in five minutes when they hear what was already tested.",
          "**Give me an example of such a message.** \"Server 14 in rack B07 has been down since 2:10. It has power, and its management computer answers. The log shows a memory error in slot A3. I changed the module, and the error stayed. I also put a good module from slot B3 in, and the error stays with slot A3. So I suspect the slot or the processor, and I need your okay for the next step.\" Rack, times and names here are made up.",
          "**The senior technician doesn't answer. What now?** I call the next name on the list, and I write down when I tried whom. I keep the people informed who wait for the result, also when there is nothing new.",
          "**Two people tell you different things. What do you do?** I don't choose alone. I bring them together, or I ask who owns this incident. Until then I change nothing that can't be undone.",
          "**How do you hand it over at the end of your shift?** Face to face or by phone, and in writing: what is open, what was tested, what nobody may touch, and who is informed. The other person repeats the important points."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"I would just escalate it.\"** Without what you checked first, this sounds as if you did nothing. Say the tests, and then the call.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Trying for hours, because you nearly have it.** The limit is there for the customer, and not for you.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-errors",
    "title": "A link that is up, but slow or losing packets",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet",
      "rack"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "The light only shows a link. The error counters show whether the data arrives whole.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "The CRC counter shows 5,000. Is the cable bad?",
        "a": "You don't know yet. Read it again after a minute: only a rising number is a fault of today."
      },
      {
        "q": "What does a link light not prove?",
        "a": "That the data arrives whole, and that the speed and the settings are right."
      }
    ],
    "sources": [
      {
        "title": "Cisco: Troubleshoot switch port and interface problems",
        "url": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html",
        "why": "CRC errors, duplex mismatch, and a cable that links but damages packets."
      },
      {
        "title": "ethtool manual page",
        "url": "https://man7.org/linux/man-pages/man8/ethtool.8.html",
        "why": "The commands for speed, duplex and counters."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "The link light is on, but the connection is slow or drops packets. What do you check?",
        "p": "A link light only shows that the two ends found each other. The data can still arrive damaged. So I read the error counters of the port at both ends, wait a minute, and read them again: only rising errors count. CRC errors mean damaged frames, so I suspect the cable, the connector, the optic or the port. I also compare speed and duplex at both ends. Then I change one thing at a time: clean the fiber, or try a good cable. If the errors stay with the port, I give the network team the port, the counters and what I tested.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "A link light does not prove that the data arrives whole.",
          "Read the counters twice. Old errors are history, and rising ones are the fault.",
          "CRC errors are damaged frames: often a cable, a connector, an optic or a port.",
          "Compare speed and duplex at both ends.",
          "Change one thing at a time, and read the counters again."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**What is a duplex mismatch?** One end sends and receives at the same time, and the other does only one of them at once. The link is up, but slow, and connections drop. Both ends should agree by themselves, or both need the same fixed setting.",
          "**Which command shows it on Linux?** `ethtool eth0` shows the speed, the duplex setting and the link. `ethtool -S eth0` shows the counters. The name of the port can be another one, and `ip link` lists them.",
          "**The tester says that the cable is good, but the errors stay. Why?** A simple tester shows that every wire reaches the right pin. It doesn't show that the cable can carry the speed. So I swap in a good cable and compare the counters.",
          "**How do you know that it is repaired?** The counters stop rising while the link is in use, and the person who reported it says that it is fast again. Without traffic, the counters stay still and prove nothing."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Changing the cable because the counter is not zero.** The number can be months old. Only a rising one counts.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-arrive",
    "title": "A complete rack arrives",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "rack",
      "safety"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "Check it before it moves, secure it before you open it, and finish the checklist.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What do you check before a new rack moves?",
        "a": "Damage, the shock and tilt indicators, the serial number, the way and the floor."
      },
      {
        "q": "When may the first server slide out?",
        "a": "When the feet are down and the rack is secured."
      }
    ],
    "sources": [
      {
        "title": "Amazon: Inside an AWS data center",
        "url": "https://www.aboutamazon.com/news/aws/aws-data-center-inside",
        "why": "New racks arrive daily. A team checks each one against a long list, also the tilt indicator, and sends doubtful ones back."
      },
      {
        "title": "Oracle: Move the rack",
        "url": "https://docs.oracle.com/en/servers/options/rack-cabinet-1242/user-guide/gshlu.html",
        "why": "Feet up, at least three people, and no pushing on the side panels."
      },
      {
        "title": "IBM: Rack safety",
        "url": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
        "why": "The way, the load of the floor, and one drawer at a time."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A complete rack with servers arrives. What do you do until it is in service?",
        "p": "First I check it before anybody moves it: damage, the tilt indicator, and the serial number against the order. If it may have fallen over, I stop and call my lead. Then I check that the way is free and the floor can carry it. The rack moves only with enough trained people. At its place, it is secured before anybody pulls a server out. I look for loose parts and cables. The people who are allowed to do it connect the power, side A and side B. I connect the network by the plan, and check labels and links. Whatever is not right goes into the ticket.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Check first and move later: the tilt indicator, damage, the serial number.",
          "Feet up to move it, and feet down to stand.",
          "Push a rack from behind, and never on its side panels.",
          "Secure the rack before a server slides out, and pull out only one at a time.",
          "Finish the checklist: power A and B, network, labels, record."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**The tilt indicator is red. What now?** I don't refuse it alone and I don't power it on. I write it down, tell my lead, and the rack is inspected. Amazon says that its team sends doubtful racks back.",
          "**All servers in the new rack have power, but none has a network. Where do you look?** At what they share: the switch in the rack, its power, and its uplink cables. I compare the ports with the plan. If all of that is right, the network team checks the settings.",
          "**How many people move a full rack?** The rules of the site decide. Oracle asks for at least three, and IBM for professional movers above 227 kg (500 lb).",
          "**Why only one server at a time on its rails?** Its weight hangs in front of the rack. With several out at once, the whole rack can tip over."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Helping to push a full rack because it is quick.** If you are not trained for it, or if people are missing, wait.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-vendor",
    "title": "A vendor comes to repair something",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "safety",
      "rack"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "An approved visit, somebody who stays with the visitor, the right device, and your own test at the end.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Who tests the server after the vendor's repair?",
        "a": "You do, and you write the result into the ticket."
      },
      {
        "q": "May the vendor take the failed drive along?",
        "a": "No. It can hold customer data, so it stays under the control of the site."
      }
    ],
    "sources": [
      {
        "title": "AWS: Data center controls",
        "url": "https://aws.amazon.com/compliance/data-center/controls/",
        "why": "Visitors show ID, are signed in and escorted. Media with customer data stays under AWS control."
      },
      {
        "title": "AWS: Perimeter layer",
        "url": "https://aws.amazon.com/compliance/data-center/perimeter-layer/",
        "why": "Vendors need a reason and an approval, for a limited time and area."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A technician from an outside company comes to replace a part. How do you work with this person?",
        "p": "Before the visit, I check that it is approved: who comes, for which device, and when. Security checks the ID and signs the person in, and a visitor is escorted the whole time. At the rack, we compare the serial number with the ticket together, and agree on what they will do and what they must not touch. If they leave the plan, I stop the work. A drive doesn't leave with them, because it can hold customer data. At the end, I test the server myself, and write down both serial numbers and what was done.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "The visit is approved: the right person, the right device, the right time.",
          "Visitors are signed in and escorted, and you never lend a badge.",
          "Compare the device and the serial number together.",
          "Drives stay under the control of the site.",
          "Test the server yourself, and write the record."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Somebody without a badge walks in behind you. What do you do?** I stay polite, and ask them to use their own badge or to go to security. If they refuse, I don't argue and I don't hold them. I call security at once and say what I saw.",
          "**The vendor wants to do \"one more small thing\". Do you agree?** No, because it isn't approved. I write it down, and it gets its own ticket.",
          "**The vendor is late, and your shift ends. What do you do?** I tell the ticket's owner and my lead, and hand the visit over by name: who comes, for which device, and what is agreed. The visitor doesn't work without the person who is responsible.",
          "**The vendor says that the part is fine, but you see the fault. What now?** I show the log and what I tested, and ask what they measured. If we still disagree, my lead and the vendor's support decide. Nobody closes the ticket while the fault is there.",
          "**How is a data center kept secure?** In layers: the fence and the guards, the door with a badge, the server hall for the few who need it, and the locked rack. Cameras watch and record. Everybody gets access only for a reason, a place and a time. Drives with customer data don't leave the building until they are wiped or destroyed. My part is small and important: use my own badge, let nobody follow me in, and report what looks wrong."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Leaving the vendor alone \"because they come every week\".** The rule is about the room, and not about whether you know the person.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-repeat",
    "title": "The same fault comes back",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "diag",
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "First the service, then the pattern, and at the end one change that has an owner and a date.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Three drives failed in the same bay. What do you suspect?",
        "a": "What they share: the bay, the cable or the board behind it."
      },
      {
        "q": "What belongs to a good change at the end?",
        "a": "One owner and one date."
      }
    ],
    "sources": [
      {
        "title": "AWS Well-Architected: Perform post-incident analysis",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_evolve_ops_perform_rca_process.html",
        "why": "Causes, earlier detection, better steps and an owner. The page is about software."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "The same server fails for the third time this month. What do you do?",
        "p": "I don't simply replace the same part again. First I get the server safe or back in service, because the customer needs it. Then I read the old tickets: which part, which slot, what time. I look for what is the same each time. If three drives failed in the same bay, the bay or the board behind it is more likely than three bad drives. I test one idea at a time. If I can't prove it, I give my lead the dates and the pattern. When the cause is found, I propose one change, such as an alarm or a missing step in the procedure.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "The service comes first and the cause second, but the cause does get its turn.",
          "Read the history before you order a part.",
          "The same bay, slot or time points to something that they share.",
          "End with one change: an alarm, a check or a step in the procedure.",
          "The change needs an owner and a date."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**You find a wrong step in the procedure. What do you do?** I stop at that step and ask the owner of the text. I don't invent a new way. Then I send the correction with the reason.",
          "**How do you know that the repair worked?** The log is clean, and the fault stays away for longer than the time between the last failures.",
          "**What is a root cause?** The first thing that has to change so that the fault doesn't come back. \"The drive was bad\" explains one failure. \"The bay loses contact\" explains all three.",
          "**A colleague made the mistake. Do you write the name down?** I write what happened, and why the mistake was easy to make. A name doesn't prevent the next one. A clear label or a second check does."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"Human error\" as the cause.** Ask why the mistake was easy to make.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-nohands",
    "title": "You have never worked with hardware",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "Say it in one sentence, then prove what carries over, and what you did to close the gap.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "How long do you talk about the gap?",
        "a": "One sentence. Then comes the proof."
      },
      {
        "q": "What do you say about your first weeks?",
        "a": "You follow the procedure, work next to somebody, and ask before you touch what you don't know."
      }
    ],
    "sources": [
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      },
      {
        "title": "Amazon: Interview loop",
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-loop",
        "why": "How Amazon wants examples told."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You have never worked as a hardware technician. Why should we take you?",
        "p": "That's right, I haven't done it as a job. What carries over is how I find a fault: I read the logs, test one thing at a time, and write down what I found. For example, [one true case, with its result]. To close the gap, I have [what you really did, such as taking a PC apart and building it again]. In my first weeks, I'd follow the procedure, work next to somebody with experience, and ask before I touch something that I don't know. I know that this job also means [shifts, lifting and hours on your feet], and I'm fine with that.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Admit the gap in one sentence, and don't say sorry.",
          "Give one true case that shows how you find a fault.",
          "Name one thing that you really did with hardware.",
          "Say how you would learn safely in the first weeks.",
          "Show that you know the physical side of the job."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Isn't this job below your level?** \"It's a different job, and not a smaller one. I can't do yet what your technicians do. I want to learn it from the start, and my experience helps me with logs and the network.\"",
          "**How long until you can work alone?** \"That depends on your sign-off rules, so I don't want to guess. I'd like to know which tasks a new person learns first.\" Then name one thing that you once learned fast, and how long it took.",
          "**What will be hardest for you?** One true thing that isn't dangerous, such as working fast with my hands at first. Then what you do about it.",
          "**What did you do with your own hands?** Only what is true. Say what went wrong, and what you learned. The question \"Hands-on practice without server hardware\" has four small exercises.",
          "**Which data center equipment have you worked with?** Name only what you really touched. Then say: \"I haven't worked with [the rest, such as chillers]. I know what they do: a chiller cools the water that takes the heat out of the building. I'd leave them to the facilities team.\""
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"It's just like software.\"** To a technician, that sounds as if you don't know the work.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Practice that you didn't do.** The next question is about a detail of it.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-travel",
    "title": "Travel between the sites",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/91-technician-coverage-2026-12-29.md",
    "sub": "The posting asks for it. Say your true answer, and ask how often and how it is paid.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What do you ask after your yes?",
        "a": "How often, how far, and how the time and the miles are paid."
      }
    ],
    "sources": [
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      },
      {
        "title": "US Department of Labor: Travel time (Fact Sheet 22A)",
        "url": "https://www.dol.gov/agencies/whd/fact-sheets/22A-flsa-travel-time",
        "why": "Home to work isn't work time. Travel between sites during the day is."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "Can you travel to our other sites, and do you have a way to get there?",
        "p": "[Your true answer, such as: Yes. I have a license and a car.] I read in the posting that the job includes work at other active sites, and that some can be more than 50 miles away. [Your true limit, if you have one.] How often does that happen for this team? And how are the time and the miles paid?",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Begin with a true yes, or with your true limit.",
          "Show that you read the posting: other sites, some of them more than 50 miles away.",
          "Ask how often, and how long before you hear about it.",
          "Ask how the time and the miles are paid."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Your training could be at another site for some weeks. Is that okay?** Say what is true for you. If you need notice, say how much: \"Yes, if I know it [number] weeks before.\"",
          "**What if you are called at night, to a site that is farther away?** \"I'd go if I'm on call for it. How is that planned here, and who covers which sites?\"",
          "**Is the time for travel paid?** In the US, the normal way from home to work isn't paid time. Travel from one site to another during the workday is, and so is a one-day job in another city, apart from your normal way. For the rest, ask for the rule of the team."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**A quick yes, without knowing how far and how often.** You will have to keep it.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-reboot",
    "title": "A server that restarts by itself",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "diag",
      "hardware"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/93-technician-final-gap-check-2026-12-29.md",
    "sub": "Find the pattern first, save the logs, and prove the repair with time.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "The server ran for one day without a restart. Is it repaired?",
        "a": "Not if it used to restart twice a week. It has to run longer than the longest gap before."
      },
      {
        "q": "Why save the log before you touch anything?",
        "a": "It shows what happened just before the restart, and later steps can hide or delete it."
      }
    ],
    "sources": [
      {
        "title": "Lenovo ThinkSystem SR650 V3: Intermittent problems",
        "url": "https://pubs.lenovo.com/sr650-v3/intermittent_problems_rack_tower",
        "why": "The event log, the watchdog timer, and memory or processor errors as causes of restarts."
      },
      {
        "title": "journalctl manual page",
        "url": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
        "why": "How to read the log of the start before."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "A server restarts by itself twice a week. How do you find the cause?",
        "p": "First I ask since when, how often, and what is the same each time: the hour, the load, or work at the rack. I save the event log of the BMC and the system log from before the restart, and compare the times. If the neighbors restart too, I look at the power they share. If it is only this server, I check both cords and power supplies, the fans and the temperature, and the memory errors. I change one thing at a time. It is fixed when it runs clearly longer than the longest gap before.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Look for a pattern: since when, how often, at which hour, under which load.",
          "Save both logs, the one of the BMC and the one of the system, and compare their times with the restarts.",
          "Ask if the neighbors restart too. If they do, look at the power they share.",
          "Check power, heat and memory of this server, one change at a time.",
          "It is repaired only when it runs longer than the longest gap before."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**The log is empty. What does that tell you?** The server stopped before it could write anything. That fits a loss of power, but it doesn't prove it. I look at the cords, the supplies and the power strip, and I compare the times with other servers on the same feed. If I find nothing, I escalate with the list of times.",
          "**Which command shows the log from before the restart?** `journalctl -b -1` shows the log of the start before, if the server keeps its logs. `last reboot` lists the starts with their times.",
          "**Can software cause it?** Yes. A crash of the system or an update can restart it. A watchdog is a timer that restarts a server that hangs. So I ask the owner what changed, before I replace parts.",
          "**The customer needs the server now. What do you do?** I tell the owner that it can restart again at any time, and what I know so far. They can move the work to another server. Then I test this one without risk."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Replacing parts at once.** Without a pattern you can't tell which part it was, and a quiet day proves nothing.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-half",
    "title": "Half of a new rack has no network address",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "linuxnet",
      "rack"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/93-technician-final-gap-check-2026-12-29.md",
    "sub": "Half is a clue: find what the bad ones share.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Every second server has no address. What does the pattern say?",
        "a": "The bad ones probably share something, for example the same switch or the same group of ports."
      },
      {
        "q": "The link is up, but there is no address. Is the cable proven good?",
        "a": "No, but look at the VLAN of the port and at the free addresses first, and compare with a server that works."
      }
    ],
    "sources": [
      {
        "title": "Cisco: Troubleshoot switch port and interface problems",
        "url": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html",
        "why": "The states of a port, and what to check at each end."
      },
      {
        "title": "systemd.network manual page",
        "url": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html",
        "why": "When a Linux server gives itself an address, and when it doesn't."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "In a new rack, half of the servers get no network address. What do you do?",
        "p": "Half is a clue. I write down which servers work and which don't, and I look for what the bad ones share: a switch, a group of ports, a VLAN, or cables from one box. Then I take one bad server. If it has no link, I check the cable, the optic and the port. If the link is up, I compare its switch port with a good one: is it the same VLAN, and are there free addresses? I change one thing at a time. The network team gets the list, the ports and my tests.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Write down which servers work, and look for the pattern.",
          "Find what the bad ones share: switch, ports, VLAN or cables.",
          "Take one bad server, and look at its link first.",
          "If the link is up, compare the VLAN of its port with a good port, and ask if there are free addresses.",
          "Give the network team the list, the ports and the tests."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Which half is it: every second server, or all servers at the top?** Every second one can mean that they go to the other switch. All at the top can mean one group of ports or one bundle of cables. I compare the pattern with the cable plan before I touch anything.",
          "**How do you prove that it is the port and not the server?** I ask for approval and connect the bad server to a port that works. If it gets an address there, the fault is in the first port or its cable. If it doesn't, I look at the server. Then I put everything back and write it down.",
          "**How do you see on a Linux server that it has no address?** `ip addr` lists the ports with their addresses. Without an answer from DHCP, a Linux server often shows no IPv4 address at all. A Windows computer gives itself one that starts with 169.254.",
          "**Now all servers have an address, but they can't start the installation. What next?** The address part works. So I check the next step: does the server start from the network, and does it reach the server with the installation files? I compare it with a server that works."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Changing cables at random.** Half of a rack rarely has bad cables. Look for the one thing that the bad servers share.",
        "tier": "more"
      }
    ]
  },
  {
    "id": "dct-unsure",
    "title": "You don't know the answer",
    "roles": [
      "dc-tech"
    ],
    "topics": [
      "hiring"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "order": 5,
    "from": "research/93-technician-final-gap-check-2026-12-29.md",
    "sub": "Say what you know, say what you don't, and say how you would find out.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "What are the three parts of the answer?",
        "a": "What I know, what I don't know, and what I would do next."
      },
      {
        "q": "Why not give a guess as a fact?",
        "a": "The next question shows it. At a real server, a wrong guess can take a customer down."
      }
    ],
    "sources": [
      {
        "title": "Amazon: Leadership Principles",
        "url": "https://www.aboutamazon.com/about-us/leadership-principles",
        "why": "Learn and Be Curious, Earn Trust, and Dive Deep."
      },
      {
        "title": "Amazon: Data Center Technician, Sterling, Virginia (posting)",
        "url": "https://atoz.amazon/en-us/jobs/job/10632148",
        "why": "The duties that this question comes from (read 2026-12-29)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "I ask about a part or an error that you have never seen. What do you say?",
        "p": "I say it plainly: \"I haven't worked with that, so I won't guess.\" Then I think out loud: what the name tells me, and what it is close to. Then my next steps. I would check how many servers are affected, read the log, and open the maker's guide for this model. I would change nothing until I know what the step does. If the time in the ticket runs out, I would call the senior technician and say what I found.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "I say plainly that I haven't worked with it.",
          "I think out loud: what the name says, and what I know that is close to it.",
          "I name the first checks that change nothing: how many are affected, the log, the guide.",
          "I say when I would stop and call somebody, and what I would tell them."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Please guess anyway. What do you think it is?** \"My guess is [your idea], because [your reason]. I would check it with [one test that changes nothing] before I act.\" So it stays a guess, with a way to test it.",
          "**It is 3 AM, and nobody answers. What now?** I keep to what I am trained and allowed to do. I use the list of people to call, and go to the next name. If something is dangerous, I follow the emergency procedure. I write down what I saw and whom I called, with the times.",
          "**What did you not know at first in your last job, and how did you learn it?** \"[What I didn't know.] I needed it for [task] by [date]. I read [source], tried it on [a safe place], and asked [person] about [one point]. After [time], I could do it alone.\" Use a true example."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**A long answer that hides the gap.** The interviewer usually notices. One honest sentence and three good steps are better.",
        "tier": "more"
      }
    ]
  }
]);
