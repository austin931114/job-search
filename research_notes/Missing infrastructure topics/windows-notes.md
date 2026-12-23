# Notes for draft `windows`: Windows administration: PowerShell scripts, Active Directory and Windows Server

Validator: `OK: 6 questions, 8 terms, 2 exercises, quick review 634 words, deep dive 1948 words.` Minutes set to 14 ((634 + 1948) / 180).

## Sources opened (all read 2026-12-23)

Cited in the draft's `sources` (12):

1. Microsoft Learn, "PowerShell Support Lifecycle" (updated 2026-09-09). 7.6 LTS released March 18, 2026, end of support November 14, 2028 (.NET 10); 7.4 and 7.5 end of support November 10, 2026; Windows PowerShell 5.1 and the ActiveDirectory module that ships with Windows Server follow the Windows lifecycle. The page still listed 7.5.11 as "current stable" and 7.4 as "supported until 10-Nov-2026" when read; the draft states the December 2026 position.
2. Microsoft Learn, "about_Remote_Requirements" (7.6, updated 2025-11-07). WinRM and WS-Management; remoting on by default on Windows Server 2012 and later; Administrators group or an administrator's credentials; public profile rule limited to the local subnet; `Set-NetFirewallRule -Name "WINRM-HTTP-In-TCP-PUBLIC" -RemoteAddress Any`; SSH remoting in PowerShell 7.
3. Microsoft Learn, "Making the second hop in PowerShell Remoting" (updated 2025-12-09). CredSSP (credentials cached on the middle server; most trusted environments only); resource-based Kerberos constrained delegation (set on ServerC, no Domain Admin, across domains, not for a second hop over WinRM); `Set-ADComputer -Identity $ServerC -PrincipalsAllowedToDelegateToAccount $ServerB`; 15-minute negative cache and `klist purge -li 0x3e7`; JEA; `$Using:cred`.
4. Microsoft Learn, "about_Error_Handling" (7.6, updated 2026-07-02). Three error categories; non-terminating errors do not trigger `catch`; `-ErrorAction Stop`; `$ErrorActionPreference`; native programs set `$?` but raise no error; `$PSNativeCommandUseErrorActionPreference` stable in 7.4.
5. Microsoft Learn, "Everything you wanted to know about ShouldProcess" (updated 2026-05-27). `SupportsShouldProcess`, call per item inside the loop, the `What if:` text, verbose output, ConfirmImpact, script modules not inheriting `$WhatIfPreference`.
6. Microsoft Learn, "Invoke-RestMethod (Microsoft.PowerShell.Utility)" (7.6, updated 2026-06-16). `-Authentication Bearer` with a SecureString `-Token` (6.0 and later), refusal over http without `-AllowUnencryptedAuthentication`, `-MaximumRetryCount`, `-RetryIntervalSec`, `Read-Host -AsSecureString` example.
7. Microsoft Learn, "Manage Group Managed Service Accounts" (updated 2026-04-21). Definition; failover clusters; principal table (computer account, sMSA and virtual account cannot be shared; user account has no password management); KDS root key and event 4004; `New-ADServiceAccount`, `-ManagedPasswordIntervalInDays` default 30 and set only at creation; `Test-ADServiceAccount`, `Install-ADServiceAccount`; services, IIS app pools, Task Scheduler.
8. Microsoft Learn, "Delegated Managed Service Accounts overview in Windows Server 2025" (updated 2026-02-16). New in Windows Server 2025; new or replacing an existing account; machine-bound; secret only on the DC; kerberoasting; no migration from MSA or gMSA; every machine must support dMSA; wait two ticket lifetimes (14 days); `Start-ADServiceAccountMigration`, `Complete-ADServiceAccountMigration`.
9. Microsoft Learn, "Windows Firewall Rules" (updated 2026-10-08). Precedence (explicit allow over default block, explicit block over conflicting allow, more specific over less specific except explicit blocks); no administrator-assigned order; local policy merge; create rules in all three profiles.
10. Microsoft Learn, "Windows Firewall" (overview, updated 2026-11-17). Default inbound and outbound behavior; matching on addresses, protocol, ports, program or service; profiles and how each is chosen; `Get-NetConnectionProfile`; do not stop the service.
11. Microsoft Learn, "What is Server Core?" (updated 2025-10-31). Minimal install option; remote management; local tool table.
12. Zero Networks blog, "How Microsegmentation Works: Benefits, Challenges, and Built-in Zero Trust" (February 25, 2025). The vendor's own product account: host-OS firewall plus the existing network, learning then deterministic policy, just-in-time MFA without jump servers. The author is not named in the draft.

Command reference pages that back the exhibits (not in `sources`, to keep the list at 12):

