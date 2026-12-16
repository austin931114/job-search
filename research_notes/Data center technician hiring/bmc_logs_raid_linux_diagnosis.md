# BMC, logs, RAID and Linux commands for hardware fault diagnosis

Method note: about 35 searches and fetches. The IPMI 2.0 spec PDFs on intel.com now redirect to a 404, and many Dell, Red Hat, HPE and smartmontools.org pages returned 403 or an access-denied page. Facts below come only from pages that were actually read, or from search-result summaries (marked "search summary"). Every "COMPOSED" example is built by me from documented formats and is not quoted from any document.

## 1. BMC basics (out-of-band, IPMI, Redfish, vendor names)

### Takeaway
Only the ipmitool man page and the DMTF LogService schema were verified. The IPMI UDP 623 figure, Redfish HTTPS/REST/JSON wording and the iDRAC/iLO/XCC/iBMC names are not confirmed by a fetched official page, so they are gaps.

### Cited Findings
- ipmitool's lanplus interface needs `-H`. `-U` sets the username (NULL user if omitted). `-P` gives the password on the command line, which the man page advises against. Syntax is `ipmitool -I lanplus -H <hostname> [-U <username>] [-P <password>] <command>`. `-a`, `-E` and `-f` are the alternatives — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- `ipmitool chassis power status` is the documented form (`power` is a shortcut). Documented output: `Chassis Power is on` — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- `mc info` (alias `bmc info`) shows BMC device revision, firmware revision, IPMI version and manufacturer ID — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- `chassis identify <interval>`: default 15 seconds, `0` turns the light off, `force` turns it on indefinitely — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- `fru print` reads all FRU inventory data (serial number, part number, asset tags); `lan print [<channel>]` uses the first LAN channel found if none is given; `chassis status` shows high-level chassis and power status — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- DMTF Redfish LogService schema: "The `LogService` schema contains properties for monitoring and configuring a log service." An `Id` of `DeviceLog` marks device-resident entries that move with the physical device — [DMTF LogService schema](https://redfish.dmtf.org/schemas/v1/LogService.json)
- Search summary: Redfish LogService has an `Entries` collection of LogEntry resources, a `#LogService.ClearLog` POST action, and `OverWritePolicy` values `WrapsWhenFull` and `NeverOverWrites`. Vendors differ (Lenovo reports NeverOverWrites with a separate EnableSELWrapping flag). A LogEntry for an IPMI SEL record uses EntryType `SEL`. The pages supporting this are vendor and mirrored-schema pages, not dmtf.org text I read — [Lenovo XCC REST API](https://pubs.lenovo.com/xcc-restapi/service_bmc_service_ipmi_sel_log_service_get), [Supermicro Redfish reference](https://www.supermicro.com/manuals/other/redfish-ref-guide-html/Content/general-content/log-service.htm)

### Inferences
- Practice items can safely name the ipmitool commands, `lanplus`, `-H`/`-U`, and `chassis power status`. Port 623 and Redfish transport facts need a source before use.

### Gaps
- IPMI 2.0 spec statement of UDP port 623 and RMCP+: intel.com spec URL is dead. Not verified.
- DMTF statement that Redfish is HTTPS, REST, JSON, OData: dmtf.org returned 403.
- Official pages for iDRAC, iLO, XCC and iBMC names, virtual console and virtual media: not fetched.
- Dedicated management port wording: no official source obtained.

## 2. IPMI SEL, sensors and ipmitool output formats

### Takeaway
Real quoted samples exist for `sdr type Temperature`, `sdr list`, `sensor get`, `sel list | tail -1` and `event` simulation. SEL lines for ECC, PSU, fan, drive and IERR were not found as quoted vendor examples, so those are composed.

### Cited Findings
- `sel list` shows the entire SEL (variants `<count>`, `first <count>`, `last <count>`). `sel elist` also uses SDR entries to show the sensor ID per event and can be slow over the system interface — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- Syntax: `sdr list|elist [all|full|compact|event|mcloc|fru|generic]`, `sdr type [<sensor type>]`, `sdr get <id>`, `sdr info`, `sdr dump <file>`. `sensor list`, `sensor get <id>`, `sensor thresh <id> <threshold> <setting>` — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- QUOTED `sdr type Temperature` (columns: name | sensor number | status | entity id.instance | reading):
  ```
  Baseboard Temp | 30h | ok | 7.1 | 28 degrees C
  FntPnl Amb Temp | 32h | ok | 12.1 | 24 degrees C
  Processor1 Temp | 98h | ok | 3.1 | 57 degrees C
  Processor2 Temp | 99h | ok | 3.2 | 53 degrees C
  ```
  — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- QUOTED `sdr list` over LAN: `Baseboard 1.25V | 1.24 Volts | ok` (also 2.5V and 3.3V rows) — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- QUOTED `sensor get "Baseboard 1.25V"`:
  ```
  Locating sensor record...
  Sensor ID : Baseboard 1.25V (0x10)
  Sensor Type (Analog) : Voltage
  Sensor Reading : 1.245 (+/- 0.039) Volts
  Status : ok
  Lower Non-Recoverable : na
  Lower Critical : 1.078
  Lower Non-Critical : 1.107
  Upper Non-Critical : 1.382
  Upper Critical : 1.431
  Upper Non-Recoverable : na
  ```
  — [ipmitool man page](https://linux.die.net/man/1/ipmitool)
- QUOTED IBM `sdr list | grep Temp`: `Ambient Temp | 24 degrees C  | ok`, `CPU 1 Temp | 42 degrees C | ok`, `CPU 2 Temp | disabled | ns` — [IBM Power8 IPMI health](https://www.ibm.com/docs/POWER8/p8eih/p8eih_ipmi_syshealth.htm)
- QUOTED IBM `sel list | tail -1`: `1c0 | 11/19/2008 | 21:38:22 | Temperature #0x98 | Lower Non-critical going low`. Format: record ID (hex) | date | time | sensor type #sensor number | event text — [IBM Power8 IPMI health](https://www.ibm.com/docs/POWER8/p8eih/p8eih_ipmi_syshealth.htm)
- QUOTED IBM threshold abbreviations from `ipmitool event "CPU 1 Temp" list`: lnr Lower Non-Recoverable, lcr Lower Critical, lnc Lower Non-Critical, unc Upper Non-Critical, ucr Upper Critical, unr Upper Non-Recoverable — [IBM Power8 IPMI health](https://www.ibm.com/docs/POWER8/p8eih/p8eih_ipmi_syshealth.htm)
- QUOTED Oracle verbose `sel list` record: fields SEL Record ID, Record Type 02, Timestamp, Generator ID, EvM Revision 04, Sensor Type, Sensor Number, Event Type, Event Direction (Assertion Event), Event Data, Description (`State Asserted` / `State Deasserted`) — [Oracle ILOM ipmitool](https://docs.oracle.com/cd/E19197-01/835-0784-05/z400000b1841576.html)
- FreeIPMI sensor-specific event names (config keys): Memory `Correctable_Memory_Error`, `Uncorrectable_Memory_Error`; Processor `IERR`, `Thermal_Trip`; Power Supply `Power_Supply_Failure_Detected`, `Predictive_Failure`, `Power_Supply_Input_Lost_AC_DC`, `Power_Supply_Input_Lost_Or_Out_Of_Range`; Drive Slot `Drive_Presence`, `Drive_Fault`, `Predictive_Failure`, `Hot_Spare`, `In_Critical_Array`, `In_Failed_Array`, `Rebuild_Remap_In_Progress`, `Rebuild_Remap_Aborted`. Threshold events are `{Lower,Upper}_{Non_Critical,Critical,Non_Recoverable}_Going_{Low,High}` — [FreeIPMI interpret_sel.conf](https://man.archlinux.org/man/freeipmi_interpret_sel.conf.5.en.txt)
- ipmi-sel `--output-event-state` classifies events as NOMINAL, WARNING or CRITICAL — [ipmi-sel man page](https://man.archlinux.org/man/extra/freeipmi/ipmi-sel.8.en)
- Search summary (third-party FreeIPMI-derived, check against spec): in event data byte 1, bits 3-0 are the event offset and the class (threshold vs discrete) comes from the event/reading type. Record type 02h is a system event record; C0h-DFh OEM timestamped; E0h-FFh OEM non-timestamped — [Intel CMM doc via search](https://manualsonline.com/manuals/mfg/intel/mpcmm0001.html?p=253)

### COMPOSED example SEL lines (format from the IBM quoted line above; vendor text varies, not quoted from any document)
- `2a | 12/16/2026 | 09:14:03 | Memory #0x53 | Correctable ECC | Asserted` (correctable ECC)
- `2b | 12/16/2026 | 09:20:41 | Memory #0x53 | Uncorrectable ECC | Asserted` (uncorrectable ECC)
- `2c | 12/16/2026 | 09:31:10 | Power Supply #0x62 | Power Supply AC lost | Asserted` (PSU AC lost)
- `2d | 12/16/2026 | 10:02:55 | Fan #0x30 | Lower Critical going low | Asserted` (fan failure, threshold form)
- `2e | 12/16/2026 | 10:15:20 | Drive Slot #0x80 | Drive Fault | Asserted` (drive fault)
- `2f | 12/16/2026 | 10:40:02 | Processor #0x07 | IERR | Asserted` (processor IERR) and the same with `Thermal Trip` (thermal trip)
- Matching clear event ends with `Deasserted`.

### Gaps
- No quoted vendor SEL line for ECC, PSU AC lost, fan failure, drive fault or IERR was found. Supermicro FAQ says ipmitool can generate a test ECC event with `ipmitool event` ([Supermicro FAQ](https://www.supermicro.com/support/faqs/faq.cfm?faq=16462), search summary only).
- No sample output for `chassis status`, `fru print`, `lan print`. Field names recalled from memory (System Power, Power Overload, Power Interlock, Main Power Fault, Power Control Fault, Last Power Event, Chassis Intrusion) are unverified. Compose carefully or avoid.
- IPMI spec sensor type code table (e.g. 01h temperature, 04h fan, 07h processor, 08h power supply, 0Ch memory, 0Dh drive slot): not verified from the spec.
- Graphcore BMC guide (has SEL elist with Upper Critical and Deasserted lines) failed to load.

## 3. Vendor logs: Dell LC log, HPE IML, Redfish

### Takeaway
Dell prefixes MEM, PSU, PDR and FAN are confirmed by search summary; CPU is not confirmed. HPE severities are confirmed by search summary only. Dell and HPE pages were blocked.

### Cited Findings
- Search summary: Dell Event and Error Message Reference lists prefixes MEM (memory), PSU (power supply unit), PDR (physical disk drive), FAN (fan event). Each message has message text, probable causes, recommended response action, and a category and severity. One guide covers 12G through 17G PowerEdge. Lookup also at qrl.dell.com — [Dell EEMI](https://www.dell.com/support/manuals/en-qa/enterprise-solution-resources/eemi_automated_2024/swusoftware-change-event-messages)
- Search summary of Dell KBs: MEM0701/MEM0702 (correctable error rate exceeded) trigger post-package repair (PPR) at next reboot, with replacement unnecessary unless PPR fails; MEM0805 (PPR failed) says replace the DIMM; MEM0005 is a Critical persistent-correctable-limit event; MEM0001 is Critical multi-bit error; for a boot failure with uncorrectable error "Check the System Event Log (SEL) to identify the non-functional DIMM, and then replace the DIMM". Dell sources conflict on whether isolated MEM8000 means DIMM failure — [Dell KB 000194574](https://www.dell.com/support/kbdoc/en-ai/000194574/14g-intel-and-15g-intel-amd-poweredge-servers-ddr4-memory-managing-correctable-error-threshold-events?lang=en), [Dell KB 000304931](https://www.dell.com/support/kbdoc/en-ca/000304931/powerege-general-memory), [Dell KB 000053203](https://www.dell.com/support/kbdoc/en-my/000053203/what-is-ddr4-self-healing-on-dell-poweredge-servers-with-intel-xeon-scalable-processors)
- Search summary: Dell Data Domain guidance says swap with a known good DIMM for isolation testing before replacing — [Dell KB 000034334](https://www.dell.com/support/kbdoc/en-us/000034334/71826-troubleshooting-memory-errors)
- Search summary: HPE IML severities are Critical (service loss or imminent loss, immediate attention), Caution (significant but no degradation), Informational. iLO 6 event definition for corrected memory errors says to replace the failing memory module — [HPE iLO 6 events](https://servermanagementportal.ext.hpe.com/docs/redfishservices/ilos/ilo6/ilo6_110/ilo6_events110)
- Forum claim (not official): HPE community posts say to reseat, then see whether the error follows the DIMM, and to update ROM and iLO firmware first because of past false reports — [HPE community](https://community.hpe.com/t5/proliant-servers-ml-dl-sl/high-rate-of-corrected-memory-errors-performance-may-be-degraded/m-p/7231984)

### Gaps
- Dell CPU prefix, and severities for PSU, PDR, FAN message IDs: not found. Dell and HPE guide pages returned 403/404. Exact PSU0xxx, PDR1xxx, FAN000x examples not verified (do not invent IDs).
- HPE iLO log guide text on IML and Active Health System: not read.

## 4. Memory: ECC, EDAC, MCE, rasdaemon

### Takeaway
Kernel EDAC defines CE and UE; rasdaemon options verified. The sysfs counter paths and dmesg EDAC line format were not found in a fetched official page.

### Cited Findings
- Kernel EDAC: "Corrected Error - Indicates that an ECC corrected error was detected." "Uncorrected Error - Indicates an error that can't be corrected by ECC, but it is not fatal." Also Deferred and Fatal classes — [kernel.org EDAC](https://docs.kernel.org/driver-api/edac.html)
- Kernel EDAC page shows memory controller tree `/sys/devices/system/edac/mc/mc0` with csrow and channel subdirectories; generic counters appear as `ce_count` and `ue_count` (page example is CPU cache: `/sys/devices/system/edac/cpu/cpu0/L1-cache/ce_count`). The page has no dmesg sample — [kernel.org EDAC](https://docs.kernel.org/driver-api/edac.html)
- ras-mc-ctl options: `--summary` (summary of logged errors), `--errors` (errors in the error database), `--error-count` (corrected and uncorrected counts from sysfs), `--layout` (memory layout the EDAC driver detected), `--status` (EDAC drivers loaded or unloaded), `--mainboard`, `--print-labels`, `--register-labels` — [ras-mc-ctl man page](https://dyn.manpages.debian.org/bookworm/rasdaemon/ras-mc-ctl.8.en.html)
- Search summary: `ras-mc-ctl --errors` prints a "Memory controller events" list of timestamped entries naming the corrected count and DIMM location; format varies by version — [Alpine rasdaemon wiki](https://wiki.alpinelinux.org/wiki/Rasdaemon)
- Swap isolation (search summary, vendor and forum): swap the suspect DIMM to another slot, and if the error follows the DIMM it is the DIMM, if it stays on the slot it is the slot (or CPU/memory controller); Dell says swap with a known good DIMM — [Dell KB 000034334](https://www.dell.com/support/kbdoc/en-us/000034334/71826-troubleshooting-memory-errors)

### Inferences
- Slot-versus-DIMM logic: error follows the DIMM means replace DIMM; error stays on the slot with a known-good DIMM means slot, then CPU (memory controller is in the CPU) is next suspect. This is standard reasoning but I have no fetched official text for the CPU step.

### Gaps
- Official text for ce_count/ue_count/dimm_ce_count paths (kernel ABI `sysfs-devices-system-edac` not read), EDAC dmesg line format, MCE and mcelog docs, Red Hat rasdaemon chapter (403).

## 5. CPU: IERR, CATERR, thermal trip, PROCHOT

### Cited Findings
- Only the sensor-specific event names `IERR` and `Thermal_Trip` under the Processor sensor type are verified — [FreeIPMI interpret_sel.conf](https://man.archlinux.org/man/freeipmi_interpret_sel.conf.5.en.txt)

### Gaps
- CATERR and PROCHOT: no vendor text found. What vendors say to check (cooling, heatsink seating, CPU swap, BIOS/BMC firmware): not sourced.

## 6. Storage: RAID, SMART, NVMe, StorCLI, md

### Takeaway
RAID minimums, md behavior, StorCLI syntax and smartctl -H/-a are sourced. SMART attribute 5 and nvme smart-log fields are not.

### Cited Findings
- Red Hat sysadmin intro: RAID 0 no fault tolerance (any single disk loss fails array), capacity is sum of disks; RAID 1 pair of drives, survives one failure, capacity is one disk; RAID 5 at least three disks, one failure, capacity "sum total of the disks, minus the size of one of them"; RAID 6 four disks minimum, two drives' worth of parity; RAID 10 at least four disks, fails only when one internal RAID 1 fails (no capacity formula given; standard is half) — [Red Hat sysadmin](https://www.redhat.com/sysadmin/raid-intro)
- md(4): RAID1 survives N-1 failures; RAID4/5 survive one; RAID6 survives two and "needs N+2 drives"; a write error marks the device faulty immediately; with spares, recovery starts automatically (RAID4/5/6 recalculates from parity); dirty and degraded RAID 4/5/6 will not start by default after unclean shutdown, override `md_mod.start_dirty_degraded=1` — [md(4)](https://man.archlinux.org/man/md.4.en)
- md sysfs: `degraded` is 0 when optimal and 1 for one missing drive; `sync_action` values `resync`, `recover`, `idle`, `check`, `repair`; `recover` rebuilds a hot spare to replace a failed device — [kernel.org md](https://www.kernel.org/doc/html/latest/admin-guide/md.html)
- mdadm: `mdadm --detail <dev>`; `mdadm <array> --fail <dev>` (marks faulty, synonym `--set-faulty`); `--remove <dev>` (must be failed or spare, keyword `failed`); `--add <dev>` (hot-add; degraded array starts rebuilding immediately; recently-removed member is re-added); chained example `mdadm /dev/md0 --add /dev/sda1 --fail /dev/sdb1 --remove /dev/sdb1`; `--detail --test` exit codes 0 normal, 1 one failed device, 2 multiple failed (unusable), 4 error. Monitor events include DegradedArray, RebuildStarted, Fail, FailSpare, SpareActive — [mdadm man page](https://man.archlinux.org/man/mdadm.8.en)
- StorCLI (Rev. F, Jan 2013 manual; syntax may differ in current releases): `storcli /cx[/eall]/sall show`, `storcli /cx[/ex]/sx show all`; `storcli /cx[/ex]/sx start locate` and `stop locate` (example `storcli /c0/e56/s1 start locate`); `storcli /cx[/ex]/sx show rebuild` ("shows the progress of the rebuild process in percentage", example `/c0/s5 show rebuild`); also `start|stop|pause|resume rebuild`; `set offline` must precede `set missing`; `insert array=a row=b` replaces a missing drive and starts automatic rebuild; `storcli /cx show all`; `/cx set foreignautoimport=<on|off>`; foreign config objects `/cx/fx` and `/cx/fall` with verb `import`; `storcli /cx/ex/sx add hotsparedrive` — [Broadcom StorCLI manual](https://docs.broadcom.com/doc/12352476)
- smartctl: `-H` health status; "failing health" means already failed or predicted to fail within 24 hours; advice to "get your data off the disk and to someplace safe as soon as you can". `-a` equals `-H -i -c -A -l error -l selftest -l selective` for ATA. Exit status bitmask: bit 3 = status "DISK FAILING", bit 4 = prefail attributes at/below threshold, bit 5 = OK now but attribute was past threshold, bit 6 = error log has records, bit 7 = self-test log has errors. Attribute 197 = Current Pending Sector Count, 198 = Offline Uncorrectable Sector Count — [smartctl man page](https://linux.die.net/man/8/smartctl)
- Search summary: IBM and Ionos use `/c0/eall/sall show` as the example drive listing — [IBM StorCLI](https://www.ibm.com/docs/POWER8/p8eip/p8eip_drive_commands_storcli.htm)

### Inferences
- Pulling the wrong drive from a degraded RAID 5 removes a second member, so the array fails (RAID 5 tolerates one). That follows from the sourced fault-tolerance figures. Confirm slot and serial first (`start locate`, serial from `show all`).

### Gaps
- Attribute 5 Reallocated_Sector_Ct is not named in any fetched page; smartmontools.org was blocked. Typical sample `smartctl -a` table not obtained.
- `nvme smart-log` fields (critical_warning, available_spare, percentage_used, media_errors) not sourced; the nvme-cli man pages fetched contain no field list.
- Controller state codes (Onln, Offln, UGood, UBad, Rbld, DHS, GHS) and sample `/c0 show` output not found in the manual text.
- `ledctl locate`, sample /proc/mdstat and `mdadm --detail` output: no official sample obtained. Raid 10 capacity formula and RAID 5 degraded/rebuilding label wording from Dell/LSI: not sourced.

## 7. PSU redundancy, firmware, POST

### Takeaway
Only the SEL event names are sourced. Nothing official was gathered on 1+1 versus N+1, update methods or minimum POST configuration.

### Cited Findings
- Power supply sensor events: Failure detected, Predictive failure, Input lost (AC/DC), Input lost or out of range — [FreeIPMI interpret_sel.conf](https://man.archlinux.org/man/freeipmi_interpret_sel.conf.5.en.txt)

### Gaps
- Redundancy lost vs input lost vs PSU failed official definitions; firmware (BIOS/UEFI, BMC, CPLD, drive, NIC) baselines, flash risks; POST failure signs and minimum-configuration troubleshooting: no sources fetched.

## 8. Linux commands and network basics

### Cited Findings
- ethtool: running `ethtool DEVNAME` alone prints current settings; `-S` shows NIC and driver statistics; `-m`/`--dump-module-eeprom`/`--module-info` reads and decodes SFP+/QSFP EEPROM and, where supported, optical diagnostics; `-i` driver info; `-a` pause parameters; `-s DEVNAME speed N duplex half|full autoneg on|off`; `-p` blinks the port LEDs for N seconds. The man page has no sample output — [ethtool man page](https://man.archlinux.org/man/ethtool.8.en)

### Gaps
- No official sample output for dmesg, journalctl -k, lscpu, free -h, dmidecode, lspci, lsblk, lsscsi, sensors, ethtool (Link detected/Speed/Duplex), ip link, ip addr, lldpctl. Formats must be composed from memory and labeled so.
- No sources for MAC vs IP, VLAN, DHCP, PXE, LLDP, LACP, speed/duplex mismatch, CRC errors, or bad cable vs transceiver vs port.

## Not answered
- IPMI UDP 623 and RMCP+ from the spec; Redfish being HTTPS REST/JSON; iDRAC, iLO, XCC, iBMC official pages; virtual console and media.
- Quoted vendor SEL lines for ECC, PSU AC lost, fan failure, drive fault, IERR; sample `chassis status`, `fru print`, `lan print`.
- Dell CPU message prefix and PSU/PDR/FAN severities; exact Dell and HPE log message IDs beyond the MEM IDs in search summaries.
- EDAC ce_count/ue_count sysfs docs and dmesg EDAC lines; MCE; CATERR and PROCHOT guidance.
- SMART attribute 5, `nvme smart-log` fields, StorCLI state codes and sample output, `ledctl`, sample /proc/mdstat.
- PSU redundancy schemes, firmware practice, POST troubleshooting.
- Sample outputs of all Linux commands except ethtool options; all network basics.
