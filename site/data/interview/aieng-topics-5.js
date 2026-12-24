/* Applied AI engineer guide, more questions about RAG (retrieval augmented generation), written 2026-12-23.
 *
 * Nine questions that candidates reported in 2025 and 2026 and that the guide could not answer yet: the project
 * deep dive, chunking, PDFs with tables, vector indexes, RAG metrics, reranking, types of RAG, vague questions,
 * and a small RAG pipeline in code. The counts and the method are in
 * research/57-more-questions-ai-engineer-2026-12-23.md. Facts come from official documentation and papers, read on
 * 2026-12-23. Every code example was run. The project, the companies and the numbers in the examples are made up. */
(function () {
  var G = window.INTERVIEW.aieng;
  var OURS = "Our counts (this site's research)";
  var CAND = "Candidate reports and interview pages, cited for what was asked";
  var DOC = "Provider and framework documentation (read 2026-12-23)";
  var PAPER = "Research papers";
  var PH = "https://prachub.com/interview-experiences/", AX = "https://arxiv.org/abs/";
  G.sources = Object.assign(G.sources || {}, {
    bank2: { g: OURS, t: "Our second count: questions from AI engineer interview reports of 2025 and 2026 (read 2026-12-23)", u: "https://github.com/austin931114/job-search/blob/main/research/57-more-questions-ai-engineer-2026-12-23.md" },
    n_infosys: { g: CAND, t: "Infosys AI engineer interview on documents, tables, chunking and vector databases (August 2026)", u: PH + "infosys-ai-engineer-interview-with-azure-migration-vector-databases-and-rag-33663" },
    n_redflags: { g: CAND, t: "An interviewer on the warning signs in AI engineer candidates (April 27, 2026)", u: "https://alpeshnakrani.com/blog/ai-engineer-red-flags/" },
    n_alibaba: { g: CAND, t: "Alibaba (Taobao and Tmall) AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/23798/interview" },
    n_jd: { g: CAND, t: "JD AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/151/interview?page=1" },
    n_tsystems: { g: CAND, t: "T-Systems AI engineer interview on RAG and system design (July 2026)", u: PH + "t-systems-ai-engineer-interview-on-rag-and-system-design-4944" },
    n_aveva: { g: CAND, t: "AVEVA software engineer interview with RAG questions and a live chunker (September 2026)", u: PH + "aveva-software-engineer-interview-claude-code-assessment-rag-questions-and-an-offer-the-next-day" },
    n_bytedance: { g: CAND, t: "ByteDance AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/665/interview?page=1" },
    n_capgemini: { g: CAND, t: "Capgemini AI engineer interview with an architect (July 2026)", u: PH + "capgemini-ai-engineer-interview-with-an-architect-4858" },
    n_ey: { g: CAND, t: "EY AI engineer interview with RAG, MCP and vector search latency (July 2026)", u: PH + "ey-ai-engineer-interview-with-rag-mcp-and-vector-search-latency-39555" },
    n_servicenow: { g: CAND, t: "ServiceNow interview with vector retrieval and RAG evaluation (October 2026)", u: PH + "servicenow-knowledge-engineer-interview-with-vector-retrieval-and-rag-evaluation-39561" },
    n_byte_rag: { g: CAND, t: "ByteDance machine learning intern interview with a deep RAG round (August 2025)", u: PH + "bytedance-intern-machine-learning-engineer-interview-experience-lc-hard-and-a-deep-rag-dive-got-the-offer" },
    n_deloitte: { g: CAND, t: "Deloitte AI engineer interviews, the page with reports (2026)", u: "https://www.glassdoor.com/Interview/Deloitte-AI-Engineer-Interview-Questions-EI_IE2763.0,8_KO9,20.htm" },
    n_amazon_ds: { g: CAND, t: "Amazon data scientist interview with retrieval and transformer questions (August 2026)", u: PH + "amazon-data-scientist-interview-on-sql-transformer-inference-and-long-context-models-17655" },
    n_tredence: { g: CAND, t: "Tredence senior AI engineer interview on an agent project (July 2026)", u: PH + "tredence-senior-ai-engineer-interview-on-an-agentic-ai-project-5209" },
    n_ey_types: { g: CAND, t: "EY AI engineer interview, recruiter, manager and later stages (May 2026)", u: PH + "ey-ai-engineer-interview-recruiter-manager-and-later-stages-3933" },
    n_ericsson: { g: CAND, t: "Ericsson senior AI engineer interview in three stages (February 2026)", u: PH + "ericsson-hungary-senior-ai-engineer-three-stage-interview-8380" },
    n_xhs: { g: CAND, t: "Xiaohongshu interview questions on retrieval, in Chinese (April 2026)", u: "https://www.nowcoder.com/discuss/872820735335485440" },
    n_cognizant: { g: CAND, t: "Cognizant AI engineer interview with RAG in plain Python (August 2026)", u: PH + "cognizant-ai-engineer-python-rag-implementation-and-evaluation-15036" },
    n_harvey: { g: CAND, t: "Harvey AI agent interview with a small RAG system in a notebook (August 2026)", u: PH + "harvey-ai-agent-interview-experience-three-rounds-and-a-frustrating-empty-office" },
    n_visa: { g: CAND, t: "Visa software engineer interview with two RAG rounds (August 2026)", u: PH + "visa-senior-software-engineer-interview-experience-hackerrank-two-rag-heavy-rounds-and-an-offer-the-day-after" },
    n_yahoo: { g: CAND, t: "Yahoo machine learning screen with an embedding ranking task in NumPy (August 2026)", u: PH + "yahoo-machine-learning-engineer-interview-experience-60-minute-screen-with-a-numpy-embedding-ranking-question" },
    k_mschunk: { g: DOC, t: "Microsoft: how to chunk documents for vector search", u: "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents" },
    k_lcsplit: { g: DOC, t: "LangChain: text splitters", u: "https://docs.langchain.com/oss/python/integrations/splitters" },
    k_layout: { g: DOC, t: "Microsoft: the layout model of Azure Document Intelligence", u: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout" },
    k_textract: { g: DOC, t: "AWS: tables in Amazon Textract", u: "https://docs.aws.amazon.com/textract/latest/dg/how-it-works-tables.html" },
    c_pdf: { g: DOC, t: "Claude API: PDF support (each page as an image and as text)", u: "https://platform.claude.com/docs/en/build-with-claude/pdf-support" },
    k_pgvector: { g: DOC, t: "pgvector: vector search in PostgreSQL (README)", u: "https://github.com/pgvector/pgvector" },
    k_faiss: { g: DOC, t: "FAISS: guidelines to choose an index", u: "https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index" },
    k_ragascp: { g: DOC, t: "Ragas: the context precision metric", u: "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/" },
    k_ragascr: { g: DOC, t: "Ragas: the context recall metric", u: "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/" },
    k_ragasar: { g: DOC, t: "Ragas: the answer relevancy metric", u: "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/answer_relevance/" },
    k_ppl: { g: DOC, t: "Hugging Face Transformers: perplexity", u: "https://huggingface.co/docs/transformers/main/en/perplexity" },
    k_crossenc: { g: DOC, t: "Sentence Transformers: cross-encoders against bi-encoders", u: "https://www.sbert.net/examples/cross_encoder/applications/README.html" },
    k_rerank: { g: DOC, t: "Sentence Transformers: retrieve and rerank", u: "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html" },
    k_agentic: { g: DOC, t: "Foundry IQ (Azure AI Search): agentic retrieval", u: "https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview" },
    k_rewrite: { g: DOC, t: "Foundry IQ (Azure AI Search): query rewriting (preview)", u: "https://learn.microsoft.com/en-us/azure/search/semantic-how-to-query-rewrite" },
    k_graphq: { g: DOC, t: "GraphRAG documentation: the query engine, with local and global search", u: "https://microsoft.github.io/graphrag/query/overview/" },
    p_bleu: { g: PAPER, t: "Papineni and others: BLEU, automatic evaluation of machine translation (2002)", u: "https://aclanthology.org/P02-1040/" },
    p_rouge: { g: PAPER, t: "Lin: ROUGE, automatic evaluation of summaries (2004)", u: "https://aclanthology.org/W04-1013/" },
    p_bertscore: { g: PAPER, t: "Zhang and others: BERTScore, evaluating text generation with BERT (2019)", u: AX + "1904.09675" },
    p_mmr: { g: PAPER, t: "Carbonell and Goldstein: maximal marginal relevance (1998)", u: "https://www.cs.cmu.edu/~jgc/publication/The_Use_MMR_Diversity_Based_LTMIR_1998.pdf" },
    p_graphrag: { g: PAPER, t: "Edge and others: from local to global, a graph RAG approach (2024)", u: AX + "2404.16130" },
    p_crag: { g: PAPER, t: "Yan and others: corrective retrieval augmented generation (2024)", u: AX + "2401.15884" },
    p_hyde: { g: PAPER, t: "Gao and others: HyDE, dense retrieval without relevance labels (2022)", u: AX + "2212.10496" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "ps-project", group: "product", imp: "more",
      title: "Your AI project, and the questions that follow it",
      why: "The most common question of our second count: 230 of 521 reports ask about a past project, more than anything else [[bank2]]. Infosys went from the documents to the tables, the chunks and how the search was measured [[n_infosys]]. An interviewer writes that a candidate who only collected keywords gets vague by the second question [[n_redflags]].",
      what: "Tell one project in about a minute: the problem, what you built, one hard choice, a number with its \"before\", and what you would change. Then the real test starts: five to ten short questions, each one level deeper.",
      terms: ["rag", "rag-chunking", "recall-at-k", "eval-set", "fine-tuning"],
      see: "se#t-manager",
      table: { head: ["They ask", "Weak answer", "Strong answer (made-up numbers)"], rows: [
        ["Why RAG, and not fine-tuning or only a prompt?", "\"RAG is the standard way.\"", "\"The pages change every week, and each answer must show its source.\""],
        ["How did you choose the chunk size?", "\"512 tokens, the default.\"", "\"I tried three sizes on 60 real questions and kept the best recall at 5.\""],
        ["How did you know that search found the right page?", "\"The answers looked good.\"", "\"Recall at 5 on a fixed test set: 71% at first, 90% in the end.\""],
        ["An answer sounds right but is wrong. Where is the fault?", "\"I would improve the prompt.\"", "\"I read the passages first. A missing passage is a search fault. The right passage and a wrong answer is a model fault.\""],
        ["What does one answer cost, and how long does it take?", "\"It was fast enough.\"", "\"4,000 tokens in and 300 out, about one cent. 95 of 100 answers start within 2 seconds.\""],
        ["What would you change?", "\"Nothing, it worked.\"", "\"Access rights from the first day, and a larger test set.\""]
      ] },
      more: [
        { title: "You name a number. Expect these six questions", items: [
          "What exactly did you count, and what is below the line of the fraction?",
          "What was it before?",
          "How many cases, and who labeled them?",
          "What else changed at the same time?",
          "Which single change helped most?",
          "Did real users notice?"
        ] },
        "Reports from JD and Alibaba show this chain word for word: how was the success rate defined, how was the error rate brought down, how large was the test set, and where did the right answers come from [[n_jd n_alibaba]].",
        { title: "Eight numbers to write down about your own project", items: [
          "Users, and questions per day.",
          "Documents, and chunks.",
          "Size of the test set.",
          "Recall at 5, before and after.",
          "Share of right answers, before and after.",
          "Time to the first word, and to the whole answer.",
          "Tokens and cost per answer.",
          "One failure in real use, and what you changed."
        ] },
        "The cost in the table: 4,000 input tokens at $2 and 300 output tokens at $10 per million tokens are 0.8 + 0.3 = 1.1 cents, at the list price of Claude Sonnet 5.6 [[c_pricing]]."
      ],
      breaks: [
        "**A list of tools.** \"We used LangChain and a vector database\" leads straight to \"why?\". Say the choice, the option you rejected, and the reason.",
        "**A number without its \"before\".** \"92% accurate\" leads to: of what, on how many cases, and against what?",
        "**Only \"we\".** Say which part you built, and keep one piece that you can explain down to the last line.",
        "**No failure.** A project where nothing went wrong sounds like a demo."
      ],
      checks: [
        "Say the one-minute version with a timer, three times.",
        "For each part of the system, write the option you did not take and why.",
        "Let a friend ask \"why?\" five times in a row. Note where you run dry."
      ],
      q: "Walk me through an AI project that you built.",
      a: "I'll take an assistant for a support team. (This is a made-up example. Use the same order for your own project.)\n\nThe problem: agents spent about six minutes per ticket searching 4,000 help pages. I built a RAG assistant. It splits the pages by heading, searches by keywords and by meaning, and answers with a link to the page.\n\nThe hard part was search. My first version cut the pages every 500 words, and on 60 real questions the right passage was in the top 5 for only 71%. I read the misses by hand. Most were steps cut in half, or product codes that search by meaning can't match. Splitting by heading and adding keyword search brought it to 90%.\n\nThe result: search time fell from six minutes to about two, measured on 200 tickets before and after. One thing went wrong in the pilot. It quoted a page that was out of date. So now each page has an owner, and old versions leave the index the same day.\n\nIf I did it again, I would build the test set in the first week.",
      short: "Agents spent about six minutes per ticket searching 4,000 help pages, so I built an assistant that answers from those pages with a link. The hard part was search: on 60 real questions, the right passage was in the top 5 for only 71%. Splitting by heading and adding keyword search brought it to 90%, and search time fell to about two minutes. Next time I would build the test set first.",
      points: [
        "**The problem in one sentence.** Who lost how much time or money, with a number.",
        "**What you built.** One question goes through the system from start to end, and you say which part was yours.",
        "**One hard choice.** Name the option you rejected and the test that decided it.",
        "**A result with its \"before\".** Say how many cases you measured, and how.",
        "**One failure and one change.** What broke in real use, and what you would do differently."
      ],
      basis: "sample",
      next: [
        { q: "Why RAG and not fine-tuning?", a: "The pages change every week, and the agents need to see the source. Fine-tuning is good at behavior, such as tone or format. It's a poor place for facts that change, and it can't show where an answer came from. I would add it only if the style stayed wrong after good prompts." },
        { q: "Recall was 71%. What did you do first?", a: "I read all the misses by hand before I changed anything. They fell into two groups: steps cut in half, and product codes. So I fixed those two causes one at a time, and ran the same 60 questions after each change. That way I know which change helped." },
        { q: "How do you stop it from making things up?", a: "It answers only from the passages it gets, and shows a link to each. If no passage scores high enough, it says so and offers a person. And the test set holds questions that the pages can't answer, where \"I don't know\" is the right answer." },
        { q: "Sixty questions is a small test set. Is that enough?", a: "It's enough to find big faults, not to prove a small gain. With 60 questions, one question is almost 2 points. So I trust a jump from 71 to 90, and I would not trust one from 88 to 90. After the launch, I added failed questions from real use." },
        { q: "What if there were 100 times more pages?", a: "Search by meaning would need an approximate index, and I would filter by product first. The load of new and changed pages would become the hard part, so I would only process pages that changed. And I would measure recall again, because more pages mean more near misses." }
      ],
      s: "bank2 n_infosys n_redflags n_jd n_alibaba c_pricing"
    },

    {
      id: "r-chunk", group: "rag", imp: "more",
      title: "Chunking: the types, the size and the overlap",
      why: "24 reports of our second count ask about chunking [[bank2]]. T-Systems wanted the types and when to use each [[n_tsystems]], AVEVA had a chunker written live [[n_aveva]], and a ByteDance candidate said 512 tokens and could not give a reason [[n_bytedance]].",
      what: "Chunking cuts documents into pieces that search can find and the model can read. A good chunk answers one question by itself. The type depends on the document, and the size comes from a test.",
      terms: ["rag-chunking", "embedding", "llm-token", "recall-at-k"],
      see: "design#t-rag",
      table: { head: ["Type", "How it cuts", "Good for"], rows: [
        ["Fixed size", "Every n tokens, with some overlap", "A quick first version, plain text"],
        ["Recursive", "At paragraphs first, then lines, then words, until a piece fits", "Most text. LangChain's docs say to start here"],
        ["By structure", "One chunk per heading, clause, row or function, and the title stays with it", "Manuals, contracts, web pages, tables, code"],
        ["Semantic", "Where the meaning changes from one sentence to the next, measured with embeddings", "Long text without headings. It costs more and can cut in odd places"],
        ["Parent and child", "Search finds a small chunk, and the model gets the whole section around it", "Precise search, when the answer needs its context"]
      ] },
      more: [
        "A starting point from Microsoft: 512 tokens, about 2,000 characters, with 25% overlap. Tables and lists need less overlap, conversations more [[k_mschunk]].",
        "LangChain's recursive splitter tries blank lines, then line ends, then spaces, so paragraphs stay together as long as they fit. For Markdown, HTML or JSON, its docs suggest cutting by the structure of the document [[k_lcsplit]].",
        "A middle chunk often lost its subject: \"It takes five days\" does not say what takes five days. So put the title and the heading in front of each chunk. Microsoft suggests the title [[k_mschunk]], and Anthropic tested a short note per chunk that says where it belongs [[a_retr]].",
        "Too small: the answer is cut in half. Too big: one vector has to stand for five subjects, so it matches none of them well, and you pay for text that nobody needs."
      ],
      ex: { label: "Cut by heading, then by size, with one sentence of overlap (tested with python3 -I)", code: "import re\n\ndef sections(text):                                # (heading, text under it) for a Markdown page\n    parts = re.split(r\"(?m)^#+ +(.+)$\", text)      # ['before', 'Title 1', 'body 1', 'Title 2', 'body 2']\n    if parts[0].strip():\n        yield \"\", parts[0].strip()\n    for head, body in zip(parts[1::2], parts[2::2]):\n        yield head.strip(), body.strip()\n\ndef chunk(text, size=16, overlap=1):               # size in words, overlap in whole sentences\n    out = []\n    for head, body in sections(text):\n        cur = []\n        for s in re.split(r\"(?<=[.!?])\\s+\", body):\n            if cur and len(\" \".join(cur + [s]).split()) > size:\n                out.append((head, \" \".join(cur)))\n                cur = cur[-overlap:] if overlap else []\n            cur.append(s)\n        if cur:\n            out.append((head, \" \".join(cur)))\n    return out\n\npage = \"\"\"# Refunds\nWe pay refunds to the card you used. Refunds take five working days. Gift cards are not refunded.\n# Returns\nYou can send a product back within 30 days.\"\"\"\n\nfor head, body in chunk(page):\n    print(f\"[{head}] {body}\")\n# [Refunds] We pay refunds to the card you used. Refunds take five working days.\n# [Refunds] Refunds take five working days. Gift cards are not refunded.\n# [Returns] You can send a product back within 30 days.", note: "The heading travels with every chunk, so \"Refunds take five working days\" can be found and understood by itself. Sentence ends are found with a simple rule here, so \"e.g.\" would cut wrongly." },
      breaks: [
        "**A size without a reason.** \"512 tokens\" is a fine start, but the next question is \"why?\". Say that you tested two or three sizes on real questions.",
        "**One rule for every document.** A contract, a price table and a chat log need different cuts.",
        "**Chunks without a title.** The text is there, but nobody can find it.",
        "**A lot of overlap.** The same sentence comes back three times and pushes other passages out."
      ],
      checks: [
        "Read 20 random chunks. Does each one make sense by itself?",
        "Compare recall at 5 for two or three sizes on the same questions.",
        "Look for answers that are split over two chunks."
      ],
      q: "How do you split documents into chunks for RAG, and how do you choose the size?",
      a: "I look at the documents first, because the type decides the cut. If there are headings, clauses or rows, I cut there and keep the title with every chunk. For plain text, I use a recursive splitter. It cuts at paragraphs first, and goes down to sentences only if a piece is still too long.\n\nFor the size I start around 500 tokens with a small overlap. The overlap saves an answer that sits on the border. Then I test. I take about 50 real questions, mark the passage that answers each one, and try maybe 300, 500 and 800 tokens. I keep the size with the best recall at 5, so how often the right passage is in the first five.\n\nThe trade-off is simple. Small chunks match precisely, but they lose context. Big chunks keep the context, but one vector has to describe too many things. If I need both, I search small chunks and give the model the whole section around the hit.",
      short: "The document decides. With headings, clauses or rows, I cut there and keep the title with each chunk. For plain text, I cut at paragraphs first and at sentences only when a piece is too long. I start around 500 tokens with a small overlap, then test two or three sizes on about 50 real questions and keep the one with the best recall at 5.",
      points: [
        "**Cut where the document cuts.** Headings, clauses and rows come first, and the title stays with each chunk.",
        "**Recursive for plain text.** Paragraphs, then sentences, until a piece fits.",
        "**A start, not a rule.** About 500 tokens with a small overlap.",
        "**Test the size.** Try two or three sizes on real questions and compare recall at 5.",
        "**Small to find, big to read.** Search small chunks, and hand over the section around the hit."
      ],
      basis: "know",
      next: [
        { q: "What is the overlap for?", a: "It repeats the end of one chunk at the start of the next one. So a sentence on the border is whole at least once. Too much overlap costs money and brings the same text back several times. If I cut by heading, I often need none." },
        { q: "What is semantic chunking?", a: "It turns each sentence into an embedding and cuts where neighbors stop being similar. It can help with long text that has no headings. But it costs an embedding per sentence, and the pieces vary a lot in size. I use it only if it beats the recursive splitter on my questions." },
        { q: "When would you not chunk at all?", a: "When a document is short and about one thing, like a product card or a question with its answer. And when everything fits into the prompt. Anthropic says a knowledge base below about 200,000 tokens can go in whole [[a_retr]]. With prompt caching, that can be the simplest answer." },
        { q: "How would you chunk a million long documents?", a: "The same rules, but as a pipeline. Each document is a job in a queue. I store a hash, so only changed documents run again. Every chunk keeps its document, page and version. And I count: pages in, pages out, and characters lost. A document that loses text goes to a list for a person." }
      ],
      s: "bank2 n_tsystems n_aveva n_bytedance k_mschunk k_lcsplit a_retr"
    },

    {
      id: "r-parse", group: "rag", imp: "more",
      title: "PDFs with tables, images and scans",
      why: "Infosys asked about tables without any lines, and for a comparison of two parsing services [[n_infosys]]. Capgemini asked how to handle PDFs with their metadata [[n_capgemini]], and EY wanted a PDF with text, tables and images cut into chunks [[n_ey]]. 6 reports of our second count ask about it [[bank2]].",
      what: "Before search can work, the page must become clean text. A layout model finds titles, paragraphs and tables, text recognition (OCR) reads scans, and each table keeps its column names.",
      terms: ["rag-chunking", "grounding", "eval-set"],
      see: "design#t-rag",
      table: { head: ["What is on the page", "What goes wrong", "What to do"], rows: [
        ["A table", "The rows turn into a line of numbers without column names", "Read cells with a layout model, and write the column names into every row"],
        ["A table over three pages", "Pages two and three have no header", "Join the parts first, then cut"],
        ["A scan", "There is no text at all, so the page is silently empty", "Count characters per page, and send empty pages to OCR"],
        ["A chart or a photo", "The search can't see it", "Store a short description made by a model that reads images, with a link to the picture"],
        ["Headers, footers, page numbers", "The same line sits in every chunk", "Drop the lines that repeat on every page"],
        ["Two columns", "Lines from left and right are mixed", "Use a tool that knows the reading order"]
      ] },
      more: [
        "Azure's layout model returns each cell with its row and column, and marks header cells. It finds paragraph roles such as titles and page footers. For a table over several pages, its docs say to analyze the pages one by one and join the parts afterwards [[k_layout]].",
        "Amazon Textract returns cells, merged cells, column headers, table titles and footers [[k_textract]].",
        "The model can also read the page itself. When you send a PDF to Claude, each page arrives as an image together with its text, so charts and tables can be read. A page usually costs 1,500 to 3,000 tokens of text, plus up to 1,568 for the image [[c_pdf]]. That is simple, but it's too slow and too expensive to do for every question. So do it once, when the document comes in, and store the result."
      ],
      ex: { label: "Join a table that runs over two pages, then write one chunk per row (tested with python3 -I)", code: "def join_pages(tables):                            # a table that goes on, on the next page\n    out = []\n    for t in tables:\n        last = out[-1] if out else None\n        if last and t[\"page\"] == last[\"end\"] + 1 and len(t[\"rows\"][0]) == len(last[\"rows\"][0]):\n            again = t[\"rows\"][0] == last[\"rows\"][0]            # is the header printed again?\n            last[\"rows\"] += t[\"rows\"][1:] if again else t[\"rows\"]\n            last[\"end\"] = t[\"page\"]\n        else:\n            out.append({\"title\": t[\"title\"], \"rows\": list(t[\"rows\"]), \"start\": t[\"page\"], \"end\": t[\"page\"]})\n    return out\n\ndef row_chunks(table):                             # each row carries its headers, so it makes sense alone\n    head, *rows = table[\"rows\"]\n    return [f'{table[\"title\"]}. ' + \"; \".join(f\"{h}: {v}\" for h, v in zip(head, r)) for r in rows]\n\nfound = [\n    {\"title\": \"Fees\", \"page\": 3, \"rows\": [(\"Plan\", \"Setup\", \"Monthly\"), (\"Basic\", \"$0\", \"$20\")]},\n    {\"title\": \"Fees\", \"page\": 4, \"rows\": [(\"Plan\", \"Setup\", \"Monthly\"), (\"Team\", \"$100\", \"$90\")]},\n]\nfor line in row_chunks(join_pages(found)[0]):\n    print(line)\n# Fees. Plan: Basic; Setup: $0; Monthly: $20\n# Fees. Plan: Team; Setup: $100; Monthly: $90", note: "Made-up table. The second page prints the header again, so it is dropped once. If a page has no header, all its rows are added. The rule here is simple: the next page and the same number of columns. A real check would also compare the title and the column positions." },
      breaks: [
        "**Trusting the text that comes out.** A scanned page gives no text and no error. Count characters per page and look at the empty ones.",
        "**Cutting a table by size.** The second chunk has numbers, but no column names.",
        "**Reading every page with a large model.** It works, and the bill grows with every page. Try the layout tool first and keep the model for hard pages."
      ],
      checks: [
        "Compare 30 pages with the original by eye: 10 with tables, 10 scans and 10 with pictures.",
        "Ask questions whose answer is one cell of a table.",
        "Keep the page number with each chunk, so the answer can point to it."
      ],
      q: "Your documents are PDFs with tables, images and scans. How do you get them ready for RAG?",
      a: "First I sort the pages. Some have real text, and some are only pictures of text. If a page has almost no characters, it's a scan, and it goes to text recognition.\n\nThen I use a layout tool, for example Azure Document Intelligence, Amazon Textract or an open one like Docling. It tells me what is a title, a paragraph, a table or a footer. I drop the lines that repeat on every page.\n\nTables need the most care. I keep them as tables, and I write the column names into every row. So a chunk says \"Plan: Team, monthly fee: 90 dollars\", and not only \"90\". If a table runs over several pages, I join it before I cut it.\n\nFor charts and photos, a model that reads images writes a short description, and I keep a link to the picture.\n\nThen I check. I compare about 30 pages with the original, and I ask questions whose answer is in one cell. Every chunk keeps its page number, so the user can look it up.",
      short: "I sort the pages first: pages with almost no characters are scans and go to text recognition. A layout tool then finds titles, paragraphs and tables. Tables stay tables, with the column names written into every row, and a table over several pages is joined first. Charts get a short description from a model. Then I compare about 30 pages with the original, and every chunk keeps its page number.",
      points: [
        "**Find the scans.** A page with almost no characters needs text recognition, and nothing warns you.",
        "**Use a layout tool.** It separates titles, paragraphs, tables and footers, and knows the reading order.",
        "**Column names in every row.** A number without its column can't be found or understood.",
        "**Describe pictures once.** Store a short text and a link when the document comes in.",
        "**Compare with the original.** Check about 30 pages, and ask questions about single cells."
      ],
      basis: "know",
      next: [
        { q: "The table has no lines at all. What now?", a: "A layout model works with the positions of the words, so it can find many tables without lines. I test it on my worst 20 pages. If it fails there, I send only those pages to a model that reads images and ask for the rows in a fixed format. Then I check sums or counts, if the page shows them." },
        { q: "How do you know that the extraction is right?", a: "I label a small set by hand, maybe 30 pages, and compare cell by cell. Then I add cheap checks for all pages: the number of columns is the same in each row, amounts are numbers, and totals add up. Pages that fail go to a person." },
        { q: "Why not send the whole PDF to the model each time?", a: "For one document and a few questions, I would. It's the simplest way, and it sees the charts. With thousands of documents, it's too slow and costs too much per question. Then I read each page once and search the result." },
        { q: "A user asks for the total of a column. Can RAG do that?", a: "Not reliably. Search brings back some rows, not all of them, and the model adds them up in its head. Numbers like that belong in a database table. So I load the tables into SQL and let the model write a query." }
      ],
      s: "bank2 n_infosys n_capgemini n_ey k_layout k_textract c_pdf"
    },

    {
      id: "r-index", group: "rag", imp: "more",
      title: "Vector search inside: cosine, exact search, HNSW and IVF",
      why: "ServiceNow asked for HNSW against exact search [[n_servicenow]], and ByteDance for the cost of comparing everything and the ways around it [[n_byte_rag]]. Another ByteDance round asked why this vector database, and whether the choice holds at ten times the size [[n_bytedance]]. In 34 reports of our second count, the vector index or the vector database is the subject [[bank2]].",
      what: "Each text is a list of numbers, a vector, and near means similar. Exact search compares the question with every vector. An index such as HNSW compares it with only a few, so it is fast and sometimes misses one.",
      terms: ["embedding", "vector-database", "hnsw", "recall-at-k"],
      see: "design#t-rag",
      table: { head: ["Search", "The idea", "What it costs"], rows: [
        ["Exact (flat)", "Compare with every vector", "Always right. Slow for millions"],
        ["HNSW", "A graph in layers: jump far at the top, then walk to the nearest at the bottom", "Fast and precise. Slow to build, and needs the most memory"],
        ["IVF", "Group the vectors first, then look only into the nearest groups", "Builds faster and needs less memory. Misses more, and needs data before you build it"],
        ["PQ and other compression", "Store a short code in place of the full vector", "Much less memory. The top hits need a second check with the full vectors"]
      ] },
      more: [
        "In pgvector the default is exact search. An HNSW index gives a better balance of speed and recall than IVFFlat, but it builds slower and needs more memory. To find more, raise `hnsw.ef_search`, or `ivfflat.probes` for IVFFlat [[k_pgvector]].",
        "The search in HNSW starts in the top layer, where the links are long. That is why the work grows only slowly with the number of vectors [[hnsw]]. In FAISS, a library that runs in memory, only the flat index promises exact results [[k_faiss]].",
        "Filters are the usual trap. In pgvector, the index finds its candidates first and the filter runs after that, so a rare filter can leave you with too few rows. Newer versions go back for more (iterative scans, on by default for HNSW since version 1.0). For many customers in one table, the docs suggest a partition or a table per customer [[k_pgvector]].",
        "Why cosine? It compares the direction of two vectors and not their length. If all vectors have length 1, the dot product gives the same order and is quicker to compute."
      ],
      ex: { label: "Cosine by hand, exact search, and the memory for 600,000 vectors (tested with python3 -I)", code: "import heapq, math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))\n\nprint(round(cosine([1, 2, 2], [2, 1, 2]), 3))      # 8 / (3 * 3) = 0.889\nprint(cosine([1, 0], [0, 3]))                      # 0.0, nothing in common\nprint(cosine([3, 4], [6, 8]))                      # 1.0, same direction: the length does not count\n\ndef exact_top(query, rows, k):                     # reads every row: always right, slow for millions\n    return heapq.nlargest(k, rows, key=lambda name: cosine(query, rows[name]))\n\nrows = {\"a\": [1, 0, 0], \"b\": [1, 1, 0], \"c\": [0, 0, 1]}\nprint(exact_top([2, 1, 0], rows, 2))               # ['b', 'a']\n\nn, d = 600_000, 1536                               # how much memory do the vectors need?\nprint(round(n * (4 * d + 8) / 1e9, 2))             # 3.69 GB in pgvector's vector type\nprint(round(n * (2 * d + 8) / 1e9, 2))             # 1.85 GB as halfvec\nprint(round(n * (4 * d + 32 * 2 * 4) / 1e9, 2))    # 3.84 GB in a FAISS HNSW index with M = 32", note: "The first line is the sum that interviewers ask for on paper: multiply pair by pair and add (2 + 2 + 4 = 8), then divide by both lengths (3 and 3). The memory uses the sizes from the pgvector and FAISS docs, without pgvector's index [[k_pgvector k_faiss]]." },
      breaks: [
        "**\"HNSW finds the nearest vectors.\"** It finds almost all of them, almost always. Say \"approximate\", and say that you measure recall against exact search.",
        "**A vector database for 5,000 chunks.** Exact search over a few thousand rows is quick and always right. Start with the database that you have.",
        "**Forgetting the filter.** Access rights and products belong into the search itself, not into a clean-up after it."
      ],
      checks: [
        "Run 100 questions with and without the index, and compare the top 10. That share is your recall.",
        "Measure the slowest 5% of the searches, not the average.",
        "Test with your rarest filter."
      ],
      q: "How does vector search work, and what does an index like HNSW change?",
      a: "An embedding model turns each text into a vector, so a list of numbers. Texts with a similar meaning get vectors that point in a similar direction. For a question, I make a vector with the same model and look for the nearest ones, usually by cosine similarity.\n\nThe simple way is exact search: compare the question with every vector. It's always right, and for a few thousand chunks it's fast enough. With millions, it gets slow.\n\nHNSW solves that with a graph in layers. The top layer has few points and long jumps. Each layer below has more points and shorter steps. So the search jumps close to the target, then walks to the nearest neighbors. It looks at a small part of the data. The price is memory, a slow build, and that it's approximate. Sometimes it misses a neighbor.\n\nSo I measure it. I run the same questions with exact search and compare the top ten. If recall is too low, I let the index look at more candidates, and that costs some speed.",
      short: "An embedding model turns text into a vector, and similar texts point in a similar direction. Exact search compares the question with every vector: always right, but slow for millions. HNSW is a graph in layers. It jumps close to the target first, then walks to the nearest neighbors. That's fast, but it needs memory and it's approximate, so I measure its recall against exact search.",
      points: [
        "**Near means similar.** Question and texts go through the same embedding model, and cosine compares directions.",
        "**Exact search first.** It's always right, and fast enough for a few thousand chunks.",
        "**HNSW is a graph in layers.** Long jumps at the top, short steps at the bottom, so it visits few points.",
        "**The price.** More memory, a slower build, and a few missed neighbors.",
        "**Measure recall.** Compare the top ten with exact search, and let the index look further if it misses too much."
      ],
      basis: "know",
      next: [
        { q: "Work out the cosine similarity of [1, 2, 2] and [2, 1, 2].", a: "Multiply pair by pair and add: 2 + 2 + 4 is 8. Each vector has the length 3, because 1 + 4 + 4 is 9 and the root is 3. So 8 divided by 9 is about 0.89. They point in nearly the same direction." },
        { q: "HNSW or IVF?", a: "HNSW is my default, because it finds more at the same speed. I look at IVF when the index has to build quickly or memory is short. IVF sorts the vectors into groups first, so it needs data before I build it. The groups stay fixed, so I rebuild it when the data has changed a lot." },
        { q: "Why a vector database, and not a normal one or FAISS?", a: "If I already run PostgreSQL, I start with pgvector. Texts, rights and vectors stay in one place, and I can join them. FAISS is a library in memory, so I would have to build storage, updates and filters myself. A special vector database pays off with very many vectors, or when search must scale by itself." },
        { q: "You have 20 items. Do you need vector search?", a: "No. Twenty items fit into the prompt, or a simple keyword match does it. Vector search starts to pay when there are too many texts to send, and when people use other words than the texts do. I would rather say that than defend a tool that nobody needs." },
        { q: "How much memory do 600,000 vectors need?", a: "With 1,536 numbers of 4 bytes, one vector is about 6 kilobytes. So 600,000 of them are about 3.7 gigabytes, plus the index. Half precision cuts the vectors to about half." }
      ],
      s: "bank2 n_servicenow n_byte_rag n_bytedance hnsw k_pgvector k_faiss"
    },

    {
      id: "r-metrics", group: "rag", imp: "more",
      title: "RAG metrics: what each number tells you",
      why: "15 reports of our second count ask how to measure a RAG system or which metrics you use [[bank2]]. A Deloitte candidate was pressed on BLEU and ROUGE [[n_deloitte]], and ServiceNow asked how to judge a generated answer [[n_servicenow]].",
      what: "Measure the two halves apart. For search: did the right passages come back, and how high? For the answer: is each claim supported by the passages, and does it answer the question?",
      terms: ["recall-at-k", "mean-reciprocal-rank", "llm-as-judge", "eval-set", "grounding"],
      see: "design#t-aieval",
      table: { head: ["Metric", "The question it answers", "How it is computed"], rows: [
        ["Context recall", "Did search bring everything that is needed?", "Facts of the right answer that the passages hold, divided by all its facts"],
        ["Context precision", "Are the useful passages at the top?", "Precision at each rank with a useful passage, then the average [[k_ragascp]]"],
        ["Faithfulness", "Did the model stay with the passages?", "Claims that the passages support, divided by all claims"],
        ["Answer relevancy", "Does it answer this question?", "A model writes questions that fit the answer, and they are compared with the real one"],
        ["Correctness", "Is it right?", "Compare with an answer that an expert wrote"]
      ] },
      more: [
        "The names come from Ragas, an open tool for RAG tests. Context recall needs a right answer to compare with [[k_ragascr]]. Faithfulness does not, so it can also run on real traffic [[ragas]].",
        "Two traps. Answer relevancy does not judge the truth: a wrong answer to the right question scores well [[k_ragasar]]. And an answer can be faithful to a passage that is out of date.",
        "BLEU counts the word groups that an answer shares with a reference text, and was made for translation [[p_bleu]]. ROUGE does the same for summaries [[p_rouge]]. BERTScore compares the meaning of the words with embeddings and agrees better with people [[p_bertscore]].",
        "Perplexity says how surprised a model is by a text. Lower is better. It helps to compare models during training, not to judge an answer, and it can't be compared between models that cut text into tokens in different ways [[k_ppl]]."
      ],
      ex: { label: "Context precision, faithfulness, and why shared words mislead (tested with python3 -I)", code: "from collections import Counter\n\ndef context_precision(rel):                        # rel: 1 when the passage at that rank helps, else 0\n    hits, total = 0, 0.0\n    for rank, r in enumerate(rel, start=1):\n        hits += r\n        total += r * hits / rank\n    return total / max(sum(rel), 1)\n\nprint(round(context_precision([1, 0, 1, 0]), 3))   # (1/1 + 2/3) / 2 = 0.833\nprint(round(context_precision([0, 1, 0, 1]), 3))   # (1/2 + 2/4) / 2 = 0.5: same passages, worse order\n\nfacts_needed, facts_found = 4, 3                   # facts in the right answer, and those in the passages\nclaims, supported = 5, 4                           # claims in the model's answer, and those the passages back\nprint(\"context recall\", facts_found / facts_needed, \"faithfulness\", supported / claims)   # 0.75 0.8\n\ndef shared(answer, reference):                     # words in common, the idea behind BLEU and ROUGE\n    a, r = Counter(answer.lower().split()), Counter(reference.lower().split())\n    hit = sum((a & r).values())\n    return round(hit / sum(a.values()), 2), round(hit / sum(r.values()), 2)   # precision, recall\n\ntruth = \"the refund takes five working days\"\nprint(shared(\"you get your money back within a week\", truth))   # (0.0, 0.0) and it is right\nprint(shared(\"the refund takes fifty working days\", truth))     # (0.83, 0.83) and it is wrong", note: "Made-up answers. The right answer shares no word with the reference and scores 0. The wrong one, fifty days in place of five, scores 0.83. BLEU and ROUGE are more careful than this, but they have the same blind spot." },
      breaks: [
        "**One number for everything.** \"85% correct\" does not say what to fix. Keep one number for search and one for the answer.",
        "**BLEU or ROUGE as the main metric.** They count shared words. A right answer in other words scores low.",
        "**A judge that nobody checked.** Let people label 50 answers first, and see how often the model agrees with them."
      ],
      checks: [
        "Use 50 to 100 real questions, each with the right passage and a right answer.",
        "Add questions that the documents can't answer.",
        "Run the same set after every change, and look at the cases that got worse."
      ],
      q: "Which metrics do you use for a RAG system, and what does each one tell you?",
      a: "I measure the two halves apart, because they break for different reasons.\n\nFor search, I ask if the right passages came back. Recall at 5 says how often the right passage is in the first five. Context precision also looks at the order, so useful passages at the top score better.\n\nFor the answer, I start with faithfulness. I split the answer into claims and check how many of them the passages support. If four of five are supported, that's 0.8. Then relevancy: does it answer the question that was asked? And correctness, against an answer that an expert wrote.\n\nI read them together. Low recall means I fix search first. High recall and low faithfulness means the model goes beyond its sources, so I work on the prompt.\n\nFaithfulness is usually judged by a second model, so I check that judge against people on a sample. BLEU and ROUGE I know, but they count shared words. They fit translation and summaries better than open answers. And in real use, I also watch how often people correct the answer or ask for a person.",
      short: "I measure two halves. For search: recall at 5, so how often the right passage is in the first five, and precision, so whether useful passages are at the top. For the answer: faithfulness, the share of claims that the passages support, then relevancy and correctness. Low recall means fix search first. High recall with low faithfulness means the model goes beyond its sources.",
      points: [
        "**Two halves, two numbers.** Search and answer break for different reasons.",
        "**Recall at 5.** How often the right passage is among the first five.",
        "**Faithfulness.** Supported claims divided by all claims, so four of five is 0.8.",
        "**Relevancy and correctness.** Does it answer the question, and is it right compared with an expert's answer?",
        "**Check the judge.** Compare the model that scores with people before you trust it."
      ],
      basis: "know",
      next: [
        { q: "What do BLEU and ROUGE measure, and why not use them here?", a: "Both count words that an answer shares with a reference text. BLEU was made for translation and ROUGE for summaries. A right answer in other words scores low, and a wrong answer with one wrong word scores high. So I use them only when the wording itself matters." },
        { q: "You have no labeled data. How do you start?", a: "I take 50 real questions from search logs or tickets. An expert marks the passage and writes a short answer, which takes about a day. A model can suggest more questions from the documents, but I read them, because they're often too easy. Faithfulness I can measure from the first day, because it needs no right answer." },
        { q: "Faithfulness is high, but users complain. Why?", a: "The answer can be true to the passage and still not help. The passage may be old, or it answers another question, or the answer is too long. So I look at relevancy, at the date of the sources, and at 20 of the bad conversations." },
        { q: "Is a change from 86% to 88% real?", a: "With 100 questions, that's two questions, so it can be chance. I look at which cases changed: if five got better and three got worse, I don't trust it. I would need a larger set, or a bigger effect." }
      ],
      s: "bank2 n_deloitte n_servicenow ragas k_ragascp k_ragascr k_ragasar p_bleu p_rouge p_bertscore k_ppl"
    },

    {
      id: "r-rerank", group: "rag", imp: "more",
      title: "Reranking: bi-encoder, cross-encoder and near copies",
      why: "16 reports of our second count name reranking or the two kinds of encoder [[bank2]]. Amazon asked how they differ and when to use each [[n_amazon_ds]]. Tredence asked what to do when the hits are nearly the same text [[n_tredence]].",
      what: "Search is fast because it compares vectors made in advance. A reranker is slower and more careful: it reads the question and one passage together. So search picks 50 to 100 candidates, and the reranker picks the best 5.",
      terms: ["semantic-ranker", "embedding", "hybrid-search", "recall-at-k"],
      see: "design#t-rag",
      table: { head: ["", "Bi-encoder", "Cross-encoder"], rows: [
        ["What it reads", "The question and the passage apart", "Both together"],
        ["What comes out", "A vector for each text", "One score for the pair"],
        ["Work in advance", "All passages, once", "None"],
        ["Speed", "Millions of passages", "About 100 passages per question"],
        ["Quality", "Good", "Better, because it sees how the words fit together"],
        ["Its job", "Find candidates", "Put them in order"]
      ] },
      more: [
        "The Sentence Transformers docs show the gap: to group 10,000 sentences, a cross-encoder needs about 50 million pairs and 65 hours, a bi-encoder about 5 seconds [[k_crossenc]]. Their usual design is to retrieve 100 candidates and rerank those [[k_rerank]].",
        "In Anthropic's tests, reranking on top of better chunks and keyword search raised the cut in failed searches from 49% to 67% [[a_retr]].",
        "When three hits say the same thing, two places are wasted. First remove exact copies and old versions when documents come in. Then use maximal marginal relevance (MMR): each new passage gets points for fitting the question, and loses points for being close to one already picked [[p_mmr]]."
      ],
      ex: { label: "MMR: skip a passage that repeats another one (tested with python3 -I)", code: "def dot(a, b):\n    return sum(x * y for x, y in zip(a, b))        # the vectors here have length 1, so this is the cosine\n\ndef mmr(query, docs, k=2, lam=0.7):                # maximal marginal relevance\n    left, picked = dict(docs), []\n    while left and len(picked) < k:\n        def score(name):\n            near = max((dot(docs[name], docs[p]) for p in picked), default=0)\n            return lam * dot(query, docs[name]) - (1 - lam) * near\n        best = max(left, key=score)\n        picked.append(best)\n        del left[best]\n    return picked\n\ndocs = {\"refund v1\": [0.8, 0.6, 0.0], \"refund v2\": [0.8, 0.599, 0.036], \"refund fees\": [0.6, 0.0, 0.8]}\nquery = [1.0, 0.0, 0.0]\nprint(sorted(docs, key=lambda n: -dot(query, docs[n]))[:2])     # ['refund v1', 'refund v2'], one text twice\nprint(mmr(query, docs))                                         # ['refund v1', 'refund fees']", note: "Made-up vectors. By similarity alone, two versions of the refund page win. MMR takes the first version and then the page about fees. With `lam` at 1, it would be a normal ranking." },
      breaks: [
        "**Reranking to repair a bad search.** A reranker only sorts what it gets. If the right passage is not among the candidates, it can't help.",
        "**No word about the time.** It adds a model call to every question. Measure the gain and the delay, and keep it only if it pays.",
        "**Reranking everything.** Fifty to a hundred candidates are enough for most cases."
      ],
      checks: [
        "Compare recall at 50 before the reranker with recall at 5 after it.",
        "Measure the added time for the slowest 5% of the questions.",
        "Count how many of your top 5 are near copies."
      ],
      q: "What is the difference between a bi-encoder and a cross-encoder, and when do you rerank?",
      a: "A bi-encoder reads the question and the passage apart, and makes a vector for each. So I can compute all passages in advance and search millions of them in a moment. The weak side is that it never sees the two texts together.\n\nA cross-encoder reads the question and one passage at the same time, and gives a score for the pair. It's more precise, because it sees how the words relate. But nothing can be computed in advance. Every question needs a run for every passage, so it can't search a million of them.\n\nThat's why I use both. The bi-encoder, together with keyword search, finds about 50 to 100 candidates. The cross-encoder puts them in order, and the best five go to the model.\n\nI rerank when the right passage is usually among the candidates but not in the first five. If it's missing from the candidates, I fix search first. And I check what it costs in time, because it adds a step to every question.",
      short: "A bi-encoder turns question and passage into vectors apart, so passages are ready in advance and search is fast. A cross-encoder reads both together and scores the pair. That's more precise, but far too slow for a million passages. So the first one finds 50 to 100 candidates, and the second one picks the best five. It helps only if the right passage is among the candidates.",
      points: [
        "**Bi-encoder.** Two vectors made apart, so all passages are ready in advance.",
        "**Cross-encoder.** Reads both texts together, so it's more precise and much slower.",
        "**Use both.** Find 50 to 100 candidates fast, then put them in order carefully.",
        "**When it helps.** The right passage is found, but it sits at place 20.",
        "**When it doesn't.** The passage is not among the candidates, so fix the search first."
      ],
      basis: "know",
      next: [
        { q: "The top five passages are nearly the same. What do you do?", a: "I clean up when documents come in: remove copies, and keep only the current version. Then I use MMR in the search, which lowers the score of a passage that is close to one already picked. If it's the same section cut with a lot of overlap, I lower the overlap." },
        { q: "How many candidates do you rerank?", a: "I look at recall at 20, 50 and 100. If the right passage is almost always in the first 50, more candidates only cost time. Then I give the best five to the model, or fewer if the passages are long." },
        { q: "Can the LLM itself rerank?", a: "Yes, you can ask it to sort the passages, and it can do well. But it's slower and costs more per question than a small reranker. I would use it for a few hard questions, not for all." }
      ],
      s: "bank2 n_amazon_ds n_tredence k_crossenc k_rerank a_retr p_mmr"
    },

    {
      id: "r-types", group: "rag", imp: "more",
      title: "Types of RAG, and when plain search or SQL is better",
      why: "EY asked to compare simple RAG with more complex kinds [[n_ey_types]], and EPAM went into questions over several documents and graphs [[epam]]. 11 reports of our second count ask for types of RAG or for the limits of RAG [[bank2]].",
      what: "Simple RAG searches once and answers. Other kinds fix one known weakness each: agentic RAG searches several times, corrective RAG checks what it found, and a graph helps with questions about the whole collection.",
      terms: ["rag", "vector-database", "agentic-loop", "ai-agent"],
      see: "design#t-rag",
      table: { head: ["Kind", "What it adds", "When it's worth it"], rows: [
        ["Simple", "One search, one answer", "One clear question, one place in the documents"],
        ["With hybrid search and reranking", "Keywords and meaning, then a careful order", "Codes, names, and many similar passages. The usual choice in real use"],
        ["Agentic", "A model plans the searches, reads, and searches again", "Questions with several parts, or several sources. Slower and more expensive"],
        ["Corrective", "A check of the hits, and another source if they are poor", "A wrong answer is worse than a slow one"],
        ["Graph", "People, products and their links, with summaries per group", "\"What are the main themes?\" and questions over many documents"],
        ["No RAG", "SQL, an API call or a key lookup", "Totals, balances, an order status, exact numbers"]
      ] },
      more: [
        "Microsoft's search service offers the agentic kind ready-made: a model splits the question into smaller ones, they run at the same time, and the results are ranked and joined. Its docs say openly that this adds delay [[k_agentic]].",
        "Corrective RAG has a small model score the hits. Poor hits lead to another step, such as a web search [[p_crag]].",
        "GraphRAG was made for questions about a whole collection, which plain RAG can't answer because no single passage holds the answer. A model first reads everything and writes summaries of groups of related things [[p_graphrag]]. Its docs call the search over all of them expensive [[k_graphq]].",
        "\"Is RAG dead, now that models read a million tokens?\" No. A small collection can go into the prompt whole. But a large one does not fit, the full text costs money with every question, users may see only their own documents, and models find facts less well in the middle of a long text [[lost a_retr]]."
      ],
      breaks: [
        "**The most complex kind as the first answer.** Start simple, measure, and name the weakness that the next step fixes.",
        "**RAG for numbers.** \"How many orders are open?\" is a database question. Search returns some passages, never the whole count.",
        "**Names without a reason.** Knowing five kinds is less than knowing when you would not use one."
      ],
      checks: [
        "Sort 50 real questions: one place, several places, whole collection, or a number.",
        "Note the time and cost per question for each kind.",
        "For each extra step, say which failures went away."
      ],
      q: "Which kinds of RAG do you know, and how do you choose between them?",
      a: "I start with the questions, not with the kinds. I sort real questions into groups.\n\nIf the answer sits in one place, simple RAG is enough: one search, one answer. In real use I add keyword search and a reranker, because product codes and names need exact matches.\n\nIf a question has several parts, like \"compare the refund rules of two countries\", one search often finds only one part. Then agentic RAG helps. A model splits the question, searches for each part, and searches again if something is missing. It's slower and costs more, so I send only those questions there.\n\nIf people ask about the whole collection, like \"what are the main complaints this year\", no single passage has the answer. That's where a graph or summaries made in advance help.\n\nAnd some questions don't belong to RAG at all. A total, a balance or an order status comes from SQL or an API.\n\nSo I begin simple, measure, and add one step for one failure that I can show.",
      short: "I sort real questions first. One place in the documents: simple RAG, usually with keyword search and a reranker. Several parts: agentic RAG, where a model splits the question and searches more than once. Questions about the whole collection: a graph or summaries made in advance. Totals and order status: no RAG, but SQL or an API. I start simple and add a step only for a failure that I can show.",
      points: [
        "**Start with the questions.** Sort them by where the answer is.",
        "**Simple RAG.** One search, one answer, plus keywords and a reranker in real use.",
        "**Agentic RAG.** Several searches for questions with several parts, at a higher cost.",
        "**Graph or summaries.** For questions about the whole collection.",
        "**No RAG.** Totals, balances and order status come from SQL or an API."
      ],
      basis: "know",
      next: [
        { q: "What makes agentic RAG different from simple RAG?", a: "In simple RAG, code decides: search once, then answer. In agentic RAG, the model decides. It can split the question, choose a source, look at the hits and search again. That finds more for hard questions. But it's slower, costs more, and can run in circles, so it needs a limit on steps." },
        { q: "When would you use a knowledge graph?", a: "When the links matter more than the text, like which supplier delivers which part to which plant. Or for questions over the whole collection. The price is building it and keeping it right. If a normal table with keys can hold the links, I use the table." },
        { q: "Models read a million tokens now. Why still RAG?", a: "If all documents fit and rarely change, I put them into the prompt and skip RAG. Otherwise RAG wins on three points: cost per question, access rights per user, and a link to the source. And a long prompt does not mean that the model finds every fact in it." },
        { q: "How do you route a question to the right kind?", a: "With a small, cheap model or simple rules. Numbers go to SQL, single facts to simple RAG, questions with several parts to the agentic path. I test the router alone, because a wrong route looks like a bad answer later." }
      ],
      s: "bank2 n_ey_types epam k_agentic p_crag p_graphrag k_graphq lost a_retr"
    },

    {
      id: "r-query", group: "rag", imp: "less",
      title: "Vague questions, several questions in one, and HyDE",
      why: "Ericsson asked what happens when a question has several parts and search finds only one of them [[n_ericsson]]. Xiaohongshu asked how HyDE works and when it hurts [[n_xhs]], and Alibaba for a pipeline with query rewriting [[n_alibaba]]. 6 reports of our second count ask this [[bank2]].",
      what: "Users don't write search queries. They write \"and for Canada?\". So a step before the search turns the message into one or more clear queries.",
      terms: ["rag", "embedding", "hybrid-search", "genai-prompt"],
      see: "design#t-rag",
      table: { head: ["The message", "The step", "What is searched"], rows: [
        ["\"And for Canada?\"", "Rewrite it with the conversation", "\"refund period for customers in Canada\""],
        ["\"How do refunds and exchanges work?\"", "Split it", "Two searches, and passages for both"],
        ["\"Who runs the team that built the billing tool?\"", "One search after the other", "First the team, then its manager"],
        ["\"it doesn't work\"", "Ask back", "Nothing yet"],
        ["\"error E-4012\"", "Leave it alone", "The exact code, by keyword"]
      ] },
      more: [
        "Microsoft's version sends the question to a model that fixes typos and adds other words for the same thing, then searches with the old and the new versions. Its docs warn that the new version may lose exact terms such as product codes [[k_rewrite]].",
        "HyDE (hypothetical document embeddings) lets a model write a made-up answer first, and searches with the embedding of that text. An answer looks more like the passages than a question does. The made-up text may hold false details, but only real passages are returned [[p_hyde]].",
        "When HyDE hurts: the subject is new or internal, so the model guesses in the wrong direction. When the question holds a code or a name, a normal keyword search is better. And it adds a model call before the first word of the answer.",
        "The agentic search of Microsoft's service does the splitting for you: a model writes smaller questions from the message and the conversation, and they run at the same time [[k_agentic]]."
      ],
      breaks: [
        "**Searching with the raw message.** \"And for Canada?\" has no subject. Without the conversation, search returns anything about Canada.",
        "**Rewriting away the exact term.** \"E-4012\" becomes \"login error\". Always search with the original words too.",
        "**Answering half.** The question had two parts, the passages cover one, and nobody says so."
      ],
      checks: [
        "Test with whole conversations, not only with single questions.",
        "Keep a group of test questions with two parts, and check both.",
        "Log the message and the rewritten query together."
      ],
      q: "A user's question is vague, or it holds several questions at once. How does your search handle it?",
      a: "I add a small step before the search. A cheap, fast model gets the message and the last few turns of the conversation, and it writes clear search queries.\n\nIt can do three things. If the message leans on the conversation, like \"and for Canada?\", it writes the full question. If there are two questions in one, it writes two queries. I search for both and keep some passages for each, so one part can't push out the other. And if the message is too vague, like \"it doesn't work\", it asks one short question back.\n\nI always search with the original words too, because a rewrite can lose an exact term like an error code.\n\nThen, before the answer goes out, I check that every part has a source. If one part has none, the assistant says which part it could not find.\n\nThe cost is one more model call, so some delay. For a first question that is already clear, I skip it. And I test it with whole conversations, because single test questions never show this problem.",
      short: "A small, fast model first turns the message into clear queries. It uses the conversation, so \"and for Canada?\" becomes a full question. Two questions become two searches, and each part keeps its own passages. If the message is too vague, it asks one question back. I also search with the original words, so error codes survive. If one part has no source, the answer says so.",
      points: [
        "**Rewrite with the conversation.** \"And for Canada?\" becomes a full question.",
        "**Split.** Two questions become two searches, and each part keeps some passages.",
        "**Ask back.** One short question beats a guess.",
        "**Keep the original words.** Codes and names must survive the rewrite.",
        "**Say what is missing.** Every part of the answer needs its own source."
      ],
      basis: "know",
      next: [
        { q: "What is HyDE, and when does it hurt?", a: "The model writes a made-up answer first, and I search with that text. It often finds more, because an answer looks like the passages and a question doesn't. It hurts when the model knows nothing about the subject, like an internal product name. Then it guesses, and search goes in the wrong direction." },
        { q: "What is multi-hop retrieval?", a: "The second search depends on the result of the first. Who leads the team that built the billing tool? First I find the team, then its lead. One search can't do that, so I let the model search in steps, with a limit of maybe three." },
        { q: "The model fills a gap with a guess, for example the wrong year. What do you do?", a: "The rewrite step may only use what the user said or what we know from the system. If the year is missing and it matters, it asks. If there is a sensible default, the answer names it: \"for 2026\". So the user can correct it." }
      ],
      s: "bank2 n_ericsson n_xhs n_alibaba k_rewrite p_hyde k_agentic"
    },

    {
      id: "r-code", group: "rag", imp: "more",
      title: "Write a small RAG pipeline in Python",
      why: "Cognizant wanted it in plain Python [[n_cognizant]], Harvey in a notebook, followed by \"how would you improve recall?\" [[n_harvey]], and Visa with given interfaces [[n_visa]]. Yahoo asked for the core only: rank vectors by dot product in NumPy [[n_yahoo]]. 17 reports of our second count have it as a live task [[bank2]].",
      what: "Four small functions: cut the text, turn it into vectors, find the nearest ones, and build the prompt. Then three test questions that prove it finds the right text.",
      terms: ["rag", "embedding", "recall-at-k", "system-prompt"],
      see: "design#t-rag",
      table: { head: ["Minutes", "Do", "Say"], rows: [
        ["0 to 5", "Ask about the data, the libraries, and whether a model may be called", "\"I'll pass the model in as a function, so I can test without a key.\""],
        ["5 to 20", "Chunks, vectors, search", "\"The vectors have length 1, so the dot product is the cosine.\""],
        ["20 to 30", "The prompt, and the case with no hits", "\"If nothing fits, I don't call the model at all.\""],
        ["30 to 40", "Three test questions and recall", "\"Now I can see whether a change helps.\""],
        ["The rest", "What you would do next", "\"Better chunks, keyword search, a reranker, then an index.\""]
      ] },
      more: [
        "`index @ question` multiplies the question with every row at once. `np.argsort(-scores)[:k]` gives the places of the k best. For a few thousand chunks this is all the \"vector database\" you need.",
        "In the notebook version you often get a real embedding model. Two rules: use the same model for the texts and the question, and embed the texts in one batch instead of one call per text.",
        "To skip items that a user has already seen, which was Yahoo's second step, set their scores to `-np.inf` before you sort [[n_yahoo]]."
      ],
      ex: { label: "A small RAG pipeline with a test (run in Python 3.14 with NumPy 2.5)", code: "import re\nfrom collections import Counter\nimport numpy as np\n\nDOCS = {\n    \"refunds\": \"Refunds are paid to the card within five working days.\",\n    \"shipping\": \"Shipping is free for orders over 50 dollars.\",\n    \"returns\": \"You can return a product within 30 days of delivery.\",\n}\n\ndef words(text):\n    return re.findall(r\"[a-z0-9]+\", text.lower())\n\nVOCAB = sorted({w for t in DOCS.values() for w in words(t)})\n\ndef embed(texts):                                  # stand-in: word counts. In real use, call the embedding model\n    m = np.array([ [Counter(words(t))[w] for w in VOCAB] for t in texts], dtype=float)\n    size = np.linalg.norm(m, axis=1, keepdims=True)\n    return m / np.where(size == 0, 1, size)        # length 1, so a dot product is the cosine\n\nids, index = list(DOCS), embed(DOCS.values())      # one row per chunk\n\ndef retrieve(question, k=2, floor=0.1):\n    scores = index @ embed([question])[0]          # one product scores every chunk\n    best = np.argsort(-scores)[:k]\n    return [(ids[i], round(float(scores[i]), 2)) for i in best if scores[i] >= floor]\n\ndef answer(question, llm):                         # llm is passed in, so that a test can use a fake one\n    hits = retrieve(question)\n    if not hits:\n        return \"I could not find this in the documents.\"\n    sources = \"\\n\".join(f\"[{d}] {DOCS[d]}\" for d, _ in hits)\n    return llm(\"Answer only from the sources, and name the one you used. If they do not hold the answer, \"\n               f\"say so.\\n\\n{sources}\\n\\nQuestion: {question}\")\n\nTESTS = [(\"When are refunds paid?\", \"refunds\"), (\"Is shipping free?\", \"shipping\"), (\"Can I return a product?\", \"returns\")]\nright = sum(any(d == want for d, _ in retrieve(q, k=1)) for q, want in TESTS)\nprint(f\"recall at 1: {right} of {len(TESTS)}\")               # recall at 1: 3 of 3\nprint(retrieve(\"When are refunds paid?\"))                    # [('refunds', 0.55)]\nprint(answer(\"Who won yesterday?\", llm=lambda p: \"never called\"))   # I could not find this in the documents.", note: "Made-up documents. The embedding here only counts words, so that it runs without a key: \"get my money back\" would find nothing. That is the moment to say what a real embedding model adds. Each document is one chunk, because they are short." },
      breaks: [
        "**Starting with a framework.** They want to see that you know what happens inside. Write the four functions, then say what LangChain would replace.",
        "**No test.** The code runs, and nobody knows if it finds the right text. Three questions with known answers take two minutes.",
        "**No plan for \"not found\".** Without a lowest score, the model gets the least bad passage and makes something up."
      ],
      checks: [
        "Write it from an empty file in 30 minutes, twice.",
        "Explain why the vectors are divided by their length.",
        "Say what changes for a million chunks."
      ],
      q: "Write a small RAG pipeline in Python. No framework, please.",
      a: "I'd build four small functions and test them.\n\nFirst the chunks. For short texts, one text is one chunk. Then the vectors: I call the embedding model once for all chunks, and divide each vector by its length. So a simple dot product is the cosine similarity.\n\nFor a question, I make a vector with the same model and multiply it with the whole matrix. That gives one score per chunk. I sort, take the top k, and drop everything below a lowest score.\n\nThen the prompt: the instructions, the passages with their ids, and the question. I tell the model to answer only from the passages and to name the one it used. If no passage is left, I don't call the model. I return \"I could not find this\".\n\nI pass the model in as a function, so I can test with a fake one. And I write three questions with the chunk that should come first. That's my recall check.\n\nIf we have time, I'd add keyword search next, because pure meaning misses codes and names.",
      short: "Four functions. Cut the texts into chunks, embed them in one call, and scale each vector to length 1. For a question, one matrix product gives a score per chunk, and I take the top k above a lowest score. Then I build the prompt from those passages. If nothing is left, I don't call the model. Three test questions with known answers show whether it finds the right text.",
      points: [
        "**Four functions.** Cut, embed, search, build the prompt.",
        "**Length 1.** Then the dot product is the cosine, and one matrix product scores every chunk.",
        "**A lowest score.** Below it, say \"not found\" and don't call the model.",
        "**Pass the model in.** A fake one makes the code testable without a key.",
        "**Test it.** Three questions with the right chunk give you recall at once."
      ],
      basis: "know",
      next: [
        { q: "Recall is low. What do you change first?", a: "I read the misses. If the answer is cut in half, I change the chunks. If the words differ, a better embedding model helps. If it's a code or a name, I add keyword search. Then I run the same questions again, one change at a time." },
        { q: "What changes for a million chunks?", a: "The matrix gets too big to compare fully each time, so I use an approximate index like HNSW, in a database that also stores the text and the rights. Embedding runs as a batch job, and only for texts that changed." },
        { q: "How do you test the part with the LLM?", a: "In unit tests, I pass a fake model and check the prompt: are the right passages in it, and the rule to answer only from them? For quality, I run real questions with the real model and score the answers. Those tests are slower and not always the same, so they run apart." }
      ],
      s: "bank2 n_cognizant n_harvey n_visa n_yahoo"
    }
  ]);
})();
