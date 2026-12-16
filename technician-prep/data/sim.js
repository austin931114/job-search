// Scenario practice for a data center technician. Original scenarios. Exhibits are composed examples, not real logs.
// Types: mc (fault diagnosis), rank (put the steps in order), judge (most and least effective), write (shift handover note).
window.SIM = [

/* ---------- mc: fault diagnosis ---------- */
{ id: 'm01', type: 'mc', title: 'Read the BMC event log',
  scenario: 'Ticket: "Host rebooted twice overnight." You pull the BMC event log with `ipmitool sel elist`. What is the most likely cause, and what do you do first?',
  exhibit: 'Composed example log\n 1a | 12/14/2026 | 23:02:11 | Memory #0x87 | Correctable ECC | Asserted | DIMM A3\n 1b | 12/14/2026 | 23:40:56 | Memory #0x87 | Correctable ECC | Asserted | DIMM A3\n 1c | 12/15/2026 | 01:13:20 | Memory #0x87 | Correctable ECC | Asserted | DIMM A3\n 1d | 12/15/2026 | 02:05:47 | Memory #0x87 | Uncorrectable ECC | Asserted | DIMM A3\n 1e | 12/15/2026 | 02:05:49 | System Event | OEM System Boot Event | Asserted\n 1f | 12/15/2026 | 04:31:02 | Memory #0x87 | Uncorrectable ECC | Asserted | DIMM A3\n 20 | 12/15/2026 | 04:31:04 | System Event | OEM System Boot Event | Asserted',
  options: [
    { t: 'A failing DIMM in slot A3. Save the log, confirm the slot and serial, and follow the memory replacement process (cold swap, server drained).', why: 'Correct. Rising correctable errors on one DIMM, then uncorrectable errors right before each reboot, point at that module. Save the evidence before anything else.' },
    { t: 'A power supply fault. Replace PSU 1.', why: 'No power supply event appears. The reboots line up with memory errors.' },
    { t: 'A software crash. Reinstall the operating system.', why: 'The hardware log shows an uncorrectable memory error seconds before each reboot. That is a hardware cause.' },
    { t: 'Clear the event log and watch whether it happens again.', why: 'Clearing destroys the evidence and the pattern is already clear.' }
  ], a: 0,
  src: 'https://docs.kernel.org/driver-api/edac.html' },

{ id: 'm02', type: 'mc', title: 'Read the power supply LEDs',
  scenario: 'A Lenovo SR650 V3 shows a yellow system error LED. At the rear you see the LEDs below. The server is still running. What do you conclude?',
  exhibit: 'PSU 1: input LED green, output LED green, error LED off\nPSU 2: input LED off,   output LED off,   error LED off',
  options: [
    { t: 'PSU 2 has failed. Order a replacement.', why: 'The input LED is off, so the supply is getting no AC. That is a feed or cord problem until proven otherwise.' },
    { t: 'PSU 2 has no input power. Check its power cord at both ends and whether the PDU outlet or feed it uses is live.', why: 'Correct. Input off means no AC is reaching the supply. Check the cheap and likely causes first: a loose cord or a dead PDU outlet or feed.' },
    { t: 'Both supplies have failed.', why: 'PSU 1 shows normal input and output, and the server is running on it.' },
    { t: 'The system board has failed.', why: 'Nothing points at the board. The evidence is on the input side of PSU 2.' }
  ], a: 1,
  src: 'https://pubs.lenovo.com/sr650-v3/power_supply_leds' },

{ id: 'm03', type: 'mc', title: 'A degraded software RAID array',
  scenario: 'A Linux host alerts on its software RAID. You run `cat /proc/mdstat`. What is the state, and what is the safe next step?',
  exhibit: 'Composed example output\nPersonalities : [raid1]\nmd0 : active raid1 sdb1[1](F) sda1[0]\n      976630464 blocks super 1.2 [2/1] [U_]\n\nunused devices: <none>',
  options: [
    { t: 'The array is healthy.', why: '`[2/1]` means one of two members is working, and `[U_]` shows one missing. `(F)` marks sdb1 as failed.' },
    { t: 'sdb1 has failed and the mirror runs on sda alone. Confirm the physical drive for sdb by serial, then fail, remove, replace and add it back under the change process.', why: 'Correct. The mirror has no redundancy left, so the next pull must be the right drive. Match the serial (`lsblk -o NAME,SERIAL`) to the label before removal.' },
    { t: 'sda1 has failed. Replace sda.', why: '`(F)` is on sdb1, not sda1. Pulling sda would take the only working member and lose the array.' },
    { t: 'Run `mdadm --create` to make a new array.', why: 'Create builds a new array and can destroy the data. This is a member replacement.' }
  ], a: 1,
  src: 'https://www.kernel.org/doc/html/latest/admin-guide/md.html' },

{ id: 'm04', type: 'mc', title: 'Link down after a cable move',
  scenario: 'After a recabling job, one server port shows no link. The switch side shows the readings below for the 25G SR optic on that port. What is the most likely cause?',
  exhibit: 'Composed example DOM readings\nPort   Temp(C)  Tx(dBm)  Rx(dBm)  Rx Low Alarm  Rx Low Warn\nEth1/7  38.2    -1.1     -40.0     -13.9         -9.9',
  options: [
    { t: 'The switch optic is overheating.', why: '38 C is a normal module temperature.' },
    { t: 'No light reaches the switch receiver: check the patch at the server end, the polarity (Tx and Rx swapped) and the cleanliness, one change at a time.', why: 'Correct. The switch transmits normally, but Rx is at the floor value. Light from the server is not arriving. A recabling job makes a swapped pair or wrong port likely.' },
    { t: 'The switch optic transmitter is dead.', why: 'Tx is -1.1 dBm, which is a normal transmit level.' },
    { t: 'The link is fine; -40 dBm is normal.', why: '-40 dBm is far below the low alarm of -13.9 dBm. It means no usable light.' }
  ], a: 1,
  src: 'https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/226619-troubleshoot-transceivers-in-cisco-ios.html' },

{ id: 'm05', type: 'mc', title: 'A drive that is about to fail',
  scenario: 'A hard drive in a RAID 6 array logged read errors. You run `smartctl -a /dev/sdd`. What does the evidence say?',
  exhibit: 'Composed example output (abridged)\nSMART overall-health self-assessment test result: PASSED\nID# ATTRIBUTE_NAME          VALUE WORST THRESH RAW_VALUE\n  5 Reallocated_Sector_Ct   088   088   010    312\n197 Current_Pending_Sector  100   100   000    48\n198 Offline_Uncorrectable   100   100   000    48',
  options: [
    { t: 'The drive is healthy because the health test says PASSED.', why: 'PASSED only means no attribute crossed its vendor threshold yet. Hundreds of reallocated sectors and 48 pending sectors show a drive that is wearing out.' },
    { t: 'The drive is degrading: many sectors were remapped and 48 are pending or uncorrectable. Raise it for a proactive replacement with the array owner.', why: 'Correct. Attributes 5, 197 and 198 with non-zero raw values are classic early warnings. RAID 6 still has redundancy, so this is a planned swap, not a rush.' },
    { t: 'The cable is bad.', why: 'A cable fault shows as interface CRC errors (attribute 199), not as pending sectors on the media.' },
    { t: 'Pull the drive now without telling anyone.', why: 'Changes are coordinated. Pulling a drive without the owner knowing can collide with other work, such as a rebuild.' }
  ], a: 1,
  src: 'https://linux.die.net/man/8/smartctl' },

{ id: 'm06', type: 'mc', title: 'Server does not power on',
  scenario: 'A server was just installed. You press the power button and nothing happens. The front power LED is blinking fast, about four times a second. Both power supplies show input LED green. What should you do?',
  options: [
    { t: 'Replace the power supplies.', why: 'Both supplies show input power, and the LED pattern points at a start-up state, not a power fault.' },
    { t: 'Wait until the management controller finishes starting (the LED changes to a slow blink), then press the power button again.', why: 'Correct. On the Lenovo SR650 V3, a fast blink means the XCC is initializing and the server is not ready to power on. A slow blink means standby.' },
    { t: 'Hold the power button for 30 seconds.', why: 'A long press is a force-off on many servers. It does not speed up the controller start.' },
    { t: 'Reseat all DIMMs.', why: 'Nothing points at memory yet. The server has not tried to start.' }
  ], a: 1,
  src: 'https://pubs.lenovo.com/sr650-v3/server_front_panel_leds' },

/* ---------- rank: put the steps in order ---------- */
{ id: 'r01', type: 'rank', title: 'Replace a failed DIMM',
  scenario: 'A ticket asks you to replace a failed DIMM in a server that the owner has drained. Put the steps in order, first to last.',
  items: [
    { t: 'Confirm the target: hostname, rack and U position, serial number, and the failed slot from the log, matched to the ticket.', why: 'The wrong server or slot is the costliest mistake. Check before you touch.' },
    { t: 'Confirm the server is drained and shut down, then disconnect all power cords and wait about 20 seconds.', why: 'DIMMs are not hot-swap. All cords must be out, because a server may have more than one.' },
    { t: 'Put on a grounded ESD wrist strap and remove the top cover and air baffle.', why: 'Ground yourself before you touch internal parts.' },
    { t: 'Open the slot clips, remove the old DIMM, and install the new one with even pressure on both ends until both clips lock.', why: 'Match the key notch. A gap at a clip means the module is not seated.' },
    { t: 'Refit the baffle and cover, reconnect power, power on and check POST and the event log for memory errors.', why: 'Verify the fix before closing.' },
    { t: 'Update the ticket with old and new serial numbers, what you verified, and tag the failed part for return.', why: 'The record closes the loop and supports the return.' }
  ],
  e: 'Confirm, make safe, ground, replace, verify, document. The Lenovo SR650 V3 memory procedure sets the power-off and 20 second wait, the ESD handling and the clip check.',
  src: 'https://pubs.lenovo.com/sr650-v3/remove_a_memory_module' },

{ id: 'r02', type: 'rank', title: 'Hot-swap a failed drive in a RAID array',
  scenario: 'A drive in a RAID 5 array has failed. The server keeps running. Put the steps in order, first to last.',
  items: [
    { t: 'Check the array state in the controller: exactly one failed drive, and no rebuild already running.', why: 'If a second drive is failing or a rebuild is running, the plan changes. Escalate instead.' },
    { t: 'Turn on the locate LED for that slot and match the serial number on the drive to the ticket.', why: 'Two checks, not one, before you pull from an array with no redundancy left.' },
    { t: 'Release the latch and pull the failed drive out partly, wait for it to spin down, then remove it.', why: 'Let a spinning disk stop before you move it.' },
    { t: 'Insert the new drive fully until the latch closes, within the vendor time limit for an empty bay.', why: 'Lenovo warns not to leave a bay empty for more than two minutes.' },
    { t: 'Confirm the rebuild started and watch its progress; do not reboot until it completes.', why: 'The array is still exposed until the rebuild ends.' },
    { t: 'Record both serial numbers and the rebuild status in the ticket, and keep the failed drive in custody for return or destruction.', why: 'A failed drive still holds data. It follows the media handling process.' }
  ],
  e: 'Check the array, confirm the target twice, swap, watch the rebuild, document and secure the old drive.',
  src: 'https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_drive' },

{ id: 'r03', type: 'rank', title: 'Replace both power supplies one at a time',
  scenario: 'Both power supplies in a running server must be replaced. Put the steps in order, first to last.',
  items: [
    { t: 'Confirm both supplies are on separate feeds and that PSU 2 is healthy and carrying load.', why: 'Only swap one when the other can hold the server.' },
    { t: 'Disconnect the power cord from PSU 1 and remove PSU 1.', why: 'Work on one unit at a time.' },
    { t: 'Install the new PSU 1 and reconnect its cord.', why: 'Use a matching wattage and type.' },
    { t: 'Wait until the new PSU 1 output LED is lit.', why: 'Lenovo says not to disconnect the second until the first replaced unit\'s output LED is lit.' },
    { t: 'Disconnect, remove and replace PSU 2 the same way, and check its LEDs.', why: 'The second swap is safe only after the first one carries load.' },
    { t: 'Check the event log for power alarms and record serials in the ticket.', why: 'Verify and document.' }
  ],
  e: 'One at a time, and prove the first replacement works before touching the second.',
  src: 'https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply' },

{ id: 'r04', type: 'rank', title: 'Clean and connect a fiber patch',
  scenario: 'You are about to plug a duplex fiber patch cord into a server optic. Put the steps in order.',
  items: [
    { t: 'Remove the dust caps and inspect both end faces with a fiberscope.', why: 'Inspect before cleaning to see what you are dealing with.' },
    { t: 'Dry clean the end faces with a fresh lint-free wipe or a click cleaner.', why: 'Cisco says dry clean first, and never reuse a wipe area.' },
    { t: 'Inspect again to confirm the end faces are clean.', why: 'Cleaning can move dirt instead of removing it.' },
    { t: 'Connect the cord, check the link and the Rx power reading.', why: 'Verify the result against the thresholds.' },
    { t: 'Put caps on any connector you left unplugged and label both ends.', why: 'Caps keep dust out; labels help the next person.' }
  ],
  e: 'Inspect, clean, re-inspect, connect, verify. Never look into the connector.',
  src: 'https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html' },

/* ---------- judge: safety and judgment ---------- */
{ id: 'j01', type: 'judge', title: 'The serial number does not match',
  scenario: 'The ticket says replace the drive in rack 14, U22, bay 5, serial ending 7Q2K. At the server, bay 5 holds a drive with a serial ending 9M4T and its fault LED is off. Bay 6 has an amber fault LED.',
  options: [
    { t: 'Stop. Do not pull anything. Update the ticket with what you found and contact the requester or your lead to confirm the target.', why: 'Best. The ticket and the hardware disagree. Uptime\'s data shows failure to follow procedure drives most human-error outages. Confirm before you act.' },
    { t: 'Pull bay 6, because it has the fault LED.', why: 'Worst. You would act on a guess and against the ticket. If bay 6 is part of a degraded array, or the wrong server, you cause an outage.' },
    { t: 'Pull bay 5, because the ticket says bay 5.', why: 'The serial does not match, so the ticket may be wrong. Pulling a healthy drive can fail the array.' },
    { t: 'Check the locate LED from the BMC for the serial in the ticket, then wait for confirmation before pulling.', why: 'Good extra evidence, but you still need the requester to confirm the mismatch before acting.' }
  ], best: 0, worst: 1,
  src: 'https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf' },

{ id: 'j02', type: 'judge', title: 'Asked to work inside a PDU',
  scenario: 'A rack PDU breaker keeps tripping. The customer\'s on-site manager asks you to open the PDU and look at the wiring because the electrician is busy.',
  options: [
    { t: 'Decline politely, explain that PDU internals need a qualified electrical worker, check the load on the PDU display, and escalate to your lead and the facilities team.', why: 'Best. OSHA limits work on energized parts to qualified persons. You still help: read the load, record what tripped, and escalate.' },
    { t: 'Open the PDU while it is powered, carefully, because servers depend on it.', why: 'Worst. Live electrical work by an unqualified person risks shock and arc flash.' },
    { t: 'Unplug half the servers to lower the load without asking anyone.', why: 'This causes an outage without approval.' },
    { t: 'Say no and walk away.', why: 'Declining is right, but leaving without escalating or recording the problem is not.' }
  ], best: 0, worst: 1,
  src: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333' },

{ id: 'j03', type: 'judge', title: 'Lifting a heavy GPU server',
  scenario: 'You must rack a GPU server that weighs about 35 kg (77 lb). Your partner is on break for 20 minutes. The ticket is due in 30 minutes.',
  options: [
    { t: 'Wait for your partner or use the server lift, and tell the requester if the ticket will be late.', why: 'Best. HPE requires at least two people for any rack server install, and Lenovo labels call for three people at 32 kg or more, or a lift. A late ticket is better than an injury or a dropped server.' },
    { t: 'Lift it alone to make the deadline.', why: 'Worst. A solo lift at this weight risks your back and the hardware.' },
    { t: 'Ask a passing worker from another team to help without telling anyone.', why: 'Better than alone, but an untrained helper and no plan still add risk. Use the lift or a trained partner.' },
    { t: 'Remove the power supplies and drives first to lighten it, then wait for help to lift it.', why: 'Reasonable if the vendor procedure allows it, but you still need two people.' }
  ], best: 0, worst: 1,
  src: 'https://support.hpe.com/hpesc/public/api/document/c04504814' },

{ id: 'j04', type: 'judge', title: 'No wrist strap at the bench',
  scenario: 'You need to replace a DIMM. The ESD wrist strap at the bench is missing, and the tester at the door shows your own strap failed this morning.',
  options: [
    { t: 'Get a strap that passes the tester before you start, and report the failed strap so it is replaced.', why: 'Best. ESDA says test straps daily. A failed strap gives no protection, and many parts are damaged below 100 V.' },
    { t: 'Do the swap anyway; you will be careful.', why: 'Worst. Care does not drain static. The damage may be latent and fail later.' },
    { t: 'Touch the metal chassis once and work without a strap.', why: 'Touching unpainted metal helps a little, but it is not a substitute for a grounded strap during the job.' },
    { t: 'Wear the failed strap anyway.', why: 'A failed strap may not be connected to ground at all.' }
  ], best: 0, worst: 1,
  src: 'https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf' },

{ id: 'j05', type: 'judge', title: 'You pulled the wrong cable',
  scenario: 'While removing an old patch cable, you notice you unplugged a cable from the wrong port. The port light next to it went dark 10 seconds ago.',
  options: [
    { t: 'Plug it back into the same port at once if you are sure where it came from, then tell your lead and the network team right away with the exact port and times.', why: 'Best. Restore service fast, then report honestly so the owners can check for impact.' },
    { t: 'Plug it back and say nothing, because it was only 10 seconds.', why: 'Worst. A short outage can still break sessions or trigger failovers. Hiding it stops the owners from checking.' },
    { t: 'Leave it unplugged and file a ticket.', why: 'Leaving a link down extends the outage when you can safely restore it.' },
    { t: 'Plug it into any free port so the light comes back.', why: 'A wrong port can join the wrong network. Restore exactly what you removed.' }
  ], best: 0, worst: 1,
  src: 'https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/data-center-id-infrastructure0.pdf' },

/* ---------- write: shift handover note ---------- */
{ id: 'w01', type: 'write', title: 'Hand over a half-finished drive swap',
  scenario: 'Your 12-hour shift ends in 15 minutes. Write the handover note for the incoming technician. Aim for 80 to 180 words.\n\nFacts: Ticket 48213: replace failed drive, rack 14, U22, bay 6, serial ending 9M4T, RAID 6 array. You installed the new drive at 18:20 (serial ending 3H8P). Rebuild is at 61% at 18:45 and the controller estimates 2 more hours. The old drive is tagged and locked in the RMA cage. Ticket 48230: server rack 9 U5 has no link on port 2; you cleaned the fiber and Rx is still -40 dBm; the network team is checking the switch side; no reply yet. The hot aisle door at row C sticks.',
  checks: [
    { label: 'Names each ticket number', re: '48213[\\s\\S]*48230|48230[\\s\\S]*48213' },
    { label: 'Gives the exact location (rack and U) for the work', re: '(rack 14|U22)' },
    { label: 'States the rebuild progress and that it is still running', re: '(61|rebuild)' },
    { label: 'Says what must not be done while the rebuild runs (no reboot or pull)', re: '(do not|don\'t|no) (reboot|pull|remove|power)' },
    { label: 'States the next step and who is waiting on whom', re: '(network team|waiting|follow up|check back|next)' },
    { label: 'Mentions the old drive custody', re: '(RMA|cage|custody|locked)' },
    { label: 'Mentions the hazard or facility issue', re: '(door|row C|hazard)' },
    { label: 'Length between 60 and 200 words', len: [60, 200] }
  ],
  rubric: ['Could the incoming technician act without calling you?', 'Is every location and serial exact?', 'Is the state of half-done work clear (what is running, what must not be touched)?', 'Did you plan to go over it face to face and let them ask questions, as HSE recommends?'],
  model: 'Handover 19:00, row C\n\n1. Ticket 48213, rack 14 U22, bay 6 (RAID 6). New drive installed 18:20, serial ending 3H8P. Old drive serial ending 9M4T is tagged and locked in the RMA cage. Rebuild 61% at 18:45, about 2 hours left. Do not reboot the server or pull any drive until the rebuild reaches 100%. Then check the array is optimal, update the ticket with both serials, and close it.\n\n2. Ticket 48230, rack 9 U5, port 2, no link. Fiber cleaned at the server end; Rx still -40 dBm, so no light arrives. Waiting on the network team to check the switch side. Next: follow up with them at 20:00; if they find nothing, test with a known good patch cord.\n\nFacility: hot aisle door at row C sticks. Facilities not told yet; please report it.\n\nI will walk you through both at the rack before I leave.',
  src: 'https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm' },

{ id: 'w02', type: 'write', title: 'Close a ticket with a clear work log',
  scenario: 'Write the closing work log entry for this ticket. Aim for 50 to 130 words.\n\nFacts: Ticket 51077: host reports uncorrectable memory errors on DIMM B2, rack 3 U31. The owner drained the host at 09:10. You shut it down, replaced the DIMM B2 (old serial ending 44KD, new serial ending 7AA1), powered on at 09:42, POST passed, and the event log shows no new memory errors after 15 minutes under the owner\'s test. The host was returned to the owner at 10:05.',
  checks: [
    { label: 'Names the location and slot', re: '(rack 3|U31)[\\s\\S]*B2|B2[\\s\\S]*(rack 3|U31)' },
    { label: 'Gives the old and new serial numbers', re: '44KD[\\s\\S]*7AA1|7AA1[\\s\\S]*44KD' },
    { label: 'Gives times for key steps', re: '\\d{1,2}:\\d{2}' },
    { label: 'States how the fix was verified', re: '(POST|no new|verified|test)' },
    { label: 'States the handback to the owner', re: '(returned|handed back|handback|owner)' },
    { label: 'Length between 40 and 150 words', len: [40, 150] }
  ],
  rubric: ['Could an auditor rebuild what happened from the log alone?', 'Are the evidence and the verification separate from the action?', 'Is the failed part traceable for return?'],
  model: 'Ticket 51077, rack 3 U31, DIMM B2.\n\nSymptom: uncorrectable memory errors on B2 in the BMC log.\n09:10 host drained by owner. Shut down, all cords removed.\nReplaced DIMM B2: old serial ending 44KD, new serial ending 7AA1. ESD strap used.\n09:42 powered on. POST passed, all memory detected.\nVerified: no new memory errors in the event log after 15 minutes of the owner\'s test.\n10:05 host returned to owner.\nOld DIMM tagged with the ticket number and placed in the RMA cage.\n\nStatus: resolved.',
  src: 'https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538' }
];
