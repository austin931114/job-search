// Quiz questions, primary topic Windows, Active Directory and the IT service desk. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (where the question was first written).
// The imp tags rank the questions for IT technician and IT analyst interviews (research_notes/Support infra prep verification/datacenter-it.md).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "its-01",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A caller says they are a manager who is locked out and needs a password reset right away, before a meeting. What do you do first?",
    "o": [
      "Confirm who they are, the way your procedure prescribes, before you unlock or reset anything",
      "Reset the password at once, because they are in a hurry",
      "Ask them for their old password, to check that it is really them",
      "Read a new password out to them over the phone, then confirm who they are"
    ],
    "a": [
      0
    ],
    "e": "Attackers call help desks and convince staff to reset passwords and MFA, often with a story of urgency. So identity comes first, by the method your employer sets, however busy the caller sounds. Then check why the sign-in fails, and if you reset, use a temporary password that the user must change.",
    "w": [
      "",
      "Urgency is the most common pressure in these calls. It does not change the procedure.",
      "Never ask anyone for a password. A real user does not need to give it, and an attacker can say anything.",
      "Checking afterwards is too late: the new password has already gone to whoever called."
    ],
    "s": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a",
    "from": [
      "dc-it-2026-12-23:its-01"
    ]
  },
  {
    "id": "its-02",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A user cannot sign in. In Active Directory the account shows as disabled, and the user asks you to turn it back on. What do you do?",
    "o": [
      "Find out who disabled it and why, and get the approval your process needs, before you enable it",
      "Enable it at once, because the user needs to work",
      "Unlock it, because disabled and locked are the same thing",
      "Delete the account and create a new one"
    ],
    "a": [
      0
    ],
    "e": "A lockout happens by itself after too many wrong passwords. A disabled account was turned off by someone, often when a person leaves or as a security step, so it may be off on purpose. Check the ticket history or ask the team before you change it.",
    "w": [
      "",
      "If it was disabled on purpose, for example for someone who has left, enabling it opens a door that should stay shut.",
      "They are different states with different fixes. Unlocking does not enable a disabled account.",
      "A new account loses the old one's groups, history and identity, and still skips the question of why it was disabled."
    ],
    "s": "https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount",
    "from": [
      "dc-it-2026-12-23:its-02"
    ]
  },
  {
    "id": "its-03",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An hour ago you added a user to the security group that may open a shared folder. The user, still signed in since this morning, gets \"Access denied\". What is the most likely reason?",
    "o": [
      "The session still has the groups it had at sign-in; the user needs to sign out and back in",
      "Security groups take 24 hours to reach the file server",
      "The folder has to be shared again after every group change",
      "The user's password must be reset first"
    ],
    "a": [
      0
    ],
    "e": "A change in group membership does not reach a session that is already open. After the user signs out and back in, the new session carries the new group, and `whoami /groups` on that computer shows it.",
    "w": [
      "",
      "There is no 24-hour rule. The open session is what holds the old list.",
      "The share and its permissions are unchanged; only the user's membership changed.",
      "A password reset is not needed. A new sign-in is."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/group-membership-changes-not-updating-over-some-vpn-connections",
    "from": [
      "dc-it-2026-12-23:its-03"
    ]
  },
  {
    "id": "its-04",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "What is the difference between a security group and a distribution group in Active Directory?",
    "o": [
      "A security group can be given permissions to resources; a distribution group is only an email list",
      "A distribution group can be given permissions; a security group is only an email list",
      "They are the same, with different names",
      "A security group holds computers; a distribution group holds users"
    ],
    "a": [
      0
    ],
    "e": "Security groups are used to give permissions to shared folders, printers and applications. Distribution groups are for email lists and carry no permissions. Give permissions to groups rather than to single people.",
    "w": [
      "",
      "This is the wrong way round.",
      "They have different purposes: only a security group carries permissions.",
      "Both kinds can hold users. The difference is permissions, not the kind of member."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups",
    "from": [
      "dc-it-2026-12-23:its-04"
    ]
  },
  {
    "id": "its-05",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A setting is linked at the domain, and a different value of the same setting is linked to the OU that holds the computer. Neither link is enforced, and nothing blocks inheritance. Which value does the computer get?",
    "o": [
      "The OU's value, because GPOs linked to OUs apply after the domain's and override them",
      "The domain's value, because the domain is higher",
      "Neither: conflicting settings cancel each other",
      "Whichever GPO was created last"
    ],
    "a": [
      0
    ],
    "e": "Group Policy applies the local policy first, then the policies linked to the site, the domain and the OUs, a parent OU before its child. A later policy can override an earlier one, so the container closest to the computer usually wins. Enforced on a link, or Block Inheritance on an OU, changes this.",
    "w": [
      "",
      "Higher containers apply first, so lower ones can override them.",
      "Settings do not cancel; the last one applied wins.",
      "The order of processing decides, not the date the GPO was created."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing",
    "from": [
      "dc-it-2026-12-23:its-05"
    ]
  },
  {
    "id": "its-06",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A new Group Policy setting reached most computers, but not the one in front of you. Which two commands do you run on it?",
    "o": [
      "`gpupdate /force`, then `gpresult /r` to see which policies were applied",
      "`ipconfig /flushdns`, then `ping` the domain controller",
      "`sfc /scannow`, then a restart",
      "`chkdsk`, then `gpupdate /boot`"
    ],
    "a": [
      0
    ],
    "e": "`gpupdate /force` applies the policies now instead of waiting for the background refresh, which runs every 90 minutes plus a random delay of up to 30 minutes. `gpresult /r` then lists the policies that applied to the computer and the user. If the policy is missing, check that the computer is in the right OU or group.",
    "w": [
      "",
      "These help with name lookups, not with a policy that did not apply.",
      "System File Checker repairs Windows system files. It does not fetch or report Group Policy.",
      "chkdsk checks the disk. `/boot` only restarts the computer after an update."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult",
    "from": [
      "dc-it-2026-12-23:its-06"
    ]
  },
  {
    "id": "its-07",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A desktop's fans spin and its power light is on, but the monitor stays black. What do you check first?",
    "o": [
      "The monitor: its power, its input setting and the video cable",
      "Replace the system board",
      "Reinstall Windows",
      "Replace the power supply"
    ],
    "a": [
      0
    ],
    "e": "Check the simple, likely causes first: is the monitor on, set to the right input, and is its cable seated at both ends? Then listen for a beep pattern and look it up in the maker's manual. CompTIA's A+ lists a blank screen and POST beeps among the symptoms to troubleshoot.",
    "w": [
      "",
      "Nothing yet points at the board. Rule out the cheap, simple causes first.",
      "Windows cannot be the cause before anything appears on screen, and a reinstall destroys data.",
      "The fans and the power light show that the power supply delivers power."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652",
    "from": [
      "dc-it-2026-12-23:its-07"
    ]
  },
  {
    "id": "its-08",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "After a BIOS update, a work laptop asks for its BitLocker recovery password. Where is that password usually kept in a managed organization?",
    "o": [
      "In Entra ID or Active Directory, where the help desk can look it up after confirming who the user is",
      "On a sticker on the bottom of the laptop",
      "It is the user's Windows password",
      "Microsoft support makes a new one on request"
    ],
    "a": [
      0
    ],
    "e": "The recovery password is a 48-digit number. In an organization it is usually stored in Entra ID or Active Directory, and staff can look it up, for example in the Intune admin center. Firmware updates are a common trigger, which is why BitLocker should be suspended before a planned one. Confirm the user's identity before you give it: it unlocks the whole drive.",
    "w": [
      "",
      "A recovery password kept on the device itself would defeat the encryption.",
      "The Windows password is a different secret. The recovery password is a separate 48-digit number.",
      "Nobody can make a new recovery password for an encrypted drive. Without a stored key or another way to unlock it, the data cannot be read."
    ],
    "s": "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview",
    "from": [
      "dc-it-2026-12-23:its-08"
    ]
  },
  {
    "id": "its-09",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A department wants to move an older PC to Windows 11, and it fails the check. Which of these is a Windows 11 requirement?",
    "o": [
      "TPM version 2.0",
      "16 GB of memory",
      "A touch screen",
      "A solid-state drive"
    ],
    "a": [
      0
    ],
    "e": "Windows 11 needs a compatible 64-bit processor of 1 GHz or more with 2 or more cores, 4 GB of memory, 64 GB of storage, UEFI firmware that is Secure Boot capable, TPM 2.0, a DirectX 12 graphics card with a WDDM 2.0 driver, and a 720p display of 9 inches or more. Windows 10 support ended on October 14, 2025.",
    "w": [
      "",
      "The minimum is 4 GB.",
      "A touch screen is not required.",
      "The requirement is 64 GB of storage, of any type."
    ],
    "s": "https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements",
    "from": [
      "dc-it-2026-12-23:its-09"
    ]
  },
  {
    "id": "its-10",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Two tickets arrive at the same time: the payment card reader at a busy front desk has stopped working, and one person asks for a second monitor. Which comes first, and why?",
    "o": [
      "The card reader: more people are affected, and the harm grows by the minute",
      "The monitor, because it arrived a second earlier",
      "Whichever is quicker to finish",
      "The one whose caller sounds most upset"
    ],
    "a": [
      0
    ],
    "e": "Priority comes from impact (how many people, or how important a service, is affected) and urgency (how fast the harm grows). The front desk cannot take payments, so both are high; the monitor is a normal request with low urgency. Each team sets its own priority matrix and target times, so follow yours, and tell both users when to expect help.",
    "w": [
      "",
      "Arrival order breaks ties at most. It does not outrank impact and urgency.",
      "Quick tickets are tempting, but a stopped front desk loses more every minute you wait.",
      "Tone is not impact. Ask about the effect, then set the priority."
    ],
    "s": "https://blogs.bmc.com/impact-urgency-priority",
    "from": [
      "dc-it-2026-12-23:its-10"
    ]
  },
  {
    "id": "its-11",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "In ITIL terms, ten users report the same app crashing this week, and each report is logged as an incident. What is the unknown cause behind all ten called?",
    "o": [
      "A problem",
      "A change",
      "A service request",
      "A known incident"
    ],
    "a": [
      0
    ],
    "e": "An incident is an unplanned interruption to a service, or a drop in its quality. A problem is the cause, or potential cause, of one or more incidents. Problem work finds and removes that cause, so that the incidents stop.",
    "w": [
      "",
      "A change is a planned change to a system, approved before it is made. It may be the fix for the problem.",
      "A service request is a normal ask, such as access or a new device.",
      "This is not an ITIL term for a cause."
    ],
    "s": "https://tdx.cornell.edu/TDClient/189/Portal/KB/ArticleDet?ID=7719",
    "from": [
      "dc-it-2026-12-23:its-11"
    ]
  },
  {
    "id": "its-12",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Which of these belongs in a change request before the change board approves it?",
    "o": [
      "A rollback plan: how to undo the change if it goes wrong",
      "The passwords of the systems affected",
      "Nothing, because changes are written up after they are made",
      "A list of every incident from the last year"
    ],
    "a": [
      0
    ],
    "e": "CompTIA's A+ lists what a change needs: the purpose and scope, the systems affected and the impact, a risk analysis, a rollback plan and a backup plan, testing, the people responsible, a date and time inside a maintenance window, approval by the change board, and the users' acceptance at the end.",
    "w": [
      "",
      "Passwords never go into a change request.",
      "The plan and the approval come before the work, even for an emergency change, which is approved faster.",
      "Only the incidents related to the change matter, not every incident."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538",
    "from": [
      "dc-it-2026-12-23:its-12"
    ]
  },
  {
    "id": "its-13",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A new hire's account was created in Active Directory ten minutes ago. It does not show up in Microsoft 365 yet. What is the most likely reason?",
    "o": [
      "Entra Connect Sync copies changes every 30 minutes by default, and the next cycle has not run",
      "Microsoft must create every Microsoft 365 account by hand",
      "The user has to sign in to a PC before the account exists in the cloud",
      "The account needs a password reset first"
    ],
    "a": [
      0
    ],
    "e": "Microsoft Entra Connect Sync runs its sync cycle every 30 minutes by default. On the sync server, `Start-ADSyncSyncCycle -PolicyType Delta` syncs the latest changes now, if you are allowed to run it. After the account arrives, it still needs a license before the mailbox and the apps work. Some Microsoft 365 suites are sold without Teams. With one of those, Teams needs its own license too.",
    "w": [
      "",
      "Synced accounts are created by the sync, not by Microsoft.",
      "The sync does not wait for a sign-in.",
      "A reset does not speed up the sync of a new account."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler",
    "from": [
      "dc-it-2026-12-23:its-13"
    ]
  },
  {
    "id": "its-14",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "An employee wants work email on a personal phone. The county wants to control the work data, but not the rest of the phone. Which kind of Intune management fits?",
    "o": [
      "MAM: mobile app management of the work apps and their data",
      "MDM: enroll and manage the whole phone",
      "No management at all",
      "A factory reset of the phone before use"
    ],
    "a": [
      0
    ],
    "e": "Intune offers MDM, which enrolls and manages the whole device, and MAM, which manages only the work apps and their data. MAM suits personal devices, because the rest of the phone stays the owner's.",
    "w": [
      "",
      "MDM manages the whole device, which is more than the county wants on a personal phone.",
      "Then nothing protects the work data on the phone.",
      "A reset wipes the owner's own data and does not manage anything."
    ],
    "s": "https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune",
    "from": [
      "dc-it-2026-12-23:its-14"
    ]
  },
  {
    "id": "its-15",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Only one person cannot print to the shared office printer; everyone else can. Where do you look first?",
    "o": [
      "At that person's computer: its print queue, its driver, and which printer it is mapped to",
      "At the printer's toner",
      "At the print server's hardware",
      "At the network switch"
    ],
    "a": [
      0
    ],
    "e": "When everyone else can print, the printer, the print server and the network work. The fault is in what only this person uses: the queue on their computer, the driver, or a mapping to the wrong printer. CompTIA's A+ lists a frozen queue and connection problems among the printer faults to troubleshoot.",
    "w": [
      "",
      "Toner would affect everyone's prints, not one person's.",
      "Everyone else prints through the same server.",
      "Everyone else's jobs cross the same network."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/34be017cb73211ef8985a6f347fbf652",
    "from": [
      "dc-it-2026-12-23:its-15"
    ]
  },
  {
    "id": "its-16",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A change to how overtime is calculated in the payroll system is ready. What should happen before it goes live?",
    "o": [
      "Run written test cases, including edge cases, in the test environment, and have the payroll staff try it and sign off",
      "Turn it on in production on a quiet day, and watch for complaints",
      "Test it in production on your own record only",
      "Nothing, if the vendor says the change is safe"
    ],
    "a": [
      0
    ],
    "e": "CompTIA's A+ lists what a change needs, including testing in a sandbox, a rollback plan and the users' acceptance at the end. Test cases written from what the change should do, the edge cases among them, are run in a test environment, the results are recorded, and the people who use the system confirm that it does what they need.",
    "w": [
      "",
      "Complaints arrive after the pay is wrong, which is too late for the people paid.",
      "One record tests one case, and it still changes production.",
      "The vendor does not know your rules and your data. You test it in your own system."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538",
    "from": [
      "dc-it-2026-12-23:its-16"
    ]
  },
  {
    "id": "its-17",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "HR asks you for data to answer a public records request under Virginia's Freedom of Information Act. Within what time must the county respond to the request?",
    "o": [
      "Five working days, with seven more if it says in writing that it needs them",
      "Thirty days",
      "There is no deadline",
      "One year"
    ],
    "a": [
      0
    ],
    "e": "Under Code of Virginia section 2.2-3704, a public body must respond promptly, and in all cases within five working days. If it is not practically possible, it says so in writing within that time and gets seven more working days. So the data pull must be quick and exactly what was asked for.",
    "w": [
      "",
      "That is not the Virginia rule. The law sets five working days.",
      "The law sets a deadline, and a late answer breaks it.",
      "The law sets five working days."
    ],
    "s": "https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/",
    "from": [
      "dc-it-2026-12-23:its-17"
    ]
  },
  {
    "id": "its-18",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "In a user account audit, which finding needs action first?",
    "o": [
      "An active account of someone who left the county last month",
      "An account whose display name has an old spelling",
      "A user who belongs to three distribution groups",
      "An account created last week for a new hire who has already signed in"
    ],
    "a": [
      0
    ],
    "e": "An audit compares who has access with who should have it. A person who has left must not keep access, so that account is disabled first, through the normal process, and the off-boarding checklist is fixed so that it does not happen again. In Active Directory, `Search-ADAccount -AccountInactive` also finds accounts that nobody has used for a while.",
    "w": [
      "",
      "Worth fixing, but a name gives no access.",
      "Distribution groups are email lists and carry no permissions.",
      "This is the normal case: a new hire who is using the account."
    ],
    "s": "https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount",
    "from": [
      "dc-it-2026-12-23:its-18"
    ]
  },
  {
    "id": "its-19",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A user's PC shows a blue screen twice a day since yesterday. What is the best first step?",
    "o": [
      "Write down the stop code, and find out what changed recently, such as a new driver, an update or a new device",
      "Reinstall Windows, because a stop error means the system files are damaged",
      "Replace the memory, because blue screens are nearly always a hardware fault",
      "Turn off automatic restart and wait for it to happen again"
    ],
    "a": [
      0
    ],
    "e": "Microsoft says that about 70 percent of stop errors come from drivers written by other companies and about 10 percent from hardware. So the stop code and the recent changes point to the cause fastest: roll back or update the changed driver, remove new hardware, and install updates.",
    "w": [
      "",
      "A reinstall is a last resort, and it loses the evidence of what changed.",
      "Hardware is a minority of cases. Test memory later, if the changes explain nothing.",
      "Waiting collects no new facts; the stop code and the dump file already exist."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting",
    "from": [
      "infra-bank-2026-12-23:its-19"
    ]
  },
  {
    "id": "its-20",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "After a blue screen, where does Windows put a small memory dump, and which command in WinDbg names the likely cause?",
    "o": [
      "`%SystemRoot%\\Minidump`, and `!analyze -v`",
      "`C:\\Users\\Public\\Dumps`, and `sfc /scannow`",
      "`%TEMP%`, and `chkdsk /f`",
      "The Recycle Bin, and `!analyze -v`"
    ],
    "a": [
      0
    ],
    "e": "A small memory dump, 256 KB, goes to `%SystemRoot%\\Minidump`; a kernel or complete dump goes to `%SystemRoot%\\MEMORY.DMP`. In WinDbg, `!analyze -v` reads the dump and names the driver or module that most likely caused the stop.",
    "w": [
      "",
      "That folder is not where crash dumps go, and SFC checks system files, not dumps.",
      "Dumps from a stop error do not go to the temp folder, and chkdsk checks the file system.",
      "Dumps are not put in the Recycle Bin."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting",
    "from": [
      "infra-bank-2026-12-23:its-20"
    ]
  },
  {
    "id": "its-21",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An app crashes every time it starts. After a clean boot it works. What does that show, and what next?",
    "o": [
      "Another service or startup program conflicts with it; turn them back on half at a time to find which one",
      "The app's files are damaged; reinstall the app",
      "Windows system files are damaged; run `sfc /scannow`",
      "The hardware is failing; run a memory test"
    ],
    "a": [
      0
    ],
    "e": "A clean boot starts Windows without other companies' services and startup apps. If the app then works, one of those conflicts with it. Turning half of them back on at a time finds the one in a few restarts.",
    "w": [
      "",
      "Damaged app files would make it crash after a clean boot too.",
      "Damaged system files would not be fixed by a clean boot either.",
      "A hardware fault does not go away when services are turned off."
    ],
    "s": "https://support.microsoft.com/en-us/topic/how-to-perform-a-clean-boot-in-windows-da2f9573-6eec-00ad-2f8a-a97a1807f3dd",
    "from": [
      "infra-bank-2026-12-23:its-21"
    ]
  },
  {
    "id": "its-22",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "You suspect damaged Windows system files. In which order does Microsoft suggest running the tools, from an administrator command prompt?",
    "o": [
      "`DISM.exe /Online /Cleanup-image /Restorehealth`, then `sfc /scannow`",
      "`sfc /scannow`, then `chkdsk /r`",
      "`gpupdate /force`, then `sfc /scannow`",
      "`ipconfig /flushdns`, then `DISM.exe /Online /Cleanup-image /Restorehealth`"
    ],
    "a": [
      0
    ],
    "e": "DISM first repairs the store of good files that SFC copies from; then SFC checks the system files and replaces damaged ones. SFC writes what it found to `%windir%\\Logs\\CBS\\CBS.log`.",
    "w": [
      "",
      "chkdsk checks the disk's file system, not Windows system files.",
      "gpupdate applies Group Policy; it repairs no files.",
      "Flushing the DNS cache has nothing to do with system files."
    ],
    "s": "https://support.microsoft.com/en-us/topic/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files-79aa86cb-ca52-166a-92a3-966e85d4094e",
    "from": [
      "infra-bank-2026-12-23:its-22"
    ]
  },
  {
    "id": "its-23",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A user deleted a message from Deleted Items five days ago in Exchange Online. What is the usual way to get it back?",
    "o": [
      "The user opens Recover Deleted Items in Outlook or Outlook on the web and restores it from Recoverable Items",
      "Restore last night's backup of the whole mailbox server",
      "It is gone: Exchange Online deletes it at once",
      "Ask the sender to send it again; there is no other way"
    ],
    "a": [
      0
    ],
    "e": "Mail deleted from Deleted Items moves to the Recoverable Items folder, and Exchange Online keeps it there for 14 days by default (an admin can raise it to 30). The user can restore it with Recover Deleted Items. If the user purged it from there too, an admin may still find it with an eDiscovery search, if single item recovery or a hold is on. Exchange Online turns single item recovery on for each new mailbox.",
    "w": [
      "",
      "Exchange Online is a cloud service; the help desk does not restore its servers.",
      "Deleted mail stays in Recoverable Items for 14 days by default.",
      "That may work, but the user can usually restore it in a minute."
    ],
    "s": "https://learn.microsoft.com/en-us/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder",
    "from": [
      "infra-bank-2026-12-23:its-23"
    ]
  },
  {
    "id": "its-24",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A user on a train wants to read and write email in Outlook while the connection keeps dropping. Which setting helps?",
    "o": [
      "Cached Exchange Mode, which keeps a copy of the mailbox on the computer",
      "Online mode, which works directly on the server",
      "A larger mailbox quota",
      "Turning off Autodiscover"
    ],
    "a": [
      0
    ],
    "e": "In Cached Exchange Mode, Outlook keeps a copy of the mailbox on the computer, so the user can keep working when the network is slow or unavailable; by default 12 months of mail are kept offline. It is set under File, Account Settings, Change, and needs a restart of Outlook. The new Outlook for Windows does not have it.",
    "w": [
      "",
      "Online mode needs the connection all the time.",
      "The quota limits the mailbox's size; it does not help offline.",
      "Outlook needs Autodiscover to find the mailbox; turning it off would break things."
    ],
    "s": "https://support.microsoft.com/en-us/office/turn-on-cached-exchange-mode-7885af08-9a60-4ec3-850a-e221c1ed0c1c",
    "from": [
      "infra-bank-2026-12-23:its-24"
    ]
  },
  {
    "id": "its-25",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "What does Autodiscover do for Outlook?",
    "o": [
      "It tells Outlook where the mailbox is and how to connect, from only the email address and password, and gives the addresses for free/busy and the offline address book",
      "It finds and deletes spam before it reaches the inbox",
      "It discovers other people's calendars and shares them automatically",
      "It backs up the mailbox to the computer every night"
    ],
    "a": [
      0
    ],
    "e": "Autodiscover lets Outlook set itself up with minimal input. With Exchange Server, domain-joined computers find it through a service connection point in Active Directory; others use DNS, usually a CNAME record for autodiscover, which for Exchange Online points to autodiscover.outlook.com. Without the DNS record, free/busy, the offline address book and Out of Office fail. The Microsoft Remote Connectivity Analyzer tests it.",
    "w": [
      "",
      "Spam filtering is a separate service.",
      "Calendar sharing is set by sharing policies and the user, not by Autodiscover.",
      "Cached Exchange Mode keeps a local copy; Autodiscover backs nothing up."
    ],
    "s": "https://learn.microsoft.com/en-us/exchange/architecture/client-access/autodiscover",
    "from": [
      "infra-bank-2026-12-23:its-25"
    ]
  },
  {
    "id": "its-26",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An account was taken over. You reset the password, but the attacker still reads the mail for a while. Why, and what else do you do?",
    "o": [
      "Apps already signed in keep their tokens; revoke the user's sessions too",
      "The new password needs 24 hours to sync; wait",
      "The attacker guessed the new password; reset it again",
      "Mail can't be protected by a password; nothing more can be done"
    ],
    "a": [
      0
    ],
    "e": "A reset stops new sign-ins, but access tokens last an hour by default and refresh tokens get new ones. Revoke sessions on the user's page in the Microsoft Entra admin center, or run `Revoke-MgUserSignInSession`, so every app must sign in again. In a hybrid setup, disable or reset the account in Active Directory as well.",
    "w": [
      "",
      "The problem is the tokens already issued, not the sync of the password.",
      "Nothing suggests that; the old session never needed the new password.",
      "Revoking the sessions ends the attacker's access."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access",
    "from": [
      "infra-bank-2026-12-23:its-26"
    ]
  },
  {
    "id": "its-27",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which of these is the strongest sign that an email is phishing?",
    "o": [
      "It says your account will be closed today unless you sign in through its link, and the link's real address does not match the company's site",
      "It comes from a colleague and has a meeting invitation",
      "It has the company logo in the signature",
      "It arrived outside office hours"
    ],
    "a": [
      0
    ],
    "e": "CISA lists the signs: a false sense of urgency, a request for account details, a link whose real address (hover to see it) differs from its text, a sender address that imitates a known one, and an attachment nobody expected. Check through a channel you already know, and report it.",
    "w": [
      "",
      "A normal invitation from a known colleague is not a sign of phishing by itself.",
      "Logos are easy to copy, so they prove nothing either way.",
      "The time it arrived says little; urgency and a mismatched link say much more."
    ],
    "s": "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks",
    "from": [
      "infra-bank-2026-12-23:its-27"
    ]
  },
  {
    "id": "its-28",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Conditional Access requires a compliant device for email. A newly enrolled PC has no compliance policy assigned yet. With Intune's default settings, what happens?",
    "o": [
      "It counts as compliant, so it gets email; set the tenant setting to Not compliant to close that gap",
      "It counts as noncompliant, so it is blocked",
      "Intune retires it at once",
      "Conditional Access ignores devices without a policy and asks for MFA instead"
    ],
    "a": [
      0
    ],
    "e": "The tenant setting Mark devices with no compliance policy assigned as is Compliant by default. When Conditional Access relies on compliance, Microsoft advises setting it to Not compliant. A device that has not reported within the validity period, 30 days by default, counts as noncompliant.",
    "w": [
      "",
      "That happens only after the setting is changed to Not compliant.",
      "Retiring is an action for noncompliance after some time, and an admin confirms it.",
      "Conditional Access uses the device's compliance status that Intune reports."
    ],
    "s": "https://learn.microsoft.com/en-us/intune/intune-service/protect/device-compliance-get-started",
    "from": [
      "infra-bank-2026-12-23:its-28"
    ]
  },
  {
    "id": "its-29",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "You help a user with Quick Assist. Who creates the security code, and what must happen before you can use their mouse and keyboard?",
    "o": [
      "You, the helper, get the code and read it to the user; the user allows screen sharing, then allows your request for control",
      "The user creates the code and reads it to you; control starts at once",
      "Nobody needs a code inside the same company",
      "The code comes by email from Microsoft to both of you"
    ],
    "a": [
      0
    ],
    "e": "The helper selects Help someone and gets a time-limited code, then gives it to the user, who enters it and allows screen sharing. Control needs a second Allow from the user. For User Account Control prompts the user may have to respond. Only connect when the user contacted IT, because scammers ask for remote sessions too.",
    "w": [
      "",
      "The helper creates the code, and control needs the user's permission.",
      "Quick Assist always uses a code; Remote Help is the tool built for one organization.",
      "The helper's Quick Assist app shows the code; it is shared by phone or chat."
    ],
    "s": "https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist",
    "from": [
      "infra-bank-2026-12-23:its-29"
    ]
  },
  {
    "id": "its-30",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Why has UEFI replaced the old BIOS on modern PCs?",
    "o": [
      "UEFI starts from GPT disks, which are not limited to four partition entries like MBR, and it brings Secure Boot, which checks the signature of each piece of boot software",
      "UEFI makes the processor run faster",
      "UEFI removes the need for drivers",
      "UEFI lets Windows run without a disk"
    ],
    "a": [
      0
    ],
    "e": "MBR disks hold only four partition entries; on GPT disks Windows allows up to 128 partitions, and 64-bit Windows starts from GPT only on UEFI. With Secure Boot, the firmware checks the signature of the boot software, including the operating system, so a tampered boot loader does not run. Windows 11 needs UEFI firmware that is Secure Boot capable.",
    "w": [
      "",
      "Firmware does not change the processor's speed.",
      "Windows still needs drivers for its devices.",
      "Windows still needs storage to start from."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq",
    "from": [
      "infra-bank-2026-12-23:its-30"
    ]
  },
  {
    "id": "its-31",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A laptop can browse the web, but says no domain controller can be contacted. Its network card was set by hand to a public DNS server. Why does that break the domain sign-in?",
    "o": [
      "Computers find domain controllers through SRV records in the domain's own DNS, which a public DNS server does not have",
      "Public DNS servers block Kerberos",
      "The laptop needs a public IP address to join the domain",
      "Domain controllers answer only over IPv6"
    ],
    "a": [
      0
    ],
    "e": "At sign-in a computer asks DNS for SRV records such as `_ldap._tcp` under the domain's name, and the domain controllers register those records in the domain's DNS. Set the card back to the organization's DNS servers, check with `ipconfig /all`, and try again.",
    "w": [
      "",
      "DNS servers don't carry Kerberos traffic. A public one simply doesn't know the domain's records.",
      "Sign-in works over private addresses, inside the network or over a VPN.",
      "Domain controllers work over IPv4 as well."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator",
    "from": [
      "infra-bank-2026-12-23:its-31"
    ]
  },
  {
    "id": "its-32",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Before you capture one Windows image for 200 new PCs, what does `sysprep /generalize` do?",
    "o": [
      "Removes what ties the installation to one computer, such as its security identifier (SID) and installed drivers",
      "Installs the latest Windows updates",
      "Joins the PC to the domain",
      "Turns on BitLocker"
    ],
    "a": [
      0
    ],
    "e": "Generalizing strips the details that belong to one computer. A common run is `sysprep.exe /generalize /shutdown /oobe`, and DISM then captures the image. Installing or updating Microsoft Store apps before you generalize makes Sysprep fail, and its logs are in `%WINDIR%\\System32\\Sysprep\\Panther`.",
    "w": [
      "",
      "Updates come from Windows Update or the management tool.",
      "Joining the domain is a separate step after setup.",
      "BitLocker is turned on separately."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation",
    "from": [
      "infra-bank-2026-12-23:its-32"
    ]
  },
  {
    "id": "its-33",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Mac is slow, and Activity Monitor shows kernel_task using most of the CPU. What does that tell you?",
    "o": [
      "macOS is holding the CPU back from busy processes to manage its temperature, so look for what makes the Mac hot",
      "kernel_task is malware and must be removed",
      "The startup disk is full",
      "The memory pressure graph is red"
    ],
    "a": [
      0
    ],
    "e": "Apple says kernel_task helps manage the CPU's temperature by making the CPU less available to processes that use it heavily. It does not cause the heat. Find the app that uses a lot of CPU, or the reason the Mac runs hot.",
    "w": [
      "",
      "kernel_task is part of macOS.",
      "A full disk shows in System Settings, General, Storage, not as CPU use.",
      "Memory pressure is a separate graph, on the Memory tab."
    ],
    "s": "https://support.apple.com/en-us/102172",
    "from": [
      "infra-bank-2026-12-23:its-33"
    ]
  },
  {
    "id": "its-34",
    "t": "itsupport",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer's admin thinks a user's account was taken over and asks support, \"Were we breached?\" What should support do?",
    "o": [
      "Help with the first steps, such as revoking sessions and checking for new forwarding rules, report what was seen, and leave the verdict to the security team",
      "Say no, because the user had a strong password",
      "Say yes, so that the customer acts fast",
      "Wait until the customer has proof before doing anything"
    ],
    "a": [
      0
    ],
    "e": "Support does not decide on its own whether it is a breach. It helps contain it: disable the account or revoke its sessions, reset the password, and remove MFA devices, rules and app grants that the attacker added. Then it states the facts it saw and hands the verdict to the security team.",
    "w": [
      "",
      "A strong password can still be phished or reused on another site.",
      "A verdict needs an investigation. Support reports facts.",
      "Waiting leaves the attacker in. Containment comes first."
    ],
    "s": "https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account",
    "from": [
      "infra-bank-2026-12-23:its-34"
    ]
  }
]);
