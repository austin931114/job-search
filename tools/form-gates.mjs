#!/usr/bin/env node
// Lists the closed questions of a job form: the required ones that are answered by picking from a list.
// An applicant tracking system can reject an application on such an answer alone, before a person reads it.
// Greenhouse has rules for that, and SmartRecruiters has knock-out answers (research/77-job-search-improvements-
// 2026-12-24.md, section 3.1). Run it before a draft. When a truthful answer fails a stated requirement, the job
// is a skip, and the slot for that employer stays free.
//
// Usage, from the repository root:
//   node tools/form-gates.mjs <link> [<link> ...]
//
// Only Greenhouse sends its questions with their type and choices. For other links it says to read the form.
// It prints to the terminal and writes no file. What the owner would answer belongs in the private draft,
// never in a tracked file.

import { pathToFileURL } from 'node:url';
import { openReader } from './read-posting.mjs';

// The lines for one posting, as read-posting.mjs gives it.
export function gatesText(url, posting) {
  if (posting.closed) return `${url}\n  closed`;
  if (posting.error) return `${url}\n  not read: ${posting.error}`;
  const name = [posting.company, posting.title].filter(Boolean).join(', ');
  const head = name ? `${name}\n  ${url}` : url;
  if (!Array.isArray(posting.gates)) return `${head}\n  this system does not send its questions: read them on the form`;
  if (!posting.gates.length) return `${head}\n  no required question is answered from a list`;
  return [head, ...posting.gates.map((g) => `  - ${g.label} [${g.many ? 'one or more of' : 'one of'}: ${g.options.join(' / ') || 'no choices given'}]`)].join('\n');
}

async function main() {
  const links = process.argv.slice(2);
  if (!links.length || !links.every((a) => /^https?:\/\//.test(a))) {
    console.error('Usage: node tools/form-gates.mjs <link> [<link> ...]');
    process.exit(1);
  }
  const reader = openReader({ cacheMs: 0 }); // a saved copy from before 2026-12-24 has no questions
  for (const url of links) console.log(`${gatesText(url, await reader.read(url))}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
