# Length cues to fix first: the two jobs of note 54

The More important questions, for the support role (the Amazon support job family) and the solutions role (the
ElevenLabs forward deployed card), whose right option is at least 30 percent longer than every other option.
The full list of 395 is `answer-length-cues.csv`. Ratio is the right option's length over the longest other option.

How to fix one: make the right option no longer than the others, by cutting what is not needed to be right, or by
giving the wrong options the same detail (a reason, a number, a condition). Keep each wrong option's reason (`w`)
true after the change. Then run `node tools/subject-picks.js` and `node check-data.js`.

## support: 47 questions

| File | Question | Ratio | Right option, characters | Longest other, characters |
|---|---|---|---|---|
| `data/q/chains-base.js` | chb-01 | 2.21 | 86 | 39 |
| `data/q/chains-base.js` | chb-09 | 2.03 | 152 | 75 |
| `data/q/chains-base.js` | chb-13 | 1.48 | 71 | 48 |
| `data/q/chains-base.js` | chb-07 | 1.39 | 104 | 75 |
| `data/q/chains-data.js` | chdata-05 | 3.20 | 157 | 49 |
| `data/q/chains-data.js` | chdata-10 | 2.42 | 157 | 65 |
| `data/q/chains-deploy.js` | chd-13 | 3.02 | 127 | 42 |
| `data/q/chains-deploy.js` | chd-16 | 2.91 | 125 | 43 |
| `data/q/chains-deploy.js` | chd-11 | 2.56 | 128 | 50 |
| `data/q/chains-deploy.js` | chd-03 | 2.38 | 114 | 48 |
| `data/q/chains-deploy.js` | chd-06 | 1.77 | 145 | 82 |
| `data/q/chains-deploy.js` | chd-12 | 1.61 | 82 | 51 |
| `data/q/chains-deploy.js` | chd-15 | 1.56 | 61 | 39 |
| `data/q/chains-deploy.js` | chd-08 | 1.50 | 105 | 70 |
| `data/q/chains-deploy.js` | chd-05 | 1.44 | 111 | 77 |
| `data/q/chains-web.js` | chw-13 | 1.73 | 97 | 56 |
| `data/q/chains-web.js` | chw-14 | 1.63 | 75 | 46 |
| `data/q/chains-web.js` | chw-05 | 1.39 | 75 | 54 |
| `data/q/chains-web.js` | chw-12 | 1.37 | 81 | 59 |
| `data/q/chains-web.js` | chw-10 | 1.30 | 82 | 63 |
| `data/q/chains-web.js` | chw-11 | 1.30 | 91 | 70 |
| `data/q/customers.js` | sp-24 | 1.47 | 84 | 57 |
| `data/q/itsupport.js` | its-27 | 2.59 | 140 | 54 |
| `data/q/itsupport.js` | its-07 | 2.54 | 61 | 24 |
| `data/q/itsupport.js` | its-21 | 2.00 | 104 | 52 |
| `data/q/itsupport.js` | its-23 | 1.96 | 108 | 55 |
| `data/q/itsupport.js` | its-16 | 1.80 | 117 | 65 |
| `data/q/itsupport.js` | its-29 | 1.78 | 123 | 69 |
| `data/q/itsupport.js` | its-02 | 1.67 | 95 | 57 |
| `data/q/itsupport.js` | its-10 | 1.56 | 75 | 48 |
| `data/q/itsupport.js` | its-03 | 1.55 | 90 | 58 |
| `data/q/itsupport.js` | its-19 | 1.45 | 109 | 75 |
| `data/q/linux.js` | lin-81 | 3.46 | 90 | 26 |
| `data/q/linux.js` | lin-70 | 2.13 | 83 | 39 |
| `data/q/linux.js` | lin-76 | 1.64 | 82 | 50 |
| `data/q/linux.js` | lin-75 | 1.33 | 60 | 45 |
| `data/q/livecoding.js` | lc-infra-05 | 2.26 | 122 | 54 |
| `data/q/livecoding.js` | lc-infra-08 | 2.02 | 105 | 52 |
| `data/q/livecoding.js` | lc-infra-01 | 1.37 | 103 | 75 |
| `data/q/networking.js` | net-45 | 1.71 | 87 | 51 |
| `data/q/networking.js` | net-19 | 1.33 | 77 | 58 |
| `data/q/obs.js` | obs-15 | 1.43 | 66 | 46 |
| `data/q/scripts.js` | scr-32 | 1.77 | 126 | 71 |
| `data/q/scripts.js` | scr-39 | 1.48 | 95 | 64 |
| `data/q/scripts.js` | scr-31 | 1.44 | 104 | 72 |
| `data/q/scripts.js` | scr-30 | 1.43 | 96 | 67 |
| `data/q/sql.js` | sup-sql-01 | 2.42 | 63 | 26 |

## solutions: 15 questions

| File | Question | Ratio | Right option, characters | Longest other, characters |
|---|---|---|---|---|
| `data/q/decomp.js` | dec-17 | 2.30 | 138 | 60 |
| `data/q/decomp.js` | dec-19 | 1.63 | 116 | 71 |
| `data/q/decomp.js` | dec-15 | 1.62 | 68 | 42 |
| `data/q/decomp.js` | dec-16 | 1.58 | 114 | 72 |
| `data/q/decomp.js` | dec-18 | 1.47 | 110 | 75 |
| `data/q/demo.js` | demo-15 | 1.93 | 160 | 83 |
| `data/q/design.js` | design-22 | 2.00 | 2 | 1 |
| `data/q/design.js` | design-57 | 1.71 | 123 | 72 |
| `data/q/design.js` | design-55 | 1.40 | 88 | 63 |
| `data/q/design.js` | design-56 | 1.33 | 109 | 82 |
| `data/q/llm.js` | llm-17 | 2.00 | 114 | 57 |
| `data/q/python.js` | py-11 | 1.46 | 19 | 13 |
| `data/q/salesops.js` | so-45 | 1.57 | 83 | 53 |
| `data/q/seloop.js` | sel-16 | 2.77 | 277 | 100 |
| `data/q/seloop.js` | sel-15 | 2.36 | 250 | 106 |
