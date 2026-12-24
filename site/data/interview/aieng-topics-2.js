// Applied AI engineer interview guide, part 3b: RAG and evals.
// Row ids such as AI-063 are the rows of research_notes/Data AI interview question bank/ai-llm.md.
// The code examples were run on 2026-12-23 with python3 -I, on the made-up data shown.
(function () {
  var G = window.INTERVIEW.aieng;
  G.topics = (G.topics || []).concat([
    // ------------------------------------------------------------ RAG
    {
      id: "r-explain", group: "rag", imp: "more",
      title: "RAG explained in a screen",
      why: "Asked as \"explain RAG\" or \"describe RAG\" in screens and first rounds at Handshake, Databricks, Tredence and Morgan Stanley, and credited to Sierra (AI-004, AI-023, AI-061, AI-030, AI-092), and as a storage-layer question at Cisco (AI-020) [[handshake]] [[databricks]] [[tredence]] [[morgan]] [[aced_ai]] [[cisco]]. 21 rows in our count are about RAG, and 6 of the 7 AI engineer postings ask for it [[bank]] [[depth]].",
      what: "RAG (retrieval-augmented generation) answers from your documents instead of from the model's memory. Ahead of time you split the documents into chunks and index them. At question time you find the best chunks and give them to the model with the question.",
      terms: ["rag", "rag-chunking", "embedding", "vector-database", "grounding"],
      see: "design#t-rag",
      table: { head: ["Step", "When", "What happens"], rows: [
        ["1. Load and split", "Ahead of time", "Read the files, clean them, and split them into chunks of a few hundred tokens with a small overlap."],
        ["2. Index", "Ahead of time", "Turn each chunk into an embedding (a list of numbers for its meaning) and store it with its text, source and permissions. Build a keyword index too."],
        ["3. Retrieve", "For each question", "Search both indexes, merge the results, and keep the best few chunks that this user may see."],
        ["4. Generate", "For each question", "Send the question and the chunks to the model. Ask it to answer only from them and to cite them."]
      ] },
      more: [
        "The name comes from a 2020 paper that joined a model's own knowledge with a search over a document index, and noted that models alone struggle to give sources and to update what they know [[rag_paper]].",
        "An inverted index (keyword search) maps each word to the chunks that hold it. A vector index finds the chunks whose embeddings are closest to the question's. Most systems use both [[a_retr]].",
        "You may not need RAG at all. Anthropic's 2024 contextual retrieval post says a knowledge base under 200,000 tokens, about 500 pages, can go into the prompt whole, with prompt caching to cut the cost [[a_retr]]. Windows have grown to about 1M tokens since then (as of December 2026), so the question is now cost, speed and who may see what, as \"What changed in 2025 and 2026: retrieval (RAG)\" explains."
      ],
      breaks: [
        "Saying RAG \"trains the model on your documents\". Nothing is trained. The documents go into the prompt at question time.",
        "Describing only the question-time half. Indexing is where most quality is won or lost.",
        "Leaving out permissions. A RAG answer can leak a document the user may not open."
      ],
      checks: [
        "Explain it in two sentences, then draw the four steps.",
        "Name one number for each half: recall at 5 for retrieval, faithfulness for the answer."
      ],
      q: "Explain RAG to me as if I were a new engineer on the team.",
      a: "RAG means the model answers from our documents instead of from memory. It has two halves.\n\nThe first half runs ahead of time. We load the documents, clean them, and split them into chunks of a few hundred tokens. For each chunk we compute an embedding, which is a list of numbers that captures its meaning, and store it in a vector index with the text, the source and who may read it. We usually build a keyword index too, because embeddings miss exact codes and names.\n\nThe second half runs for each question. We search both indexes, merge the results, drop anything this user may not see, and keep the best few chunks. Then we send the question and those chunks to the model, and ask it to answer only from them and to cite which chunk each claim came from.\n\nWhy bother? The model's memory is out of date and it cannot cite it. With RAG, updating a document updates the answers, and every answer shows its sources.",
      short: "RAG means the model answers from our documents instead of from memory. It has two halves. Ahead of time, we split the documents into chunks, embed each one, and index it with its source and who may read it, plus a keyword index. For each question, we search both indexes, drop what the user may not see, and send the best chunks to the model, asking it to answer only from them and cite them.",
      points: ["**Two halves.** The model answers from our documents, with an indexing half ahead of time and a search half per question.", "**Chunks and embeddings.** Split into chunks of a few hundred tokens; an embedding is a list of numbers for meaning.", "**Keyword index too.** Embeddings miss exact codes and names, so a keyword index sits beside the vector index.", "**Answer with sources.** Send the best chunks the user may see, and ask for an answer only from them, with citations.", "**Why bother.** The model's memory is out of date and cannot be cited; with RAG, updating a document updates the answers."],
      basis: "know",
      next: [
        { q: "What is an embedding?", a: "A list of numbers that a model computes for a piece of text, so that texts with similar meaning get nearby numbers. Search then means finding the lists nearest to the question's, usually by cosine similarity [[o_embed]]." },
        { q: "When would you not use RAG?", a: "When all the documents fit in the prompt comfortably, or when the task is about style or format rather than facts. That is a prompt or fine-tuning question." },
        { q: "How do keyword and vector search store data differently?", a: "Keyword search uses an inverted index: each word points to the chunks that hold it. Vector search uses an index for nearest neighbors, such as HNSW, a graph that finds close vectors without comparing every one." }
      ],
      s: "rag_paper a_retr o_embed bank"
    },
    {
      id: "r-defend", group: "rag", imp: "more",
      title: "Defend your RAG choices with numbers",
      why: "Asked as a project deep dive at Infosys (how did you design it, why hybrid, what failed with vector-only search, what is recall at k), as live coding at Cisco (return the 3 best documents with your own chunking), and at Fidelity (why chunking matters) (AI-063, AI-067, AI-068, AI-018, AI-072) [[infosys_rag]] [[infosys_agent]] [[cisco]] [[fidelity]]. Bechtel's posting names faithfulness, answer relevance and Ragas [[depth]].",
      what: "Every choice in the pipeline needs a reason and a number: the chunk size and overlap, keyword plus vector search, a reranker, and recall at k measured on real questions.",
      terms: ["rag-chunking", "hybrid-search", "bm25", "rrf", "semantic-ranker", "recall-at-k", "mean-reciprocal-rank"],
      see: "design#t-rag",
      table: { head: ["Choice", "Why", "How you would defend it (made-up numbers)"], rows: [
        ["Chunk size and overlap", "Too big blurs the match and costs tokens. Too small cuts an answer in half.", "\"I tried 300, 500 and 800 tokens on 50 real questions and kept the size with the best recall at 5.\""],
        ["Hybrid search", "Keywords catch exact codes and names. Embeddings catch meaning.", "\"Vector-only missed part numbers. Adding keyword search fixed most of those misses.\""],
        ["A reranker", "A slower model reads the top 20 to 50 with the question and reorders them.", "\"It moved the right chunk into the top 3 more often, for about 200 ms more.\""],
        ["Recall at k", "Did the right chunk reach the top k at all?", "\"I measured it on a labeled set before I touched the prompt.\""]
      ] },
      ex: {
        label: "Chunking with overlap, merging two result lists, and recall at k (tested with python3 -I)",
        code: "import heapq\n\ndef chunks(words, size, overlap):              # sizes in words here; tokens in real use\n    step = size - overlap\n    return [words[i:i + size] for i in range(0, max(len(words) - overlap, 1), step)]\n\nprint([' '.join(c) for c in chunks('w0 w1 w2 w3 w4 w5 w6 w7 w8 w9'.split(), 4, 1)])\n# ['w0 w1 w2 w3', 'w3 w4 w5 w6', 'w6 w7 w8 w9']\n\ndef rrf(ranked_lists, k=60, top=3):            # reciprocal rank fusion\n    score = {}\n    for ranked in ranked_lists:\n        for rank, doc in enumerate(ranked, start=1):\n            score[doc] = score.get(doc, 0) + 1 / (k + rank)\n    return heapq.nlargest(top, score, key=score.get), score\n\ntop, score = rrf([['A', 'B', 'C'],             # keyword search order\n                  ['D', 'E', 'A']])            # vector search order\nprint(top, round(score['A'], 6))               # ['A', 'D', 'B'] 0.032266\n# A is in both lists: 1/61 + 1/63. D is first in one list only: 1/61 = 0.016393.\n\ndef recall_at_k(runs, relevant, k):            # share of right chunks in the top k, per question\n    per_q = [len(set(r[:k]) & relevant[q]) / len(relevant[q]) for q, r in runs.items()]\n    return sum(per_q) / len(per_q)\n\nruns = {'q1': ['d3', 'd9', 'd1', 'd7'], 'q2': ['d5', 'd2', 'd8', 'd4'], 'q3': ['d6', 'd4', 'd2', 'd1']}\nrelevant = {'q1': {'d1', 'd3'}, 'q2': {'d4'}, 'q3': {'d9', 'd6'}}\nprint(recall_at_k(runs, relevant, 3), round(recall_at_k(runs, relevant, 4), 3))   # 0.5 0.833",
        note: "Made-up documents and questions. B and E tie at 1/62, about 0.016129, and B comes first because it was seen first. On q2 the right chunk is fourth, so recall at 3 is 0.5 and recall at 4 is 0.833: that one rank is the whole difference."
      },
      more: [
        "Reciprocal rank fusion gives each chunk 1/(rank + k) from each list and adds them up. Microsoft's Foundry IQ (Azure AI Search; the docs print both names) uses it for hybrid queries and says a small k such as 60 works best [[az_rrf]].",
        "Anthropic's contextual retrieval adds a short note, usually 50 to 100 tokens, to each chunk saying where it sits in its document, before the chunk goes into both the embedding index and the keyword (BM25) index. In their tests that cut failed retrievals by 49% (35% with the embeddings alone), and by 67% with reranking [[a_retr]].",
        "`heapq.nlargest(n, items, key=...)` returns the n largest items, the same as sorting and slicing [[py_heapq]]. It is a quick answer to \"return the top 3\" in a coding round.",
        "Recall at k: of the chunks that answer the question, what share is in the top k? MRR (mean reciprocal rank) looks at how high the first right chunk sits.",
        { title: "Scoring a chunk against a question: BM25 in plain Python, then the 3 best documents (tested with python3 -I)", code: "import math\nfrom collections import Counter\n\ndef words(text):                                  # lower case, no punctuation, a crude plural rule\n    out = [w.strip(\".,?!:'\").lower() for w in text.split()]\n    return [w[:-1] if len(w) > 3 and w.endswith(\"s\") else w for w in out if w]\n\ndef bm25(chunks, k1=1.5, b=0.75):                 # returns score(query, i) for chunk i\n    bags = [Counter(words(c)) for c in chunks]\n    sizes = [sum(bag.values()) for bag in bags]\n    avg, n = sum(sizes) / len(bags), len(bags)\n    df = Counter(w for bag in bags for w in bag)  # how many chunks hold each word\n    def score(query, i):\n        total = 0.0\n        for w in set(words(query)):\n            tf = bags[i][w]\n            if tf:\n                idf = math.log(1 + (n - df[w] + 0.5) / (df[w] + 0.5))\n                total += idf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * sizes[i] / avg))\n        return total\n    return score\n\ndef top_docs(query, chunks, doc_of, k=3):\n    score, best = bm25(chunks), {}\n    for i in range(len(chunks)):                  # a document counts by its best chunk\n        s = score(query, i)\n        if s > best.get(doc_of[i], 0):\n            best[doc_of[i]] = s\n    ranked = sorted(best.items(), key=lambda d: (-d[1], d[0]))   # ties: lower doc id first\n    return [(doc, round(s, 3)) for doc, s in ranked[:k]]\n\nchunks = [\"Refunds are paid to the original card within 5 business days.\",\n          \"Our office is closed on public holidays.\",\n          \"A refund for a gift card is paid as store credit.\",\n          \"Refunds over $500 need approval from a manager.\",\n          \"Delivery takes 3 to 5 business days.\"]\ndoc_of = [\"refunds\", \"office\", \"giftcards\", \"refunds\", \"delivery\"]\nprint(top_docs(\"How many business days until my refund is paid?\", chunks, doc_of))\n# [('refunds', 2.845), ('giftcards', 2.058), ('delivery', 1.928)]",
          note: "BM25 is the keyword ranking that search engines use for text queries; Foundry IQ (Azure AI Search) ranks its text results with it [[az_rrf]]. Each document counts by its best chunk, and ties go to the lower document id, so the order never changes between runs. The crude plural rule makes refund match refunds. This is the shape of the live task of returning the 3 best documents for each prompt [[cisco]]." }
      ],
      breaks: [
        "Choosing the chunk size from a blog post instead of testing it on your own questions.",
        "Tuning the prompt while recall at 5 is low. The model cannot use a chunk it never got.",
        "Splitting tables and lists in the middle. Split on headings and paragraphs where you can.",
        "Reporting only the answer score, so you cannot tell which half to fix."
      ],
      checks: [
        "Label 50 real questions with the chunk ids that answer them.",
        "Compute recall at 5 and MRR for each change: chunk size, hybrid on or off, reranker on or off.",
        "Read the 10 worst misses by hand before you change anything."
      ],
      q: "Walk me through the RAG pipeline you would build, and defend each choice.",
      a: "I start from questions, not settings. I collect about 50 real user questions and mark which passages answer each one. That set lets me measure every choice.\n\nChunking: I split on headings and paragraphs, aiming for a few hundred tokens with a small overlap, so an answer that crosses a boundary is still whole in one chunk. Then I try two or three sizes and keep the one with the best recall at 5, which is the share of right passages that land in the top 5.\n\nSearch: hybrid, keywords plus embeddings, merged with reciprocal rank fusion. Vector search alone misses exact strings such as an error code or a part number, and those are common in support questions.\n\nReranking: I pass the top 20 or so to a reranker that reads each passage with the question and reorders them, then keep the top 5. It adds latency, so I keep it only if recall at 5 improves enough.\n\nOnly after retrieval scores well do I tune the prompt.",
      short: "I start with about 50 real questions, marked with the passages that answer them, so I can measure each choice. I chunk on headings and paragraphs, try two or three sizes, and keep the one with the best recall at 5. Search is hybrid, because vector search alone misses exact strings like error codes. A reranker stays only if it lifts recall at 5 enough to pay for its latency.",
      points: ["**Questions first.** About 50 real questions, each marked with the passages that answer it, measure every choice.", "**Chunk size by recall.** Split on headings with a small overlap, try two or three sizes, keep the best recall at 5.", "**Hybrid search.** Keywords plus embeddings, merged with reciprocal rank fusion, because vectors miss error codes and part numbers.", "**Reranker earns its place.** Rerank the top 20 or so down to 5, kept only if recall at 5 rises enough.", "**Prompt last.** Tune the prompt only after retrieval scores well."],
      basis: "know",
      next: [
        { q: "What failed with vector-only search?", a: "Exact strings: error codes, product names, people's names, and new terms the embedding model never saw. Keyword search finds them, which is why hybrid search helps [[a_retr]]." },
        { q: "What is the difference between recall at k and MRR?", a: "Recall at k asks whether the right chunks are in the top k at all. MRR asks how high the first right chunk is, averaged over the questions." },
        { q: "How do you choose an embedding model?", a: "Start from a public benchmark such as MTEB, which found that no single model wins every task, then test the top two or three on your own labeled questions [[mteb]]." }
      ],
      s: "az_rrf a_retr py_heapq mteb infosys_agent cisco"
    },
    {
      id: "r-fresh", group: "rag", imp: "less",
      title: "Stale, duplicate and conflicting documents, and citations",
      why: "Asked at Infosys (handle stale documents, and the model's output contradicting the documents) and inside the RAG design question tagged Amazon (AI-070, AI-069, AI-082) [[infosys_agent]] [[ph_rag]]. OWASP lists conflicting knowledge from several sources as a RAG risk [[owasp08]]. Tagged Less important: 3 rows in our count, asked as follow-ups more than as opening questions.",
      what: "A RAG system is only as current as its index. Old versions, copies and documents that disagree lead to answers that sound sure and are wrong. Citations let the user, and your own checks, see which passage each claim came from.",
      terms: ["grounding", "groundedness-evaluator"],
      see: "design#t-rag",
      table: { head: ["Problem", "Fix"], rows: [
        ["An old version is still in the index", "Index by document id and version, delete the old chunks in the same job that adds the new ones, and store an effective date."],
        ["The same text in five copies", "Remove near-duplicates at ingestion, or keep one copy and point the others to it."],
        ["Two documents disagree", "Prefer the newer or more official source by a written rule. When both must stay, show both with their dates instead of picking one."],
        ["The model's own memory disagrees with the documents", "Tell it to answer from the documents only, and to say so when they do not cover the question."]
      ] },
      more: [
        "Ask the model to cite, then check the citations in code: every cited chunk id must be one you sent. Claude's docs suggest asking for quotes first on long documents, and withdrawing any claim without a supporting quote [[c_halluc]].",
        "Show each source's date next to the answer, so a user can see that a policy is from 2023."
      ],
      breaks: [
        "Re-indexing in a weekly job while the documents change daily.",
        "Deleting a document in the source system but not in the index.",
        "Letting the model choose between conflicting sources without saying so."
      ],
      checks: [
        "Count chunks per document id and version. More than one live version is a bug.",
        "Change a test document, run the sync, and ask the question again.",
        "Each week, sample 20 answers and check that each citation supports the sentence it is attached to."
      ],
      q: "Your RAG assistant gave an answer from an old policy that was replaced last month. What do you change?",
      a: "First I would find out how the old text got there. Usually it is one of three things: the sync job did not run, the new version was added but the old chunks were never deleted, or copies of the old policy sit in other folders.\n\nThen I would change the indexing so that each chunk carries a document id, a version and an effective date. When a new version arrives, the same job deletes the old version's chunks. I would also remove near-duplicate copies at ingestion. For sources that really disagree, such as a regional policy and a global one, I would set a rule for which one wins, and if the answer depends on both, show both with their dates.\n\nIn the answer, every claim cites a chunk, and code checks that each cited chunk was in the retrieved set. The source's date is shown to the user. Last, I would add this question to the test set, with the new policy as the expected source, so a future sync bug fails the test.",
      short: "First I find how the old text got there, usually a missed sync, old chunks never deleted, or copies in other folders. Then each chunk carries a document id, a version and an effective date, and the job that adds a new version deletes the old chunks. I remove near-duplicates, show each source's date, and check citations in code. The question then joins the test set, so a future sync bug fails it.",
      points: ["**Find the cause.** Usually a sync that did not run, old chunks never deleted, or copies of the old policy elsewhere.", "**Version the chunks.** Each chunk carries a document id, version and effective date; the same job deletes old versions.", "**Duplicates and conflicts.** Remove near-duplicates at ingestion, set a rule for which source wins, and if the answer depends on both, show both with dates.", "**Checked citations.** Every claim cites a chunk, code checks it was retrieved, and the source's date is shown.", "**A test for it.** Add the question with the new policy as the expected source, so a future sync bug fails."],
      basis: "know",
      next: [
        { q: "How do you know the index is current?", a: "Compare the source system's last-changed time for each document with the index's. Alert on any document that has differed for longer than a set time, such as a day." },
        { q: "What if the retrieved documents contradict what the model believes?", a: "For facts about the company the documents win, so the prompt says to answer from them only. If they do not cover the question, the assistant says so instead of filling in from memory." },
        { q: "A separate ML model predicts a late delivery, but the retrieved shipping record says it is on time. What does the agent do?", a: "Set the rule in advance, in code and in the prompt: for example, the live record wins over the prediction, and both win over the model's own memory. Pass the prediction as structured fields, such as the value, its confidence and the model version, so the agent cannot read it as a fact. Show both with their sources, and send conflicts and low-confidence predictions to a person [[infosys_agent]]." }
      ],
      s: "owasp08 c_halluc infosys_agent ph_rag"
    },
    {
      id: "r-access", group: "rag", imp: "more",
      title: "Who may see what: access control per user",
      why: "Named inside two design questions, the enterprise RAG design tagged Amazon and Cisco's document assistant (AI-082, AI-019) [[ph_rag]] [[cisco]], not asked as a question of its own in our count. OWASP lists leaks between users who share a vector store as a top risk [[owasp08]]. Tagged More important because the postings name it: 4 of the 7 AI engineer postings ask for governance, privacy or personal data handling, and 3 of the 5 AI business postings for governance, human oversight or access control [[depth]]. Leaving it out of an enterprise design is a red flag.",
      what: "Each chunk carries the permissions of the document it came from, and the search filters by the asking user's permissions before anything reaches the model.",
      terms: ["permission-filter", "security-trimming", "tenant-isolation"],
      see: "design#t-rag",
      more: [
        "OWASP asks for permission-aware vector stores and strict logical partitioning between groups of users [[owasp08]].",
        "For many customers on one system, partition by tenant: a separate index, or a tenant filter that code adds to every query, never the model.",
        "Filter inside the search, not after it. If you take the top 5 and then drop the ones the user may not see, the model may get nothing useful."
      ],
      breaks: [
        "Telling the model in the prompt not to reveal some documents.",
        "Copying permissions once at indexing and never again, so a person who left a team still sees its files.",
        "Caching an answer and serving it to a user with fewer rights."
      ],
      checks: [
        "Test with two users who have different rights, and ask both the same question.",
        "Remove a user from a group and time how long until search stops returning that group's documents.",
        "Check that the answer cache key includes the user's permission set."
      ],
      q: "How do you make sure a RAG assistant never shows a user a document they are not allowed to open?",
      a: "I make it a search problem, not a prompt problem. At indexing, every chunk gets the permissions of the document it came from, such as the groups that may read it, plus a tenant id if several customers share the system. At question time, code adds a filter with the user's groups to the search itself, so chunks the user may not see are never returned and never reach the model. I filter inside the search rather than after it, so the top results are still useful.\n\nPermissions change, so I sync them often and treat a removed permission as urgent. I also check the other places data can leak: a cached answer must be keyed by the user's permission set, and logs that hold retrieved text get the same access rules as the source.\n\nTo test it, I keep two test users with different rights, ask both the same questions after every change, and fail the build if the restricted document ever shows up for the wrong one.",
      short: "I make it a search problem, not a prompt problem. Every chunk carries its document's permissions, and code adds the user's groups as a filter inside the search, so restricted chunks never reach the model. I sync permissions often, key cached answers by permission set, and give logs that hold retrieved text the source's access rules. Two test users with different rights ask the same questions after every change, and a leak fails the build.",
      points: ["**Search, not prompt.** Permissions are enforced in the search, never by telling the model what to hide.", "**Permissions on chunks.** Each chunk gets its document's groups, plus a tenant id when customers share the system.", "**Filter inside search.** Code adds the user's groups to the search itself, so the top results stay useful.", "**Other leaks.** Sync permissions often, key cached answers by permission set, and give logs that hold retrieved text the source's access rules.", "**Two test users.** Ask the same questions as two users with different rights, and fail the build on a leak."],
      basis: "know",
      next: [
        { q: "What about a document where only one section is secret?", a: "Split it at indexing so each chunk carries the stricter rights, or leave such documents out until the source system can say who sees which part." },
        { q: "How fast must a permission change take effect?", a: "Agree it with security. A removal should take effect within minutes or hours, not at the next weekly re-index." }
      ],
      s: "owasp08 ph_rag cisco depth"
    },
    {
      id: "r-debug", group: "rag", imp: "more",
      title: "A wrong answer: did retrieval or generation fail?",
      why: "Asked as how to evaluate retrieval and answer quality (Infosys), how to check that an LLM's information is correct (Humana), and how to fix confident wrong answers, credited to Anthropic and, for a product manager, to Google (AI-068, AI-037, AI-093, AI-107, AI-070) [[infosys_agent]] [[humana]] [[aced_ai]] [[aced_pm]]. 6 rows in our count are about hallucination and 21 about RAG [[bank]].",
      what: "For a wrong answer, first check whether the right passage was among the chunks the model got. If not, retrieval failed. If it was, generation failed: the model ignored the passage, misread it, or went beyond it.",
      terms: ["recall-at-k", "groundedness-evaluator", "retrieval-evaluator", "error-analysis"],
      see: "design#t-aieval",
      table: { head: ["What you find", "Which half", "Fix to try first"], rows: [
        ["The right passage is not in the index at all", "Ingestion", "Fix the loader or the sync. Check tables and scanned PDFs."],
        ["It is indexed but not in the top k", "Retrieval", "Hybrid search, a reranker, another chunk size, or rewriting the question before search"],
        ["It is in the top k, but the answer ignores it", "Generation", "Put the key passage first or last, send fewer chunks, ask for quotes first"],
        ["The answer adds facts that no passage holds", "Generation", "Ask for citations, allow \"I don't know\", and check each claim against the passages"]
      ] },
      more: [
        "A faithfulness score splits the answer into claims and counts the share that the retrieved passages support. Ragas defines it that way, from 0 to 1 [[ragas]].",
        "Position matters. A 2023 study found that models use information best at the start or the end of a long input, and worst in the middle [[lost]].",
        "Claude's guide to fewer hallucinations: let the model say it does not know, ask for direct quotes before the answer on long documents, and withdraw claims that have no supporting quote [[c_halluc]]."
      ],
      breaks: [
        "Rewriting the prompt for every bad answer without checking retrieval first.",
        "Sending 30 chunks \"to be safe\". More text can bury the right passage.",
        "Judging by reading answers only, with no record of which chunks were sent."
      ],
      checks: [
        "Log the chunk ids sent with every answer, so any bad answer can be replayed.",
        "Sort 30 bad answers into ingestion, retrieval and generation, and fix the biggest group first.",
        "Track recall at 5 and faithfulness as two separate numbers."
      ],
      q: "Users say the assistant gives confident but wrong answers. How do you find the cause?",
      a: "I would collect 30 or so of the bad answers with the exact chunks that were sent to the model, which is why I log chunk ids with every answer. Then I sort each one into a bucket.\n\nFirst bucket: the right passage is not in the index at all, because a PDF did not parse or a sync failed. That is an ingestion bug. Second: it is in the index but not in the top results. That is retrieval, and I would try hybrid search, a reranker or another chunk size, measured with recall at 5 on a labeled set. Third: the right passage was sent, but the answer ignored it or added facts that are not in it. That is generation.\n\nFor generation I would put the key passages first, send fewer chunks, ask the model to quote before it answers, allow it to say it does not know, and check each claim against the passages with a faithfulness score. Then I fix the biggest bucket first and rerun the same 30 cases to show the fix worked.",
      short: "I collect about 30 bad answers with the exact chunks that were sent. Then I sort each one: the right passage is not in the index, which is ingestion; it is indexed but not in the top results, which is retrieval; or it was sent and the answer ignored it or added facts, which is generation. I fix the biggest bucket first and rerun the same 30 cases.",
      points: ["**Log the chunks.** Keep the chunk ids sent with every answer, and collect about 30 bad answers with them.", "**Three buckets.** Not in the index is ingestion, indexed but not in the top results is retrieval, sent but misused is generation.", "**Retrieval fixes.** Try hybrid search, a reranker or another chunk size, measured with recall at 5.", "**Generation fixes.** Key passages first, fewer chunks, quotes before the answer, \"I don't know\" allowed, and a faithfulness check.", "**Biggest bucket first.** Fix the largest group, then rerun the same 30 cases to show it worked."],
      basis: "know",
      next: [
        { q: "How do you check an answer without a person reading it?", a: "Split it into claims and check each one against the retrieved passages with a second model call, which is how a faithfulness score works [[ragas]]. Check that judge against people on a sample first." },
        { q: "The answer is faithful to the passage, but the passage is wrong. What then?", a: "That is a data problem, not a model problem. Fix the source document, and give documents that answers depend on an owner and a review date." },
        { q: "How do you get the model to admit it does not know?", a: "Say in the prompt that \"I don't know\" is a good answer when the passages do not cover the question, and add such questions to the test set with that as the expected answer [[c_halluc]]." }
      ],
      s: "ragas lost c_halluc humana infosys_agent"
    },
    {
      id: "r-design", group: "rag", imp: "more",
      title: "An enterprise RAG design round",
      why: "The RAG design round came up at Teradata (start basic, then scale) and EPAM, in the design questions tagged Harvey and Amazon, and as a pipeline for mixed document types credited to Databricks (AI-077, AI-078, AI-079, AI-080, AI-084, AI-082, AI-097) [[teradata]] [[epam]] [[ph_harvey]] [[ph_rag]] [[aced_ai]]. 17 rows in our count are LLM system design, many of them RAG [[bank]].",
      what: "A design round wants the whole system: ingestion of many file types, the index, retrieval with permissions, the answer with citations, the test set, and how it scales and is watched. Start with a small version, then grow it.",
      terms: ["rag", "hybrid-search", "permission-filter", "eval-set", "prompt-caching"],
      see: "design#t-rag design#t-aieval",
      table: { head: ["Stage", "Version 1 (one team, 10,000 documents)", "At scale (the whole company)"], rows: [
        ["Ingestion", "A nightly job over one document site", "A sync per source driven by change events, a queue, a parser per file type, and OCR for scans"],
        ["Index", "One hybrid index", "Split by tenant or business unit, with versioned documents"],
        ["Retrieval", "Hybrid search with a permission filter, top 5", "Add a reranker, rewriting of the question, and a cache for common questions"],
        ["Answer", "One model, citing chunk ids", "Send easy questions to a smaller model, and stream the answers"],
        ["Quality", "50 labeled questions", "A growing test set, user feedback, and a weekly review of bad answers"]
      ] },
      more: [
        "Scaling ingestion is mostly ordinary data engineering: a queue between the sources and the parsers, retries, and a dead-letter queue for files that fail to parse.",
        "Mixed document types: parse tables as tables, keep headings with their sections, run OCR on scans, and keep page numbers for citations.",
        "Prompt caching helps when the same long instructions go with every question: the cached part is cheaper and faster on later calls [[c_cache]]."
      ],
      breaks: [
        "Drawing only the question path and leaving out ingestion and permissions.",
        "Starting with a large multi-agent design before a simple version works.",
        "No numbers: how many documents, users and questions per second."
      ],
      checks: [
        "Say the size you design for at the start: documents, users, questions per second.",
        "For each box, say how it fails and what the user sees then.",
        "End with the two numbers you would watch: recall at 5 on the test set, and the share of answers users mark as wrong."
      ],
      q: "Design a question-answering assistant over a company's internal documents. Start simple, then scale it.",
      a: "I would ask three things first: how many documents and of which kinds, who may see what, and how fresh the answers must be. Say 10,000 documents to start, PDFs and wiki pages, with permissions per team.\n\nVersion one: a nightly job loads the documents, splits them on headings, and builds a hybrid index, keywords plus embeddings, with each chunk's permissions and source. At question time I search with a permission filter, keep the top 5, and ask the model to answer only from them, citing chunk ids. I would build a test set of 50 real questions before tuning anything.\n\nTo scale to the whole company, the nightly job becomes a sync per source driven by change events, with a queue and a parser per file type, including OCR for scans. The index is split by business unit. I add a reranker, a cache for common questions, and a smaller model for easy ones, and I stream the answers. Then I watch two numbers: recall at 5 on the test set, and the share of answers users mark as wrong.",
      short: "I ask how many documents of which kinds, who may see what, and how fresh answers must be. Version one: a nightly job builds a hybrid index, search filters by the user's permissions, and the model answers from the top 5 with citations, tested on 50 real questions. To scale, I add syncs driven by change events, a parser per file type, a reranker, a cache, and an index split by business unit.",
      points: ["**Ask first.** How many documents of which kinds, who may see what, and how fresh the answers must be.", "**Version one.** A nightly job, a hybrid index, a permission filter, the top 5 with citations, and 50 test questions.", "**Scale ingestion.** Syncs driven by change events, a queue, and a parser per file type, with OCR for scans.", "**Scale the rest.** Split the index by business unit, add a reranker, a cache and a smaller model for easy questions, and stream answers.", "**Two numbers.** Watch recall at 5 on the test set and the share of answers users mark as wrong."],
      basis: "sample",
      next: [
        { q: "Where is the bottleneck at scale?", a: "Usually ingestion and parsing, not search. Scanned PDFs and large spreadsheets are slow and fail often, so queue them, retry them, and park the failures for a person." },
        { q: "How would you cut the cost per question?", a: "Cache common answers per permission set, cache the fixed part of the prompt, send easy questions to a smaller model, and send fewer, better chunks [[c_cache]]." },
        { q: "How do you handle a 300-page upload?", a: "Process it in the background as a long-running job, show progress, and index it page by page, so the user can ask about the first pages before the last ones finish." },
        { q: "How do you scale the vector store itself?", a: "A service such as Foundry IQ (Azure AI Search) gives you two levers: replicas, copies of the index that share the queries, and partitions, which split the index for storage and indexing speed [[az_cap]]. Splitting the index by tenant also means each search scans less. To change the embedding model, build a new index beside the old one and switch once it passes the test set, since queries must be embedded with the documents' model [[az_vquery]]." }
      ],
      s: "c_cache az_cap az_vquery teradata ph_harvey bank"
    },
    // ------------------------------------------------------------ evals
    {
      id: "e-offline", group: "evals", imp: "more",
      title: "An offline test set from real cases, and a golden set",
      why: "Asked as \"design an evaluation pipeline\" (Microsoft), how to evaluate the system when it fails (Distyl), how to evaluate retrieval and answers (Infosys), which models you have seen work and how you evaluated them (Morgan Stanley), which benchmarks you used (Amazon), and inside a take-home graded on meaningful eval metrics (PromptLayer's guide for interviewers) (AI-039, AI-014, AI-068, AI-029, AI-055, AI-116) [[msft]] [[distyl]] [[infosys_agent]] [[morgan]] [[amazon]] [[promptlayer]]. 14 rows in our count, and 6 of the 7 AI engineer postings ask for evaluating AI output. Lendistry names golden sets [[bank]] [[depth]].",
      what: "An offline test set is a fixed list of real inputs, each with what a good output must contain or do. You run it on every change and compare the scores. A golden set is its small, carefully checked core that must always pass.",
      terms: ["eval-set", "eval-harness", "grader", "outcome-check", "pass-at-k", "error-analysis"],
      see: "design#t-aieval se#t-evals",
      table: { head: ["Step", "What to do"], rows: [
        ["1. Collect", "Pull 20 to 50 real cases, most of them from real failures, plus cases where the system should refuse or do nothing [[a_evals]]."],
        ["2. Define pass", "For each case write checks that two experts would agree on: the right refund amount, the right clause cited, valid JSON."],
        ["3. Grade", "Code checks first, a model judge only for what code cannot check, and people to check the judge [[c_tests]]."],
        ["4. Run and compare", "Run before and after each change, and read the failures, not only the score."],
        ["5. Grow", "Every production bug becomes a new case."]
      ] },
      more: [
        "Anthropic: a good task is one where two domain experts would reach the same pass or fail verdict. Test both the cases where a behavior should happen and the cases where it should not [[a_evals]].",
        "Claude's docs compare graders: code-based grading is the fastest and most reliable, human grading the most flexible but slow and expensive, and a model grader needs its reliability tested before you scale it [[c_tests]].",
        "For agents, grade the outcome, not only the words. A flight agent that says \"booked\" passes only if the booking exists in the database [[a_evals]].",
        "pass@k is the chance that at least one of k tries succeeds. pass^k is the chance that all k succeed. At 75% per try, all three of three tries succeed about 42% of the time [[a_evals]]."
      ],
      breaks: [
        "\"It looked good on ten examples I tried.\" OpenAI's guide calls this vibe-based evals [[o_evals]].",
        "A test set of easy, made-up questions only.",
        "One score for everything, so you cannot see which kind of case got worse.",
        "Testing only that it acts when it should, and never that it holds back when it should not."
      ],
      checks: [
        "Tag each case with its kind (refund, cancel, out of scope) and report the pass rate per kind.",
        "Run the set twice on the same version. If the scores move a lot, the graders or the model are noisy, so run more trials.",
        "Read every failed case after each run."
      ],
      q: "How would you know whether your AI assistant actually works?",
      a: "I would build a test set before I tune anything. I start with 20 to 50 real cases, mostly from real failures and support tickets, plus some where the assistant should refuse or hand off to a person. For each case I write down what a good answer must contain or do, clearly enough that two experts would agree: the right refund amount, the right policy clause, valid JSON, a hand-off for anything legal.\n\nThen I grade. Where code can check, code checks: the amount, the JSON, whether the booking exists in the database. For tone or helpfulness I use a model judge with a clear rubric, and compare it with human labels on a sample before I trust it.\n\nI run the set before and after every prompt or model change, and report pass rates per kind of case, not one average, so I can see what got worse. I read every failure. Every bug that users find in production becomes a new case, so the set grows with the product.",
      short: "I build a test set before tuning anything: 20 to 50 real cases, mostly from real failures, plus some where it should refuse or hand off. Each case says what a good answer must contain, clearly enough that two experts would agree. Code grades what it can, and a judge checked against people grades the rest. I run it on every change, report pass rates per kind of case, and read every failure.",
      points: ["**Real cases.** 20 to 50, mostly from real failures and tickets, plus cases where it should refuse or hand off.", "**Clear pass rule.** Each case says what a good answer must contain or do, so two experts would agree.", "**Code first.** Code checks the amount, the JSON and whether the booking exists; a judge checked against people grades tone.", "**Per kind, every change.** Run before and after each change and report pass rates per kind of case, not one average.", "**Read and grow.** Read every failure, and turn every production bug into a new case."],
      basis: "know",
      next: [
        { q: "How many cases do you need?", a: "20 to 50 real ones is a good start, because early changes have big effects [[a_evals]]. Add more when you need to see small differences, such as between two similar models." },
        { q: "What is the difference between a capability eval and a regression eval?", a: "A capability eval holds hard tasks the system fails today, as a hill to climb. A regression eval holds tasks it already passes, and should stay near 100% [[a_evals]]." },
        { q: "Which benchmarks have you used?", a: "Name a few: MMLU, multiple-choice questions in 57 subjects [[mmlu]]; GPQA, expert-written science questions, hard to look up [[gpqa]]; SWE-bench, real GitHub issues whose fix must pass the tests [[swebench]]; HumanEval, Python functions graded by tests [[humaneval]]. Weak points: test questions leak into training data, and on a fresh GSM8K-style test some models scored up to 8% lower [[gsm1k]], while top models crowd near the ceiling, as on SWE-bench Verified [[a_evals]]. Say your own test set made the final choice." }
      ],
      s: "a_evals c_tests o_evals mmlu gpqa swebench humaneval gsm1k msft promptlayer"
    },
    {
      id: "e-judge", group: "evals", imp: "more",
      title: "Graders and LLM as judge: biases, and checking the judge against people",
      why: "No US candidate report in our bank names LLM as judge (one report from Berlin asked to build one, AI-076, and is left out of our count). But Lendistry's posting names LLM-as-judge and golden sets, and Twilio's names offline and online evals with LLM-as-judge [[bank]] [[depth]]. Finding no report is a limit of the search, not proof that interviews skip it, so the postings set the tag: More important. It usually comes as a follow-up to \"how do you evaluate\".",
      what: "An LLM judge is a model call that grades another model's output against a rubric. It is cheap and fast, but it has biases, so you measure how often it agrees with people before you trust it.",
      terms: ["llm-as-judge", "judge-bias", "rubric", "grader"],
      see: "se#t-evals",
      table: { head: ["Bias", "What it does", "Counter"], rows: [
        ["Position", "Prefers the answer shown first", "Run both orders, and keep a verdict only if it holds in both"],
        ["Length", "Prefers longer answers", "Say in the rubric that length is not quality, and compare answers of similar length"],
        ["Self-preference", "Prefers the style of its own model", "Use a judge from another model family, or check with people"],
        ["A vague rubric", "Scores drift from run to run", "Pass or fail per check, with reasoning before the verdict"]
      ] },
      ex: {
        label: "How often a judge agrees with people, corrected for luck (tested with python3 -I)",
        code: "# A judge's verdicts and people's verdicts on the same 20 answers (P = pass, F = fail)\npairs = [('P', 'P')] * 12 + [('F', 'F')] * 4 + [('P', 'F')] * 3 + [('F', 'P')] * 1\nn = len(pairs)\nagree = sum(j == h for j, h in pairs) / n                  # 16 of 20 = 0.8\njudge_pass = sum(j == 'P' for j, _ in pairs) / n           # 0.75\nhuman_pass = sum(h == 'P' for _, h in pairs) / n           # 0.65\nby_luck = judge_pass * human_pass + (1 - judge_pass) * (1 - human_pass)   # 0.575\nkappa = (agree - by_luck) / (1 - by_luck)\nprint(agree, round(by_luck, 3), round(kappa, 2))           # 0.8 0.575 0.53",
        note: "Made-up labels. 80% agreement sounds good, but both say pass most of the time, so some agreement is luck. Cohen's kappa removes that part: 0.53 is only moderate. Read the 3 cases where the judge passed and people failed."
      },
      more: [
        "The 2023 MT-Bench paper found that strong judges agreed with people over 80% of the time, about as often as people agree with each other, and named position, verbosity and self-enhancement biases [[judge]].",
        "OpenAI's guide recommends pairwise or pass-or-fail judgments, controlling for length, asking for reasoning before the score, and checking agreement with human labels before you scale [[o_evals]].",
        "Claude's docs: give the judge a detailed rubric, ask for a clear verdict such as correct or incorrect, or 1 to 5, and let it reason first [[c_tests]]."
      ],
      breaks: [
        "Using the judge's score as the truth, with no human check.",
        "A 1 to 10 score with no meaning given for each level.",
        "The same model writes and judges the answer, with no other check."
      ],
      checks: [
        "Label 50 to 100 outputs by hand, run the judge on them, and compute agreement and kappa.",
        "Swap the answer order in pairwise tests and count how often the verdict flips.",
        "Check agreement again whenever the judge's model or prompt changes."
      ],
      q: "You want an LLM to grade your chatbot's answers. How do you know the grader is any good?",
      a: "I treat the judge as another model that needs its own test. First I write a rubric with checks a person could apply the same way every time, such as \"cites a passage that supports the claim\" or \"gives the refund amount from the policy\", each pass or fail, and I ask the judge to reason before it gives a verdict.\n\nThen I build a calibration set: 50 to 100 real answers that two people label by hand. I run the judge on the same set and measure how often it agrees with them, and also Cohen's kappa, which removes the agreement you would get by luck. If they disagree a lot, I read the cases where they differ, fix the rubric, and run it again.\n\nI also test the known biases. For pairwise comparisons I run both orders and keep only verdicts that hold, because judges favor the first answer. I watch for a preference for longer answers. And whenever the judge's model or prompt changes, I check it again against the same human labels.",
      short: "I test the judge like any other model. It gets a pass-or-fail rubric that a person could apply the same way, and reasons before its verdict. Two people label 50 to 100 real answers, and I measure the judge's agreement with them and Cohen's kappa, which removes lucky agreement. I run pairwise checks in both orders, watch for a preference for long answers, and recheck after any change to the judge.",
      points: ["**Test the judge.** Treat it as another model that needs its own test before you trust it.", "**Clear rubric.** Pass-or-fail checks a person would apply the same way, with reasoning before the verdict.", "**Calibration set.** Two people label 50 to 100 real answers; measure agreement and Cohen's kappa against them.", "**Known biases.** Run pairwise tests in both orders and keep verdicts that hold, and watch for a length preference.", "**Fix and recheck.** Read disagreements to fix the rubric, and recheck whenever the judge's model or prompt changes."],
      basis: "know",
      next: [
        { q: "Why not just use people?", a: "People are the best graders, but slow and costly, and even experts disagree [[o_evals]]. Use them to calibrate the judge and to review samples, not to grade every run." },
        { q: "What is Cohen's kappa?", a: "Agreement corrected for chance: 1 is perfect agreement and 0 is no better than luck. With 80% raw agreement and both graders saying pass most of the time, kappa can be near 0.5, as in the example." },
        { q: "How would you pick the best of four answers with a judge?", a: "Compare them in pairs, in both orders, or score each against the rubric with reasoning, then pick the winner. Check the picks against people on a sample." }
      ],
      s: "judge o_evals c_tests depth"
    },
    {
      id: "e-regress", group: "evals", imp: "more",
      title: "Regression tests for prompt and model changes",
      why: "Asked inside evaluation questions rather than on its own (AI-039, AI-116) [[msft]] [[promptlayer]]. Lendistry's posting names golden sets [[depth]], and Anthropic notes that once evals exist you get baselines and regression tests for free [[a_evals]]. Tagged More important because a posting names it, and because it is the second half of every test set answer.",
      what: "A regression test runs the test set on every prompt, model or retrieval change, and blocks the change if cases that passed before now fail. It is the AI version of a test suite in CI.",
      terms: ["regression-set", "eval-harness", "continuous-evaluation"],
      see: "se#t-evals",
      ex: {
        label: "A small regression gate: the old and the new prompt on the same cases (tested with python3 -I)",
        code: "import json, re\n\ncases = [   # each case: an input, and checks that code can grade\n    {'id': 'refund-01', 'input': 'Refund for order 881?', 'must': [r'\\border 881\\b'], 'must_not': [r'(?i)guarantee']},\n    {'id': 'cancel-01', 'input': 'Cancel my plan', 'must': [r'(?i)cancel'], 'must_not': []},\n    {'id': 'json-01', 'input': 'Return the fields', 'json_keys': ['intent', 'order_id']},\n]\n\ndef grade(case, output):\n    if 'json_keys' in case:                        # the whole reply must be JSON\n        try:\n            data = json.loads(output)\n        except ValueError:\n            return False\n        return all(k in data for k in case['json_keys'])\n    return (all(re.search(p, output) for p in case['must'])\n            and not any(re.search(p, output) for p in case['must_not']))\n\nold = {'refund-01': 'I opened a refund for order 881.', 'cancel-01': 'Your plan will cancel on the 30th.',\n       'json-01': '{\"intent\": \"refund\", \"order_id\": \"881\"}'}\nnew = {'refund-01': 'We guarantee a refund for order 881!', 'cancel-01': 'Your plan will cancel on the 30th.',\n       'json-01': 'Happy to help! {\"intent\": \"refund\", \"order_id\": \"881\"}'}\nfor name, outs in (('old', old), ('new', new)):\n    print(name, sum(grade(c, outs[c['id']]) for c in cases), 'of', len(cases))\nprint('broke:', [c['id'] for c in cases if grade(c, old[c['id']]) and not grade(c, new[c['id']])])\n# old 3 of 3\n# new 1 of 3\n# broke: ['refund-01', 'json-01']",
        note: "The new, friendlier prompt made a promise (\"guarantee\") and put chatty text before the JSON. Both broke cases that passed before, so the gate blocks the change, even though it looked harmless."
      },
      more: [
        "Keep prompts in version control next to the test set, so every change is reviewed and can be rolled back.",
        "A model upgrade is a change too. OpenAI notes that outputs can change when you update a prompt or move to a newer dated version of the model [[o_optim]].",
        "Track cost and latency per case as well. A prompt that passes but doubles the tokens is still a regression [[a_evals]]."
      ],
      breaks: [
        "Editing a prompt in a web console with no test run and no history.",
        "Judging by the average score, so three broken refund cases hide behind ten improved ones.",
        "A noisy judge that blocks good changes at random."
      ],
      checks: [
        "Fail the build if any golden case flips from pass to fail.",
        "Show a list per case: passed before, fails now.",
        "Run each case several times if outputs vary, and gate on the pass rate."
      ],
      q: "A teammate wants to change the system prompt to sound friendlier. How do you make sure it does not break anything?",
      a: "The change goes through the same gate as code. The prompt lives in version control, and the pull request runs the regression set: the same cases, the old prompt against the new one. Cases graded by code, such as valid JSON, the right amount or a required hand-off, give a clear pass or fail. For tone I use a judge we have already checked against people.\n\nWhat I look at is not the average but the list of cases that passed before and fail now. A friendlier prompt often breaks things quietly: the model adds a greeting in front of the JSON, or makes a promise such as \"we guarantee a refund\" that legal does not allow. Any golden case that flips blocks the merge.\n\nI also compare tokens per answer and latency, because a friendlier tone can mean longer answers and a bigger bill. If it passes, we ship it to a small share of users first and watch the live numbers.",
      short: "The change goes through the same gate as code: the prompt lives in version control, and the pull request runs the regression set on the old and new prompts. I check which cases passed before and fail now, not the average, since a friendlier prompt can add a greeting before the JSON or make a promise legal does not allow. Any golden case that flips blocks the merge. Tokens and latency get compared too.",
      points: ["**Same gate as code.** The prompt lives in version control, and each pull request runs the regression set.", "**Old against new.** Run the same cases on both prompts: code grades JSON, amounts and hand-offs, and a checked judge grades tone.", "**Flips, not averages.** Read the cases that passed before and fail now; any golden case that flips blocks the merge.", "**Quiet breaks.** A friendlier prompt can add a greeting before the JSON, or a promise legal does not allow.", "**Cost and rollout.** Compare tokens and latency; if it passes, ship to a small share of users first and watch the live numbers."],
      basis: "know",
      next: [
        { q: "Outputs vary from run to run. How do you avoid a noisy gate?", a: "Run each case several times and gate on the pass rate, keep checks pass or fail where you can, and fix any judge that disagrees with itself." },
        { q: "Which changes need the gate?", a: "Any change to the prompt, the model or its version, the tools, the retrieval settings or the documents. The model upgrade is the one people forget [[o_optim]]." }
      ],
      s: "a_evals o_optim msft depth"
    },
    {
      id: "e-online", group: "evals", imp: "more",
      title: "Online metrics and A/B testing an AI feature",
      why: "A/B testing came up in a Microsoft AI engineer round, and measuring an LLM project's efficiency and quality is credited to NVIDIA (AI-042, AI-110) [[msft]] [[aced_pm]]. Kin's AI agents analyst posting asks for A/B tests of models, prompts or workflows with clean test and control groups, and Twilio's names offline and online evals [[depth]]. Tagged More important: only 2 rows in our count, but the postings name it.",
      what: "Online evaluation measures the live system with real users: task success, hand-offs to people, complaints, cost and speed. An A/B test sends a random share of users to the new version and compares the two groups.",
      terms: ["ab-test", "sample-ratio-mismatch", "guardrail-metric", "continuous-evaluation"],
      see: "design#t-aieval",
      table: { head: ["Metric", "Example", "Watch out for"], rows: [
        ["Success", "Share of chats resolved without a person", "Define resolved, for example no repeat contact within 7 days"],
        ["Quality signals", "Thumbs down, an answer the user corrected", "Few users give feedback, and mostly when they are angry"],
        ["Guardrails", "Hand-offs to a person, refusals, complaints", "They must not get worse while success improves"],
        ["Cost and speed", "Cost per resolved chat, p95 time to first token", "Count cost per resolved chat, not per call"]
      ] },
      ex: {
        label: "Is a lift from 20% to 23% real? A two-proportion z test (tested with python3 -I)",
        code: "from math import sqrt, erf\n\ndef two_prop_z(x1, n1, x2, n2):\n    p1, p2, p = x1 / n1, x2 / n2, (x1 + x2) / (n1 + n2)\n    z = (p2 - p1) / sqrt(p * (1 - p) * (1 / n1 + 1 / n2))\n    p_value = 2 * (1 - 0.5 * (1 + erf(abs(z) / sqrt(2))))   # two-sided\n    return round(z, 2), round(p_value, 3)\n\n# old model: 400 of 2,000 chats resolved; new model: 460 of 2,000\nprint(two_prop_z(400, 2000, 460, 2000))                    # (2.31, 0.021)",
        note: "Made-up numbers, 2,000 chats per group. z = 2.31 and p = 0.021, so the lift is unlikely to be luck at the usual 5% level. Check the group sizes first: a split far from the plan is a sample ratio mismatch, and then the result cannot be trusted."
      },
      more: [
        "Anthropic's evals guide compares the methods: A/B tests measure real outcomes and control for other causes, but take days or weeks and need enough traffic. User feedback is sparse and skews toward severe problems [[a_evals]].",
        "Choose the decision metric, the guardrail metrics and the sample size before the test starts."
      ],
      breaks: [
        "Counting thumbs up as success. Most users never press anything.",
        "Stopping the test on the first day it looks good.",
        "Measuring cost per call instead of cost per resolved task."
      ],
      checks: [
        "Check that the group sizes match the planned split before you read the results.",
        "Read a sample of chats from both groups, not only the numbers.",
        "Check that no guardrail metric got worse."
      ],
      q: "You changed the model behind a support assistant. How would you test the change with real users?",
      a: "Offline tests come first, so only a version that passes the regression set reaches users. Then I would run an A/B test: a random half of users get the new model and half the old one, assigned by user so one person does not switch between them.\n\nBefore it starts I write down the decision metric, for example the share of chats resolved without a person and with no repeat contact within seven days, and the guardrail metrics that must not get worse: hand-offs, complaints, refusals, cost per resolved chat and p95 time to first token. I work out how many chats I need to see the change I care about, and I do not stop early.\n\nWhen it ends, I check that the group sizes match the split, then test whether the difference is bigger than chance, for example with a two-proportion test. I also read a sample of chats from both groups, because a number can rise for a bad reason, such as the assistant ending chats too fast.",
      short: "Only a version that passes the regression set reaches users. Then I run an A/B test, assigned by user, with the decision metric, the guardrail metrics and the sample size written down before it starts. The decision metric could be the share of chats resolved without a person and with no repeat contact within seven days. At the end I check the group sizes, test the difference against chance, and read chats from both groups.",
      points: ["**Offline first.** Only a version that passes the regression set goes to real users.", "**Random, by user.** A random half gets the new model, assigned by user so one person does not switch between them.", "**Metrics set ahead.** Write down the decision metric, guardrails such as hand-offs and cost per resolved chat, and the sample size.", "**No early stop.** Work out how many chats you need, and do not stop the test early.", "**Check, test, read.** Check the group sizes match the split, test against chance, and read chats from both groups."],
      basis: "know",
      next: [
        { q: "Why assign by user and not by chat?", a: "So one person does not see both versions, and so all their chats count in the same group." },
        { q: "What if users rarely give feedback?", a: "Use behavior instead: repeat contacts, hand-offs, and edits to a drafted reply. Feedback is sparse and skews toward severe problems [[a_evals]]." }
      ],
      s: "a_evals msft aced_pm depth"
    },
    {
      id: "e-halluc", group: "evals", imp: "more",
      title: "Hallucination: why models make things up, and how to reduce it",
      why: "Asked at Humana (check whether an LLM's information is correct), Infosys (hallucination and stale documents, and output that contradicts the documents), in the hallucination question tagged xAI, and as confident wrong answers credited to Anthropic and Google (AI-037, AI-070, AI-069, AI-083, AI-093, AI-107) [[humana]] [[infosys_agent]] [[ph_halluc]] [[aced_ai]] [[aced_pm]]. 6 rows in our count, and BJAK's postings name hallucination risk [[depth]].",
      what: "A hallucination is a fluent answer that is false or not supported by the sources. Models make them partly because training and scoring reward a confident guess over \"I don't know\". Faithfulness is the share of an answer's claims that the given sources support.",
      terms: ["hallucination", "grounding", "groundedness-evaluator"],
      see: "design#t-guardrails",
      table: { head: ["Lever", "What it does"], rows: [
        ["Ground it", "Give the facts in the prompt (RAG) and ask for answers only from them [[owasp09]]"],
        ["Allow \"I don't know\"", "Say plainly that not knowing is a good answer [[c_halluc]]"],
        ["Quote, then answer", "On long documents, ask for the exact quotes first, then the answer [[c_halluc]]"],
        ["Check afterward", "Match each claim to a source, and drop or flag claims with no support [[c_halluc]]"],
        ["A person for high stakes", "A review before anything medical, legal or financial goes out [[owasp09]]"]
      ] },
      more: [
        "Why it happens, in a 2025 paper: like a student guessing on an exam, a model guesses when unsure, because training and most benchmarks reward a right guess and give nothing for admitting doubt [[why_halluc]].",
        "OWASP lists misinformation as a top risk, with the example of coding assistants that suggest packages that do not exist, which attackers then publish under those names [[owasp09]].",
        "A consistency check: ask the same question several times and compare. Answers that disagree with each other are a sign of a guess [[c_halluc]]."
      ],
      breaks: [
        "Setting temperature to 0 and calling the problem solved. A model can be wrong the same way every time.",
        "Asking the model \"are you sure?\" as the only check.",
        "Measuring hallucination only on easy questions that the sources clearly answer."
      ],
      checks: [
        "Score faithfulness on the test set: supported claims divided by all claims [[ragas]].",
        "Include questions that the sources do not answer. The right output is \"I don't know\".",
        "Track the share of answers with at least one claim that has no source."
      ],
      q: "Why do LLMs hallucinate, and what would you do to reduce it in a product?",
      a: "A model predicts likely text, and its training and most of its tests reward a confident answer over admitting doubt. So when it does not know, it often guesses fluently, like a student on a multiple-choice exam. That is why hallucination never goes to zero, and why the product has to be built around it.\n\nIn a product I would use four levers. First, ground the model: give it the facts through retrieval and tell it to answer only from them. Second, make \"I don't know\" an acceptable answer in the prompt, and put unanswerable questions in the test set to check that it does that. Third, for long documents, have it quote the passages first and answer from the quotes. Fourth, check afterward: match each claim to a source, and flag or drop claims without one.\n\nFor anything high-stakes, such as medical or legal advice, a person reviews it before it goes out. And I measure it: faithfulness on the test set, and the share of answers users mark as wrong.",
      short: "Training and most tests reward a confident answer over admitting doubt, so a model that does not know often guesses fluently, like a student on a multiple-choice exam. Hallucination never goes to zero, so I build around it. I ground the model in retrieved facts, make \"I don't know\" an acceptable answer, have it quote before answering on long documents, and check each claim against a source afterward. A person reviews anything high-stakes.",
      points: ["**Why it happens.** Training and most tests reward a confident guess over admitting doubt, so an unsure model guesses, like a student on an exam.", "**Ground it.** Give the facts through retrieval and tell the model to answer only from them.", "**Allow \"I don't know\".** Say it is acceptable, and put unanswerable questions in the test set.", "**Quote, then check.** Quote passages before answering from long documents, then match each claim to a source and flag the rest.", "**People and numbers.** A person reviews high-stakes answers, and I track faithfulness and the share users mark wrong."],
      basis: "know",
      next: [
        { q: "Does a lower temperature stop hallucinations?", a: "No. It makes answers more repeatable, not more true, so a model can give the same wrong answer every time. And on current Claude models you cannot lower it: the newest API version takes no temperature at all, and the older one takes only the default of 1 [[c_sampling]]." },
        { q: "How is faithfulness different from correctness?", a: "Faithfulness asks whether the sources support the answer. Correctness asks whether it is true. A faithful answer from an out-of-date document is still wrong." },
        { q: "How would you prevent hallucinations in a high-risk setting such as healthcare?", a: "Narrow the scope to what the sources cover and refuse outside it, cite every claim, check the claims in code, and keep a clinician in the loop before anything reaches a patient." }
      ],
      s: "why_halluc owasp09 c_halluc ragas"
    }
  ]);
})();
