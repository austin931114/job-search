# Fact check of the technician plan, 2026-12-28

**Result:** the technical answers were nearly all right, but the plan was not made well enough for the job. Both are corrected. The check compared the answers with manuals and official pages, and each question of the plan with a posting (Amazon job 10632148) and with the reports.

## What was wrong in the plan

- **One report had the wrong job.** 13 rows (DT01) said "data center technician at Google". The page is about a network engineer: https://prachub.com/interview-experiences/google-network-engineer-interview-on-vlans-and-traceroute-37359. They no longer count. Four rows of a production engineer at Meta (DT33) now count for devops, three rows from facilities jobs for data center operations, and three more rows (CTL-O04, rq-aws-support-198 and 199) no longer count for the technician.
- **About 20 rows stood under a question that they don't ask.** For example, "2,000 devices in five days" stood under Ansible. Seven rows are only labels, such as "Basic networking", and now stand under no question.
- **Questions for other jobs filled the plan:** board slides, Zendesk, AI projects, cloud firewalls. The list `skip` in `site/data/plans.js` keeps them out of the plans of this job. They stay on the site.
- **Two reports had two dates for one page** (DC-001 and DC-002). Both now have no date.

## What was missing, and is there now

- Stories: more for a customer (`hire#customer`, reported at Amazon Web Services, 2025), the procedure although a shortcut was faster (`hire#procedure`), and a hard problem and its cause (`hire#rootcause`).
- `dct-change` and `dct-escalate`, because the posting names planned maintenance, change management and escalation. No report asks for them.
- Follow-ups on travel, physical work and training a colleague.
- `dct-rack` now begins with how a server is installed in a rack.
- Nine rows of story questions from Amazon (DC-132 to DC-140).

## What was wrong in the answers

No unsafe advice and no wrong quiz answer was found. 18 sentences were corrected. The most important ones:

- **Memory errors.** A rising count of corrected errors is a warning. On many servers the first step is a planned restart, so that the memory can repair itself: https://pubs.lenovo.com/sr650-v3/FQXSFMA0026G. The site said to replace the module at once.
- **A fast blink on a Lenovo server** can also mean that the power of the system board has failed: https://pubs.lenovo.com/sr650-v3/server_front_panel_leds
- **No link** can also come from different settings for error correction (FEC) at the two ends.
- **Behind a hardware RAID controller,** `lsblk` and `smartctl` don't show the single drives.
- **Spare drives:** with 10 failures a year and four weeks of waiting, one spare is too few. The chance of two or more failures is about 18% (Poisson, own calculation).

## Videos and exercises

The transcripts of 41 of the 45 videos were read. The other 4 have no speech.

- 5 videos were replaced and 3 taken out. One taught wrong levels for `dmesg`, one was an advertisement on an old revision of the wiping standard, and one on `ethtool` never showed the link or the speed. The levels are in https://docs.kernel.org/core-api/printk-basics.html
- 15 got a new line that says what they really show, and where to start.
- New: a video on a port that is down (`7b4RkdITO4Q`).
- The four exercises were compared with their guides, and three got a clearer step. Nobody ran them.

## How much was checked

- Quiz: 85 of 136 questions against a source, 51 only by reading. Tasks: 15 of 20 against a source, at least in part.
- Answers: all 23 were read. The technical core of 10 was compared with sources, 10 were compared in part, and 3 were only read.
- About 85 cited pages were opened, mostly through a tool that answers questions about a page.
- The five answers written on this day were not part of that check. Their sources were opened, and the order of the steps in them is judgment.

## Still open

- All Glassdoor and Indeed reports were read only as search summaries. No report from Sterling was found.
- The source of `rk-16` and one source of `dct-rack` don't contain the 55 and 37 meters for Cat6. The numbers fit a Cisco paper that was seen only as a search excerpt.
- Not verified: the text of the 2026 electrical code on breaker sizes, and the training that the 2027 edition of NFPA 70E asks for.
