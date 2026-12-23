# Notes for drafts/patch.json (gaps-infra, 2026-12-23)

Section: "Patch management at scale: rings, pilot groups and compliance reports".
Validator: `OK: 6 questions, 8 terms, 1 exercises, quick review 694 words, deep dive 1995 words.`

## Merge note: the site has an earlier copy

The site already has subject `patch` and the `ginf-patch` items, made from my 18:40 copy. After that I checked every fact against the saved pages again and fixed these. Please re-merge.

1. Term `maintenance-window` (more and test): the copy says Azure Update Manager "stops starting new updates near the end so the restart fits". That is wrong. Microsoft says Update Manager does not stop installing new updates as the window nears its end. If the window runs out, it lets a running update finish and does not attempt the rest, and it skips a needed restart when less than 10 minutes are left on Windows (15 on Linux Azure VMs).
2. Hotpatch platforms (the Windows table row and the `hotpatch` term): added the Azure Edition of Windows Server 2022 and 2025 in Azure or Azure Local. The copy named only Windows Server 2025.
3. Intune's Uninstall rolls back the latest update for a whole ring, not for chosen devices. Fixed in question 03 (option A and the explanation), the VPN follow-up, the "Roll back when needed" step, the example and the rollback table. The table now also says removal starts at once and the user cannot delay a needed restart.
4. Term `patch-baseline`: removed "cutoff date", which I could not confirm. It now says custom baselines control which patches are approved or rejected and can set compliance levels, which predefined baselines leave `Unspecified`.
5. Closer wording, no new facts:
   - Red button: Microsoft says it is better when speed is the goal, not that it is preferred.
   - IT and lab devices are "usually" not a representative pilot.
   - Autopatch's 95% goal applies to devices in its Up to Date status (those that meet its prerequisites).
   - Autopatch devices "typically" should not get custom rings.
   - Red Hat's kpatch cadence, and its advice to update the on-disk kernel "as often as practical".
   - "Cumulative" now means it carries the earlier months' fixes, because checkpoint updates exist from Windows 11 24H2.
   - Removed "most teams" and "most patch calendars".
   - RFA: the posting names patching among its RMM automations and asks for Intune experience.
   - Pilot users use their devices "regularly".
6. Question 05's explanation: removed the unsourced "often the ones in trouble", and added Autopatch's three report statuses, which its source shows.
7. `subject.fit` is now `patch`, because the validator finds that subject on the site.

## Sources opened (all read 2026-12-23)

The JSON's `sources` holds 12 of these. Every fact in the draft rests on one of the pages below.

Windows
- https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle (updated 2026-09-29): second Tuesday at about 10:00 AM Pacific; cumulative; optional preview in the fourth week; out-of-band updates; checkpoint updates from 24H2.
- https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan (updated 2025-12-09): Preview, Limited and Broad; who goes in the Limited ring; red button and green button.
- https://learn.microsoft.com/en-us/intune/intune-service/protect/windows-10-update-rings (updated 2026-11-17): rings for test, pilot and production; Pause for up to 35 days; pauses take effect at check-in; Resume; Extend; Uninstall per ring, which also pauses; reinstall after the pause; Autopatch devices.
- https://learn.microsoft.com/en-us/intune/device-updates/windows/ref-update-ring-settings (updated 2026-11-13): deferral, deadline and grace ranges; recommended values.
- https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines (updated 2026-11-21): the effective deadline, then a forced restart.
- https://learn.microsoft.com/en-us/windows/deployment/update/waas-manage-updates-wufb (updated 2026-08-20): the former name Windows Update for Business; free on Pro, Education and Enterprise; deferral limits 365 and 30 days; pause 35 days.
- https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview (updated 2026-09-29): what it updates; the April 2025 licensing change; the 95% goal.
- https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-groups-overview (updated 2026-10-28): Test and Last rings, up to 15 rings, recommended settings.
- https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview (updated 2026-12-16): a pause revokes approval, does not roll back, and takes up to 8 hours.
- https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview (updated 2025-06-04): the Up to Date, Not up to Date and Not Ready statuses. The saved copy cut off before the definitions of the second and third.
- https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server (updated 2026-11-20): WSUS no longer actively developed; removed in the Windows Server 2028 preview.
- https://learn.microsoft.com/en-us/windows-server/get-started/hotpatch (updated 2026-09-08): platforms, quarterly baselines, scope, no automatic rollback; Arc hotpatch for Windows Server 2025 at no extra cost.
- https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates (updated 2026-06-02): Windows 11 24H2 and later; baseline months January, April, July and October.

