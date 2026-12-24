/* Applied AI engineer guide, more questions about models and data, written 2026-12-23.
 *
 * Eight questions that candidates reported in 2025 and 2026 and that the guide could not answer yet: fine-tuning with
 * LoRA, BERT against GPT, how a network learns, bias and variance, precision and recall, k-means and logistic
 * regression in code, keeping up with AI, and a messy table in pandas. The counts and the method are in
 * research/57-more-questions-ai-engineer-2026-12-23.md. Facts come from papers, official documentation and course
 * notes, read on 2026-12-23. Every code example was run. Companies and numbers in the examples are made up. */
(function () {
  var G = window.INTERVIEW.aieng;
  var OURS = "Our counts (this site's research)";
  var CAND = "Candidate reports and interview pages, cited for what was asked";
  var DOC = "Provider and framework documentation (read 2026-12-23)";
  var GUIDE = "Engineering guides and security lists";
  var PAPER = "Research papers";
  var PH = "https://prachub.com/interview-experiences/", AX = "https://arxiv.org/abs/", SK = "https://scikit-learn.org/stable/", CS = "https://cs231n.github.io/";
  G.sources = Object.assign(G.sources || {}, {
    bank2: { g: OURS, t: "Our second count: questions from AI engineer interview reports of 2025 and 2026 (read 2026-12-23)", u: "https://github.com/austin931114/job-search/blob/main/research/57-more-questions-ai-engineer-2026-12-23.md" },
    n_raiff: { g: CAND, t: "Raiffeisenbank machine learning interview, from TF-IDF to RAG (April 2026)", u: PH + "raiffeisenbank-machine-learning-engineer-interview-experience-22-questions-from-tf-idf-to-rag" },
    n_scale: { g: CAND, t: "Scale AI applied AI engineer interview with questions on model training (January 2026)", u: PH + "scale-applied-ai-engineer-interview-with-model-training-questions-and-a-poker-hand-coding-exercise-12749" },
    n_siemens: { g: CAND, t: "Siemens applied scientist interview with quick questions on tuning (September 2026)", u: PH + "siemens-senior-applied-scientist-interview-experience-recruiter-screen-then-a-data-pipeline-coding-round-and-rapid-fire-llm-questions" },
    n_grid: { g: CAND, t: "Grid Dynamics AI engineer interview on model choices (September 2025)", u: PH + "grid-dynamics-ai-engineer-interview-with-model-choices-and-questions-on-past-projects-12818" },
    n_gates: { g: CAND, t: "Gates Archive AI and ML engineer interview (July 2025)", u: PH + "gates-archive-ai-ml-engineer-interview-on-rag-deployment-and-python-11015" },
    n_byte_rag: { g: CAND, t: "ByteDance machine learning intern interview with a deep RAG round (August 2025)", u: PH + "bytedance-intern-machine-learning-engineer-interview-experience-lc-hard-and-a-deep-rag-dive-got-the-offer" },
    n_capgrad: { g: CAND, t: "Capgemini AI engineer interview on gradients, RAG and transformers (September 2025)", u: PH + "capgemini-ai-engineer-interview-on-gradients-rag-and-transformers-21079" },
    n_accnn: { g: CAND, t: "Accenture AI engineer interview with questions on neural networks (November 2025)", u: PH + "accenture-ai-engineer-interview-with-a-presentation-and-neural-network-questions-15536" },
    n_chubb: { g: CAND, t: "Chubb AI engineer interviews on transformers and LLM theory (August 2026)", u: PH + "chubb-ai-engineer-interviews-on-transformer-and-llm-theory-10682" },
    n_infosys_mcp: { g: CAND, t: "Infosys AI engineer interview on RAG, Python and MCP security (September 2026)", u: PH + "infosys-ai-engineer-interview-on-rag-python-and-mcp-security-15608" },
    n_tsystems: { g: CAND, t: "T-Systems AI engineer interview on RAG and system design (July 2026)", u: PH + "t-systems-ai-engineer-interview-on-rag-and-system-design-4944" },
    n_yahoo: { g: CAND, t: "Yahoo machine learning screen with an embedding ranking task in NumPy (August 2026)", u: PH + "yahoo-machine-learning-engineer-interview-experience-60-minute-screen-with-a-numpy-embedding-ranking-question" },
    n_capone: { g: CAND, t: "Capital One machine learning interview with four Power Day rounds (November 2026)", u: PH + "capital-one-machine-learning-engineer-interview-experience-four-power-day-rounds-and-agentic-coding" },
    n_jpm: { g: CAND, t: "J.P. Morgan software engineer interview, four rounds from system design to RAG (August 2026)", u: PH + "j-p-morgan-software-engineer-ii-interview-experience-four-rounds-from-system-design-to-rag" },
    n_exl: { g: CAND, t: "EXL data scientist interview on machine learning and retrieval (September 2026)", u: PH + "exl-data-scientist-interview-with-two-technical-rounds-on-ml-and-retrieval-30021" },
    n_accclass: { g: CAND, t: "Two technical interviews at Accenture on classic machine learning and LLM quality (April 2026)", u: PH + "two-technical-interviews-on-classical-ml-and-llm-quality-36633" },
    n_mill_proj: { g: CAND, t: "Millennium applied AI scientist interview about past projects (September 2026)", u: PH + "millennium-applied-ai-scientist-30-minute-projects-interview-9074" },
    n_mistral: { g: CAND, t: "Mistral AI engineer interview on transformers, PyTorch and projects (March 2026)", u: PH + "mistral-ai-engineer-interview-on-transformers-pytorch-and-project-work-5359" },
    n_applelog: { g: CAND, t: "Apple AI engineer interview with a Python task on logistic regression (October 2026)", u: PH + "apple-ai-engineer-interview-with-python-machine-coding-and-logistic-regression-33527" },
    n_ltim: { g: CAND, t: "LTIMindtree data scientist interview (March 2025)", u: PH + "ltimindtree-data-scientist-interview-kolkata-onsite-and-genai-assessment-3485" },
    n_barclays2: { g: CAND, t: "Barclays AI engineer interview with a scenario and LLMOps questions (November 2025)", u: PH + "barclays-ai-engineer-interview-with-a-scenario-assessment-and-llmops-questions-30170" },
    n_sap: { g: CAND, t: "SAP AI engineer coding assessment and technical interviews (April 2026)", u: PH + "sap-ai-engineer-coding-assessment-and-technical-interviews-10946" },
    n_aveva: { g: CAND, t: "AVEVA software engineer interview with RAG questions and a live chunker (September 2026)", u: PH + "aveva-software-engineer-interview-claude-code-assessment-rag-questions-and-an-offer-the-next-day" },
    n_anthclean: { g: CAND, t: "Anthropic machine learning engineer interview with a data cleaning round (December 2025)", u: "https://www.aced.io/experiences/anthropic-machine-learning-engineer-interview-43e051" },
    n_accclean: { g: CAND, t: "Accenture LLM operations engineer interview (November 2025)", u: "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-llm-operations-engineer-experienced/" },
    p_qlora: { g: PAPER, t: "Dettmers and others: QLoRA, tuning a model stored in 4 bits (2023)", u: AX + "2305.14314" },
    p_loraless: { g: PAPER, t: "Biderman and others: LoRA learns less and forgets less (2024)", u: AX + "2405.09673" },
    p_forget: { g: PAPER, t: "Luo and others: catastrophic forgetting in language models during fine-tuning (2023)", u: AX + "2308.08747" },
    k_peft: { g: DOC, t: "Hugging Face PEFT: the LoRA guide (settings and merging)", u: "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora" },
    k_peftref: { g: DOC, t: "Hugging Face PEFT: LoRA reference (default values)", u: "https://huggingface.co/docs/peft/package_reference/lora" },
    k_trl: { g: DOC, t: "Hugging Face TRL: supervised fine-tuning (loss, masking)", u: "https://huggingface.co/docs/trl/main/en/sft_trainer" },
    p_bert: { g: PAPER, t: "Devlin and others: BERT (2018)", u: AX + "1810.04805" },
    p_w2v: { g: PAPER, t: "Mikolov and others: word2vec, vectors for words (2013)", u: AX + "1301.3781" },
    p_glove: { g: PAPER, t: "Pennington and others: GloVe, global vectors for words (2014)", u: "https://aclanthology.org/D14-1162/" },
    p_t5: { g: PAPER, t: "Raffel and others: T5, every task as text to text (2019)", u: AX + "1910.10683" },
    k_mlm: { g: DOC, t: "Hugging Face Transformers: masked language modeling", u: "https://huggingface.co/docs/transformers/tasks/masked_language_modeling" },
    k_clm: { g: DOC, t: "Hugging Face Transformers: causal language modeling", u: "https://huggingface.co/docs/transformers/tasks/language_modeling" },
    k_hfbert: { g: DOC, t: "Hugging Face Transformers: BERT (configuration)", u: "https://huggingface.co/docs/transformers/model_doc/bert" },
    k_sktfidf: { g: DOC, t: "scikit-learn: text features and TF-IDF", u: SK + "modules/feature_extraction.html" },
    k_csback: { g: GUIDE, t: "Stanford CS231n course notes: backpropagation", u: CS + "optimization-2/" },
    k_csact: { g: GUIDE, t: "Stanford CS231n course notes: activation functions", u: CS + "neural-networks-1/" },
    k_cscheck: { g: GUIDE, t: "Stanford CS231n course notes: checks before and during training", u: CS + "neural-networks-3/" },
    k_cscnn: { g: GUIDE, t: "Stanford CS231n course notes: convolutional networks", u: CS + "convolutional-networks/" },
    k_gloss: { g: DOC, t: "Google: machine learning glossary (vanishing and exploding gradients, LSTM)", u: "https://developers.google.com/machine-learning/glossary" },
    p_resnet: { g: PAPER, t: "He and others: deep residual learning (2015)", u: AX + "1512.03385" },
    p_adam: { g: PAPER, t: "Kingma and Ba: Adam (2014)", u: AX + "1412.6980" },
    p_bn: { g: PAPER, t: "Ioffe and Szegedy: batch normalization (2015)", u: AX + "1502.03167" },
    p_ln: { g: PAPER, t: "Ba and others: layer normalization (2016)", u: AX + "1607.06450" },
    p_dropout: { g: PAPER, t: "Srivastava and others: dropout (2014)", u: "https://jmlr.org/papers/v15/srivastava14a.html" },
    k_skcurve: { g: DOC, t: "scikit-learn: validation curves and learning curves (bias and variance)", u: SK + "modules/learning_curve.html" },
    k_sklinear: { g: DOC, t: "scikit-learn: linear models (ridge, lasso, logistic regression)", u: SK + "modules/linear_model.html" },
    k_skpca: { g: DOC, t: "scikit-learn: PCA", u: SK + "modules/generated/sklearn.decomposition.PCA.html" },
    k_skdecomp: { g: DOC, t: "scikit-learn: decomposing signals in components (PCA)", u: SK + "modules/decomposition.html" },
    k_skmeans: { g: DOC, t: "scikit-learn: clustering (k-means, inertia, silhouette)", u: SK + "modules/clustering.html" },
    k_gmetrics: { g: DOC, t: "Google crash course: accuracy, precision and recall", u: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall" },
    k_gauc: { g: DOC, t: "Google crash course: ROC and AUC", u: "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc" },
    k_gimb: { g: DOC, t: "Google crash course: rare classes (imbalanced datasets)", u: "https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets" },
    k_skpr: { g: DOC, t: "scikit-learn: precision-recall curves when classes are very uneven", u: SK + "auto_examples/model_selection/plot_precision_recall.html" },
    k_oreason: { g: DOC, t: "OpenAI API: reasoning best practices", u: "https://developers.openai.com/api/docs/guides/reasoning-best-practices" },
    k_odeprec: { g: DOC, t: "OpenAI API: deprecations, with the shutdown dates", u: "https://developers.openai.com/api/docs/deprecations" },
    k_crelease: { g: DOC, t: "Claude API: release notes", u: "https://platform.claude.com/docs/en/release-notes/overview" },
    k_pdread: { g: DOC, t: "pandas: read_csv", u: "https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html" },
    k_pdnum: { g: DOC, t: "pandas: to_numeric", u: "https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html" },
    k_pddate: { g: DOC, t: "pandas: to_datetime", u: "https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html" },
    k_pddup: { g: DOC, t: "pandas: drop_duplicates", u: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "b-tune", group: "basics", imp: "more",
      title: "Fine-tuning in practice: SFT, LoRA and QLoRA",
      why: "14 reports of our second count ask about fine-tuning [[bank2]]. Raiffeisenbank wanted the number of LoRA parameters for a matrix of 500 x 1,000 [[n_raiff]], Scale AI how supervised fine-tuning works [[n_scale]], and Siemens when LoRA fits and what its problems are [[n_siemens]].",
      what: "Fine-tuning trains a finished model further on your own examples. The usual first step is SFT: questions with good answers. LoRA trains only two small extra matrices per layer. QLoRA does the same on a model stored in 4 bits.",
      terms: ["fine-tuning", "overfitting", "ml-loss", "ml-epoch", "eval-set"],
      see: "design#t-llmwork",
      table: { head: ["Method", "What you need", "What happens", "Good for"], rows: [
        ["SFT", "Questions with good answers", "The model learns to write such answers, token by token", "A format, a tone, a narrow task"],
        ["DPO", "Pairs: a better and a worse answer", "The better one becomes more likely, without a reward model [[dpo]]", "Style and preference, after SFT"],
        ["RLHF", "Rankings by people", "A reward model learns the rankings, then the model is trained with it [[instructgpt]]", "Large labs"],
        ["GRPO", "A score for each answer", "Answers to the same question are compared as a group [[grpo]]", "Reasoning, such as math"],
        ["Distillation", "Answers of a large model", "A small model learns to answer like the large one", "One task at a lower price"]
      ] },
      more: [
        "The LoRA sum: a matrix of 500 x 1,000 has 500,000 numbers. At rank 8, the two small matrices are 500 x 8 and 8 x 1,000. Together that's (500 + 1,000) x 8 = 12,000 numbers to train. The big matrix stays as it is [[lora]].",
        "QLoRA keeps the frozen model in 4 bits. Its paper tuned a model with 65 billion parameters on a single GPU with 48 GB [[p_qlora]].",
        "The limits: in a study on code and math, LoRA stayed clearly behind full fine-tuning, but the model kept more of its other skills [[p_loraless]]. And tuning can make a model forget. That was seen in models with 1 to 7 billion parameters [[p_forget]].",
        { title: "Settings to know [[k_peft k_peftref k_trl]]", items: [
          "**r, the rank:** the size of the small matrices. The library starts at 8.",
          "**alpha:** how strongly the trained part counts. The factor is alpha divided by r.",
          "**Target modules:** which layers get the small matrices, often the attention layers.",
          "**The loss:** cross-entropy on the next token. Often only the answer counts, and the question is left out."
        ] }
      ],
      ex: { label: "LoRA in NumPy: a frozen matrix, two small ones, and the merge (run in Python 3.14 with NumPy 2.5)", code: "import numpy as np\nrng = np.random.default_rng(0)\n\nd, k, r, alpha = 500, 1000, 8, 16\nW = rng.normal(size=(d, k))                        # the big matrix: frozen, never changed\nA = rng.normal(size=(r, k)) * 0.01                 # small and random\nB = np.zeros((d, r))                               # zero, so on day one the model answers as before\n\ndef layer(x):\n    return x @ W + (x @ B @ A) * alpha / r         # the old way plus a small trained detour\n\nx = rng.normal(size=(1, d))\nprint(np.allclose(layer(x), x @ W))                # True: nothing has changed yet\n\nB += rng.normal(size=B.shape) * 0.01               # stands for the training: only A and B move\nmerged = W + (B @ A) * alpha / r                   # after training, fold the detour into W\nprint(np.allclose(layer(x), x @ merged))           # True: same answers, no extra work per call\n\nprint(W.size, \"numbers in W,\", A.size + B.size, \"numbers to train\")     # 500000 numbers in W, 12000 numbers to train", note: "B starts at zero, so at first the model answers exactly as before. After the training, the small part is added into the big matrix. The answers stay the same, and a call costs no extra time." },
      breaks: [
        "**Fine-tuning to teach facts.** Facts change, and the model can't show a source. Use RAG for facts, and tuning for form and behavior.",
        "**Starting without a test set.** Then nobody can say if the tuned model beats a good prompt.",
        "**Testing only the new task.** The model may have lost something else. Run the old tests too."
      ],
      checks: [
        "Work out the LoRA numbers for one layer on paper.",
        "Compare three versions on the same test set: only a prompt, a prompt with examples, the tuned model.",
        "Read 50 training examples by hand before you start. The model learns the bad ones too."
      ],
      q: "What is LoRA, and how would you fine-tune a model with it?",
      a: "LoRA is a cheap way to fine-tune. A model is made of big matrices of weights. In full fine-tuning, I'd change all of them, and that needs a lot of GPU memory. With LoRA, the big matrices stay frozen. Next to each one sit two small matrices, and only these are trained. For a matrix of 500 by 1,000 at rank 8, that's 12,000 numbers and not 500,000. After the training, I can add the small part into the big matrix, so answers are as fast as before.\n\nBefore I start, I check that a good prompt with examples isn't enough. Then I collect clean examples, a few hundred to begin with, in the same form as the real requests. Some stay apart as a test set.\n\nDuring the training, I watch the loss on examples that the model hasn't seen. When it goes up again, I stop.\n\nThen I compare the tuned model with the best prompt on the same test cases. I also run old tests, because tuning can make a model forget things.\n\nI'd use it for a fixed format, a tone, or a narrow task with many calls. Facts that change belong into RAG.",
      short: "LoRA is a cheap way to fine-tune. The big weight matrices stay frozen, and two small ones next to each are trained: for 500 by 1,000 at rank 8, that's 12,000 numbers, not 500,000. First I check that a good prompt isn't enough. Then I train on clean examples, stop when the loss on unseen examples rises, and compare with the best prompt. It's for form and behavior, not for changing facts.",
      points: [
        "**The idea.** The big matrices stay frozen, and two small ones are trained next to them.",
        "**The numbers.** Rank 8 on a 500 x 1,000 matrix: 12,000 numbers in place of 500,000.",
        "**Data first.** A few hundred clean examples in the form of real requests, and a test set apart.",
        "**Compare.** The tuned model must beat the best prompt on the same cases, and pass the old tests.",
        "**The right job.** Format, tone and narrow tasks. Facts that change belong into RAG."
      ],
      basis: "know",
      next: [
        { q: "What do r and alpha do?", a: "r is the rank, so the size of the small matrices. A higher rank can learn more and needs more memory. Alpha says how strongly the trained part counts: the factor is alpha divided by r. So if I double r and leave alpha, that factor is halved. I start with the defaults and raise r only if the model learns too little." },
        { q: "What is QLoRA?", a: "LoRA on a model that is stored with 4 bits per weight. The frozen part needs about a quarter of the memory it needs with 16 bits, so a much larger model fits on one GPU. Only the small matrices are trained, and they keep a higher precision." },
        { q: "What are the problems of LoRA?", a: "It can learn less than full fine-tuning when the new skill is hard, like a lot of math or code. With few examples, it still learns them by heart. And if each customer has their own small matrices, the server must load the right ones. The good side is that the model forgets less." },
        { q: "SFT or DPO?", a: "They need different data. For SFT, I have good answers, and the model learns to write like them. For DPO, I have pairs where one answer is better. So SFT comes first and teaches the task and the form. DPO comes after it, when the answers are right but people clearly prefer one style." },
        { q: "How is distillation different from fine-tuning?", a: "Distillation is about where the examples come from. A large model writes the answers, and a small model is trained on them. I do that to make one task cheaper. Before that, I check the provider's terms, because some don't allow every use of their output." }
      ],
      s: "bank2 n_raiff n_scale n_siemens lora p_qlora p_loraless p_forget k_peft k_peftref k_trl dpo instructgpt grpo"
    },

    {
      id: "b-enc", group: "basics", imp: "less",
      title: "BERT, GPT and word vectors",
      why: "Grid Dynamics asked how decoder models work [[n_grid]], the Gates Archive about BERT and its limits [[n_gates]], ByteDance for masked against causal language models [[n_byte_rag]]. Raiffeisenbank wanted TF-IDF in code, then word2vec and GloVe [[n_raiff]]. 6 reports of our second count ask this [[bank2]].",
      what: "Text has to become numbers. TF-IDF counts words. word2vec gives each word one fixed vector. BERT and GPT give a vector that depends on the sentence: BERT reads all of it at once, GPT only what came before.",
      terms: ["transformer", "embedding", "llm-token", "foundation-model"],
      see: "design#t-llmwork",
      table: { head: ["", "How it reads", "How it learns", "Used for"], rows: [
        ["TF-IDF", "Counts words, and rare words count more", "Nothing to train, only counts", "Keyword search, a quick first classifier"],
        ["word2vec, GloVe", "One fixed vector per word", "From the words around it, or from counts of words that appear together", "Older systems"],
        ["BERT: an encoder", "The whole text, left and right", "Hide some words and guess them", "Embeddings, classifiers, rerankers"],
        ["GPT and most LLMs: decoders", "Only the text so far", "Guess the next token", "Writing: chats, summaries, agents"],
        ["T5: both parts", "One part reads, the other writes", "Every task is text in, text out", "Translation, summaries"]
      ] },
      more: [
        "The names of the two goals: masked language modeling lets the model see the words on both sides [[k_mlm]]. In causal language modeling, it sees only the left side, and it can't look ahead [[k_clm]].",
        "BERT needs only one more output layer to be tuned for a task such as sorting texts [[p_bert]]. It isn't made to write text, and the usual models read at most 512 tokens [[k_hfbert]]. T5 treats every task as text to text [[p_t5]].",
        "word2vec learns from a small window of neighbors [[p_w2v]]. GloVe learns from a table that counts, for the whole collection, which words appear together [[p_glove]].",
        "Word order: attention alone sees no order, so the position is added. The first transformer added a fixed pattern to the input [[attention]]. RoPE turns the vectors by an angle that depends on the position [[rope]].",
        "TF-IDF in one line: how often the word is in this text, times how rare it is in all texts. scikit-learn adds 1 to the counts, so that nothing is divided by zero, and brings each text to length 1. It stores only the values that are not zero, which is what makes millions of words possible [[k_sktfidf]]."
      ],
      ex: { label: "TF-IDF from scratch, with the same formula as scikit-learn (tested with python3 -I)", code: "import math, re\nfrom collections import Counter\n\ndef words(text):\n    return re.findall(r\"[a-z0-9]+\", text.lower())\n\nclass TfIdf:\n    def fit(self, docs):\n        self.n = len(docs)\n        self.df = Counter(w for d in docs for w in set(words(d)))     # in how many texts is the word?\n        return self\n    def idf(self, w):\n        return math.log((1 + self.n) / (1 + self.df[w])) + 1          # rare words count more\n    def vector(self, text):                        # a dict: most words are not in the text\n        v = {w: n * self.idf(w) for w, n in Counter(words(text)).items() if w in self.df}\n        size = math.sqrt(sum(x * x for x in v.values())) or 1\n        return {w: x / size for w, x in v.items()}\n\ndef score(a, b):\n    return sum(x * b.get(w, 0) for w, x in a.items())\n\ndocs = [\"The refund takes ten days\", \"The card was charged twice\", \"Reset the password of the account\"]\nt = TfIdf().fit(docs)\nquestion = t.vector(\"refund for a card charged twice\")\nfor d in docs:\n    print(round(score(question, t.vector(d)), 2), d)\n# 0.24 The refund takes ten days\n# 0.72 The card was charged twice\n# 0.0 Reset the password of the account", note: "The numbers are the same as from scikit-learn 1.10. Each vector is a dict with only the words of its text. For 10,000 texts, turn it around: for each word, keep the list of texts that have it. Then a question touches only a few lists." },
      breaks: [
        "**\"BERT is an old GPT.\"** They do different jobs. BERT reads and gives numbers, GPT writes.",
        "**Expecting context from word2vec.** \"Bank\" has the same vector by the river and in the city.",
        "**Laughing at TF-IDF.** It's quick and cheap, and often a good first result that the big model has to beat."
      ],
      checks: [
        "Say in one sentence which kind of model you'd take for search, for sorting mails, and for writing a reply.",
        "Work out TF-IDF for two short sentences on paper."
      ],
      q: "What is the difference between BERT and GPT?",
      a: "Both are transformers, but they read in different ways.\n\nBERT is an encoder. It sees the whole sentence at once, left and right. It was trained by hiding some words and guessing them. The result is a good vector for each word, or for the whole text. So I use this kind of model to understand text: embeddings for search, a classifier for mails, a reranker. These models are small and fast.\n\nGPT is a decoder. It sees only the words so far, and it was trained to guess the next one. That's why it can write: it adds one token, then the next one. Today's chat models work this way.\n\nWhy not use the big model for everything? Because of cost and speed. If I have to sort a million mails into ten groups and I have labeled examples, a small encoder is much cheaper. If I have no labels, or the groups change often, I start with an LLM and a prompt.\n\nBefore both, there was word2vec. It gave each word one fixed vector. So \"bank\" had the same numbers next to a river and in a city. BERT and GPT look at the sentence around it.",
      short: "Both are transformers. BERT is an encoder: it sees the whole sentence, left and right, and was trained to guess hidden words. I use such models to understand text: embeddings, classifiers, rerankers. GPT is a decoder: it sees only the words so far and guesses the next one, so it can write. For sorting a million mails with labels, I'd take a small encoder. For chat and new tasks, an LLM.",
      points: [
        "**BERT reads.** It's an encoder that sees the whole sentence and gives vectors.",
        "**GPT writes.** It's a decoder that sees only the past and guesses the next token.",
        "**How they learn.** BERT guesses hidden words, GPT guesses the next one.",
        "**When to use which.** A small encoder for many simple decisions with labels, an LLM for writing and new tasks.",
        "**Before both.** word2vec gave each word one fixed vector, whatever the sentence."
      ],
      basis: "know",
      next: [
        { q: "Are LLMs encoders or decoders?", a: "Nearly all chat models are decoders. A mask hides the later tokens, so each position sees only what came before it. That fits the job, because the model writes one token after the other. Some older models, like T5, have both parts: an encoder reads the input, and a decoder writes the output." },
        { q: "How does a transformer know the order of the words?", a: "Attention alone doesn't. It sees a set of words. So the position is added. The first transformer added a fixed pattern to each input vector. Many models today use RoPE: they turn the query and key vectors by an angle that depends on the position. So the model feels how far apart two words are." },
        { q: "How does word2vec learn?", a: "It moves a small window over a lot of text. In one version, it guesses the middle word from its neighbors. In the other, it guesses the neighbors from the word. Words in similar places end up with similar vectors. It's fast, but each word has only one vector." },
        { q: "When is TF-IDF still a good choice?", a: "When exact words matter, like error codes or product names, and as a first result in an hour. TF-IDF with a simple classifier runs on a laptop, and I can see which words decided. If a big model is only a little better, the simple one may be the right one." }
      ],
      s: "bank2 n_grid n_gates n_byte_rag n_raiff k_hfbert p_bert p_w2v p_glove p_t5 k_mlm k_clm k_sktfidf attention rope"
    },

    {
      id: "b-nn", group: "basics", imp: "more",
      title: "How a neural network learns: loss, backpropagation, gradients",
      why: "10 reports of our second count name deep learning basics [[bank2]]. Capgemini asked for the math of backpropagation, for vanishing gradients, and for CNN against RNN [[n_capgrad]]. Accenture went from the layers to gradient descent [[n_accnn]], Chubb asked how training works [[n_chubb]].",
      what: "The network guesses. The loss says how wrong it was. Backpropagation works out how much each weight added to the error, and the optimizer moves each weight a little. Then the next batch comes, many thousand times.",
      terms: ["ml-loss", "ml-batch-size", "ml-epoch", "regularization", "transformer"],
      see: "design#t-mlsystem",
      table: { head: ["Problem", "What you see", "What helps"], rows: [
        ["Vanishing gradients", "The first layers hardly learn", "ReLU, shortcuts around layers, normalization"],
        ["Exploding gradients", "The loss jumps, or is no number any more", "Clip the gradients, use a smaller learning rate"],
        ["Overfitting", "Training gets better, new data gets worse", "More data, dropout, smaller weights, stop early"],
        ["It doesn't learn at all", "The loss stays flat", "Let it learn 20 examples by heart. If it can't, there is a bug [[k_cscheck]]"]
      ] },
      more: [
        { title: "Three kinds of networks", head: ["Network", "The idea", "Good for"], rows: [
          ["CNN", "A small filter slides over the picture, with the same weights at every place [[k_cscnn]]", "Pictures"],
          ["RNN, LSTM", "Reads one step after the other and carries a memory. The LSTM's memory cell helps against vanishing gradients [[k_gloss]]", "Sequences. For text, transformers took over"],
          ["Transformer", "Every token looks at the other tokens directly, with attention", "Text, and today also pictures and sound"]
        ] },
        "Backpropagation is the chain rule, used step by step from the loss back to the input [[k_csback]]. Why gradients vanish: on the way back, the slopes of all layers are multiplied. The slope of a sigmoid is at most 0.25. Ten of them make less than one in a million. A sigmoid that is close to 0 or 1 has almost no slope at all [[k_csact]].",
        "Shortcuts (residual connections) let a layer learn only the change to its input. With them, networks of up to 152 layers could be trained [[p_resnet]]. Clipping puts an upper limit on the gradient [[k_gloss]].",
        "Batch normalization uses the values of the whole mini-batch and allows higher learning rates [[p_bn]]. Layer normalization uses only the one example, so it works the same way in training and in use [[p_ln]]. Transformers use layer normalization [[attention]]. Dropout switches off random units during training [[p_dropout]]. Adam gives each weight its own step size, from averages of its past gradients [[p_adam]]."
      ],
      ex: { label: "A small network with backpropagation by hand (run in Python 3.14 with NumPy 2.5)", code: "import numpy as np\nrng = np.random.default_rng(1)\nX = np.array([(0, 0), (0, 1), (1, 0), (1, 1)], float)\ny = np.array([0, 1, 1, 0], float)[:, None]         # \"exactly one of the two\": no straight line can do this\n\nW1, b1 = rng.normal(size=(2, 8)), np.zeros(8)\nW2, b2 = rng.normal(size=(8, 1)), np.zeros(1)\n\ndef run():\n    h = np.tanh(X @ W1 + b1)                       # hidden layer\n    p = 1 / (1 + np.exp(-(h @ W2 + b2)))           # output between 0 and 1\n    loss = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\n    return h, p, loss\n\ndef gradients(h, p):                               # backpropagation: from the output back to the input\n    dz2 = (p - y) / len(X)                         # error at the output\n    dz1 = (dz2 @ W2.T) * (1 - h ** 2)              # chain rule through W2 and tanh\n    return X.T @ dz1, dz1.sum(0), h.T @ dz2, dz2.sum(0)\n\nh, p, loss = run()\ng = gradients(h, p)\ne = 1e-6                                           # check one number: move a weight a bit and look at the loss\nW1[0, 0] += e; up = run()[2]; W1[0, 0] -= 2 * e; down = run()[2]; W1[0, 0] += e\nprint(abs((up - down) / (2 * e) - g[0][0, 0]) < 1e-8)       # True\n\nfor step in range(2000):\n    h, p, loss = run()\n    if step == 0: print(\"loss at first\", round(float(loss), 2))\n    for weight, grad in zip((W1, b1, W2, b2), gradients(h, p)):\n        weight -= 0.5 * grad                       # a small step downhill\nprint(\"loss at the end\", round(float(run()[2]), 3), \"| answers\", run()[1].round().ravel())\n# loss at first 0.72, loss at the end 0.001 | answers [0. 1. 1. 0.]", note: "The task: say 1 if exactly one of the two inputs is 1. One straight line can't do that, a hidden layer can. The check in the middle is worth remembering: move one weight a tiny bit, look at the loss, and compare with the computed gradient." },
      breaks: [
        "**Reciting the formula without the idea.** Say first what it's for: how much did each weight add to the error?",
        "**A higher learning rate against vanishing gradients.** The last layers would jump, and the first ones still get nothing. Change the activation, or add shortcuts and normalization.",
        "**Changing five things at once.** Then you don't know what helped. One change, one run."
      ],
      checks: [
        "Draw two inputs, two hidden units and one output, and walk one error back by hand.",
        "Say in one sentence what each of these does: loss, gradient, optimizer, learning rate.",
        "Explain why a network without activation functions is only one straight line."
      ],
      q: "How does a neural network learn? Explain backpropagation.",
      a: "I'd explain it in four steps.\n\nForward: the input goes through the layers. Each layer multiplies by its weights and then applies a simple bend, the activation function. At the end, there's a guess.\n\nLoss: one number that says how wrong the guess was. For classes, that's usually cross-entropy.\n\nBackward: now I want to know how much each weight added to the error. Backpropagation starts at the loss and goes back, layer by layer. It uses the chain rule: the effect of an early weight is the product of the small effects on the way. Each layer reuses what the layer after it has already worked out. So one pass back gives the gradient for every weight.\n\nUpdate: the optimizer moves each weight a small step against its gradient. Then the next batch comes.\n\nOne problem follows from that product. If many factors are below one, almost nothing is left at the first layers, and they stop learning. That's the vanishing gradient. ReLU, shortcuts and normalization help. If the factors are large, it explodes, and I clip it.\n\nIn practice, PyTorch does the backward pass for me. But the idea helps when a loss is flat or is no number any more.",
      short: "Four steps. Forward: the input goes through the layers and gives a guess. Loss: one number for how wrong it is. Backward: backpropagation goes from the loss to the first layer, and the chain rule gives each weight its share of the error. Update: the optimizer moves each weight a small step against its gradient. Many small factors make the gradient vanish. ReLU, shortcuts and normalization help.",
      points: [
        "**Forward.** Each layer multiplies by its weights and applies a bend. At the end, there's a guess.",
        "**Loss.** One number that says how wrong the guess was.",
        "**Backward.** The chain rule gives every weight its share of the error, in one pass.",
        "**Update.** The optimizer moves each weight a small step against its gradient.",
        "**The weak point.** Many small factors make the gradient vanish, and large ones make it explode."
      ],
      basis: "know",
      next: [
        { q: "What do you do about vanishing or exploding gradients?", a: "First I look at the size of the gradients per layer, so I know which one it is. If they vanish: ReLU or a similar activation, shortcuts around layers, normalization, and good start values. If they explode: I clip them and lower the learning rate. Exploding is easy to see, because the loss jumps or is no number any more." },
        { q: "What is the difference between a CNN and an RNN?", a: "A CNN slides small filters over the input, with the same weights everywhere. That fits pictures, because an edge is an edge in any corner. An RNN reads a sequence step by step and carries a memory. It's slow, because step ten has to wait for step nine. For text, transformers have replaced it." },
        { q: "RNN or LSTM?", a: "A plain RNN forgets quickly, because its gradients vanish over many steps. An LSTM has a separate memory cell and gates that decide what to keep, what to forget and what to show. So it can use words from further back. It has more weights and still reads one step at a time." },
        { q: "Why do we need an activation function?", a: "Without it, ten layers are the same as one: a multiplication by one matrix. The network could only draw straight lines. The bend between the layers lets it learn curves and combinations. ReLU is the simple standard: below zero it gives zero, above zero it passes the value on." },
        { q: "Cross-entropy or KL divergence?", a: "Both compare two distributions: what's true and what the model says. Cross-entropy is KL divergence plus the entropy of the truth. That second part doesn't depend on the model. So in training, making one small makes the other small too, and we use cross-entropy because it's simpler to compute." }
      ],
      s: "bank2 n_capgrad n_accnn n_chubb k_csback k_csact k_cscheck k_cscnn k_gloss p_resnet p_adam p_bn p_ln p_dropout attention"
    },

    {
      id: "b-fit", group: "basics", imp: "more",
      title: "Bias, variance and overfitting",
      why: "11 reports ask for overfitting or the bias-variance trade-off [[bank2]], for example Infosys [[n_infosys_mcp]], T-Systems [[n_tsystems]], Yahoo [[n_yahoo]] and Capital One [[n_capone]].",
      what: "A model that is too simple is wrong everywhere: high bias. A model that is too flexible learns the noise of its training data: high variance. You look for the point between them, with data that the model hasn't seen.",
      terms: ["overfitting", "regularization", "gradient-boosting", "eval-set"],
      see: "design#t-mlsystem",
      table: { head: ["", "Training data", "New data", "What helps"], rows: [
        ["Too simple (underfitting, high bias)", "Bad", "Bad", "A stronger model, better inputs, less regularization"],
        ["Right", "Good", "Almost as good", "Leave it alone"],
        ["Too flexible (overfitting, high variance)", "Very good", "Much worse", "More data, a simpler model, regularization, stop early"]
      ] },
      more: [
        "More data helps when the variance is high. If the model is too simple, more data doesn't help [[k_skcurve]].",
        "Regularization makes large weights expensive. L2 (ridge) shrinks all of them. L1 (lasso) makes some of them exactly zero, so it also chooses inputs [[k_sklinear]]. Dropout does a similar job in neural networks [[p_dropout]].",
        "You meet the same thing in LLM work. A model that is tuned on 100 examples can learn them by heart. And a prompt that you changed 30 times for the same 50 test cases fits these 50 cases, not your users. So keep some cases that you look at only once."
      ],
      ex: { label: "Four models on the same curve: too simple, right, too flexible, and held back (run in Python 3.14 with NumPy 2.5)", code: "import numpy as np\nrng = np.random.default_rng(3)\n\ndef data(n):                                       # the truth is a smooth curve, plus noise\n    x = rng.uniform(-1, 1, n)\n    return x, np.sin(3 * x) + rng.normal(0, 0.3, n)\n\ndef fit(x, y, degree, punish):                     # punish > 0 is L2 (ridge): large weights cost extra\n    X = np.vander(x, degree + 1)\n    keep = np.eye(degree + 1); keep[-1, -1] = 0    # the constant is not punished\n    return np.linalg.solve(X.T @ X + punish * keep, X.T @ y)\n\ndef error(w, x, y):\n    return np.mean((np.polyval(w, x) - y) ** 2)\n\nnew = data(2000)\nfor degree, punish in ((1, 0), (3, 0), (9, 0), (9, 0.1)):\n    seen, unseen = [], []\n    for _ in range(200):                           # 200 different training sets of 20 points\n        x, y = data(20)\n        w = fit(x, y, degree, punish)\n        seen.append(error(w, x, y)); unseen.append(error(w, *new))\n    print(f\"degree {degree}, L2 {punish}: training {np.median(seen):.2f}, new data {np.median(unseen):.2f}\")\n# degree 1, L2 0: training 0.22, new data 0.28       too simple\n# degree 3, L2 0: training 0.07, new data 0.12       good\n# degree 9, L2 0: training 0.04, new data 0.73       learned the noise\n# degree 9, L2 0.1: training 0.08, new data 0.15     the same model, held back", note: "The middle value of 200 runs with 20 points each. The model of degree 9 has the best training error and the worst error on new data. With L2, the same model is almost as good as the right one." },
      breaks: [
        "**Looking only at the training score.** It shows how well the model remembers, not how well it works.",
        "**Choosing on the test set.** After twenty tries, you have fitted the test set too. Choose on a validation set, and use the test set once.",
        "**\"More data fixes it.\"** Not when the model is too simple."
      ],
      checks: [
        "Draw the two curves: training error and validation error against the size of the model. Mark both problems.",
        "Say for your own project which data the model never saw, and how you made sure of that."
      ],
      q: "What is the bias-variance trade-off, and what do you do about overfitting?",
      a: "Think of two ways to be wrong.\n\nA model can be too simple. If I draw a straight line through data that has a curve, it's wrong on the training data and on new data. That's high bias, or underfitting.\n\nOr it can be too flexible. It goes through every point, noise included. On the training data it looks perfect, and on new data it fails. If I took another sample, I'd get a very different model. That's high variance, or overfitting.\n\nMaking a model more flexible lowers the bias and raises the variance. So there's a best point in the middle, and I find it with a validation set.\n\nFor overfitting, I'd do this, in order. First I check that no answers leaked into the training data. Then more data, if I can get it. Then a simpler model, or fewer inputs. Then regularization, which makes large weights expensive. For boosting and neural networks, I also stop when the validation error goes up again.\n\nIf both scores are bad, that's the other problem. Then more data won't help, and I need a stronger model or better inputs.",
      short: "Two ways to be wrong. A model that is too simple is bad on training data and on new data: high bias. One that is too flexible learns the noise: great in training, bad on new data. That's high variance, or overfitting. A validation set shows which one I have. Against overfitting: more data, a simpler model, regularization, and stopping early. Against bias: a stronger model or better inputs.",
      points: [
        "**High bias.** Too simple: bad on training data and on new data.",
        "**High variance.** Too flexible: great in training, much worse on new data.",
        "**How to tell.** Compare the training score with the score on a validation set.",
        "**Against overfitting.** More data, a simpler model, regularization, and stopping early.",
        "**Against underfitting.** A stronger model or better inputs. More data won't help."
      ],
      basis: "know",
      next: [
        { q: "L1 or L2?", a: "Both make large weights expensive. L2 makes all weights a bit smaller and keeps all inputs. L1 pushes some weights to exactly zero, so it drops inputs. I take L2 as the normal choice, and L1 when I have many inputs and think that only a few of them matter." },
        { q: "The training score is 99% and the validation score is 80%. What do you do?", a: "That's a big gap, so I think of overfitting, but I check the data first. Is there an input that gives away the answer? Do the two sets come from the same time and the same customers? If the data is fine, I make the model simpler or add regularization, one change at a time." },
        { q: "What is cross-validation for?", a: "With little data, one split can be lucky. So I cut the data into five parts, train five times, and test on another part each time. I get five scores: the average, and how much they jump. For data with dates, I don't mix. I always train on the past and test on the future." },
        { q: "Does this matter when you only call an LLM?", a: "Yes, with the prompt. If I change it again and again until 50 test cases pass, I've fitted it to these cases. So I keep a second set that I don't look at while I work, and I add new cases from real use every month." }
      ],
      s: "bank2 n_infosys_mcp n_tsystems n_yahoo n_capone k_skcurve k_sklinear p_dropout"
    },

    {
      id: "b-measure", group: "basics", imp: "more",
      title: "Precision, recall, F1 and AUC, and rare classes",
      why: "10 reports ask for these numbers [[bank2]]. J.P. Morgan wanted the difference between accuracy, precision and recall [[n_jpm]], EXL what AUC is and why not accuracy [[n_exl]], Accenture how you handle rare classes [[n_accclass]]. Millennium asked if high recall was the right goal for the business [[n_mill_proj]].",
      what: "Precision: of all alarms, how many were real? Recall: of all real cases, how many did we find? F1 is one number for both. AUC says how well the model sorts the cases, before you choose where to cut.",
      terms: ["ml-precision", "ml-recall", "f1-score", "roc-auc", "pr-auc"],
      see: "design#t-mlsystem",
      table: { head: ["Number", "The question", "In the example", "Watch out"], rows: [
        ["Accuracy", "How many answers were right?", "94 of 100", "A model that never says fraud gets 95 [[k_gmetrics]]"],
        ["Precision", "How many alarms were real?", "3 of 7, so 43%", "Says nothing about the cases you missed"],
        ["Recall", "How many real cases did we find?", "3 of 5, so 60%", "Easy to get to 100%: call everything fraud"],
        ["F1", "Both in one number", "0.50", "Treats both mistakes as equally bad"],
        ["AUC", "Does a real case get a higher score than a normal one?", "0.98", "Can look great when the class is rare [[k_gauc]]"]
      ] },
      more: [
        "The example: 100 payments, 5 of them fraud. The model gives 7 alarms, and 3 of them are real. So 2 frauds are missed and 4 alarms are false.",
        "Where an AI engineer needs this: a router, a filter for bad input, a judge that says pass or fail. Each one is a yes-or-no model, so each one has a precision and a recall.",
        { title: "A rare class, in this order", items: [
          "Take the right numbers: precision and recall, or the precision-recall curve [[k_skpr]]. Not accuracy.",
          "Move the cut. A lower cut finds more and gives more false alarms.",
          "In training, take fewer of the common cases and give them more weight. Or give the rare class more weight, which is simpler [[k_gimb]].",
          "Get more real cases. That often helps the most."
        ] },
        "In RAG, precision and recall are about passages: see the topic \"RAG metrics: what each number tells you\"."
      ],
      ex: { label: "All the numbers by hand, for two cuts (tested with python3 -I)", code: "def report(truth, scores, cut):\n    guess = [s >= cut for s in scores]\n    tp = sum(t and g for t, g in zip(truth, guess))             # real, and found\n    fp = sum(not t and g for t, g in zip(truth, guess))         # false alarm\n    fn = sum(t and not g for t, g in zip(truth, guess))         # real, but missed\n    tn = len(truth) - tp - fp - fn\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    f1 = 2 * precision * recall / (precision + recall) if tp else 0.0\n    return dict(tp=tp, fp=fp, fn=fn, tn=tn, accuracy=(tp + tn) / len(truth),\n                precision=round(precision, 2), recall=round(recall, 2), f1=round(f1, 2))\n\ndef auc(truth, scores):                            # chance that a real case scores higher than a normal one\n    yes = [s for t, s in zip(truth, scores) if t]\n    no = [s for t, s in zip(truth, scores) if not t]\n    return sum((a > b) + 0.5 * (a == b) for a in yes for b in no) / (len(yes) * len(no))\n\n# 100 payments, 5 are fraud. Scores of the model: 3 frauds high, 2 low, and 4 normal ones high too.\ntruth = [1] * 5 + [0] * 95\nscores = [0.9, 0.8, 0.7, 0.4, 0.2] + [0.75, 0.65, 0.6, 0.55] + [0.1] * 91\nprint(report(truth, scores, 0.5))\nprint(report(truth, scores, 0.15))                 # a lower cut finds all of them\nprint(report(truth, scores, 2)[\"accuracy\"], \"accuracy for a model that never says fraud\")\nprint(round(auc(truth, scores), 3), \"AUC\")\n# cut 0.5:  tp 3, fp 4, fn 2, tn 91, accuracy 0.94, precision 0.43, recall 0.6, f1 0.5\n# cut 0.15: tp 5, fp 4, fn 0, tn 91, accuracy 0.96, precision 0.56, recall 1.0, f1 0.71\n# 0.95 accuracy for a model that never says fraud, 0.981 AUC", note: "At a cut of 0.5, the model has a lower accuracy than a model that never says fraud: 94% against 95%. It's still the useful one, because it finds 3 of 5 frauds. At a cut of 0.15, it finds all 5, with the same 4 false alarms. Precision, recall, F1 and AUC are the same as from scikit-learn 1.10." },
      breaks: [
        "**\"The model is 99% accurate.\"** With 1% fraud, a model that never says fraud has 99% too.",
        "**High recall as a goal in itself.** Ask what a false alarm costs. If a person needs ten minutes for each one, precision counts as well.",
        "**A balanced test set.** Change the balance only in the training data. The test set must look like real life."
      ],
      checks: [
        "Make up a table with four numbers (found, missed, false alarm, rightly left alone) and work out all three in your head.",
        "Explain precision and recall to somebody who isn't technical, with a spam filter.",
        "Say for one product which mistake is worse, and what it costs."
      ],
      q: "What is the difference between accuracy, precision and recall?",
      a: "Take 100 payments, and 5 of them are fraud. My model gives 7 alarms, and 3 of those are real.\n\nAccuracy asks how many answers were right. Here it's 94 out of 100. That sounds good. But a model that never says fraud would get 95. So for a rare class, accuracy tells me almost nothing.\n\nPrecision asks: of my alarms, how many were real? 3 of 7, so 43%. Recall asks: of the real frauds, how many did I find? 3 of 5, so 60%.\n\nThe two pull against each other. If I lower the cut, I find more fraud, and I also get more false alarms. Where I cut is a business decision. If a missed fraud costs 500 dollars and checking an alarm costs 5, I want high recall. If an alarm blocks a good customer's card, precision matters more.\n\nF1 puts both into one number. That's handy to compare models, but it treats both mistakes as equally bad.\n\nSo I'd report precision and recall at the cut we use, next to the number of alarms per day. That's something the team can plan with.",
      short: "Take 100 payments with 5 frauds. The model gives 7 alarms, and 3 are real. Accuracy is 94%, but a model that never says fraud gets 95%. Precision: 3 of 7 alarms were real, so 43%. Recall: 3 of 5 frauds were found, so 60%. A lower cut raises recall and usually costs precision. Which one matters more depends on what a missed case and a false alarm cost.",
      points: [
        "**Accuracy.** How many answers were right. It misleads when one class is rare.",
        "**Precision.** Of all alarms, how many were real.",
        "**Recall.** Of all real cases, how many were found.",
        "**The cut.** A lower cut finds more and usually gives more false alarms.",
        "**The price of a mistake.** What a missed case and a false alarm cost decides where to cut."
      ],
      basis: "know",
      next: [
        { q: "What is AUC, and why not just use accuracy?", a: "AUC is the chance that a real case gets a higher score than a normal one. 0.5 is a coin flip, and 1.0 is perfect. It doesn't depend on the cut, so I use it to compare models. Accuracy needs a cut and misleads when a class is rare. For very rare classes, I look at the precision-recall curve too." },
        { q: "How do you handle a class that is very rare?", a: "First the right numbers, so not accuracy. Then I move the cut, because that's free. Then I change the training: fewer common cases, or more weight on the rare ones. The test set keeps the real balance. And I try to get more real examples, since that usually helps most." },
        { q: "Your recall is 98%. Is that good?", a: "It depends on the precision. I can get 100% recall if I call everything fraud. So I ask how many alarms we get and who looks at them. 98% with ten false alarms a day may be great. With ten thousand, nobody reads them. I'd also check if the answer leaked into the inputs." },
        { q: "When do you use F1?", a: "When I need one number to compare models, and both mistakes are about equally bad. It's only high if precision and recall are both high. If one mistake costs more, I'd rather fix the recall we need, and then compare the precision." }
      ],
      s: "bank2 n_jpm n_exl n_accclass n_mill_proj k_gmetrics k_gauc k_gimb k_skpr"
    },

    {
      id: "b-scratch", group: "basics", imp: "less",
      title: "K-means and logistic regression in NumPy",
      why: "Mistral AI asked for a fast prediction step of k-means [[n_mistral]], Apple had a Python task with logistic regression [[n_applelog]], and LTIMindtree asked why it's called regression [[n_ltim]]. 7 reports ask for one of the two [[bank2]].",
      what: "K-means: give each point to its nearest center, move each center to the middle of its points, repeat. Logistic regression: a weighted sum, squeezed into a chance between 0 and 1, and improved in many small steps.",
      terms: ["ml-loss", "ml-inference"],
      see: "design#t-mlsystem",
      table: { head: ["Step", "K-means", "Logistic regression"], rows: [
        ["Guess", "The nearest center", "A weighted sum, then the sigmoid"],
        ["Error", "The sum of the squared distances (inertia)", "Log loss"],
        ["Improve", "Each center moves to the mean of its points", "A step against the gradient: X.T @ (p - y) / n"],
        ["Stop", "The centers stay where they are", "The loss hardly falls any more"],
        ["Weak point", "You choose k. It likes round groups of similar size", "Only a straight border between yes and no"]
      ] },
      more: [
        "The fast prediction step has no loop over the points. The squared distance is x² - 2xc + c², so one matrix product gives all distances at once. For millions of points, do it in blocks, because the table of distances has points x centers numbers.",
        "K-means can stop at a poor result, because it depends on the start. So run it from several starts and keep the one with the smallest inertia, or use k-means++, which starts with centers that are far apart. Inertia always gets smaller with a larger k, so it can't choose k alone. The silhouette score helps [[k_skmeans]].",
        "Bring the columns to the same scale first. Otherwise a column in dollars outweighs a column in years.",
        "The logistic regression in scikit-learn uses regularization by default, so its weights are smaller than the ones from this code [[k_sklinear]]."
      ],
      ex: { label: "Both from scratch (run in Python 3.14 with NumPy 2.5)", code: "import numpy as np\n\ndef nearest(X, centers):                           # distances from all points to all centers, without a loop\n    d = (X ** 2).sum(1)[:, None] - 2 * X @ centers.T + (centers ** 2).sum(1)\n    return d.argmin(1)\n\ndef kmeans(X, k, rounds=100, seed=0):\n    rng = np.random.default_rng(seed)\n    centers = X[rng.choice(len(X), k, replace=False)].copy()    # start at k different points\n    for _ in range(rounds):\n        group = nearest(X, centers)\n        new = np.array([X[group == j].mean(0) if (group == j).any() else X[rng.integers(len(X))]\n                        for j in range(k)])        # an empty group gets a new random start\n        if np.allclose(new, centers):\n            break\n        centers = new\n    return centers, nearest(X, centers)\n\ndef logistic(X, y, rate=0.5, steps=2000):\n    w, b = np.zeros(X.shape[1]), 0.0\n    for _ in range(steps):\n        p = 1 / (1 + np.exp(-(X @ w + b)))         # straight line, squeezed between 0 and 1\n        w -= rate * X.T @ (p - y) / len(y)         # the gradient of the log loss is this simple\n        b -= rate * (p - y).mean()\n    return w, b\n\nrng = np.random.default_rng(0)\nX = np.vstack([rng.normal(m, 0.5, (50, 2)) for m in ([0, 0], [4, 0], [2, 3])])\ncenters, group = kmeans(X, 3)\nprint(\"points per group:\", np.bincount(group).tolist())      # points per group: [50, 50, 50]\nfor center in centers[centers[:, 0].argsort()]:\n    print(center.round(1).tolist())                # [-0.0, 0.1]   [1.8, 3.0]   [3.9, 0.0]\n\ntwo, y = X[:100], np.repeat([0, 1], 50)            # the first two groups as \"no\" and \"yes\"\nw, b = logistic(two, y)\nprint(\"share right:\", ((two @ w + b > 0) == y).mean())       # share right: 1.0", note: "Three groups of 50 points around (0, 0), (4, 0) and (2, 3). K-means finds the three centers. Logistic regression separates the first two groups. An empty group gets a random point as its new start, because no points have no mean." },
      breaks: [
        "**Two loops over points and centers.** It works, but it's slow. If you start with it, show the matrix form right after.",
        "**Forgetting the empty group.** A center without points has no mean, and the missing value spreads to everything.",
        "**One start only.** Run it several times and keep the best."
      ],
      checks: [
        "Write k-means without looking, in 15 minutes.",
        "Test it with two groups that are far apart. If that fails, look at the shapes of the arrays.",
        "Print the loss of the logistic regression every 100 steps. It must fall."
      ],
      q: "Write k-means from scratch. How do you make the prediction step fast?",
      a: "I'd say the plan first. K-means has two steps that repeat. Give each point to its nearest center. Then move each center to the mean of its points. Stop when the centers don't move any more.\n\nFor the start, I pick k different points from the data. That's simple, and I'd mention that k-means++ chooses better ones.\n\nThe prediction step is only the first half: find the nearest center for each point. With two loops, it's slow in Python. So I use the formula x squared, minus two x c, plus c squared. The middle part is one matrix product for all points and all centers. The result is a table with one row per point and one column per center, and I take the smallest number in each row.\n\nTwo cases need care. A center can end up without points. Then I give it a new start. And for many millions of points, that table gets too large, so I work in blocks.\n\nThen I test it with three groups that are far apart. It must find the three centers. Last, I'd say that the result depends on the start, so I run it a few times and keep the best.",
      short: "Two steps that repeat: give each point to its nearest center, then move each center to the mean of its points, until nothing moves. Prediction is only the first step. To make it fast, I write the squared distance as x² minus 2xc plus c², so one matrix product covers all points and centers. For millions of points, I work in blocks. An empty group gets a new start, and I run it several times.",
      points: [
        "**Two steps.** Nearest center for each point, then the mean of each group. Repeat.",
        "**No loops.** One matrix product gives all distances, then take the smallest per row.",
        "**Blocks.** For millions of points, the table of distances is too large at once.",
        "**The empty group.** Give it a new start, or its mean is missing.",
        "**Several starts.** The result depends on the start, so keep the best of a few runs."
      ],
      basis: "know",
      next: [
        { q: "How do you choose k?", a: "Often the use decides: if the team can write five different mails, I need about five groups. Otherwise I try several values and compare the silhouette score. It says how close points are to their own group compared with the next one. Then I read examples from each group, because a good score doesn't mean that the groups make sense." },
        { q: "Why is it called logistic regression when it's used for classes?", a: "Because it predicts a number. It works out the log of the odds as a weighted sum of the inputs. The sigmoid turns that into a chance between 0 and 1. It becomes a yes or no only when I choose a cut, for example 0.5. So the classification comes at the very end." },
        { q: "What are the limits of k-means?", a: "I must choose k. It likes round groups of similar size, so long or nested shapes come out wrong. A few extreme points can pull a center away. And the scale of the columns matters. For odd shapes, I'd try a method that looks for dense areas, like DBSCAN." }
      ],
      s: "bank2 n_mistral n_applelog n_ltim k_skmeans k_sklinear"
    },

    {
      id: "b-pca", group: "basics", imp: "less",
      title: "PCA: fewer columns, most of the variation",
      why: "2 reports of our second count ask it [[bank2]]: Capgemini had it as a topic, and Freshdesk asked for an explanation in plain words.",
      what: "PCA (principal component analysis) turns many columns into a few new ones. The first new column points in the direction in which the data varies most, the second in the next direction at a right angle to it, and so on. You keep the first few and drop the rest.",
      terms: ["overfitting"],
      see: "design#t-mlsystem",
      table: { head: ["Question", "Answer"], rows: [
        ["When does it help?", "Many columns say almost the same thing, or you want to draw the data in two dimensions"],
        ["What do you lose?", "The new columns are mixtures, so nobody can read them as \"rooms\" or \"age\""],
        ["How many do you keep?", "Enough for a share of the variation, for example 95%, and then check the final model"],
        ["What do you do first?", "Give every column the same scale. Otherwise the one with the largest numbers wins"]
      ] },
      more: [
        "scikit-learn's PCA centers each column, but it doesn't scale it [[k_skpca]]. Scaling is your job.",
        "The new columns stand at right angles to each other, and each one explains as much of the remaining variation as possible [[k_skdecomp]].",
        "With `n_components=0.95`, scikit-learn picks the number of columns that explains more than 95% of the variation [[k_skpca]].",
        "PCA doesn't look at the answer that you want to predict. A direction with little variation can still be the one that matters."
      ],
      ex: { label: "PCA in NumPy, without and with scaling (run in Python 3.14 with NumPy 2.5)", code: "import numpy as np\nrng = np.random.default_rng(0)\nsize = rng.normal(100, 25, 300)                    # 300 made-up flats: square meters, rooms, age\nflats = np.column_stack([size, size / 25 + rng.normal(0, 0.3, 300), rng.normal(20, 8, 300)])\n\ndef pca(X, k):\n    Z = X - X.mean(0)                              # center every column\n    _, s, directions = np.linalg.svd(Z, full_matrices=False)\n    share = s ** 2 / (s ** 2).sum()                # how much of the variation each direction holds\n    return Z @ directions[:k].T, share\n\nprint(pca(flats, 2)[1].round(2))                   # not scaled: square meters win, the largest numbers\npoints, share = pca(flats / flats.std(0), 2)       # scaled: every column counts the same\nprint(share.round(2), points.shape)", note: "It prints [0.92 0.08 0.] without scaling, because square meters have the largest numbers. With scaling, it prints [0.66 0.33 0.01]: size and rooms say almost the same thing, so two new columns hold 99% of what three columns said. scikit-learn gives the same numbers." },
      breaks: [
        "**Not scaling.** Then PCA mostly finds the column with the largest unit, and that says nothing about the data.",
        "**Fitting it on all data.** Learn the directions from the training data only, and use them for the test data.",
        "**Using it because there are many columns.** If a model with regularization works on the original columns, it's easier to explain."
      ],
      checks: [
        "Explain it with one picture: a long, flat cloud of points, and the line through its longest side.",
        "Say what the two printed lines of the example mean, and why they differ."
      ],
      q: "What is PCA, and when do you use it?",
      a: "PCA stands for principal component analysis. It makes fewer columns out of many and keeps as much of the variation as it can.\n\nImagine a cloud of points that is long and flat. PCA finds the direction of its longest side. That's the first new column. The second one stands at a right angle to it and takes the next longest side, and so on. Then I keep the first few and drop the rest.\n\nFor example, the size of a flat and its number of rooms say almost the same thing. PCA puts them into one column.\n\nI use it when many columns move together, when I want to draw data with many columns in two dimensions, or when a model is slow because there are too many inputs.\n\nTwo things matter. I scale the columns first, or the one with the largest numbers wins. And I learn the directions from the training data only.\n\nThe price is that nobody can read the new columns. If I have to explain a decision to a customer, I'd rather choose a few of the original columns.",
      short: "PCA makes a few new columns out of many and keeps most of the variation. The first one points in the direction in which the data varies most, the next one stands at a right angle to it, and so on. It helps when columns say almost the same thing, or to draw the data in two dimensions. I scale the columns first, and I learn the directions from the training data only. The price: the new columns are mixtures, so they are hard to explain.",
      points: [
        "**What.** A few new columns that hold most of the variation of many.",
        "**Picture.** A long, flat cloud of points, and the line through its longest side.",
        "**When.** Columns that move together, a drawing in two dimensions, or too many inputs.",
        "**First.** Scale the columns, and fit on the training data only.",
        "**Price.** The new columns are mixtures that nobody can read."
      ],
      basis: "know",
      next: [
        { q: "How many new columns do you keep?", a: "I look at the share of the variation that each one explains. Often a few hold 90 or 95%. But the real test is the job behind it: I try a few numbers and see when the final model stops getting better on data that it hasn't seen." },
        { q: "PCA, or just picking some columns?", a: "If people have to understand the result, I pick columns. L1 regularization can do that for me, because it sets some weights to zero. If only the result counts, and the columns overlap a lot, PCA is fine." },
        { q: "When does PCA not help?", a: "When the pattern is not a straight direction, for example points on a ring. When the columns have little to do with each other, because then there's nothing to put together. And when the direction with little variation is the one that decides the answer." }
      ],
      s: "bank2 k_skpca k_skdecomp"
    },
    {
      id: "ps-news", group: "product", imp: "more",
      title: "How do you keep up with AI, and what changed in 2026",
      why: "Barclays [[n_barclays2]], SAP [[n_sap]] and AVEVA [[n_aveva]] asked it almost word for word, and 15 reports of our second count ask how you stay up to date or what you think of new tools [[bank2]]. Interviewers want a habit and one example, not a list of newsletters.",
      what: "Name your two or three sources, how you test a new thing, and one example with a result. Then be ready for \"and what changed lately?\". Many facts in older study material are out of date.",
      terms: ["eval-set", "foundation-model", "mcp"],
      see: "design#t-llmwork",
      table: { head: ["Older material says", "In December 2026", "Since"], rows: [
        ["Set the temperature to 0 for stable answers", "Current Claude models take no temperature any more. You set how much effort they spend [[c_sampling]]", "2026"],
        ["Write \"think step by step\"", "Reasoning models do that by themselves. OpenAI says it can even hurt [[k_oreason]]", "The first reasoning models"],
        ["Use OpenAI's Assistants API", "It was shut down. The Responses API took its place [[k_odeprec]]", "August 26, 2026"],
        ["Fine-tune a GPT model through the API", "OpenAI closed this for self-service customers [[o_optim]]", "December 15, 2026"],
        ["An MCP client first opens a session", "No first greeting and no session: each request stands alone [[mcp_2026]]", "July 28, 2026"],
        ["Build agents with `create_react_agent`", "LangChain's `create_agent`, which runs on LangGraph [[lc_agents lg_overview]]", "October 2025"],
        ["Models read 8,000 or 128,000 tokens", "Current Claude models read 1 million [[c_ctx]]", "2026"]
      ] },
      more: [
        "Three sources are enough: the release notes of the provider you use [[k_crelease]], the change log of your main library, and one or two people who test things and show their numbers.",
        "Read the release notes on the morning of the interview. New models come out often: Claude Opus 5.6 and Sonnet 5.6 were released on December 21, 2026 [[k_crelease]].",
        "The question behind the question: do you run after every new thing, or do you decide with a test? Name one new thing that you did not adopt, and why."
      ],
      breaks: [
        "**A list of ten newsletters.** It shows that you read, not that you learn. Give one thing that you tried.",
        "**An old fact, said with confidence.** Say the month with it: \"When I checked in December, it was ...\"",
        "**\"We must use the new model.\"** Say how you'd find out if it's better for this task."
      ],
      checks: [
        "Write down your real sources, and open them once this week.",
        "Prepare one example of a new thing that you tried: why, how you tested it, and what you decided.",
        "Learn the table above. Say each row in one sentence."
      ],
      q: "How do you keep up with AI, when it changes every week?",
      a: "I don't try to read everything. I have three habits.\n\nFirst, I read the release notes of the tools I use. That's about 15 minutes a week. They tell me what is new, and also what will be switched off, which matters more for a product.\n\nSecond, I follow a few people who test things and show their numbers. [Name one or two that you really read.]\n\nThird, I try things on my own test set. When a new model comes out, I run the same cases on the old one and the new one. I compare quality, speed and cost, and I read the cases that got worse. Then I decide.\n\nHere's an example. [Take one real thing that you tried: what it was, how you tested it, and what you decided. \"I kept the old one\" is a good ending too.]\n\nAt work, I'd share that in a short note: what changed, what it means for us, and what I'd do. Most weeks, the answer is \"nothing\". That's useful too, because then the team can go on with its work.",
      short: "I have three habits. I read the release notes of the tools I use, about 15 minutes a week, also to see what will be switched off. I follow a few people who show their numbers. And I try new things on my own test set: same cases, old and new model, then I compare quality, speed and cost. For example, [one thing that you tried, and what you decided].",
      points: [
        "**Release notes.** 15 minutes a week, for what's new and for what will be switched off.",
        "**Few sources.** One or two people who test things and show their numbers.",
        "**Your own test set.** Same cases on the old and the new model, then decide.",
        "**One example.** What you tried, how you tested it, and what you decided.",
        "**For the team.** A short note: what changed, what it means for us, what to do."
      ],
      basis: "frame",
      next: [
        { q: "What was the last thing that changed your mind?", a: "[Take a real one.] A form that works: \"I used to think that ... Then I tested ... and saw ... So now I ...\" Small things are fine, for example that a shorter prompt did better, or that a small model was good enough. The honest test counts more than the size of the news." },
        { q: "A new model came out this week. Should we switch?", a: "Not this week. I'd run our test set on both and read the cases that got worse. I'd check price, speed, where the data goes, and which settings changed. If it's better, it gets a small share of the traffic first. If it's only a little better, I'd wait until we have to touch that code anyway." },
        { q: "How do you know that a trend is real?", a: "I ask what problem it solves, and whether we have that problem. Then I look for someone who runs it in a real product and says what went wrong. If I only find demos, I wait. And one small test on our own data tells me more than ten articles." }
      ],
      s: "bank2 n_barclays2 n_sap n_aveva c_sampling k_oreason k_odeprec o_optim mcp_2026 lg_overview c_ctx k_crelease"
    },

    {
      id: "c-clean", group: "basics", imp: "more",
      title: "Clean a messy table with pandas",
      why: "Anthropic had a round with messy sales data: missing values, mixed formats and double rows [[n_anthclean]]. Accenture asked to read a CSV file and fill the gaps with the median [[n_accclean]]. 9 reports of our second count have pandas or a CSV file [[bank2]].",
      what: "Read everything as text, clean the text, then turn it into numbers and dates. Look for doubles, decide what a gap means, and count what you changed. The interviewer listens for the decisions, not for the commands.",
      terms: ["pandas-na-values", "pandas-drop-duplicates", "pandas-datetime-unit"],
      see: "design#t-mlsystem",
      table: { head: ["Problem", "In pandas", "What to say"], rows: [
        ["Numbers as text: \"1,200\"", "`pd.to_numeric(..., errors=\"coerce\")`", "What can't be read becomes empty, and I count how many"],
        ["Dates in two forms", "`pd.to_datetime(..., format=..., errors=\"coerce\")`, once per form", "Is 03.04. April 3 or March 4? I ask, I don't guess"],
        ["Spaces and capitals", "`.str.strip()`, `.str.title()`", "First this, then look for doubles"],
        ["Double rows", "`drop_duplicates()`", "The same row twice, or two versions of one order?"],
        ["Gaps", "`fillna(median)`, plus a column that marks them", "Why is it missing? Zero is a value, too"],
        ["Impossible values", "A filter, and a list for the owner of the data", "I don't delete anything in silence"]
      ] },
      more: [
        "Without `dtype=str`, `read_csv` guesses the types, and an id such as 00123 loses its zeros. It also reads words like \"n/a\" and empty fields as missing [[k_pdread]].",
        "`errors=\"coerce\"` turns what it can't read into an empty value, for numbers [[k_pdnum]] and for dates [[k_pddate]]. That's quiet, so count the gaps before and after.",
        "`drop_duplicates` compares whole rows. With `subset` and `keep=\"last\"`, it keeps the last row for each order number [[k_pddup]]. Sort by date first, or \"last\" means nothing.",
        "Median or mean? The amounts in the example are 10.50, 1,200 and 12. The mean is 407.50, because one large order pulls it up. The median is 12.",
        "For a model, take the median from the training data only. Otherwise the test data has a say in the training."
      ],
      ex: { label: "From a messy file to a clean table, with a count of each step (run in Python 3.14 with pandas 3.1)", code: "import io\nimport pandas as pd\n\nraw = io.StringIO(\"\"\"order_id,date,customer,amount\n1,2026-03-01, Ana ,10.50\n2,2026-03-02,BO,\"1,200\"\n2,2026-03-02,BO ,\"1,200\"\n3,03.03.2026,ana,\n4,2026-13-40,Cy,-5\n5,2026-03-04,,n/a\n6,2026-03-05,cy,12.00\n\"\"\")\ndf = pd.read_csv(raw, dtype=str)                   # text first: nothing is guessed, nothing gets lost\nrows = len(df)\n\nfor col in (\"date\", \"customer\", \"amount\"):\n    df[col] = df[col].str.strip()                  # spaces first, or \"BO\" and \"BO \" are two customers\ndf[\"customer\"] = df[\"customer\"].str.title().fillna(\"Unknown\")\ndf = df.drop_duplicates()                          # the same row twice\n\ndf[\"amount\"] = pd.to_numeric(df[\"amount\"].str.replace(\",\", \"\"), errors=\"coerce\")       # \"n/a\" becomes empty\nday = pd.to_datetime(df[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\ndf[\"date\"] = day.fillna(pd.to_datetime(df[\"date\"], format=\"%d.%m.%Y\", errors=\"coerce\"))\n\nbad = df[df[\"date\"].isna() | (df[\"amount\"] < 0)]   # not thrown away: goes back to the owner of the data\ndf = df.drop(bad.index)\ndf[\"filled\"] = df[\"amount\"].isna()                 # remember which amounts are not real\ndf[\"amount\"] = df[\"amount\"].fillna(df[\"amount\"].median())\n\nassert df[\"order_id\"].is_unique\nprint(rows, \"rows in,\", len(df), \"clean,\", len(bad), \"bad,\", int(df[\"filled\"].sum()), \"filled\")\nprint(df.to_string(index=False))\n# 7 rows in, 5 clean, 1 bad, 2 filled\n# order_id       date customer  amount  filled\n#        1 2026-03-01      Ana    10.5   False\n#        2 2026-03-02       Bo  1200.0   False\n#        3 2026-03-03      Ana    12.0    True\n#        5 2026-03-04  Unknown    12.0    True\n#        6 2026-03-05       Cy    12.0   False", note: "Made-up orders. Order 2 is there twice, with a space in the name. Order 4 has a date that doesn't exist and a negative amount, so it goes on the list of bad rows. Orders 3 and 5 have no amount. They get the median and a mark, so that nobody takes them for real numbers. Order 5 has no customer either, and the table says so: Unknown." },
      breaks: [
        "**Filling every gap with 0.** An unknown price is not a price of zero. The average drops, and nobody knows why.",
        "**Dropping every row with a gap.** With ten columns and a few gaps in each, half of the table can be gone.",
        "**No count.** Say how many rows came in, how many went out, and why."
      ],
      checks: [
        "After each step: how many rows, how many gaps?",
        "Compare the sum of the amounts before and after the cleaning, and explain the difference.",
        "Check that the id is unique at the end."
      ],
      q: "You get a messy CSV file. How do you clean it?",
      a: "I first look at it: the number of rows, the first lines, the types, and the gaps per column. And I ask what the data is for, because that decides how strict I have to be.\n\nThen I read all columns as text. If pandas guesses, an id like 00123 loses its zeros.\n\nNext I clean the text: spaces and capitals. Only after that do I look for doubles, because \"Bo\" and \"Bo with a space\" would look like two customers. I also ask if two rows with the same id are a copy or a newer version.\n\nThen I turn text into numbers and dates. What can't be read becomes a gap, and I count these. If dates come in two forms, I read each form by itself.\n\nFor gaps, I ask why they are there. For amounts, the median is often better than the mean, because one huge order pulls the mean up. I add a column that says \"filled\".\n\nImpossible rows, like a negative amount, go on a list for the owner of the data.\n\nAt the end, I report: rows in, rows out, filled, and bad.",
      short: "I look first: rows, types, gaps, and what the data is for. I read everything as text, clean spaces and capitals, and then remove doubles. After that I turn text into numbers and dates, and count what can't be read. Gaps get the median and a mark, if that makes sense for the use. Impossible rows go on a list for the owner. At the end I report rows in, rows out, filled and bad.",
      points: [
        "**Look first.** Rows, types, gaps, and what the data will be used for.",
        "**Text first.** Read as text, then clean spaces and capitals, then look for doubles.",
        "**Then types.** Numbers and dates, and count what couldn't be read.",
        "**Gaps are a decision.** Ask why it's missing. The median plus a mark is often fine.",
        "**Report.** Rows in, rows out, filled, and bad. Nothing disappears in silence."
      ],
      basis: "know",
      next: [
        { q: "Median, mean, or leave the gap?", a: "If the gap itself says something, I leave it and add a mark. For a sum in a report, I'd rather say \"12 amounts are missing\" than make them up. For a model that needs a number, I take the median from the training data, because extreme values don't move it." },
        { q: "Two rows have the same order number but different amounts. Which one is right?", a: "I can't know that from the table. If there's a time of change, the newest one is probably right, but I'd ask the owner of the system. Until then, I keep both on a list and count how often it happens. Two cases are a mistake. Two thousand are a rule that I don't know yet." },
        { q: "The file has 50 million rows. What changes?", a: "I don't load it at once. I read it in parts, or use a tool that works on disk, like DuckDB or Polars. The steps stay the same, but doubles are harder, because they can sit in different parts. So I'd do that step in the database." },
        { q: "How do you make sure that it still works next month?", a: "The cleaning is a function with small tests: a bad date, a double, a gap. And it checks its result: the id is unique, no amount is negative, and not more than a few percent are gaps. If a check fails, it stops and tells somebody." }
      ],
      s: "bank2 n_anthclean n_accclean k_pdread k_pdnum k_pddate k_pddup"
    }
  ]);
})();
