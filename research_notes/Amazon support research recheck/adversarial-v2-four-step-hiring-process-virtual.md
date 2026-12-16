# Adversarial voter 2: AWS "four steps" and "in-person interviews currently run virtually" (2026-12-16)

Claim checked: "AWS describes a four-step hiring process: online application, assessments, phone interview, and in-person interviews (the in-person interviews currently run virtually)."

Verdict: refuted as stated. The four-step list is correctly quoted. The "currently run virtually" part is outdated: it is a pandemic-era sentence still on the AWS page, and Amazon's own current interview pages (the pages the AWS page links to) say interviews may be remote or in person.

## 1. The cited page says what the claim says, word for word

https://aws.amazon.com/careers/how-we-hire/ (curl, HTTP 200, 2026-12-16)

- "There are four steps in the process: online application, assessments, phone interview, and in-person interviews."
- Under the heading "In-person interview": "Out of an abundance of caution due to the pandemic, in-person interviews are currently conducted virtually."
- The page has no visible date. Its Last-Modified header (15 Dec 2026) and og:updated_time (2026-12-14) only reflect the site template, which carries 2026 re:Invent links. The body text still gives the pandemic as the reason.
- The claim leaves out "due to the pandemic", which is the clue that the sentence is old.

## 2. Amazon's current pages contradict "currently run virtually"

The AWS page's own links lead here:
- "virtual interview process" links to amazon.jobs/en/landing_pages/virtual-interview-prep, which redirects to https://atoz.amazon/en-us/jobs/hiring-process/remote-interview
- "Learn more about the STAR format" links to amazon.jobs/en/landing_pages/in-person-interview, which redirects to https://atoz.amazon/en-us/jobs/hiring-process/interview-loop

Both atoz pages were read with curl on 2026-12-16. The text sits in the page's CMS data (script id "jobs-cms-next-data") inside accordion items, so a page-to-text reader shows only the headings.

Interview Loop page, accordion "What to expect and how to prepare", item "Interview day":
- "Your interview may be remote or in person" (followed by "check your email for details.")
- "If your interview is in person, plan to arrive 15 minutes early. Bring a government-issued photo ID, such as a driver's license or passport."
- "If you're on-site and interviewing over lunch, we'll provide a meal."
- "For remote interviews, you'll use Zoom or Amazon Chime"

Remote interview page, FAQ:
- Question: "I was invited to participate in an in-person interview but I would prefer remote. Is that an option?" Answer: "Yes. Let your recruiting contact know that you'd prefer a remote interview and they will assist you."
- "While the setup is different, we treat remote interviews the same as in-person."

Amazon interview guide, https://www.aboutamazon.com/news/workplace/amazon-interview-guide, "Published: April 08, 2025":
- "Whether conducted virtually or in-person, the loop maintains its rigorous structure"
- It describes the process as five steps (Application; Initial screening; Preparation for behavioral interviews with the STAR method; Interview loop; Post-interview and follow-up), with a loop of "four to six intensive interviews lasting 45-60 minutes each" and a Bar Raiser.

## What a study page should say instead

AWS's careers page lists four steps: online application, assessments, phone interview, and an interview loop it calls "in-person interviews". The loop may be remote (Zoom or Amazon Chime) or in person; the invitation email says which. You can ask the recruiter for a remote loop. The AWS page's line that in-person interviews "are currently conducted virtually" dates from the pandemic and is out of date.

## Limits

- No Amazon page says what share of AWS loops are in person now, or what the Support Engineer II loop will be. The safe statement is "remote or in person, check the invitation".
- The web search budget was used up, so press reports on Amazon returning to in-person interviews were not searched. The finding rests only on Amazon's own pages above.
