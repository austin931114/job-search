# Notes for draft `access`: Access lifecycle: joiners, movers and leavers

Validator: `OK: 6 questions, 7 terms, 2 exercises, quick review 646 words, deep dive 1803 words.` Minutes set to 14 ((646 + 1803) / 180).

## Sources opened (all read 2026-12-23)

Cited in the draft:

1. Microsoft Learn, "Plan cloud HR application to Microsoft Entra user provisioning" (updated 2026-08-06). https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision. JML wording, disable on termination, rehire with the same or a new ID, employee to contractor conversion, future-dated hires (created early, enabled or disabled), writeback of email and username, P1 license or higher for each HR-sourced user.
2. Microsoft Learn, "Configure Workday for automatic user provisioning with Microsoft Entra ID" (updated 2026-06-15). https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial. WorkerID to EmployeeID matching, written on create only; the caution that out-of-scope users are disabled or deleted by default; scoping filters and on-demand provisioning.
3. Microsoft Learn, "Lifecycle Workflows templates and categories" (updated 2026-11-17). https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-templates. Pre-hire template 7 days before EmployeeHireDate with the task "Generate TAP And Send Email"; mover templates removing access package assignments after a delay defaulting to 15 days; leaver templates.
4. Microsoft Learn, "Configure an automatic assignment policy for an access package in entitlement management" (updated 2026-10-09). https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy. Rule-based assignment like a dynamic group, the example `(user.department -eq "Sales")`, the option to keep access for a set time (the page's example: seven days) after leaving scope. The page also says policies that use the memberOf preview operator are quarantined from November 3, 2026; not used in the text.
5. Microsoft Learn, "Revoke user access in an emergency in Microsoft Entra ID" (updated 2026-06-19). https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access. `Disable-ADAccount`, reset twice against pass-the-hash when the account may be compromised, `Revoke-MgUserSignInSession`, `Update-MgDevice -AccountEnabled:$false`, 1-hour access tokens, app-issued session tokens that Entra cannot revoke, provisioning typically every 20 to 40 minutes, a process for manual deprovisioning, wipe needs the device online and cannot be undone.
6. Microsoft Learn, "Create an access review of groups and applications" (updated 2026-12-08). https://learn.microsoft.com/en-us/entra/id-governance/create-access-review. Snapshot, nested groups, reviewers and fallback reviewers, duration and reminders, decision helpers (30 days), justification, no-response settings and the warning about auto apply, license (Entra ID Governance or Entra Suite).
7. Okta, "Deactivate and delete user accounts" (no date). https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm. Deactivate, suspend, delete: what each does to sessions, apps, groups, factors and admin roles.
8. NIST, "NIST SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations". https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. Control text read from the release 5.2.0 OSCAL catalog (August 27, 2025), because the CPRT page timed out: AC-2 c, e, f, h, j, k, l; AC-2(2); AC-2(3); AC-5; AC-6(7); PS-4; PS-5.
9. Google, "Delete or remove a user from your organization" (no date). https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization. Transfer of Drive files and primary calendar during deletion, data not transferred is deleted, restore within 20 days. (The page's own sentence on deleted data has an em dash; it was not copied.)
10. Ashby, "candidateHire" (updated 2026-12-09). https://developers.ashbyhq.com/reference/candidatehirewebhook. Sent when a candidate is hired, with the application and the most recent accepted offer; start date at `offer.latestVersion.startDate`.
11. Rippling blog, "How Rippling runs IT: Ensuring smooth offboarding" (published May 1, 2024, updated April 10, 2025). https://www.rippling.com/blog/how-rippling-runs-it-ensuring-smooth-offboarding. Vendor's own product: revoke now or at a set time, lock or wipe (full wipe by default), return box with a prepaid label, Google Workspace data to a teammate.
12. Microsoft Learn, "Introduction to Active Directory service accounts" (updated 2026-02-26). https://learn.microsoft.com/en-us/entra/architecture/service-accounts-on-premises. One account per service, no privileged groups, what to document (owner, purpose, permission scope, risk profile, lifetime and periodic attestation, password security).

Opened but not cited: Microsoft "What is HR-driven provisioning" (same facts as the planning guide), Okta's Workday provisioning page (Real Time Sync for urgent terminations; imports only workers with a hire date), Okta "Review campaigns" (approve, revoke, reassign; no no-response default found), Microsoft "access reviews overview", Google's data transfer page, Microsoft "What are Lifecycle Workflows".

## What the site already had

- `signin` (Sign-in: OAuth, OpenID Connect, SAML and tokens): SCIM, and the guide line that single sign-on alone does not remove a leaver.
- `design-access` (Many customers, sign-in and the security review): the case "Five thousand people, one sign-in": leavers, Okta switching leavers off without sending a delete, ending sessions and API keys at switch-off, a stop above a number of removals.
- `it-desk` (Windows accounts, PCs and the IT service desk): locked, disabled and expired accounts, group membership needing a new sign-in; its PC guide cites the A+ 220-1202 setup and off-boarding checklists.
- `it-analyst` (Application analyst work): the user account audit (compare with HR's list; leavers, movers with old roles, shared and inactive accounts; `Search-ADAccount -AccountInactive`).
- `ind-sec` (Security and identity): what SOC 2, ISO 27001 and CMMC prove; access reviews named as evidence.
- Nothing on: HR-driven provisioning and matching keys, Workday, Rippling or Ashby, movers and privilege creep, a timed offboarding runbook, access reviews as a task (settings, no-response behavior), service and shared account ownership, NIST AC-2 and PS-4 and PS-5.

## What the draft adds

The JML flow from HR event to app, matching by employee ID, joiner timing, birthright access by rule, movers with a handover window, leavers in order with Okta deactivate versus suspend, the timed runbook exhibit, running an access review in Entra, service, shared and emergency accounts, and a NIST control table. It links to the subjects above instead of repeating SCIM, the 5,000-person design, account audits and SOC 2 wording.

## Proposed placement

- Subject: new `access-life`, "Access lifecycle: joiners, movers and leavers", group `web` (next to `signin` and `design-access`).
- Sheets: it-gov/panel more (Sardine #168); devops/final more (Verisign #39); implementation/tech more (Torc #83); ai-eng/tech more (vCluster #64); bizops/tech less (Deepgram #158); pm/skills less (Alarm.com #69); support/tech less (Canvas Medical #101).
- The P4 paragraph names the Windows section by its title (Windows administration: PowerShell scripts, Active Directory and Windows Server) for group managed service accounts. If that section is not merged, cut the sentence.

## Left out, and why

- Coinbase Custody Product Operations (#138): "asset lifecycle operations", not access.
- SCIM detail (in `signin`), SOC 2 and SOX wording (in `ind-sec`), privileged access management (Keeper card), Okta help desk tasks and Google Workspace group and license administration (Sardine card).
- The rest of Deepgram's people systems workflow, which belongs to the connecting business systems topic.
- Lifecycle Workflows licensing; mailbox handover; retention periods (company policy, no primary source).

## Could not confirm, or worth a check by the lead

- "Birthright access" is an industry term. The Microsoft page on automatic assignment policies, as fetched, did not show the word; only the mechanism is sourced.
- The pre-hire Temporary Access Pass task: the template name says it sends an email; the recipient was not confirmed, so the text says only "send it by email".
- The Torc card's Missing line says Workday feeds an identity platform "through SCIM". Microsoft's Workday connector reads Workday directly; SCIM is the outbound leg to apps. The draft's term card says HR-driven provisioning is inbound and SCIM outbound, but I did not re-read a page that names the Workday API, so the card line was not listed as a change.
- Interview expectations for Sardine, Verisign and Torc are marked [inferred] in their cards; the draft says so.
- The runbook shows `Set-ADAccountPassword` by name only, without parameters, because its parameter page was not opened.
- changesToExisting: none found.
