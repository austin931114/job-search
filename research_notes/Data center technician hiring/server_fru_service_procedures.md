# Rack server components, FRUs and part-replacement procedures (vendor service manuals)

Research date 2026-12-16. Evidence tags used below:
- **[FETCHED]** = I fetched the vendor page or spec and read the text.
- **[SEARCH]** = text came from a search-result summary of a vendor page. The page itself was not readable by me (dell.com returned HTTP 403; HPE support pages are JS-rendered and returned empty; large Supermicro PDFs exceeded the fetch size limit). Re-check the wording against the page before quoting it verbatim in a question.
- **[3RD-PARTY]** = not vendor-hosted. None are relied on for facts below unless flagged.

Coverage is uneven. Lenovo SR650 V3 and Supermicro (X14DBT, SYS-822GA, X13 memory guide) are well covered. Open Rack V3 is covered from the primary OCP PDFs. Dell and HPE are mostly [SEARCH]. Inspur/IEIT and xFusion/Huawei are thin (see Not answered).

---

## 1. Parts of a 1U/2U two-socket rack server and vendor names

### Takeaway
Every vendor has the same building blocks (CPUs under heat sinks, DIMMs, hot-swap drives on a backplane, redundant PSUs, fan modules, risers/PCIe/OCP NIC, RAID/HBA, boot device, CMOS coin cell, BMC). The branded names differ: iDRAC / PERC / BOSS (Dell), iLO / Smart Array / Smart Storage Battery (HPE), XClarity Controller = XCC (Lenovo), BMC/IPMI (Supermicro), iBMC (Huawei/xFusion).

