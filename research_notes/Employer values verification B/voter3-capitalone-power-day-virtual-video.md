# Voter 3: Capital One Power Day (virtual, video, number and length)

Checked 2026-12-16.

Claim: "The Power Day is a series of interviews. It is held virtually, and candidates must use video for all virtual interviews. The page does not give the number or length of the interviews."

Source: https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101 (Capital One's own careers site). Fetched today with curl: HTTP 200, 63,487 bytes, page timestamp meta "12/16/2026". The page has no publish date. A separate WebFetch read returned the same sentences.

Result: refuted as written. The first two sentences are correct. The last sentence is contradicted by the page itself.

## Sentence by sentence

1. "The Power Day is a series of interviews." Correct. Page: "your recruiter will invite you to a series of interviews as part of the Power Day" and "From recruiter calls to Power Days, a series of interviews about you and the skills and insights you bring to your work".
2. "It is held virtually, and candidates must use video for all virtual interviews." Correct. Page: "you'll be able to complete your interviews from the comfort of your home!", "we continue to utilize virtual interviewing as we settle into our hybrid model of working", and word for word "Capital One requires that candidates use video for all virtual interviews."
3. "The page does not give the number or length of the interviews." Wrong as written. In the raw HTML, under the page's own heading `<h2>Power Day interviews</h2>`, there are two paragraphs that give exactly this kind of detail:
   - "All candidates will complete one or two job fit interviews during the Power Day." (a number)
   - "Mini-case interviews are conducted in about 30 minutes." (a length; it is the paragraph right after the Case Interview entry, still inside the Power Day section)

   What the page does leave out: the total number of Power Day interviews, and how long the whole day, the full case interview, the behavioral interview and the job fit interview last.

## Other Capital One pages (primary, fetched today)

They back up the virtual and video parts:

- https://www.capitalonecareers.com/faq: "Are interviews virtual? Yes, interviews are conducted virtually."
- https://www.capitalonecareers.com/7-tips-to-nail-your-virtual-interview-101-cul-cdev: "Welcome to your Power Day, a series of virtual interviews", held on Zoom, and "Candidates are required to remain on video for the duration of their interview(s)."
- https://www.capitalonecareers.com/student-and-grad-application-questions-answered-students-cdev: "Is the entire interview process virtual? Yes."
- https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev: "followed by a virtual Power Day with two to three additional case interviews and a product strategy conversation."

They also show that Capital One does publish counts and lengths, by role:

- Business analysts: two to three case interviews plus a product strategy conversation (page above).
- AI and ML roles: https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev says Power Day is "four hour-long interviews covering technical coding, system design, behavioral interviews and a case study".

Small qualifier: https://www.capitalonecareers.com/virtual-interview-faqs mentions "an in-person or virtual interview" in general terms. No Capital One page says the Power Day is in person.

## Search coverage

- All 220 non-job URLs in https://www.capitalonecareers.com/sitemap.xml were fetched (214 returned 200, 6 returned 404). Six pages mention Power Day. None says it is in person.
- https://www.capitalonecareers.com/what-you-need-to-know-about-one-way-video-interviewing-101-cdev serves the same article body as the students-101 page (a duplicate).
- Web search could not be run: the shared search limit for this turn was used up. Third-party reports could not overrule these primary pages anyway.

## Effect on employers-B.json (Capital One "Interview format" entry)

- "one or two job fit ... interviews" is on the cited page, but as job fit interviews only. The page gives no count for behavioral interviews, so "job fit or behavioral" stretches it.
- "a mini case, then a virtual Power Day with two or three more cases, a product strategy conversation" is not on the cited page. It is on the business analyst page above, which should be added as a source.

## Suggested wording

"The Power Day is a series of interviews. Capital One says its interviews are virtual and candidates must stay on video for all of them. This page does not give the total number of Power Day interviews or how long most of them last, but it says every candidate has one or two job fit interviews during the Power Day and that mini-case interviews take about 30 minutes."