Cloud servers
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html : patch policies are the recommended method, across accounts and Regions.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html : Scan and Install; `RebootIfNeeded` is the default and restarts after any install; `NoReboot`.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-compliance-states.html : which states count as compliant; compliance is not security; a point-in-time snapshot.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-groups.html : patch groups; patch policies do not use them.
- https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-predefined-and-custom-patch-baselines.html : the default baselines for Red Hat, Ubuntu and Windows; the compliance level `Unspecified`.
- https://learn.microsoft.com/en-us/azure/update-manager/overview (updated 2026-11-29): periodic assessment every 24 hours.
- https://learn.microsoft.com/en-us/azure/update-manager/scheduled-patching (updated 2026-11-29): Customer Managed Schedules; the 3 hours 55 minutes limit; monthly offset of plus or minus 6 days; the end-of-window rules above.

Linux
- https://dnf.readthedocs.io/en/latest/command_ref.html : updateinfo; `--security`, `--advisory`, `--cve`; history list, undo and rollback.
- https://dnf.readthedocs.io/en/latest/automatic.html : automatic.conf options and the timers.
- https://dnf.readthedocs.io/en/latest/conf_ref.html : `installonly_limit` defaults to 3; installonlypkgs.
- https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html : `-r` exits with 1 when a reboot is needed and 0 when not.
- https://www.redhat.com/en/blog/kernel-live-patch-support-cadence-update (2024-06-03): selected kernels about quarterly, a year of live patches, not every CVE.
- https://ubuntu.com/server/docs/how-to/software/automatic-updates/ : the 20auto-upgrades lines, the log folder, `/var/run/reboot-required`.
- https://ubuntu.com/security/livepatch : critical and high kernel flaws only, not OpenSSL or glibc; not a replacement for rebooting; free for up to 5 machines.

Mac
- https://support.apple.com/guide/deployment/install-and-enforce-software-updates-depd30715cbb/web (published 2025-09-24): the deadline, notices and Do Not Disturb, force quit and restart, the bootstrap token on Apple silicon, retries.
- https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates (Jamf Pro 11.35.0, no date): macOS 14 or later to download and schedule, the escrowed Bootstrap Token, macOS 27 removing the old commands, the Management tab.
- https://learn.jamf.com/r/en-US/jamf-pro-blueprints-configuration-guide/Software_Update_Management_in_Blueprints : target version and deadline; legacy settings removed in macOS 27.

Deadlines
- https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk (2026-06-10): revokes BOD 22-01; four variables; three days with forensic triage at the short end, and fix at the next major upgrade or rebuild at the long end; deadlines change with exposure and KEV status.

## Why BOD 26-04 instead of BOD 22-01

The brief asked for BOD 22-01's deadlines as an SLA example. CISA revoked BOD 22-01 on June 10, 2026, when it issued BOD 26-04. A fixed deadline from a revoked directive would teach a rule that no longer applies. So the part "Deadlines by risk: the federal model as an SLA example" uses BOD 26-04's four variables and its shortest and longest deadlines, plus a made-up company SLA. Security and identity (`ind-sec`) already covers KEV and BOD 26-04, so the part links there and does not repeat it.

## What the site already had

- `it-desk`: Intune enrollment and compliance policies, Windows 10 end of support, and change requests (purpose, scope, risk, rollback plan, approval, a time inside a maintenance window and outside a change freeze). Nothing on update rings, deadlines, compliance reports or server patching.
- `release`: rings and waves for app releases, bake time, when a rollback does not help. Not OS updates.
- `compute`: golden AMIs and instance refresh, which is the image-based way to patch.
- `boot`: a service that will not start.
- `ind-sec`: which flaws to fix first, KEV and BOD 26-04. Not the rollout.
- Existing terms I point to with `see`: canary-deployment, bake-time, intune, cab, systems-manager, run-command, state-manager.

## What I added

- The monthly cycle in 8 steps.
- A worked month for 2,000 laptops and 300 servers, made up and labeled as practice data: ring sizes, offer days, deadlines, server windows and the day 7 compliance count.
- A table of Windows tools as of December 2026; Linux commands; AWS and Azure server patching; rollback by platform; Mac updates in Jamf; risk-based deadlines.
- 6 questions, 8 terms and 1 exercise (an RFA-style 500-machine rollout).

## Could not confirm, or left out

- BOD 26-04's middle deadlines: Table 1 is an image.
- The allowed values of `dnf --sec-severity`: the DNF page does not list them, so the draft does not use the flag.
- Red Hat's own RHEL patching guides returned 403, so the commands come from the upstream DNF docs. Red Hat's kernel live patch life cycle article needs a login.
- Autopatch's definitions of Not up to Date and Not Ready: the saved copy was cut off. Question 05 uses only the three status names.
- Left out on purpose:
  - Packer and Ansible patching. `compute` covers images, and I opened no Packer or Ansible pages.
  - RMM tools by name and Intune scripts. I opened no docs for them.
  - Feature updates in detail.
  - macOS rollback.
  - Configuration Manager.
- False matches: Nash (#85) and Micron (#46) matched only because "dispatch" contains "patch". Their Missing lines are about delivery operations, Datadog and fab simulation.
- Navy Federal (#40) is closed, and AWS (#117) has no card, so neither is cited.