- "Add or Remove Roles and Features in Windows Server" (updated 2026-02-16): `Get-WindowsFeature`, `Install-WindowsFeature -IncludeManagementTools`, tools left out by default in PowerShell, `-Restart`. It was in the list until the end; the lead may swap it back in for another entry.
- "Invoke-Command" (7.6, updated 2026-08-18): `-ThrottleLimit` default 32, `PSComputerName`, `$Using:`.
- "Get-NetFirewallRule" (Windows Server 2025, updated 2025-05-14): `-Direction` and `-Enabled` sit in the same parameter set as `-PolicyStore` and `-TracePolicyStore`; `PolicyStoreSourceType` values (Local, GroupPolicy, Dynamic, Generated, Hardcoded) are filled in when reading the ActiveStore with tracing on, which is why every command in the draft adds `-TracePolicyStore`.
- "New-NetFirewallRule" (updated 2025-05-14), "Set-NetFirewallProfile", and the firewall logging page (updated 2026-10-08): defaults, `-LogBlocked`, the log path, 4,096 KB default size, no logging until set.
- "about_Remote_Troubleshooting" (7.6, updated 2025-09-29): the TrustedHosts error string used in exercise `gi-windows-s2`, the "cannot connect to the destination" error, and why an IP address falls back to NTLM.
- "Export-Csv" (7.6, updated 2026-06-16) and "Start-Transcript" (7.6, updated 2026-06-15): both list `-WhatIf` and `-Confirm`, so a script run with `-WhatIf` skips them unless they get `-WhatIf:$false`; Export-Csv: use `Select-Object`, not Format cmdlets; `-NoTypeInformation` is the default from 6.0.
- "Copy-Item" (7.6, updated 2026-01-19): `-Force` copies over read-only files or aliases (used in a wrong option's explanation).
- "Get-ADUser", "Set-ADUser" and "about_ActiveDirectory_Filter" (LDAP display names allowed in `-Filter`).
- Also opened: SecretManagement overview (updated 2026-06-22: feature complete, repository archived), Windows Server 2025 what's new, the Windows Server 2016 lifecycle page, the KDS root key page, and Zero Networks' platform page. Not used in the text.
- The service account guidance (one account per service, no privileged groups, a written owner and lifetime) in the `service-account` term comes from "Introduction to Active Directory service accounts" (updated 2026-02-26), cited in the `access` section, which this section links to.

## What the site already had

- `os` (Operating system basics): execution policy (5.1 Restricted on clients, RemoteSigned on servers; 7 RemoteSigned), `Get-Service`, `Get-WinEvent -FilterHashtable`, `Where-Object`, `Get-Member`, `Test-NetConnection`, event 4740.
- `it-desk` (Windows accounts, PCs and the IT service desk): `Search-ADAccount` and `Unlock-ADAccount`, locked, disabled and expired accounts, `whoami /groups`, Group Policy refresh and `gpupdate /force`, `gpresult`, finding a domain controller through DNS SRV records, `klist` and the 5-minute clock skew.
- `scripts` (Log files and small scripts): shell one-liners and failing safely, not PowerShell.
- `firewalls` (Security groups, network ACLs and flow logs): cloud firewalls; Windows Firewall only in passing.
- Nothing on PowerShell remoting, the second hop, ShouldProcess and `-WhatIf`, error handling, `Invoke-RestMethod`, CSV in and out, gMSA or dMSA, Windows Firewall rule commands, profiles or logs, Server Core, or roles and features.

## What the draft adds

A rerunnable admin script with ShouldProcess, error handling and a record (including the `-WhatIf:$false` detail for `Export-Csv` and `Start-Transcript`), remoting and the second hop, a REST call with a token, gMSA and dMSA, Windows Firewall profiles, precedence, Group Policy and logs, Server Core and roles, and a paragraph on why Zero Networks customers care.

## Proposed placement

- Subject: new `windows`, "Windows administration: PowerShell scripts, Active Directory and Windows Server", group `linux` (next to `os` and `it-desk`).
- Sheets: devops/code more (TherapyNotes #91, Alarm.com #110); devops/tools more (#91, #110, Inovalon #75); implementation/tech more (Zero Networks #198, Keeper #162, AWS #118); swe/code more (RFA #149); data-analyst/tech less (PointClickCare #157); support/tech less.
- Links include `access-life`, which already exists on the site because the `access` draft was merged while this one was written.

## Left out, and why

- Patching and Windows updates (another section covers patching; link to it once it exists). The table row says "Patching has its own section"; replace it with that section's title.
- Intune scripts, RMM and MSP tools, .NET builds on Windows agents (single cards only); JEA and SSH remoting setup in detail; the SecretManagement module (archived); Windows Server 2016 end of support; the BadSuccessor dMSA weakness (not checked in a primary source).
- Group Policy basics, lockouts, services and event logs (already on the site).

## Could not confirm, or worth a check by the lead

- The Zero Networks hiring manager question about firewall layers and the TherapyNotes test format come from the cards (two 2024 Customer Engineer reports; a 2026 report from a developer candidate). I did not re-read the underlying reports.
- Windows Firewall precedence is stated as Microsoft's rules page states it. The Get-NetFirewallRule page also mentions allow bypass rules (`OverrideBlockRules`, for authenticated traffic), an exception the draft leaves out.
- The exercise `gi-windows-s2` shows the TrustedHosts error as Microsoft's troubleshooting page prints it, with its `ERROR:` prefix; a live console adds a longer lead-in that I did not reproduce.
- changesToExisting: none found.
