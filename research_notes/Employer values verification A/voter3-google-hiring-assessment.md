# Voter 3/3: Google Hiring Assessment claim

Claim: Before interviews, a candidate may be asked to take the Google Hiring Assessment, which measures workstyle skills. Some roles add a role-related assessment, such as a coding exercise.

Source checked 2026-12-16: https://www.google.com/about/careers/applications/how-we-hire/ (page title "Our hiring process - Google Careers").

How it was read:

- A plain page fetch (WebFetch) shows only the menu and footer. The main text is not in the normal HTML. The server sends it as page data (`AF_initDataCallback`, key `ds:0`), and the page draws it inside a sandboxed iframe (`careerscms/shim.html`). So a simple reader can wrongly report that the page never mentions the assessment.
- The page data contains one "Assessments" paragraph, under the "Interviews and more" section.
- A headless Chromium screenshot of the live page shows the same paragraph on screen, in bold "Assessments" just after the 6 to 8 week timeline sentence and before "Recruiter conversations", "Project work" and "Interviews".

What the paragraph says (paraphrased): before interviews you may be asked to take the Google Hiring Assessment, which is designed to measure the workstyle skills needed to succeed in a role at Google. You might also be asked to complete additional role-related assessments, like a coding exercise, if the role calls for one.

Checks:

- Supported by the quote: yes. The supporting quote in the claim matches the page word for word. The second sentence of the claim matches the page's second sentence. "Some roles add" fairly restates the page's "if applicable for the role".
- Current: yes. The text is live on 2026-12-16.
- Source quality: Google's own careers page, a primary source. That is enough for a claim that only says "may be asked".
- Not marketing: it describes process steps, not results.
- Contradicting evidence: none found. The interview tips page (https://www.google.com/about/careers/applications/interview-tips/) does not mention assessments, which is silence, not a contradiction. No web search was possible because this run's shared search limit was used up, so outside sources were not checked.

Where the repo uses it: `site/roles/pm.js` (Google TPM stage "Assessments", basis official) and `research/10-program-manager-hiring.md`. Both match the page. `employers-A.json` does not include this claim in its Google entry; adding it would be correct.

Verdict: correct. Not refuted.
