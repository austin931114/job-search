// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// AI engineering: models, metrics, RAG, agents, evals and running it.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xai-01",
    "t": "dsml",
    "topics": ["dsml"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "less" },
    "q": "A notebook scales all rows with `StandardScaler().fit_transform(X)`, and then splits them into training and test data. The test score looks very good. What is wrong?",
    "o": [
      "Scaling has to come after the training of the model",
      "The scaler may be used only on the labels, not on the rows",
      "The scaler has already seen the test rows",
      "Nothing, because scaling doesn't look at the labels"
    ],
    "a": [2],
    "e": "This is data leakage. Split first, call `fit_transform` on the training part, and only `transform` on the test part. A scikit-learn `Pipeline` does it in the right order, also in cross-validation.",
    "w": [
      "Then the model would learn from numbers that were never scaled.",
      "It is made for the input columns.",
      "",
      "The mean and the spread of the test rows still get into the training."
    ],
    "s": "https://scikit-learn.org/stable/common_pitfalls.html",
    "from": ["exam-course-2026-12-23:xai-01"]
  },
  {
    "id": "xai-02",
    "t": "dsml",
    "topics": ["dsml"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "less" },
    "q": "A linear model has 500 input columns, and probably only a few of them matter. Which change lets the training itself drop the others?",
    "o": [
      "An L1 penalty (lasso), which sets weights to 0",
      "More training rows, which push weak columns out",
      "An L2 penalty (ridge), which makes all weights smaller",
      "A higher learning rate, which skips weak columns"
    ],
    "a": [0],
    "e": "Both penalties hold weights small, against overfitting. L1 adds up the absolute values and leaves few weights that aren't zero. L2 adds up the squares: all weights shrink, but they stay.",
    "w": [
      "",
      "They make the weights more exact, but nothing removes a column.",
      "Small is not zero. All 500 columns stay in the model.",
      "It makes the steps of the training larger. It chooses no columns."
    ],
    "s": "https://scikit-learn.org/stable/modules/linear_model.html",
    "from": ["exam-course-2026-12-23:xai-02"]
  },
  {
    "id": "xai-03",
    "t": "dsml",
    "topics": ["dsml"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "A trained PyTorch network gives another answer each time for the same input. It has dropout layers. What did the code forget?",
    "o": [
      "`torch.no_grad()`, which turns dropout off",
      "`torch.manual_seed(0)`, which each call needs",
      "`temperature=0`, which makes answers repeat",
      "`model.eval()`, which turns dropout off"
    ],
    "a": [3],
    "e": "In training mode, dropout sets random values to zero at each call. In evaluation mode it lets everything through. `model.eval()` also changes batch normalization. Use `torch.no_grad()` as well, to save memory.",
    "w": [
      "It only stops the bookkeeping for training. Dropout goes on.",
      "It hides the problem: random values would still be set to zero.",
      "This belongs to text generation with a language model.",
      ""
    ],
    "s": "https://docs.pytorch.org/docs/2.9/generated/torch.nn.Dropout.html",
    "from": ["exam-course-2026-12-23:xai-03"]
  },
  {
    "id": "xai-04",
    "t": "dsml",
    "topics": ["dsml", "evals"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "less" },
    "q": "A model sorts tickets into 20 classes. Two of them hold 90 percent of the tickets, but the small classes are the urgent ones. Which average of the F1 score shows how it does on them?",
    "o": [
      "Weighted, which counts each class by its size",
      "Accuracy, which takes all classes together",
      "Macro, which gives each class the same weight",
      "Micro, which gives each ticket the same weight"
    ],
    "a": [2],
    "e": "Macro F1 is the plain mean of the F1 scores of all classes, so a weak small class pulls it down. Show the score of each class next to it. An average never says which one is weak.",
    "w": [
      "Small classes hardly count here either.",
      "With one label per ticket, it is the same number as micro F1.",
      "",
      "The two large classes decide the number."
    ],
    "s": "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "from": ["exam-course-2026-12-23:xai-04"]
  },
  {
    "id": "xai-05",
    "t": "dsml",
    "topics": ["dsml"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "less", "analyst": "less" },
    "q": "You group customers with k-means by age (18 to 90) and yearly income (20,000 to 200,000). The groups follow the income only. Why?",
    "o": [
      "The number of groups is too small for two columns",
      "Age has too few different values for k-means to use",
      "K-means looks only at the last column of the table",
      "Income has far larger numbers than age"
    ],
    "a": [3],
    "e": "K-means puts each point into the group with the nearest center. A gap of 5,000 in income outweighs every gap in age. Bring the columns to the same scale first, for example with `StandardScaler`.",
    "w": [
      "More groups would only cut the income into finer parts.",
      "It could use them, if their distances counted.",
      "It uses all columns, and their order doesn't matter.",
      ""
    ],
    "s": "https://scikit-learn.org/stable/modules/preprocessing.html",
    "from": ["exam-course-2026-12-23:xai-05"]
  },
  {
    "id": "xai-06",
    "t": "stats",
    "topics": ["stats"],
    "roles": ["data-ai", "analyst", "bi-ae"],
    "imp": { "data-ai": "more", "analyst": "more", "bi-ae": "less" },
    "q": "1 percent of all payments are fraud. A check finds every fraud, but it also flags 4 percent of the honest payments. What share of the flagged payments is really fraud?",
    "o": [
      "About 96 percent",
      "About 100 percent",
      "About 20 percent",
      "About 4 percent"
    ],
    "a": [2],
    "e": "Take 10,000 payments: 100 are fraud, and all 100 are flagged. Of the 9,900 honest ones, 4 percent are flagged, which is 396. So 100 of 496 flags are right. When something is rare, most alarms are false, even with a good check.",
    "w": [
      "This is the share of honest payments that are not flagged.",
      "It finds every fraud, but it flags honest payments too.",
      "",
      "This is the share of honest payments that are flagged."
    ],
    "s": "https://math.mit.edu/~dav/05.dir/class3-prep.pdf",
    "from": ["exam-course-2026-12-23:xai-06"]
  },
  {
    "id": "xai-07",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "You switch the search of a RAG system to a better embedding model. Since then, questions find passages that don't fit. The documents are the same as before. What is missing?",
    "o": [
      "The search has to return more passages for each question",
      "The documents have to be cut into smaller pieces first",
      "The new model needs some days to get used to the documents",
      "All documents have to be embedded again with the new model"
    ],
    "a": [3],
    "e": "Each embedding model has a number space of its own. Vectors from two models can't be compared, even when they have the same length. Build a second index with the new model, test it, and then switch over.",
    "w": [
      "It would return more passages that don't fit.",
      "The cut worked before. Only the model of the questions is new.",
      "It doesn't learn from use. It would stay this way.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-generate-embeddings",
    "from": ["exam-course-2026-12-23:xai-07"]
  },
  {
    "id": "xai-08",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "The vectors of your embedding model all have length 1. A colleague asks whether to search by dot product or by cosine similarity. What do you answer?",
    "o": [
      "Neither, because text needs the straight-line distance",
      "Cosine, because it finds passages that the other one misses",
      "Dot product, because it also counts how long a text is",
      "Both give the same order, and the dot product is faster"
    ],
    "a": [3],
    "e": "Cosine similarity is the dot product divided by the two lengths. With length 1, the division changes nothing. The model's page says whether its vectors have length 1. Set the same measure in the vector store.",
    "w": [
      "With length 1, that distance gives the same order as well.",
      "With length 1, both give the same number.",
      "All lengths are 1, so there is nothing to count.",
      ""
    ],
    "s": "https://platform.claude.com/docs/en/build-with-claude/embeddings",
    "from": ["exam-course-2026-12-23:xai-08"]
  },
  {
    "id": "xai-09",
    "t": "llm",
    "topics": ["llm", "aiml"],
    "roles": ["data-ai", "support"],
    "imp": { "data-ai": "more", "support": "less" },
    "q": "You replace a price list in the S3 bucket behind an Amazon Bedrock knowledge base. The assistant still quotes the old prices. What do you do first?",
    "o": [
      "Sync the data source with the index",
      "Wait until the model has been trained on the new list",
      "Lower the temperature, so that it quotes exactly",
      "Write into the prompt that old prices are wrong"
    ],
    "a": [0],
    "e": "A knowledge base searches its index, not the bucket. A sync takes in new, changed and deleted files since the last time. Start it after each upload, for example with an S3 event and a small function.",
    "w": [
      "",
      "No model is trained here. It reads what the search finds.",
      "It does quote exactly, but from the old text.",
      "The model gets only the old passage, so it can't know the new price."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "from": ["exam-course-2026-12-23:xai-09"]
  },
  {
    "id": "xai-10",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "The index holds the travel policy of 2023 and the one of 2026. Their texts are almost the same, and the assistant often quotes the old one. What is the best fix?",
    "o": [
      "Return more passages, so that both versions are there",
      "Tell the model in the prompt to prefer the newer policy",
      "Use an embedding model with longer vectors for the search",
      "Store year and status with each passage, and filter by them"
    ],
    "a": [3],
    "e": "Similar texts get similar vectors, so the search can't tell old from new. A filter on the stored fields can. Often it is best to take old versions out of the index, unless people ask about the past.",
    "w": [
      "Then the model has to guess which one counts.",
      "It can't, when the passage doesn't show its year or the new one wasn't found.",
      "Both texts say nearly the same, so they stay close in any model.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "from": ["exam-course-2026-12-23:xai-10"]
  },
  {
    "id": "xai-11",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "For the next token, a model gives these chances. Which tokens can be picked with `top_p = 0.80`?",
    "x": "yes    0.60\nno     0.25\nmaybe  0.10\nnever  0.05",
    "o": [
      "All four, but rare ones less often",
      "Only `yes`",
      "`yes`, `no` and `maybe`",
      "`yes` and `no`"
    ],
    "a": [3],
    "e": "Top-p keeps the most likely tokens until their chances add up to at least p. 0.60 is not enough, and 0.60 + 0.25 = 0.85 is. The rest is cut off. Top-k is simpler: it keeps a fixed number of tokens.",
    "w": [
      "This describes a low temperature. It changes the chances and cuts nothing off.",
      "0.60 is less than 0.80, so one more token comes in.",
      "After two tokens the sum is 0.85, so the third stays out.",
      ""
    ],
    "s": "https://huggingface.co/docs/transformers/main_classes/text_generation",
    "from": ["exam-course-2026-12-23:xai-11"]
  },
  {
    "id": "xai-12",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "The same help text costs about twice as much in Thai as in English, with the same model and the same price list. Why?",
    "o": [
      "The model translates Thai into English first",
      "The tokenizer cuts Thai text into more tokens",
      "A Thai text needs a larger context window",
      "The answer in Thai has to be checked twice"
    ],
    "a": [1],
    "e": "A tokenizer knows common pieces of text, mostly from the languages it saw most. Text in other languages, rare words and code fall into more and smaller pieces. Count tokens with the provider's own tool before you name a price.",
    "w": [
      "It reads the tokens as they are. There is no extra step that you pay for.",
      "",
      "The window is a limit of the model, not a price for a language.",
      "Nothing in an API call checks it a second time."
    ],
    "s": "https://arxiv.org/abs/2305.15425",
    "from": ["exam-course-2026-12-23:xai-12"]
  },
  {
    "id": "xai-13",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "You fine-tune a model with LoRA and rank 2. One weight matrix has 1,024 rows and 512 columns. How many numbers are trained for it?",
    "o": [
      "3,072",
      "1,536",
      "1,048,576",
      "524,288"
    ],
    "a": [0],
    "e": "LoRA leaves the large matrix as it is and trains two thin ones, 1,024 x 2 and 2 x 512. That makes 2 x (1,024 + 512) = 3,072 numbers. This is why it needs little memory and gives a small file.",
    "w": [
      "",
      "This is 1,024 + 512, the result for rank 1.",
      "This is twice the whole matrix. The rank doesn't multiply it.",
      "This is the whole matrix, 1,024 x 512, as in full fine-tuning."
    ],
    "s": "https://arxiv.org/abs/2106.09685",
    "from": ["exam-course-2026-12-23:xai-13"]
  },
  {
    "id": "xai-14",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "You want to run an open model with 8 billion parameters yourself, in 16-bit precision. How much GPU memory do its weights need, roughly?",
    "o": [
      "128 GB",
      "16 GB",
      "8 GB",
      "32 GB"
    ],
    "a": [1],
    "e": "16 bits are 2 bytes, and 8 billion x 2 bytes are 16 GB. In a 4-bit version it is about 4 GB. Plan extra memory for the KV cache, which grows with the length of the text and the number of users at the same time.",
    "w": [
      "This takes the 16 bits for 16 bytes.",
      "",
      "This would be 8-bit precision, with one byte for each parameter.",
      "This would be 32-bit precision, with four bytes for each parameter."
    ],
    "s": "https://huggingface.co/docs/transformers/llm_tutorial_optimization",
    "from": ["exam-course-2026-12-23:xai-14"]
  },
  {
    "id": "xai-15",
    "t": "llm",
    "topics": ["llm", "design"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "A chatbot needs 0.5 seconds until the first token, and then 0.02 seconds for each token. A normal answer has 400 tokens. What shortens the time until the answer is complete the most?",
    "o": [
      "A prompt that is half as long as before",
      "A prompt cache for the fixed instructions",
      "Streaming, so that the text appears at once",
      "Answers of 200 tokens instead of 400"
    ],
    "a": [3],
    "e": "0.5 + 400 x 0.02 = 8.5 seconds, and 8 of them are for the output. With 200 tokens it is 4.5 seconds. Streaming still helps the reader, who sees the first words after half a second.",
    "w": [
      "It can only shorten the first 0.5 seconds.",
      "It also saves time only before the first token.",
      "The wait feels shorter, but the last word comes at the same time.",
      ""
    ],
    "s": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency",
    "from": ["exam-course-2026-12-23:xai-15"]
  },
  {
    "id": "xai-16",
    "t": "aiml",
    "topics": ["aiml", "llm"],
    "roles": ["data-ai", "support"],
    "imp": { "data-ai": "less", "support": "less" },
    "q": "Your code calls a new model on Amazon Bedrock by its model ID and gets this error. What do you change?",
    "x": "ValidationException: Invocation of model ID ...\nwith on-demand throughput isn't supported.",
    "o": [
      "Ask for access to the model in the Bedrock console",
      "Wait and send the same request once more",
      "Ask for a higher quota of requests per minute",
      "Pass the ID of an inference profile instead"
    ],
    "a": [3],
    "e": "Bedrock offers some models only through an inference profile, which can send calls to several Regions. The full message says so too. The role then needs rights for the profile, and for the model in each of these Regions.",
    "w": [
      "A missing right gives an `AccessDeniedException`.",
      "A `ValidationException` comes back each time until the request changes.",
      "Too many calls give a `ThrottlingException`.",
      ""
    ],
    "s": "https://repost.aws/knowledge-center/bedrock-invokemodel-api-error",
    "from": ["exam-course-2026-12-23:xai-16"]
  },
  {
    "id": "xai-17",
    "t": "aiml",
    "topics": ["aiml"],
    "roles": ["data-ai", "support"],
    "imp": { "data-ai": "less", "support": "less" },
    "q": "A model on SageMaker reads scanned files of up to 400 MB and needs ten minutes for each. Files come in all day. Each one should be read soon after it arrives, but nobody waits at a screen. Which option fits?",
    "o": [
      "Asynchronous inference",
      "Batch transform",
      "A real-time endpoint",
      "Serverless inference"
    ],
    "a": [0],
    "e": "It puts requests into a queue and writes results to S3. It takes up to 1 GB and one hour for each request, and it can go down to zero servers when nothing is waiting.",
    "w": [
      "",
      "It works through a set of files that is already complete, for example once a night. Here each file should be read soon.",
      "It takes up to 25 MB, and an answer has to come within 60 seconds.",
      "It takes up to 4 MB, and also only 60 seconds."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html",
    "from": ["exam-course-2026-12-23:xai-17"]
  },
  {
    "id": "xai-18",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "A model sorts tickets into 12 classes and mixes up two of them. A colleague wants to fine-tune it. What do you try first?",
    "o": [
      "Raise the temperature, so that the model tries more classes",
      "Write into the prompt that the model should be more careful",
      "Train a small model of your own on the tickets, from zero",
      "Put a few clear examples of both into the prompt"
    ],
    "a": [3],
    "e": "Examples show where one class ends and the other begins. They take minutes, and you can test them at once. Also describe each class in one line. Fine-tuning comes later, when good prompts are not enough and you have many checked examples.",
    "w": [
      "The answers would only get more random.",
      "This doesn't tell it how the two classes differ.",
      "This needs far more data and time than a better prompt.",
      ""
    ],
    "s": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
    "from": ["exam-course-2026-12-23:xai-18"]
  },
  {
    "id": "xai-19",
    "t": "design",
    "topics": ["design", "llm"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "An agent has the tools `get_order` and `search_orders`, each described as \"Returns orders.\" It often picks the wrong one. What do you change first?",
    "o": [
      "The descriptions: what each tool does, and when not to use it",
      "The order: tools at the top of the list are picked first",
      "The limit: the agent may call each tool only once",
      "The model: a larger one guesses the right tool more often"
    ],
    "a": [0],
    "e": "The model chooses a tool by its name, description and parameters. Write for each one what it returns, when to use it, and when the other one is right. If people can't tell them apart either, make one tool out of the two.",
    "w": [
      "",
      "You can't build on that, and one of the two is always further down.",
      "Then a wrong first choice can't even be repaired.",
      "It costs more with each call, and it still has nothing to go by."
    ],
    "s": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
    "from": ["exam-course-2026-12-23:xai-19"]
  },
  {
    "id": "xai-20",
    "t": "design",
    "topics": ["design", "llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "After two hours of work, an agent breaks a rule that the user gave in the first message. The framework replaces old messages with a summary when the context gets full. What is the best fix?",
    "o": [
      "Take the tools away, so that the context fills more slowly",
      "Raise the temperature, so that the agent recalls older messages",
      "Send the whole history with each call, without a summary",
      "Keep fixed rules in the system prompt, which goes with every call"
    ],
    "a": [3],
    "e": "A summary can lose a detail that matters later. What always has to hold belongs in the system prompt, or in a file that the agent reads again. A hard limit, such as a highest amount, belongs in code that checks each action.",
    "w": [
      "Without tools, the agent can't do the work.",
      "Temperature has nothing to do with memory.",
      "Then the context is full again, and the work stops.",
      ""
    ],
    "s": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    "from": ["exam-course-2026-12-23:xai-20"]
  },
  {
    "id": "xai-21",
    "t": "design",
    "topics": ["design", "llm"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "A tool finds no customer and returns an empty text. The agent then makes up a customer number. What should the tool do instead?",
    "o": [
      "Say it clearly: no customer found, and what to try next",
      "Return the closest customer, so that the agent can go on",
      "End the whole run with an error, so that nothing goes wrong",
      "Return the full customer list, so that the agent can look"
    ],
    "a": [0],
    "e": "The model knows only what the tool returns, and it may fill a gap with a guess. A good answer is: `No customer has this email. Ask for the order number.` Errors need the same care: a sentence that helps, not only a code.",
    "w": [
      "",
      "Then the agent works on the account of somebody else.",
      "The user gets nothing, although one question would have helped.",
      "This fills the context and shows data that nobody asked for."
    ],
    "s": "https://www.anthropic.com/engineering/writing-tools-for-agents",
    "from": ["exam-course-2026-12-23:xai-21"]
  },
  {
    "id": "xai-22",
    "t": "design",
    "topics": ["design", "llm"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "An agent calls the same search again and again, and the bill grows. Which protection do you build in first?",
    "o": [
      "A larger context window, so that the agent sees all its steps",
      "A second agent that watches the first one and steps in",
      "A limit on steps and cost in the code, with a clean stop",
      "A sentence in the prompt that forbids the agent to repeat itself"
    ],
    "a": [2],
    "e": "A limit in code holds every time. At the limit, save what is done, and hand it to a person. Then read the trace: often a tool gives the same unclear answer each time, and that is what to repair.",
    "w": [
      "The loop would only go on for longer and cost more.",
      "It costs more and can go wrong in the same way.",
      "",
      "It helps sometimes, but nothing makes the model follow it."
    ],
    "s": "https://openai.github.io/openai-agents-python/running_agents/",
    "from": ["exam-course-2026-12-23:xai-22"]
  },
  {
    "id": "xai-23",
    "t": "evals",
    "topics": ["evals"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "You changed the prompt of an LLM judge until it agreed with people on 96 percent of 50 labeled answers. On new answers it agrees on 78 percent. What is the most likely reason?",
    "o": [
      "The judge gets worse with each call it handles",
      "The judge has forgotten the first 50 answers",
      "The new answers were labeled by the judge itself",
      "The prompt was fitted to these 50 answers"
    ],
    "a": [3],
    "e": "You kept each change because it helped on these 50, so 96 percent is too hopeful, like a test set that was used for tuning. Keep a second labeled set that you use only at the end, and report the number from that one.",
    "w": [
      "A model doesn't change from call to call.",
      "Calls don't teach the model anything, so it has nothing to forget.",
      "Then it would be compared with its own labels, and it would agree with nearly all of them.",
      ""
    ],
    "s": "https://scikit-learn.org/stable/modules/cross_validation.html",
    "from": ["exam-course-2026-12-23:xai-23"]
  },
  {
    "id": "xai-24",
    "t": "livecoding",
    "topics": ["livecoding", "python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "Each request to this FastAPI service waits 5 seconds for a model. When ten users ask at the same time, the last one waits 50 seconds. Why?",
    "x": "@app.get(\"/answer\")\nasync def answer(q: str):\n    r = requests.get(MODEL_URL, params={\"q\": q})\n    return r.json()",
    "o": [
      "FastAPI can handle only one request in each process",
      "Python can't wait for more than one network answer",
      "`requests.get` blocks the event loop",
      "`async def` starts a new process for each request"
    ],
    "a": [2],
    "e": "In an `async def` function, others get their turn only at an `await`, and `requests` has none. Use an async client, such as `httpx.AsyncClient`, with `await`. Or write a plain `def`: then FastAPI runs it in a thread pool.",
    "w": [
      "It handles many, as long as the code gives the others a turn.",
      "It can, with asyncio or with threads.",
      "",
      "It runs all of them in one thread, and that is why blocking hurts."
    ],
    "s": "https://fastapi.tiangolo.com/async/",
    "from": ["exam-course-2026-12-23:xai-24"]
  },
  {
    "id": "xai-25",
    "t": "livecoding",
    "topics": ["livecoding", "python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "You sort 1,000 tickets with 1,000 model calls in one `asyncio.gather`. Most of the calls fail with 429. What is the smallest good change?",
    "o": [
      "A pool of 1,000 threads, so that the calls don't disturb each other",
      "An `asyncio.Semaphore(10)`, and a wait before each retry",
      "A timeout of 60 seconds for each call, so that slow ones can finish",
      "A `time.sleep(1)` in each call, so that they come one by one"
    ],
    "a": [1],
    "e": "`gather` starts all calls at once, and the provider limits calls and tokens per minute. The semaphore lets ten run at a time, and the others wait. After a 429, wait as long as the answer's `Retry-After` header says.",
    "w": [
      "Just as many calls arrive at the same moment.",
      "",
      "A 429 comes at once. More time doesn't change it.",
      "It blocks the whole program, and the 1,000 calls take over 16 minutes."
    ],
    "s": "https://docs.python.org/3/library/asyncio-sync.html",
    "from": ["exam-course-2026-12-23:xai-25"]
  }
]);
