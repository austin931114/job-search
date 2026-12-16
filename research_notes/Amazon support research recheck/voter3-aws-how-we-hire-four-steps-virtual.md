# Voter 3: AWS "how we hire" four steps, and "in-person interviews run virtually"

Checked 2026-12-16. Claim under review:

> AWS describes a four-step hiring process: online application, assessments, phone interview, and in-person interviews (the in-person interviews currently run virtually).

Verdict: refuted, because of the part in brackets. The four steps are quoted correctly. "Currently run virtually" is pandemic-era wording that has sat on the AWS page unchanged since at least December 2021, and Amazon's own current interview pages say the loop may be remote or in person.

## 1. The cited page (read live with curl, 2026-12-16)

https://aws.amazon.com/careers/how-we-hire/ (HTTP 200, no content date on the page; the HTTP Last-Modified header is 2026-12-15, which only shows the page was rebuilt)

- "There are four steps in the process: online application, assessments, phone interview, and in-person interviews." This supports the four-step part, and it is the only sentence in the supporting quote.
- Under the heading "In-person interview": "Out of an abundance of caution due to the pandemic, in-person interviews are currently conducted virtually." The claim's bracket comes from this sentence, not from the supporting quote, and the claim drops the words "due to the pandemic".
- Links on the same page: "virtual interview process" goes to https://www.amazon.jobs/en/landing_pages/virtual-interview-prep, and "Learn more about the STAR format" goes to https://www.amazon.jobs/en/landing_pages/in-person-interview#headingFour.

## 2. The sentence is old text that was never removed (Wayback Machine)

- Snapshot 2021-12-03: https://web.archive.org/web/20211203112822/https://aws.amazon.com/careers/how-we-hire/
- Snapshot 2022-01-28: https://web.archive.org/web/20220128180447/https://aws.amazon.com/careers/how-we-hire/
- Both contain the same two sentences word for word: the four steps, and "Out of an abundance of caution due to the pandemic, in-person interviews are currently conducted virtually." The 2021-12-03 copy is the earliest snapshot the archive holds, so the wording is at least five years old.

## 3. Amazon's current pages contradict "currently run virtually" (read live with curl, 2026-12-16)

The two amazon.jobs links on the AWS page now redirect to atoz.amazon, Amazon's current careers site. The atoz pages draw their text with JavaScript, so the text was read from the JSON embedded in the HTML.

a. Interview loop page, https://atoz.amazon/en-us/jobs/hiring-process/interview-loop (redirect target of amazon.jobs/en/landing_pages/in-person-interview, the AWS page's STAR link). Under "Interview day":
   - "Location": "Your interview may be remote or in person", then "check your email for details."
   - "Check-in": "If your interview is in person, plan to arrive 15 minutes early. Bring a government-issued photo ID, such as a driver's license or passport."
   - "Lunch": "If you're on-site and interviewing over lunch, we'll provide a meal."
   - "Remote interviews": "For remote interviews, you'll use Zoom or Amazon Chime".
   - Also "Travel arrangements" ("If you need to travel for your interview, we'll help you book everything") and "Submitting expenses" ("If you traveled for your interview, you'll receive instructions for submitting expenses").
   - The page also mentions AI interview transcription for some Zoom interviews, which is recent wording, not pandemic-era text.

b. Remote interview page, https://atoz.amazon/en-us/jobs/hiring-process/remote-interview (redirect target of amazon.jobs/en/landing_pages/virtual-interview-prep, the AWS page's own "virtual interview process" link).
   - FAQ: "I was invited to participate in an in-person interview but I would prefer remote. Is that an option?" Answer: "Yes. Let your recruiting contact know that you'd prefer a remote interview and they will assist you."
   - FAQ: "Do you treat remote interviews the same as onsite interviews?" Answer: "While the setup is different, we treat remote interviews the same as in-person."
   - "Your recruiter will let you know whether your interview will take place on Zoom or Amazon Chime."

c. Hiring-process hub, https://atoz.amazon/en-us/jobs/hiring-process
   - "Our application and interview process differs from role to role. Here are some of the ways we get to know you." It lists Online Application, Assessments, Phone Screening, Interview Loop.
   - "Remote interview: If your interview is remote, learn about the process and how to prepare."

## Classification for the study site

- Four steps (online application, assessments, phone interview, in-person interviews): **correct** as a report of the AWS page, and it matches the four stages on Amazon's hub page. Add Amazon's own caveat that the process "differs from role to role", and that Amazon now calls the last two stages "Phone Screening" and "Interview Loop".
- "The in-person interviews currently run virtually": **outdated**. It is the AWS page's pandemic sentence, unchanged since at least 2021. Suggested wording: "The interview loop may be remote (Zoom or Amazon Chime) or in person; the recruiter's email says which, and a candidate invited in person can ask for remote."

Agrees with voter 1 (voter1-aws-how-we-hire-four-steps-virtual.md); the Wayback dating and the interview-loop "Interview day" text are new evidence from this pass.

Limit: the shared web-search budget for this run was used up, so no news search was made on Amazon returning to in-person interviews. No search was needed: Amazon's own current pages, fetched directly, settle the point.
