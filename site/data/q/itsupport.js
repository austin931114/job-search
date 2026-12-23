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
    "e": "Windows 11 needs a compatible 64-bit processor of 1 GHz or more with 2 or more cores, 4 GB of memory, 64 GB of storage, UEFI firmware with Secure Boot, TPM 2.0, a DirectX 12 graphics card with a WDDM 2.0 driver, and a 720p display larger than 9 inches. Windows 10 support ended on October 14, 2025.",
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
    "e": "Microsoft Entra Connect Sync runs its sync cycle every 30 minutes by default. On the sync server, `Start-ADSyncSyncCycle -PolicyType Delta` syncs the latest changes now, if you are allowed to run it. After the account arrives, it still needs a license before Teams and the mailbox work.",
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
  }
]);
