// Term cards, primary topic Windows, Active Directory and the IT service desk. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, local (match only in text of this topic), match (aliases), short, more, ex, vs, test, see, from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "entra-id",
    "term": "Microsoft Entra ID",
    "topic": "itsupport",
    "match": [
      "Entra ID",
      "Microsoft Entra ID",
      "Azure Active Directory",
      "Azure AD"
    ],
    "short": "Microsoft's cloud directory: the accounts, groups and sign-in behind Microsoft 365.",
    "more": "It was called Azure Active Directory until July 11, 2023. In a hybrid setup the accounts start in Active Directory, and Entra Connect copies them to Entra ID.",
    "ex": "A new hire's account appears in Entra ID after the next sync, and gets its Microsoft 365 license there.",
    "vs": "Active Directory runs on domain controllers on the county's own network; Entra ID is a cloud service.",
    "test": "Know the old name, and that a synced account is changed in Active Directory, not in the cloud.",
    "see": [
      "entra-connect",
      "active-directory"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:entra-id"
    ]
  },
  {
    "id": "entra-connect",
    "term": "Entra Connect Sync",
    "full": "Microsoft Entra Connect Sync",
    "topic": "itsupport",
    "match": [
      "Entra Connect Sync",
      "Entra Connect",
      "Azure AD Connect"
    ],
    "short": "The tool that copies accounts and their changes from Active Directory to Entra ID.",
    "more": "Its sync cycle runs every 30 minutes by default, and passwords sync by a process of their own. On the sync server, `Get-ADSyncScheduler` shows the schedule, and `Start-ADSyncSyncCycle -PolicyType Delta` syncs the latest changes now.",
    "ex": "`Start-ADSyncSyncCycle -PolicyType Delta`",
    "vs": "Microsoft Entra Cloud Sync is another Microsoft tool for the same job.",
    "test": "A change made in Active Directory can take up to one cycle to show in Microsoft 365.",
    "see": [
      "entra-id",
      "sspr"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:entra-connect"
    ]
  },
  {
    "id": "it-glue",
    "term": "IT Glue",
    "topic": "itsupport",
    "match": [
      "IT Glue"
    ],
    "short": "Documentation software for IT providers: one place for each client's systems, passwords and written procedures.",
    "more": "It belongs to Kaseya, and most of its users are MSPs, firms that run other companies' IT. A script can use its API to keep the records up to date, so the notes match the real setup.",
    "ex": "A technician who has never worked for a client opens its IT Glue page and finds the firewall login and the steps to restore a backup.",
    "vs": "AWS Glue is a data integration service. The two share only the word.",
    "test": "Know what goes where at an MSP: IT Glue holds the documentation, the PSA holds tickets and billing, and the RMM tool watches the machines.",
    "see": [
      "managed-service-provider"
    ],
    "topics": [
      "itsupport",
      "mkt-rfa"
    ],
    "roles": [
      "devops",
      "data-ai",
      "support"
    ],
    "imp": {
      "devops": "less",
      "data-ai": "less",
      "support": "less"
    },
    "from": [
      "short-plans-2026-12-23:it-glue"
    ]
  },
  {
    "id": "sspr",
    "term": "Self-service password reset",
    "full": "SSPR",
    "topic": "itsupport",
    "match": [
      "self-service password reset",
      "SSPR",
      "password writeback"
    ],
    "short": "Users reset their own forgotten password in the cloud, after proving who they are with the methods they registered.",
    "more": "With password writeback, through Entra Connect or Cloud Sync, the reset goes back to Active Directory in real time and must meet its password policy. An administrator's reset in the Microsoft Entra admin center is written back; one in the Microsoft 365 admin center is not.",
    "ex": "With writeback on, a user who forgot the password at home resets it with SSPR, and signs in to the work laptop with the new one.",
    "vs": "A help desk reset needs a call and an identity check; SSPR needs the methods that the user registered beforehand.",
    "test": "Without writeback, a reset in the cloud does not change the password in Active Directory.",
    "see": [
      "entra-connect",
      "mfa"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:sspr"
    ]
  },
  {
    "id": "mfa",
    "term": "MFA",
    "full": "Multifactor authentication",
    "topic": "itsupport",
    "match": [
      "MFA",
      "multifactor authentication",
      "multi-factor authentication"
    ],
    "short": "A sign-in that needs a second proof besides the password, such as a code or an approval in a phone app.",
    "more": "Attackers try to get around it: they pose as IT staff to get users' codes, send prompts again and again until someone approves one, and ask help desks to reset it. So treat an MFA reset like a password reset, and confirm who is calling first.",
    "ex": "A user with a new phone needs the old method removed and the new phone registered.",
    "vs": "A password is something you know; MFA adds something you have, such as the phone.",
    "test": "Never ask a user for an MFA code.",
    "see": [
      "sspr",
      "conditional-access"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:mfa"
    ]
  },
  {
    "id": "conditional-access",
    "term": "Conditional Access",
    "topic": "itsupport",
    "match": [
      "Conditional Access"
    ],
    "short": "Entra ID rules that allow a sign-in, block it, or ask for more, based on the user, the device, the place and the app.",
    "more": "Intune reports whether a device meets the compliance rules, and a Conditional Access policy can keep a device that does not away from work data.",
    "ex": "A policy allows work email only from enrolled laptops, so the same user is blocked on a home PC.",
    "vs": "MFA is one check that a policy can ask for.",
    "test": "The password is right and the sign-in is still blocked: look at Conditional Access and the device's compliance.",
    "see": [
      "intune",
      "mfa"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:conditional-access"
    ]
  },
  {
    "id": "intune",
    "term": "Microsoft Intune",
    "topic": "itsupport",
    "match": [
      "Intune",
      "Microsoft Intune"
    ],
    "short": "Microsoft's cloud service for managing devices and apps: settings, apps, updates and compliance.",
    "more": "MDM (mobile device management) enrolls and manages a whole device, through the Company Portal app or Windows Autopilot. MAM (mobile app management) manages only the work apps and their data, which suits personal phones.",
    "ex": "County laptops are enrolled with MDM; a worker's own phone gets MAM for work email only.",
    "vs": "Configuration Manager manages PCs from servers on the organization's network; Intune works from the cloud.",
    "test": "MDM for the organization's devices, MAM for personal phones.",
    "see": [
      "autopilot",
      "conditional-access"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:intune"
    ]
  },
  {
    "id": "autopilot",
    "term": "Windows Autopilot",
    "topic": "itsupport",
    "local": true,
    "match": [
      "Windows Autopilot",
      "Autopilot"
    ],
    "short": "A Microsoft service that sets up a new Windows PC from the cloud: the PC enrolls in Intune, which then manages it.",
    "more": "Microsoft retired the Microsoft Deployment Toolkit (MDT), and points to Autopilot and Configuration Manager instead.",
    "ex": "A new laptop goes straight to the user, who signs in with a work account, and Intune does the rest.",
    "vs": "Imaging copies a prepared disk image to each PC; Autopilot sets up the copy of Windows that came on the PC.",
    "test": "Know that MDT is retired.",
    "see": [
      "intune"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:autopilot"
    ]
  },
  {
    "id": "bitlocker",
    "term": "BitLocker",
    "topic": "itsupport",
    "local": true,
    "match": [
      "BitLocker",
      "recovery password"
    ],
    "short": "Windows drive encryption. Without the key, nobody can read the data on the drive.",
    "more": "A computer asks for its 48-digit recovery password when something about the way it starts has changed, such as a firmware update, a cleared TPM or a changed boot order. Organizations usually keep the recovery passwords in Entra ID or Active Directory.",
    "ex": "Suspend BitLocker before a planned BIOS update, so that the laptop does not ask for the recovery password afterwards.",
    "vs": "The Windows password signs the user in; the recovery password unlocks the drive itself.",
    "test": "Confirm who is asking before you read out a recovery password.",
    "see": [
      "tpm"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:bitlocker"
    ]
  },
  {
    "id": "tpm",
    "term": "TPM",
    "full": "Trusted Platform Module",
    "topic": "itsupport",
    "local": true,
    "match": [
      "TPM",
      "Trusted Platform Module"
    ],
    "short": "A security chip, or firmware, that keeps keys and records how the computer started.",
    "more": "Windows 11 requires TPM 2.0, and BitLocker uses the TPM to release the drive's key at startup.",
    "ex": "An older PC fails the Windows 11 check because it has no TPM 2.0.",
    "vs": "Secure Boot checks that the startup files are signed; the TPM keeps the keys.",
    "test": "Windows 11 needs TPM 2.0.",
    "see": [
      "bitlocker"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:tpm"
    ]
  },
  {
    "id": "account-lockout",
    "term": "Account lockout",
    "topic": "itsupport",
    "local": true,
    "match": [
      "account lockout",
      "locked out",
      "lockout policy",
      "lockout"
    ],
    "short": "An account blocked after too many wrong passwords, for a set time or until someone unlocks it.",
    "more": "The domain's lockout policy sets the number of wrong tries and the time; a threshold of 0 means that accounts never lock. An account that locks again and again usually has a device or a saved password that still tries the old one.",
    "ex": "`Search-ADAccount -LockedOut` lists the locked accounts, and `Unlock-ADAccount NAME` unlocks one.",
    "vs": "A disabled account was turned off by an administrator; a locked one blocked itself.",
    "test": "Unlock only after you have confirmed who is calling, and find the source if it happens again.",
    "see": [
      "active-directory"
    ],
    "topics": [
      "itsupport",
      "osbasics"
    ],
    "roles": [
      "support",
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:account-lockout"
    ]
  },
  {
    "id": "ou",
    "term": "OU",
    "full": "Organizational unit",
    "topic": "itsupport",
    "match": [
      "OU",
      "organizational unit"
    ],
    "short": "A folder in Active Directory that holds users, computers or groups, and that Group Policy can be linked to.",
    "more": "Policies linked to an OU apply to everything in it and in the OUs below it, unless inheritance is blocked. Moving a computer to another OU changes which policies it gets.",
    "ex": "Computers in a Kiosks OU get the settings for shared PCs; staff laptops in another OU do not.",
    "vs": "A group gives permissions; an OU decides where an object sits and which policies reach it.",
    "test": "A policy that did not arrive: is the computer in the right OU?",
    "see": [
      "group-policy",
      "active-directory"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:ou"
    ]
  },
  {
    "id": "ad-security-group",
    "term": "Security group (Active Directory)",
    "topic": "itsupport",
    "local": true,
    "match": [
      "security group",
      "distribution group"
    ],
    "short": "An Active Directory group that can be given permissions to folders, printers and applications.",
    "more": "A distribution group is an email list only, with no permissions. The scopes, domain local, global and universal, set where a group can be used and who can be in it. A new membership reaches the user at the next sign-in.",
    "ex": "Add a user to the group that has the permission, instead of giving the permission to the user directly.",
    "vs": "An AWS security group is a firewall for cloud resources: a different thing with the same name.",
    "test": "Added to a group, and still denied: sign out and back in.",
    "see": [
      "ou",
      "active-directory"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:ad-security-group"
    ]
  },
  {
    "id": "service-request",
    "term": "Service request",
    "topic": "itsupport",
    "local": true,
    "match": [
      "service request"
    ],
    "short": "A user's request for a normal service, such as access, a new account or a new device, as opposed to fixing something broken.",
    "more": "ITIL keeps service requests apart from incidents. Requests often follow a set workflow with approvals, and the IT team tracks both in the same ticket system.",
    "ex": "A laptop for a new hire is a service request; a laptop that will not start is an incident.",
    "vs": "An incident is an unplanned interruption to a service, or a drop in its quality.",
    "test": "Give the ticket the right type: the type decides its workflow and its target time.",
    "see": [
      "incident",
      "itil"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:service-request"
    ]
  },
  {
    "id": "itil",
    "term": "ITIL",
    "topic": "itsupport",
    "match": [
      "ITIL"
    ],
    "short": "A widely used framework for IT service management: how incidents, requests, problems and changes are handled.",
    "more": "Its words are the ones that ticket systems use: incident, major incident, service request, problem, change, and the change advisory board. ITIL Foundation is its entry certificate.",
    "ex": "Ten incidents with the same cause are linked to one problem record.",
    "vs": "CompTIA A+ teaches the hands-on desk work; ITIL names the process around it.",
    "test": "None of the county postings read for this guide names ITIL, so learn the words and skip the certificate.",
    "see": [
      "service-request",
      "cab"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:itil"
    ]
  },
  {
    "id": "cab",
    "term": "Change advisory board",
    "full": "CAB",
    "topic": "itsupport",
    "local": true,
    "match": [
      "change advisory board",
      "CAB"
    ],
    "short": "A group that helps the change manager assess, prioritize and schedule changes.",
    "more": "A+ lists three change types: standard (low risk and approved in advance), normal (assessed and approved through the process) and emergency (made as soon as possible). A change request names the purpose, the scope, the risk, a rollback plan and the time window.",
    "ex": "A firewall change waits for the weekly board meeting, and then runs in Saturday's maintenance window.",
    "vs": "A standard change is approved in advance, so it does not go to the board each time.",
    "test": "Every change needs a rollback plan.",
    "see": [
      "itil"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:cab"
    ]
  },
  {
    "id": "kb-article",
    "term": "Knowledge base article",
    "topic": "itsupport",
    "local": true,
    "match": [
      "knowledge base article",
      "knowledge base",
      "KB article",
      "tip sheet"
    ],
    "short": "A short written fix or how-to that the next technician, or the user, can follow.",
    "more": "A+ lists knowledge base articles among the documents an IT team keeps, and the Loudoun County IT Technician posting asks for updated tip sheets and FAQs. Write the symptom in the user's words, then the cause, then the steps.",
    "ex": "\"Front desk printer stuck: clear the queue on the print server, then restart the print spooler.\"",
    "vs": "A ticket records one case; an article is written for every case after it.",
    "test": "After a new fix, write or update the article.",
    "see": [
      "service-request"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:kb-article"
    ]
  },
  {
    "id": "test-environment",
    "term": "Test environment",
    "topic": "itsupport",
    "local": true,
    "match": [
      "test environment",
      "test instance",
      "sandbox"
    ],
    "short": "A copy of a system, apart from the one people use, where changes are tried first.",
    "more": "A change is tested there with written test cases, and the users try it before it reaches production, the system used for real work. A+ lists testing in a sandbox among the steps of a change.",
    "ex": "A new overtime rule is run against test records of a part-time worker and a mid-period hire before payday.",
    "vs": "Production is the live system; nothing is tried there first.",
    "test": "Never test a change in production.",
    "see": [
      "cab"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:test-environment"
    ]
  },
  {
    "id": "otbi",
    "term": "OTBI",
    "full": "Oracle Transactional Business Intelligence",
    "topic": "itsupport",
    "match": [
      "OTBI",
      "Oracle Transactional Business Intelligence"
    ],
    "short": "The reporting tool built into Oracle's cloud applications, such as Oracle HCM, for analyses of live data.",
    "more": "Information is grouped into subject areas, each built around a fact, a number such as headcount or salary, and their names end in \"Real Time\". BI Publisher builds formatted reports from data models, which can join subject areas.",
    "ex": "An analysis of salaries starts from a Compensation subject area.",
    "vs": "A BI Publisher report is formatted for printing or sending; an OTBI analysis is built by picking columns from one subject area.",
    "test": "Know the words subject area, fact and analysis.",
    "see": [
      "fast-formula"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:otbi"
    ]
  },
  {
    "id": "fast-formula",
    "term": "Fast Formula",
    "topic": "itsupport",
    "match": [
      "Fast Formula",
      "Fast Formulas"
    ],
    "short": "Oracle HCM's formula language: formulas written with English words and basic math.",
    "more": "In payroll it validates entries, calculates values, such as proration after a change in the middle of a pay period, and converts data for HCM Data Loader. It uses data from the database without the writer knowing its structure.",
    "ex": "A formula checks that an entered overtime value is within the allowed range.",
    "vs": "SQL reads data for reports; Fast Formula sets rules inside the application.",
    "test": "Know what it is for, and say plainly if you have not written one.",
    "see": [
      "otbi"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:fast-formula"
    ]
  },
  {
    "id": "foia",
    "term": "FOIA",
    "full": "Freedom of Information Act",
    "topic": "itsupport",
    "match": [
      "FOIA",
      "Freedom of Information Act"
    ],
    "short": "The law that opens public records to the public. Virginia has its own act for its state and local governments.",
    "more": "Under Virginia's act, a public body must respond promptly, and in all cases within five working days, or say in writing why it needs up to seven more. It may charge only its actual cost, and a request does not need to mention the law.",
    "ex": "HR asks the analyst for a list of positions and pay grades to answer a request.",
    "vs": "The federal FOIA covers federal agencies; Virginia's act covers Virginia's public bodies, counties among them.",
    "test": "Five working days.",
    "see": [
      "service-request"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "dc-it-2026-12-23:foia"
    ]
  },
  {
    "id": "stop-code",
    "term": "Stop code",
    "full": "Windows stop error (blue screen)",
    "topic": "itsupport",
    "match": [
      "stop code",
      "stop error",
      "blue screen",
      "BSOD"
    ],
    "short": "The name or number on a Windows blue screen that says what kind of failure stopped the system.",
    "more": "Microsoft says about 70 percent of stop errors come from drivers made by other companies, about 10 percent from hardware and about 5 percent from Microsoft's own code. Write the code down, then ask what changed.",
    "ex": "A blue screen started after a new docking station driver; rolling the driver back stops it.",
    "test": "Know the first steps: stop code, what changed, Event Viewer, updates, Safe Mode, the dump file.",
    "see": [
      "minidump",
      "clean-boot"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:stop-code"
    ]
  },
  {
    "id": "minidump",
    "term": "Memory dump",
    "full": "Windows memory dump file",
    "topic": "itsupport",
    "local": true,
    "match": [
      "minidump",
      "memory dump",
      "dump file",
      "dump files"
    ],
    "short": "A file in which Windows saves what was in memory when it stopped, so a debugger can find the cause.",
    "more": "A small memory dump, 256 KB, goes to `%SystemRoot%\\Minidump`; a kernel or complete dump to `%SystemRoot%\\MEMORY.DMP`. In WinDbg, `!analyze -v` names the likely driver. For an app that crashes, Windows Error Reporting can keep dumps in `%LOCALAPPDATA%\\CrashDumps` once an admin turns that on.",
    "ex": "The help desk collects the minidump and the stop code and attaches them to the ticket for the next level.",
    "test": "Know where the small dump goes and what reads it.",
    "see": [
      "stop-code"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:minidump"
    ]
  },
  {
    "id": "clean-boot",
    "term": "Clean boot",
    "topic": "itsupport",
    "match": [
      "clean boot"
    ],
    "short": "Starting Windows without other companies' services and startup apps, to find a program that conflicts with another.",
    "more": "In `msconfig`, on the Services tab, select Hide all Microsoft services and Disable all; turn off the startup apps in Task Manager; restart. If the problem is gone, turn half of them back on at a time until it returns.",
    "ex": "An app that crashes at launch works after a clean boot, so a background program conflicts with it.",
    "vs": "Safe Mode also leaves out drivers; a clean boot keeps Windows' own services and drivers.",
    "test": "Know the steps and how to find the culprit by halves.",
    "see": [
      "stop-code",
      "system-file-checker"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:clean-boot"
    ]
  },
  {
    "id": "system-file-checker",
    "term": "System File Checker",
    "full": "SFC, with DISM",
    "topic": "itsupport",
    "match": [
      "System File Checker",
      "sfc /scannow"
    ],
    "short": "A Windows tool, `sfc /scannow`, that checks the system files and replaces damaged ones.",
    "more": "Microsoft suggests running `DISM.exe /Online /Cleanup-image /Restorehealth` first, which repairs the store of good files, then SFC, both from an administrator command prompt. SFC writes its findings to `%windir%\\Logs\\CBS\\CBS.log`.",
    "ex": "Windows tools crash at random after a failed update; DISM and then SFC repair the files.",
    "test": "Know the order: DISM, then SFC.",
    "see": [
      "clean-boot"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:system-file-checker"
    ]
  },
  {
    "id": "recoverable-items",
    "term": "Recoverable Items",
    "full": "Exchange Online Recoverable Items folder",
    "topic": "itsupport",
    "match": [
      "Recoverable Items",
      "Recover Deleted Items"
    ],
    "short": "A hidden folder in each Exchange mailbox that keeps mail deleted from Deleted Items for a time.",
    "more": "Exchange Online keeps it there for 14 days by default, and up to 30 if an admin sets it. Users restore it with Recover Deleted Items in Outlook or Outlook on the web. After they purge it, only an admin can find it, with eDiscovery, if single item recovery or a hold is on. Exchange Online turns single item recovery on for each new mailbox.",
    "ex": "A user emptied Deleted Items on Monday and restores the message on Thursday without calling IT.",
    "test": "Know the 14-day default and what the user can do alone.",
    "see": [
      "cached-exchange-mode"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:recoverable-items"
    ]
  },
  {
    "id": "cached-exchange-mode",
    "term": "Cached Exchange Mode",
    "topic": "itsupport",
    "match": [
      "Cached Exchange Mode",
      "cached mode"
    ],
    "short": "An Outlook setting that keeps a copy of the mailbox on the computer, so the user can work when the network is slow or down.",
    "more": "By default 12 months of mail are kept offline. It is set under File, Account Settings, Change, and Outlook must restart. In online mode, Outlook works only with the server's copy. The new Outlook for Windows does not have it.",
    "ex": "A user who travels gets Cached Exchange Mode so mail works on a bad connection.",
    "vs": "Online mode needs the connection all the time.",
    "test": "Know what it keeps, where it is set, and the 12-month default.",
    "see": [
      "autodiscover"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:cached-exchange-mode"
    ]
  },
  {
    "id": "autodiscover",
    "term": "Autodiscover",
    "topic": "itsupport",
    "match": [
      "Autodiscover"
    ],
    "short": "The Exchange service that tells Outlook where the mailbox is and how to connect, from only the email address and password.",
    "more": "With Exchange Server, domain-joined computers find it through a service connection point in Active Directory; from outside, through DNS, usually a CNAME record for autodiscover. For Exchange Online, that CNAME points to autodiscover.outlook.com. It also gives Outlook the addresses for free/busy, the offline address book and Out of Office. The Microsoft Remote Connectivity Analyzer tests it.",
    "ex": "After a mailbox moves, Outlook asks Autodiscover again and updates its profile by itself.",
    "test": "Know what breaks without the DNS record.",
    "see": [
      "free-busy",
      "cached-exchange-mode"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:autodiscover"
    ]
  },
  {
    "id": "free-busy",
    "term": "Free/busy",
    "topic": "itsupport",
    "match": [
      "free/busy"
    ],
    "short": "Whether a person is free or busy at each time, as their calendar shows it, so others can find a meeting time.",
    "more": "Sharing it with another organization needs an organization relationship set up by admins. Sharing policies decide what a user may share outside: time only; time, subject and location; or all details.",
    "ex": "Booking a meeting shows a colleague's busy hours without the meeting titles.",
    "test": "Know the difference between an organization relationship and a sharing policy.",
    "see": [
      "autodiscover"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:free-busy"
    ]
  },
  {
    "id": "mfa-fatigue",
    "term": "MFA fatigue",
    "full": "Repeated MFA approval prompts",
    "topic": "itsupport",
    "match": [
      "MFA fatigue",
      "number matching"
    ],
    "short": "An attack in which someone with a stolen password sends approval prompt after prompt until the user approves one.",
    "more": "Number matching, on for all Microsoft Authenticator push prompts, makes the user type a number from the sign-in screen, which the user does not see if they did not start the sign-in. Users should deny the prompts and report them; with Report suspicious activity on, the user is marked high risk.",
    "ex": "A user's phone buzzes at night with sign-in requests they never made.",
    "test": "Know why the password must change and the sessions be revoked.",
    "see": [
      "revoke-sessions",
      "mfa"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:mfa-fatigue"
    ]
  },
  {
    "id": "revoke-sessions",
    "term": "Revoke sessions",
    "topic": "itsupport",
    "match": [
      "Revoke sessions",
      "revoke the sessions",
      "Revoke-MgUserSignInSession"
    ],
    "short": "Making a user's existing sign-in tokens invalid, so that every app has to sign in again.",
    "more": "A password reset stops new sign-ins, but access tokens last an hour by default and refresh tokens get new ones. Revoke sessions on the user's page in the Microsoft Entra admin center, or run `Revoke-MgUserSignInSession`.",
    "ex": "After a stolen sign-in: new password, revoke sessions, then check the sign-in logs.",
    "test": "Say why a password reset alone is not enough.",
    "see": [
      "mfa-fatigue",
      "refresh-token"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:revoke-sessions"
    ]
  },
  {
    "id": "compliance-policy",
    "term": "Compliance policy",
    "full": "Intune device compliance policy",
    "topic": "itsupport",
    "match": [
      "compliance policy",
      "compliance policies"
    ],
    "short": "Rules in Intune that a device must meet to count as compliant, such as a minimum OS version.",
    "more": "A device that fails is marked noncompliant, and actions can follow: an email to the user, a remote lock, or marking it for retirement. Conditional Access can block work resources on noncompliant devices. By default, a device with no compliance policy counts as compliant.",
    "ex": "A laptop on an old Windows version loses access to email until it updates.",
    "vs": "Configuration policies set features and settings; compliance policies check them.",
    "test": "Know the default for devices without a policy.",
    "see": [
      "intune",
      "conditional-access"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:compliance-policy"
    ]
  },
  {
    "id": "quick-assist",
    "term": "Quick Assist",
    "topic": "itsupport",
    "match": [
      "Quick Assist"
    ],
    "short": "Windows' built-in tool for letting a helper see, and with permission control, a user's screen.",
    "more": "The helper signs in, selects Help someone and gets a time-limited code, which the user enters. The user then allows screen sharing, and allows control if the helper asks. Microsoft suggests Remote Help instead inside one organization.",
    "ex": "Ctrl + Windows + Q opens it.",
    "vs": "Remote Help adds work accounts on both sides, roles, compliance warnings and audit logs.",
    "test": "Know who makes the code and what the user must allow.",
    "see": [
      "remote-help"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:quick-assist"
    ]
  },
  {
    "id": "remote-help",
    "term": "Remote Help",
    "full": "Microsoft Intune Remote Help",
    "topic": "itsupport",
    "match": [
      "Remote Help"
    ],
    "short": "Intune's remote support tool, used inside one organization, with work accounts on both sides.",
    "more": "Admins decide who may help whom and with which actions; the helper sees a warning if the device is not compliant; sessions are kept in reports and audit logs. With elevation allowed, the helper can answer User Account Control prompts.",
    "ex": "A help desk uses Remote Help to install a printer driver that needs an administrator.",
    "vs": "Quick Assist needs no setup, but has no roles or audit of its own.",
    "test": "Name two things it adds over Quick Assist.",
    "see": [
      "quick-assist",
      "intune"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:remote-help"
    ]
  },
  {
    "id": "phishing",
    "term": "Phishing",
    "topic": "itsupport",
    "match": [
      "phishing"
    ],
    "short": "A message that pretends to come from someone trusted, to steal a password or money, or to plant malware.",
    "more": "CISA's signs: a sender address that imitates a known one, a false sense of urgency, a request for account details, a link whose real address does not match its text, and an unexpected attachment. Check through a channel you already know, and report it.",
    "ex": "\"Your mailbox is full, sign in here within an hour\", with a link to a look-alike domain.",
    "test": "Name three signs, and what to do if the user already typed a password.",
    "see": [
      "mfa-fatigue",
      "revoke-sessions"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:phishing"
    ]
  },
  {
    "id": "registry",
    "term": "Windows registry",
    "topic": "itsupport",
    "match": [
      "Windows registry",
      "Registry Editor",
      "regedit",
      "HKLM",
      "HKCU"
    ],
    "short": "The database where Windows and programs keep their settings, in keys under roots such as HKEY_LOCAL_MACHINE (the computer) and HKEY_CURRENT_USER (the signed-in user).",
    "more": "Most of its files, the hives, are in `%SystemRoot%\\System32\\Config`. Microsoft warns that a wrong change can cause serious problems, so export a key before you change it. `reg.exe` edits it from a script.",
    "ex": "Turning on crash dumps for apps means creating the key `HKLM\\SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting\\LocalDumps`.",
    "test": "Before any change, use File, Export in Registry Editor, so that you can put the key back.",
    "see": [
      "group-policy"
    ],
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:registry"
    ]
  },
  {
    "id": "sysprep",
    "term": "Sysprep",
    "full": "System Preparation tool",
    "topic": "itsupport",
    "match": [
      "Sysprep"
    ],
    "short": "The Windows tool that prepares an installation to be copied to many PCs, by removing what ties it to one computer.",
    "more": "`/generalize` removes details that belong to one computer, such as the security identifier (SID) and installed drivers. One image can be generalized up to 1001 times. The logs are in `%WINDIR%\\System32\\Sysprep\\Panther`.",
    "ex": "`sysprep.exe /generalize /shutdown /oobe`, then capture the image with DISM.",
    "test": "Sysprep fails on a reference PC: look for Microsoft Store apps installed or updated before it was generalized, and read the Panther logs.",
    "topics": [
      "itsupport"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:sysprep"
    ]
  }
]);