### Cited Findings
- Lenovo SR650 V3 hardware-replacement procedure list (2U, 2-socket) names the parts a technician sees: hot-swap drive, air baffle, CMOS battery (CR2032), front adapter cage, front OCP module, front PCIe adapter and riser card, front/middle/rear drive backplane, front I/O module, GPU, heat sink Torx T30 nut, internal RAID/HBA/expander adapter, intrusion switch, M.2 drive and M.2 backplane, management NIC adapter, memory module, MicroSD card, power supply unit, processor and heat sink (trained technician only), RAID flash power module, rear OCP module, rear PCIe adapter and riser assembly, security bezel, system board assembly (trained technician only), system fan, system fan cage, top cover. [FETCHED] — [Lenovo SR650 V3 "Hardware replacement procedures"](https://pubs.lenovo.com/sr650-v3/hardware_replacement_procedures)
- Lenovo's BMC is "XClarity Controller" (XCC): the front-panel System ID LED can be toggled "through XClarity Controller", and the SR650 V3 has an "XCC system management port". [FETCHED] — [Lenovo SR650 V3 Front operator panel LEDs](https://pubs.lenovo.com/sr650-v3/server_front_panel_leds) ; [XCC system management port LEDs](https://pubs.lenovo.com/sr650-v3/xcc_syst_mgmt_led)
- Lenovo calls the RAID cache backup part the "RAID flash power module" (SR650 V3), and the PSU "Power supply unit". [FETCHED] — same hardware replacement page above.
- Dell R660: the Installation and Service Manual (r660_ism_pub) contains procedures for BOSS-N1 module (removing/installing), memory module, system board, Easy Restore, service tag update. BOSS = Boot Optimized Storage Solution (Dell's name; the manual calls the R660 part "BOSS-N1 module"). [SEARCH] — [Dell R660 ISM, Removing the BOSS-N1 module](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/removing-the-boss-n1-module?guid=guid-d5288847-6bc5-4f2f-a560-e5d2d5cb1530&lang=en-us)
- Dell R660 has 32 DIMM sockets total, 16 per processor, eight channels per processor with two sockets per channel; processor 1 uses A-series sockets, processor 2 B-series; channel A pairs slots A1 and A9. [SEARCH] — [Dell R660 ISM, General memory module installation guidelines](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/general-memory-module-installation-guidelines?guid=guid-841ca5c9-cf8d-4c22-9ea0-761296b8c5d7&lang=en-us)
- HPE: the DL380 Gen11 guide set includes "DIMM label identification", "DIMM slot locations", "Systems Insight Display", drive cages and backplanes, fans, OCP 3.0 adapter, and "Removing and replacing the HPE Smart Storage Battery" (older-generation page found). [SEARCH] — [HPE DL380 Gen11 Maintenance and Service Guide, sd00002447en_us](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002447en_us&docLocale=en_US) ; [HPE Smart Storage Battery replacement](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002561en_us&page=GUID-2965019C-FCF4-47A9-8A78-56C9276C8254.html&docLocale=en_US)
- HPE DL380 Gen11 Maintenance and Service Guide current edition: Part Number 30-3673C302-019, Edition 19, published June 2026. [FETCHED front matter] — [HPE API doc sd00002447en_us](https://support.hpe.com/hpesc/public/api/document/sd00002447en_us)
- HPE: the battery (energy pack) protects the flash-backed write cache (FBWC) of the storage controller during an unplanned power outage; when battery output is disabled the Smart Array cache is also disabled. [SEARCH] — [HPE notice on Smart Storage Batteries](https://support.hpe.com/hpesc/public/docDisplay?docId=a00069090en_us&docLocale=en_US)
- Supermicro: BMC heartbeat LED ("LEDBMC") blinking green = BMC functioning normally on X13 boards; IPMI header JIPMB1; Supermicro points to a BMC/IPMI X13/H13 user guide. [SEARCH] — [Supermicro X13DEI manual MNL-2509](https://www.supermicro.com/manuals/motherboard/X13/MNL-2509.pdf) ; [BMC IPMI X13 H13 guide](https://www.supermicro.com/manuals/other/BMC_IPMI_X13_H13.pdf)
- Huawei/xFusion: the 2288H V7 uses an iBMC with one dedicated management GE network port. [SEARCH] — [xFusion FusionServer 2288H V7 product page](https://www.xfusion.com/en/product/rack-server/fusionserver-2288h-v7)

### Inferences
- A question on "which controller is the out-of-band BMC" can safely use: iDRAC = Dell, iLO = HPE, XCC = Lenovo, BMC/IPMI = Supermicro, iBMC = Huawei/xFusion. The iLO/iDRAC names I confirmed only indirectly via the manual page titles and snippets; Dell iDRAC appears in Dell KB titles ("How to Determine if iDRAC is Available"), iLO appears in the HPE drive-alert article.
- Dell/HPE/Lenovo rebranded "boot SSD pair" products: Dell BOSS, HPE NS204i-u (HPE NS204i-u Boot Device LED definitions page exists in the DL380 Gen11 guide), Lenovo M.2 drive and backplane.

### Gaps
- Inspur/IEIT BMC naming (generally "Inspur BMC"/ISBMC) not confirmed from vendor docs.
- PERC and iDRAC component pages for R660 not readable (dell.com 403).

---

## 2. CRU vs FRU; hot-swap vs cold

### Takeaway
Lenovo prints the clearest definitions (T1 CRU, T2 CRU, FRU, plus "C" consumable) in its Parts list. HPE uses Customer Self Repair (CSR) categories Mandatory / Optional / No. Hot-swap = drives, redundant PSUs, fans (vendor-specific time limits); DIMMs, CPUs, system board, risers, coin cell are cold-service (power off, unplug).

### Cited Findings
- Lenovo definitions: "T1: Tier 1 customer replaceable unit (CRU). Replacement of Tier 1 CRUs is your responsibility."; "T2: Tier 2 customer replaceable unit (CRU). You may install a Tier 2 CRU yourself or request Lenovo to install it..."; "F: Field replaceable unit (FRU). FRUs must be installed only by trained service technicians."; "C: Consumable and Structural parts." [FETCHED] — [Lenovo SR665 Parts list](https://pubs.lenovo.com/sr665/parts_list). (The SR650 V3 parts_list landing page I fetched is only an index; the definitions are on the model-specific sub-pages; the SR665 wording matches the same Lenovo template, also seen in [SR635 V3](https://pubs.lenovo.com/sr635-v3/parts_list.html) via search.)
- Lenovo SR665 part tiers: T1 = 2.5/3.5-inch drives, drive backplanes and cages, power supply unit, memory module, fan module and fan cage, risers, PCIe/OCP adapters, RAID super capacitor module, air baffles, top cover, security bezel, front I/O assembly, rack latches. T2 = 7mm drive backplanes, M.2 retainer clip. F = processor, heat sinks, system board, chassis, M.2 adapter and M.2 drive, TPM adapter (China only). The CMOS battery is "C" (consumable). [FETCHED] — [Lenovo SR665 Parts list](https://pubs.lenovo.com/sr665/parts_list). Tiers differ per model: SR250 V2 lists fans and RAID adapter as T1 and system board as FRU [SEARCH, same page family].
- Lenovo SR650 V3 list labels "Processor and heat sink replacement (trained technician only)" and "System board assembly replacement (trained technician only)" and "Lenovo Neptune Processor Direct Water Cooling Module replacement (trained technicians only)". [FETCHED] — [Hardware replacement procedures](https://pubs.lenovo.com/sr650-v3/hardware_replacement_procedures)
- Lenovo hot-swap marking: "orange on a component or an orange label on or near a component indicates that the component can be hot-swapped" (not PSUs); "PSU with a release tab is a hot-swap PSU."; "The red strip on the drives, adjacent to the release latch, indicates that the drive can be hot-swapped". [FETCHED] — [Lenovo SR650 V3 Installation Guidelines](https://pubs.lenovo.com/sr650-v3/installation_guidelines)
- Lenovo: "You do not have to turn off the server to remove or install hot-swap power supplies" but if it is the only PSU installed it is non-hot-swap, so turn the server off first. [FETCHED] — [Installation Guidelines](https://pubs.lenovo.com/sr650-v3/installation_guidelines) ; [Remove a hot-swap power supply](https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply)
- Lenovo: memory module removal/installation requires power off and cord disconnect; CMOS battery removal requires "Power off the server and peripherals, and disconnect all power cords and external cables." [FETCHED] — [Remove a memory module](https://pubs.lenovo.com/sr650-v3/remove_a_memory_module) ; [Remove the CMOS battery](https://pubs.lenovo.com/sr650-v3/remove_the_cmos)
- HPE CSR categories (older HP/HPE guide text, not the DL380 Gen11 page): Mandatory = "require customer replacement ... typically have tool-less access, consist of a single assembly part, require minimal cabling, and have plug-and-play configuration"; Optional = "You can optionally elect to replace these parts. They might require tools, the removal of other parts, more involved cabling, or potential configuration/setup following replacement"; non-CSR parts are identified as "No" and replaced by an authorized service provider. [SEARCH] — [HP CSR FAQ](https://www.hp.com/go/csr-faq) ; [HPE community post](https://community.hpe.com/t5/your-questions-about-the-hpe/checking-eligibility-for-customer-self-repair-parts-replacement/td-p/7016316). The DL380 Gen11 guide has a "Customer self repair" page (GUID-01580CA7-...) that I could not read. — [HPE DL380 Gen11 Customer self repair](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002447en_us&page=GUID-01580CA7-B17E-40A3-9141-D4522D8A8016.html&docLocale=en_US)
- Dell R660: DDR5 memory sockets are "not hot pluggable" (cold service). Control panel is a service-technician-replaceable part only. BOSS-N1 replacement video says power off and remove system cover first. [SEARCH] — [Dell R660 ISM memory guidelines](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/general-memory-module-installation-guidelines?guid=guid-841ca5c9-cf8d-4c22-9ea0-761296b8c5d7&lang=en-us) ; [Dell R660 ISM control panel](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/control-panel?guid=guid-92c65f05-fb0a-4236-9720-cef17bb1e717&lang=en-us)
- Supermicro: DDR5 DIMMs "are not hot-swappable", disconnect power at least 20 seconds before inserting or removing. [SEARCH] — [Supermicro X13 manual](https://www.supermicro.com/manuals/motherboard/X13/MNL-2509.pdf)

### Inferences
- Generic classification safe for questions: hot-swap = drives (with RAID/redundancy), redundant PSUs, fan modules (with time limits); cold = DIMMs, CPUs/heat sinks, system board, risers/PCIe cards, backplanes (generally), coin cell.
- Lenovo calls DIMMs and fans T1 CRUs while calling CPU, heat sink and system board FRUs, which is a good contrast item. Note Lenovo also lets DIMM be replaced only with power off, so "CRU" does not imply "hot-swap".

### Gaps
- Dell's own CRU/FRU definition text was not retrievable (dell.com 403). HPE's Gen11 CSR page unreadable.

---

## 3. Documented step order for replacements

### Takeaway
All vendors follow: read safety/ESD, prepare (power off / unplug where cold), open server, remove part, install new part, close, reconnect, power on, verify. Lenovo SR650 V3 pages gave exact wording; Dell/HPE came as summaries.

### 3a. Hot-swap drive (Lenovo SR650 V3) [FETCHED]
1. If the security bezel is installed, remove it first.
2. Slide the release latch to unlock the drive handle.
3. Grasp the handle and slide the drive out of the bay.
4. Install a new drive or a drive filler in the bay.
- Attentions: back up RAID configuration before removing any RAID array component; back up important data; disable NVMe SSDs through the OS first; have drive bay fillers ready; "Do not run the server for more than two minutes with any drive bay empty (no drive or filler installed)."
— [Lenovo SR650 V3 Remove a hot-swap drive](https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_drive)
- HPE (alert article, not the Gen11 guide): identify the drive with the UID/Locate function in SSA or iLO, hot-swap it if in a redundant array, and wait for the rebuild to reach 100% before rebooting. [SEARCH] — [HPE predictive failure advisory sf000115995](https://support.hpe.com/hpesc/public/docDisplay?docId=sf000115995en_us&docLocale=en_US)

### 3b. Redundant PSU (Lenovo SR650 V3) [FETCHED]
1. If a cable management arm (CMA) is installed, adjust it to reach the PSU bay (press stop bracket, rotate open, rotate CMA away).
2. Disconnect the power cord(s) (AC: both ends; -48 V DC: unplug at outlet, loosen terminal-block captive screws, insulate wire terminals).
3. Press the release tab toward the handle and pull the handle to slide the PSU out.
4. Install a new PSU or PSU filler; "Both bays must be occupied for proper cooling."
- Note: "If the unit is the only power supply installed, it is non-hot-swap, so you must turn off the server." With two PSUs, replace one at a time; do not disconnect the second unit's cord until the power output LED on the first replaced unit is lit.
— [Lenovo SR650 V3 Remove a hot-swap power supply](https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply)
- Supermicro 1U SYS-111AD-WRN2 PSU procedure: check PSU LED, power down and unplug, release latch, swap, check LED again and check status through remote management; replacement PSU should match the exact model. [SEARCH] — [Supermicro MNL-2705](https://www.supermicro.com/manuals/superserver/1U/MNL-2705.pdf)
- Dell: PSU firmware update shows blinking green; do not unplug during it ("if firmware update is interrupted, the PSUs will not function"); hot-plugging a mismatched PSU gives five green blinks then off. [SEARCH] — [Dell R660 ISM PSU indicator codes](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/power-supply-unit-indicator-codes?guid=guid-d639eb0b-b236-4c16-92c9-7116d44b93d6&lang=en-us)

### 3c. Fan (Lenovo SR650 V3) [FETCHED]
1. Slide the server out on its rails or remove from rack.
2. Remove the top cover.
3. Grasp the top of the fan and lift it out.
- Quotes: "When removing a hot-swap fan without powering off the server, do not touch the system fan cage." "With power on, complete the replacement within 30 seconds to ensure proper operation."
- Safety statements printed: S033 "Hazardous energy present. Voltages with hazardous energy might cause heating when shorted with metal"; S017 "Hazardous moving fan blades nearby. Keep fingers and other body parts away."
— [Lenovo SR650 V3 Remove a system fan](https://pubs.lenovo.com/sr650-v3/remove_the_system_fan)

### 3d. DIMM
Lenovo SR650 V3 [FETCHED] — [Remove a memory module](https://pubs.lenovo.com/sr650-v3/remove_a_memory_module) ; [Install a memory module](https://pubs.lenovo.com/sr650-v3/install_a_memory_module):
1. Power off server and peripherals; disconnect power cords and all external cables. Quote: "Make sure to remove or install memory module 20 seconds after disconnecting power cords from the system."
2. Slide the server out of the rack (or remove it); remove top cover; remove air baffle or middle drive cage if present; locate the slot.
3. (Install) touch the static-protective package to an unpainted surface on the server, then place the module on a static-protective surface.
4. Gently open the retaining clip on each end of the slot (clip warning: "handle the clips gently").
5. (Remove) grasp the module at both ends and lift it out. (Install) align and place with both hands, press both ends straight down until the clips lock ("snap into the locked position").
6. A slot must hold a module or a memory module filler.
- ESD: "Always wear an electrostatic-discharge strap"; "Never touch the gold memory module connector contacts"; do not bend, twist, drop; no metal tools; do not hold two or more modules together; "If there is a gap between the memory module and the retaining clips, the memory module has not been correctly inserted."
- Lenovo pages do not mention a key notch.

Supermicro X14SBM (board manual, DDR5) [FETCHED] — [DIMM Installation](https://www.supermicro.com/support/manuals/product/motherboard/x14sbm/Content/component-installation/memory-support-installation/dimm-installation.htm):
1. Fill slots per the population table.
2. Push the release tabs outward on both ends of the slot to unlock.
3. Match the DIMM's key to the slot's receptive point.
4. Line up the end notches with the receptive points at the slot ends.
5. Press both ends straight down until it snaps in.
6. Push release tabs inward to the lock positions.
- "Do not use excessive force when pressing the release tabs." The page gives no wait time or removal steps.

Dell R660 [SEARCH] — [Removing a memory module](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/removing-a-memory-module?guid=guid-c9aac65c-06a8-4cd7-b0c5-2aad77af39f1&lang=en-us): prerequisites = safety guidelines, "Before working inside your system", remove air shroud. Warning is a hot-surface one: memory modules are hot to touch for some time after power-off; allow to cool (no fixed time found). "Simultaneously press the ejectors on both ends of the memory module socket to fully open." Handle only by card edges, do not touch the middle or metallic contacts. Install a memory blank in any unoccupied socket (manual cites TDP >= 250 W for permanent removal).

HPE DL380 Gen11 [SEARCH] — [Power down the server](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002447en_us&page=GUID-5F873396-CFDE-4549-9F5E-B702DC80C4B6.html): back up critical data before power-down; in standby auxiliary power is still provided and the system power LED should be amber; remove all power by disconnecting each power cord from source and server. HPE caution: before replacing a DIMM, backplane, expansion card, riser board or similar, first make sure the component is firmly seated in its slot. The DIMM-specific page was not readable.

### 3e. CPU and heat sink (Lenovo SR650 V3, trained technician only) [FETCHED]
Install page — [Install a processor and heat sink](https://pubs.lenovo.com/sr650-v3/install_the_microprocessor):
1. Record/move the processor identification label to the new heat sink.
2. Seat the processor in the new carrier (carrier handle closed; align the triangular marks).
3. Apply thermal grease: reusing heat sink with new processor = wipe old grease with alcohol pad, apply four evenly spaced dots, about 0.1 ml each. Reusing processor with a new heat sink: heat sink already has grease; check manufacturing date is within two years or wipe and reapply.
4. Assemble the PHM: align the heat sink label's triangular mark with the carrier and processor marks; press until the clips at all four corners engage.
5. Rotate the anti-tilt wire bails inward; align triangular mark and four Torx T30 nuts with the socket posts; insert PHM; rotate bails outward until they engage socket hooks.
6. "Fully tighten the Torx T30 nuts in the installation sequence shown on the heat-sink label." Torque 0.9-1.3 N·m (8-12 in-lb).
- Warnings: "Do not touch the processor socket or processor contacts." (skin oil can cause connection failures); "Do not allow the thermal grease on the processor or heat sink to come in contact with anything."; install one PHM at a time starting with first socket; keep empty sockets covered.
Remove page: fully loosen the Torx T30 captive fasteners in the removal sequence on the heat-sink label, then lift the PHM; if stuck, loosen further and retry. [SEARCH] — [Remove a processor and heat sink](https://pubs.lenovo.com/sr650-v3/remove_the_microprocessor)
- Dell R660 PHM [SEARCH]: set the anti-tilt wires to the unlocked (inward) position; do not press down on heat sink fins; a Dell video transcript gave Torx T30 at 8 in-lbf (verify). Source for the above: [Dell R660 ISM system board / PHM search results](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/removing-the-system-board?guid=guid-e3658be0-8fd9-425a-bdca-eaaeb1f62d84&lang=en-us)

### 3f. System board (TPM, service tag/serial restore, firmware)
- Dell R660: Easy Restore restores "your service tag, license, UEFI configuration, and the system configuration data" after replacing the system board; if BIOS detects a new board and the service tag in the backup flash device, it prompts for restore. If Easy Restore fails, enter the service tag in System Setup: only possible when the Service Tag field is empty, and "Once the service tag is entered, it cannot be updated or changed. Incorrectly entered service tag will lead to system board replacement." TPM Module "must be replaced only while installing new system board". Dell sequence also: update BIOS and iDRAC versions, re-enable TPM, import iDRAC Enterprise license if not using Easy Restore. [SEARCH] — [Restoring the system using Easy Restore](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/restoring-the-system-using-easy-restore?guid=guid-8fd5c2fb-d74d-446f-8405-c20d1a00b80d&lang=en-us) ; [Manually update the service tag](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/manually-update-the-service-tag?guid=guid-01354ca3-edd7-4221-a073-89cdfafe4d8a&lang=en-us) ; [Dell KB 000142633](https://www.dell.com/support/kbdoc/en-us/000142633/dell-poweredge-how-to-restore-the-service-tag-using-easy-restore)
- Lenovo: after replacing the board assembly, "Update the Vital Product Data (VPD)": machine type, serial number and system model are required; asset tag and UUID optional. Then TPM/TCM policy must be set to match the original board (a new board ships with policy "undefined"; wrong setting can make the board unusable). Secure Boot optional. System board replacement is "trained technician only". [SEARCH] — [Lenovo SR650 V3 Update the VPD](https://pubs.lenovo.com/sr650-v3/update_vpd) ; [Update machine type and serial number](https://pubs.lenovo.com/sr650/updating_machinetype_sn) ; [Enable TPM/TCM](https://pubs.lenovo.com/sr650/enable_tpm)
- HPE: Gen11 guide sections include "Updating firmware or system ROM" (title only seen). [SEARCH] — [HPE Updating firmware or system ROM](https://portal-iam-ext-pro.it.hpe.com/hpesc/public/docDisplay?docId=sd00002447en_us&page=GUID-ADC6981D-2F35-4469-9FED-2F72FBD883CD.html&docLocale=en_US). No HPE serial-number restore text retrieved.

### 3g. Coin cell (CR2032)
- Lenovo SR650 V3 [FETCHED] — [Remove the CMOS battery (CR2032)](https://pubs.lenovo.com/sr650-v3/remove_the_cmos): 1 slide server out/remove from rack; 2 remove top cover; 3 remove parts/disconnect cables blocking access; 4 locate battery; 5 note which end is positive; 6 pry battery out with a flat-blade screwdriver; 7 lift it out; 8 install new; 9 dispose per local regulations. S004 text: "The battery contains lithium and can explode if not properly used, handled, or disposed of." Do not throw or immerse in water, do not heat above 100 C (212 F), do not repair or disassemble. Attention: do not tilt or push with excessive force; improper removal might damage the socket, which could require replacing the system board assembly. Install: positive side faces up (via search summary of install page [SEARCH] — [Install the CMOS battery](https://pubs.lenovo.com/sr650-v3/install_the_cmos)), then reconfigure the server and reset system date and time.
- Lenovo classes the CMOS battery as "C" (consumable) in the SR665 parts list. [FETCHED]

### Inferences
- Quoted numeric facts usable for questions (Lenovo): 20 seconds after unplugging for DIMM; fan swap within 30 seconds with power on; no more than two minutes with an empty drive bay; Torx T30; 0.9-1.3 N·m; four dots of ~0.1 ml thermal grease; grease heat sink within two years.
- Contrast items: Lenovo says DIMM wait is 20 s after cord removal; Supermicro says at least 20 s; Dell warns about hot surfaces without a number.

### Gaps
- No readable HPE or Dell step lists for DIMM/CPU/fan/PSU. No "team lift" or "wait 2 minutes/hot surface" printed warnings fetched from Dell/HPE. HPE "hot surface" text not confirmed.

---

## 4. LED meanings (exact colours and blink patterns)

### Takeaway
Same function, different colours per vendor. Dell: green/amber activity-status pair on drive, solid blue/blinking blue health vs ID. HPE: amber/blue fault-locate and green online-activity. Lenovo: green power, yellow error, blue ID. Supermicro: one multi-purpose "Information LED" with red/blue patterns by Hz.

### 4a. Drive carrier LEDs
- Dell PowerEdge (R660 manual and Dell KB; RAID/backplane drives): two LEDs per drive; "Blinks green two times per second" = identifying drive or preparing for removal; "Blinks green, amber, and turns off" = predicted drive failure; "Blinks amber four times per second" = drive failure; "Blinks green slowly" = rebuilding; steady green = online; off = ready for removal / not powered. R660 manual note: Storage Spaces Direct manages behavior in S2D deployments. EDSFF E3.S drives use a separate blue/amber scheme. [SEARCH] — [Dell R660 ISM Drive indicator codes](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/drive-indicator-codes?guid=guid-f5042bf9-65dc-4141-93b0-9077cc4d077b&lang=en-us) ; [Dell KB 000413096](https://www.dell.com/support/kbdoc/en-us/000413096/poweredge-what-is-the-meaning-of-leds-on-physical-drives-pd?lang=en)
- HPE Gen11 Basic Drive LED definitions (summary of the Gen11 User Guide page): Fault/Locate LED: solid amber = failed, unsupported or invalid; solid blue = normal and being identified; flashing amber 1/sec = predictive failure alert, replace ASAP; flashing amber/blue = failed or predictive alert plus identified; off = normal. Online/Activity LED (green): solid = online, no activity; flashing 1/sec = rebuilding/RAID migration/erasing/spare activation; flashing 4/sec = normal activity; off = not configured by RAID controller or spare. [SEARCH] — [HPE Basic Drive LED definitions](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002446en_us&page=GUID-4E7D1FD9-DCE3-4430-B9CE-B226417486CA.html&docLocale=en_US)
- Supermicro SYS-822GA-NGR3 (NVMe, RSTe) drive carrier [FETCHED]: Activity LED blue blinking = I/O, blue solid = idle NVMe drive installed, off = idle; Status LED red solid = failure (RSTe); red blinking 1 Hz = rebuild; red two blinks and one stop at 1 Hz = hot spare; red on for 5 s then off = power on; red 4 Hz = identify. — [Supermicro SYS-822GA-NGR3 Drive Carrier LEDs](https://www.supermicro.com/en/support/manuals/product/system/sys-822ga-ngr3/Content/drive-carrier-leds.htm). Older Supermicro SATA/SAS chassis use a green activity LED and red failure LED [SEARCH]; model-specific.
- Lenovo SR650 (older generation docs) via search: green activity solid = powered not active; yellow solid = error; yellow blinking slowly (~1/s) = rebuilding; yellow blinking rapidly (~4/s) = RAID adapter locating. V3-specific drive LED table not retrieved. [SEARCH]

### 4b. PSU LEDs
- Lenovo SR650 V3 [FETCHED] — [Power supply LEDs](https://pubs.lenovo.com/sr650-v3/power_supply_leds): Input status green = has input power / off = no input. Output status off = server off or PSU not working (replace PSU if server on); green = server on and PSU normal; blinking green = standby (zero-output) mode. Power supply error LED: off = normal; yellow = fault (dump FFDC log, escalate).
- Dell R660 PSU codes [SEARCH] — [PSU indicator codes](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/power-supply-unit-indicator-codes?guid=guid-d639eb0b-b236-4c16-92c9-7116d44b93d6&lang=en-us): solid green = valid source and PSU operational; blinking amber = issue with PSU; blinking green = PSU firmware updating; blinks green five times then off = hot-plug PSU mismatch (efficiency, feature set, health, or voltage); not lit = power not connected.
- Supermicro 1U SYS-111AD-WRN2 [SEARCH] — [MNL-2705](https://www.supermicro.com/manuals/superserver/1U/MNL-2705.pdf): PSU LED off = no power input, amber = off or failed, green = on and operating.
- HPE DL380 Gen11 PSU LED table not retrieved.
- Huawei generic (V5/V6 era, not V7): PSU steady green = input and output normal; steady orange = input normal but no output due to protection or component failures. [SEARCH] — [Huawei indicators guidance](https://info.support.huawei.com/hedex/api/pages/EDOC1100413634/FEN1022J/01/resources/en-us_topic_0159773440.html)

### 4c. System health and UID/ID
- Dell R660 system health/system ID [SEARCH] — [System health and system ID indicator codes](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/system-health-and-system-id-indicator-codes?guid=guid-1cd8ef3a-8d2e-42e9-bdf0-61a416bcea9c&lang=en-us): solid blue = on and healthy, ID mode off; blinking blue = ID mode active (press the button to switch back); solid amber = fail-safe mode; blinking amber = fault, check System Event Log.
- HPE DL380 Gen11 (Gen11 guides) [SEARCH] — [Front panel components](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002447en_us&page=GUID-642A6FA5-F589-4B91-BE33-DD6CA55DA367.html&docLocale=en_US): UID LED solid blue = activated; flashing blue 1 Hz = remote management or firmware upgrade in progress; off = UID deactivated. Health LED solid green = normal; flashing green 1 Hz = iLO rebooting; flashing amber = system degraded; flashing red 1 Hz = system critical. Power LED: solid green = on; flashing green 1 Hz = power-on sequence; solid amber = standby; off = no power.
- Lenovo SR650 V3 front operator panel [FETCHED] — [Front operator panel LEDs](https://pubs.lenovo.com/sr650-v3/server_front_panel_leds): Power (green): off = no power or PSU failed; fast blinking (~4/s) = XCC initializing or system-board-assembly power failed; slow blinking (~1/s) = standby; solid = on. Network activity (green): on = connected; blinking = active; off = disconnected (OCP module installed only). System ID (blue): toggled by button or XCC. System Error (yellow): on = error (fan, memory, storage, PCIe, PSU, processor, board); off = off or working correctly.
- Supermicro X14DBT-FAP/-FLAP Information LED [FETCHED] — [Control Panel LEDs](https://www.supermicro.com/en/support/manuals/product/motherboard/x14dbt-flap/Content/led-indicators/control-panel-led-x14dbt-fap.htm): red solid = overheat; red 1 Hz = fan failure; red 0.25 Hz = power failure; red solid with Power LED blinking green = fault detected; blue+red 10 Hz = recovery mode; blue solid = UID activated locally; blue 1 Hz = UID activated through BMC; blue 2 Hz = BMC resetting; blue 4 Hz = BMC setting factory defaults; blue 10 Hz with Power LED blinking green = BMC/BIOS updating; red 4 Hz = leakage event; red 10 Hz = power failure to trigger HPC N Power Mode. WARNING for question writers: Supermicro FAQs give different rates on other chassis (FAQ: quick red = fan fail, slow red = power fail; quick blue = remote UID) [SEARCH] — [Supermicro FAQ 14935](https://supermicro.com/support/faqs/faq.cfm?faq=14935). Always name the model.
- Huawei generic (non-V7): UID blue steady/blinking = locating; health indicator steady green = OK, blinking red 1 Hz = major alarm, blinking red 5 Hz = critical alarm. [SEARCH]

### 4d. NIC link and activity
- Lenovo: front-panel network activity LED, see above [FETCHED].
- Dell, HPE, Supermicro NIC port LED tables not retrieved.

### Gaps
- Dell NIC/system board LED tables; HPE PSU LEDs; Supermicro NIC LED patterns; V7 xFusion indicator tables.

---

## 5. DIMM population rules and slot naming

### Takeaway
Dell: A1-A16 style sockets per CPU with white-then-black release tabs; Supermicro X13: P1-DIMMA1 style, blue slot first, balanced; Lenovo SR650 V3: DIMM numbers 1-16 (CPU 1) and 17-32 (CPU 2); HPE Gen11: slots 1-16 per CPU, white slot first, single DIMM in slot 10.

### Cited Findings
- Supermicro X13/B13 "Fill First" method: "The blue memory slot of each channel is considered the 'first DIMM module' of the channel, and the black slot, the second module"; populate blue slots first, then black; unbalanced populations reduce performance. X13Dxx/B13DEx 16-slot population table: 1 CPU & 1 DIMM = P1-DIMMA1; 2 CPUs & 2 DIMMs = CPU1: P1-DIMMA1, CPU2: P2-DIMMA1; 2 CPUs & 4 DIMMs = P1-DIMMA1 / P1-DIMMG1 and P2-DIMMA1 / P2-DIMMG1; 2 CPUs & 8 DIMMs = A1, C1, E1, G1 on each CPU; 2 CPUs & 16 DIMMs = A1-H1 on each CPU. [FETCHED via local PDF text, Supermicro Memory Config Guide] — [Supermicro X13/B13 memory config guide](https://www.supermicro.com/support/resources/memory/X13_B13_memory_config_guide.pdf)
- Lenovo SR650 V3: "At least one DIMM is required for each processor. Install at least eight DIMMs per processor for good performance." CPU 1 = DIMM 1-16, CPU 2 = DIMM 17-32; slot 0 is furthest from the processor and slot 1 closest. [FETCHED] — [Lenovo SR650 V3 memory module installation rules page](https://pubs.lenovo.com/sr650-v3/memory_module_installation_order) (that exact URL 404'd; the content came from the SR650 V3 Technical rules page returned for a variant URL, so verify the URL in the manual TOC before citing)
- Dell R660: populate white-release-tab sockets before black; allowed counts for single processor in one table = 1, 2, 4, 6, 8, 12 or 16 (another version 1, 2, 4, 8, 16); balanced channels recommended; no mixing different capacities, x4/x8, or 3DS/non-3DS RDIMMs; all DDR5; memory blanks in empty sockets. [SEARCH] — [Dell R660 ISM General memory module installation guidelines](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/general-memory-module-installation-guidelines?guid=guid-841ca5c9-cf8d-4c22-9ea0-761296b8c5d7&lang=en-us)
- HPE DL380 Gen11: 16 slots per CPU in population table; single DIMM goes in slot 10; "White DIMM slots denote the first slot to be populated in a channel"; "DIMMs should only be installed when the corresponding processor is installed". [SEARCH] — [HPE Memory population information](https://support.hpe.com/hpesc/public/docDisplay?docId=sd00002446en_us&page=GUID-1191E206-BC04-4BC2-A07A-B182541F073A.html&docLocale=en_US)
- How a manual identifies a failed DIMM: Lenovo "Memory problems" page exists (SR650) and the front-panel System Error LED lights for memory errors, with XCC and system event logs naming the slot. [FETCHED for LED; page title via SEARCH] — [Lenovo SR650 Memory problems](https://pubs.lenovo.com/sr650/memory_problems). HPE has a "DIMM label identification" page for decoding the DIMM label and iLO reports the slot. Supermicro troubleshooting: swap a single module through all slots to isolate a bad DIMM/slot. [SEARCH]
- HPE advisory notes Gen11 DDR5 PMIC-related DIMM failures may be logged as "Server Critical Fault" in iLO. [SEARCH] — [HPE advisory a00130690en_us](https://support.hpe.com/hpesc/public/docDisplay?docId=a00130690en_us&docLocale=en_US)

### Gaps
- Dell R660 slot-by-slot population order and HPE DL380 Gen11 full table not retrieved. Supermicro 1U/2U X13 slot naming for different board families: only the X13Dxx 16-slot table was read.

---

## 6. Open Compute Project: Open Rack V3 (ORv3)

### Takeaway
ORv3 uses a 48 mm OpenU, a 48 V-class busbar fed by a rack power shelf, and blind-mate hot-swappable rectifiers; IT gear plugs into the busbar instead of using per-server AC PSUs.

### Cited Findings
- ORv3 Base Specification: "The rack supports IT Gear spacing for both 48mm vertical OpenU systems or 44.45mm EIA310-D rack units (RU)." (Rack Option 1, 6.1.2) Revision table: 0.1 6 JUN 2022, 0.2 24AUG22, 1.0 22SEP22; document is the "Open Rack Base Frame V3 Specification". [FETCHED, PDF text] — [OCP Open Rack Base Specification Version 3](https://opencompute.org/documents/open-rack-base-specification-version-3-pdf)
- Spec sets no formal frame width/depth/height requirements ("There are no formal requirements for external dimensions such as depth, height, & width of the frame"); two mechanical versions (Option 1 and Option 2) are acceptable. Busbar geometry in 6.3.1; optional center busbar interfaces in 6.3.3. [FETCHED] — same PDF.
- Electrical: nominal input from the Power Shelf Option 1 = 51 VDC with IT gear accepting 46 V to 52 V; Option 2 = 54 VDC with range 52 V to 56 V. IT gear input connector has 4 required connections: Power path 100 A continuous, Ground path 100 A continuous, Chassis ground 65 A for 2 minutes, Power sense 1.5 A continuous; a fifth may be populated. [FETCHED] — same PDF (section 12.1 and 12.2). Note: the "48 V busbar" is the popular name; the spec text numerically gives 51 V (or 54 V) nominal with 46-52 V acceptance.
- 21-inch IT space: "the IT equipment space is 21" wide, while the rack's column width is 24"" and the OpenU is 48mm vs 44.5 mm traditional RU. [SEARCH] — [OCP "Introducing the Open Rack"](https://www.opencompute.org/news/introducing-the-open-rack/). I did not find "538 mm" for the equipment bay in OCP text; a vendor listing gave 533 mm (21 in). [SEARCH] — [Emcor Enclosures OCP listing](https://www.opencompute.org/marketplace/facilities-physical-infrastructure/emcor-enclosures-open-rack-v3-orv3/). The OCP Power Shelf spec gives the 1OU shelf size 537 mm x 46 mm x 788.7 mm (W x H x D).
- ORv3 frame capacity: Meta Open Rack Frame V3 spec says 44 OpenU or 47 RU of IT gear. [SEARCH] — [Meta Open Rack Frame V3 Specification Rev 1.2](https://www.opencompute.org/documents/open-rack-version-meta-google-docs-rev-1-2-pdf)
- ORv3 Power Shelf spec Rev 1.0 (11/10/2022; file header dated 29 April 2025): Option 1 = 6 x 3 kW PSU, dual cord (2 x 20 A NEC breaker), 1 OU, output "15kW with N+1 and dual cords"; Option 2 = 6 x 3 kW PSU single cord (32 A IEC breaker). Shelf "front mounted anywhere in the Open Rack V3 on OU pitch rails". Rectifiers "plug into the power shelf directly, and they shall be hot swappable while the rack is powered." "All 6 power supplies shall be toollessly accessible from the front"; PMI also front accessible; PSU slot blank required if fewer than 6 PSUs "in order to properly channel airflow"; airflow front-to-back; rear connector is a blind-mate type. [FETCHED] — [OCP Open Rack V3 Power Shelf Rev 1.0.1](https://www.opencompute.org/documents/ocp-open-rack-v3-power-shelf-rev-1-0-1-pdf/)
- Servicing difference (derived from the specs, see Inferences): ORv3 power shelf and rectifiers are serviced from the front, and nodes use the shared busbar rather than a per-node PSU cord.

### Inferences
- Compared with a 19-inch server where the PSUs are in the server rear and a CMA needs managing, an ORv3 sled has no PSU of its own; power comes from the busbar and the failed rectifier is swapped at the shelf, toollessly, while the rack stays powered. I found no OCP document describing sled removal procedure itself.

### Gaps
- No primary text found for "21 inch = 538 mm" equipment width, nor for sled hot-swap/service-aisle procedures.

---

## 7. Post-replacement checks listed in manuals

### Takeaway
Manuals point to: PSU/status LEDs, management controller logs (iDRAC/iLO/XCC/BMC), firmware update, RAID rebuild/cache status.

### Cited Findings
- Lenovo: "Complete the parts replacement" is the final step in each procedure; after CMOS battery install "you must reconfigure the server and reset the system date and time". After system board replacement update VPD and set TPM policy. [FETCHED/SEARCH] — [Lenovo SR650 V3 Hardware replacement procedures](https://pubs.lenovo.com/sr650-v3/hardware_replacement_procedures)
- Lenovo front panel System Error LED: check XClarity Controller and system event logs, look for other lit LEDs, save log. [FETCHED] — [Front operator panel LEDs](https://pubs.lenovo.com/sr650-v3/server_front_panel_leds)
- Dell: after system board replacement update BIOS and iDRAC, re-enable TPM, import iDRAC license; for fault (blinking amber) check the System Event Log. [SEARCH] — [Dell R660 ISM Easy Restore](https://www.dell.com/support/manuals/en-us/poweredge-r660/r660_ism_pub/restoring-the-system-using-easy-restore?guid=guid-8fd5c2fb-d74d-446f-8405-c20d1a00b80d&lang=en-us)
- HPE: after a predictive-failure drive swap, wait until rebuild shows 100% complete before rebooting [SEARCH, advisory]; energy pack: check battery status in iLO and allow charge time (older 2017 notice said about 2 hours, verify) [SEARCH] — [HPE Smart Storage Battery notice](https://support.hpe.com/hpesc/public/docDisplay?docId=a00069090en_us&docLocale=en_US)
- Supermicro PSU: check LED again and check status through remote management after replacement. [SEARCH] — [MNL-2705](https://www.supermicro.com/manuals/superserver/1U/MNL-2705.pdf)
- Huawei 2288H V5 (older): after DIMM replacement log in to the iBMC WebUI to check the new component is normal. [SEARCH] — [Huawei 2288H V5 manual via ManualsLib, third-party host](https://manualslib.com/manual/1987193/Huawei-2288h-V5.html?page=172)
- Lenovo SR650 V3 power-on states: green power LED slow blink = standby ready; fast blink = XCC still initializing. [FETCHED]

---

## Not answered
- Exact printed wording of Dell and HPE safety warnings for "wait after power off", "do not touch pins" and "team lift" (dell.com returned 403 to automated fetch; HPE Gen11 pages are JS-rendered). Lenovo's wording is captured (20 s DIMM, S017/S033/S004, "Do not touch the processor socket or processor contacts"). No "team lift" text retrieved from any vendor.
- HPE Customer Self Repair definitions from the DL380 Gen11 guide itself; Dell's CRU/FRU definition; any Dell/HPE/Supermicro parts-tier table.
- HPE: DL380 Gen11 PSU LED table, DIMM replacement steps, fan, CPU, system board and battery steps in the Gen11 guide; Dell: NIC link/activity LED table, fan/PSU/CPU/battery step lists; Supermicro: NIC LED colours, fan and CPU steps in a 1U/2U SuperServer manual (PDFs exceeded the size limit).
- Dell iDRAC/PERC definitions in vendor text; Inspur/IEIT (NF5280M7) and xFusion/Huawei FusionServer 2288H V7 manuals: no vendor-hosted V7 text retrieved (xfusion download link returned "No file found", Inspur PDF 404). Only generic Huawei V5/V6-era indicator behavior via search.
- ORv3: no primary statement for a 538 mm equipment width; no primary sled-servicing procedure; busbar nominal is 51 V (46-52 V window) or 54 V in the Base Spec, not literally "48 V".
- Direct HTTP downloads (curl) of Dell PDFs and third-party mirrors were blocked by the session's permission layer, so no Dell page content is [FETCHED].
