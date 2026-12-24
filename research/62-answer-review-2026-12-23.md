# Review of the sample answers (2026-12-23)

The study site gives a 30-second answer to each interview question. This review read the answers to the questions that candidates report most, the way an interviewer for that job would hear them.

## Result

| Job | New questions judged | Need a better version |
|---|---|---|
| AWS support | 40 | 11 |
| AI engineer | 39 | 6 |
| Software engineer | 20 | 6 |
| Support | 18 | 1 |
| Implementation | 18 | 4 |
| Solutions | 24 | 3 |
| DevOps | 24 | 4 |
| Data engineer | 31 | 3 |
| Data analyst | 29 | 6 |
| **All** | **243** | **44** |

Each job had its 40 most reported questions. A question that belongs to several jobs was judged once, in the first job of the list.

## Method

1. The rank comes from `site/data/asked.js`: the reports for the job over all rounds, then the reports for its other rounds.
2. For each question: does the first sentence answer the question on the screen? Is it right today? Can a person say it? Is there one example, number or trade-off? If it says "it depends", does it say on what? Can somebody who has not done exactly this say it honestly?
3. A new version has 60 to 75 words, short forms such as "I'd", and no list. A story has blanks in square brackets.
4. Sources were read only for facts that were changed or in doubt.

What was not judged: the long answers, and the answers to the follow-up questions. The key points were read for AWS support, AI engineer, software engineer, support, implementation and solutions. For DevOps, data engineer and data analyst only the 30-second answer and the follow-up questions were read. One reviewer read everything once, so a second reader may see more.

## The five most common faults

1. **The answer fits another question (14).** The screen now shows the wording that candidates report, but the answer was written for an older wording. "How do liveness and readiness probes differ?" got the story of one outage. "What do you say when you don't know something?" got a message about an outage. After a question gets new words, read the first sentence of its answer again.
2. **No 30-second answer (10).** Long texts and frames that became questions had only a 60-second text, a table or a list of tips.
3. **Invented experience (7).** Made-up stories with numbers, such as a food bank or a travel company. They were marked as samples, but the short answer on the screen reads like something to learn by heart. A third question from the interviewer would show it. They have blanks now.
4. **It points to something that nobody sees (7).** "The four names with no comma", "4 rows instead of 5 on my sample". The learner has no such sheet on the screen, and the interviewer has another one.
5. **Hard to say, or too thin (6).** About fifteen metrics in one breath, advice to the learner inside the answer, or tools named without what they show.

## Facts

No answer had a plainly wrong fact. Two could mislead:

- **Redis.** "AOF by default loses about one second" can be heard as "AOF is on by default". It has to be turned on in the configuration file. After that, the default is to save once a second. Source: [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/).
- **Renew a series or pay for a new one.** The answer used $3 million of income from a flop, but the question on the screen leaves that number out. With the numbers on the screen, both choices are worth $2 million.

Checked and right:

- OpenAI's self-serve fine-tuning shut down on December 15, 2026: [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations).
- The Claude API removed `temperature`, `top_p` and `top_k` in API version `2026-10-21`: [Claude deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations).
- The Kubernetes HPA checks its metrics every 15 seconds by default: [Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/).

Not checked: the sentence on the federal Merit Hiring Plan in the question about government panel interviews.
