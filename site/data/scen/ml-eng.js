// Scenario items for machine learning engineers: a model by hand, a first model from a table, bugs in training code, and two designs. Original practice items,
// written 2026-12-24. The code was run with Python 3.12, NumPy 2.5, pandas 3.1, scikit-learn 1.10 and PyTorch 2.16, and result is what it printed.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "mle-s01",
    "type": "script",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "level": "Medium",
    "asks": "aieng#b-scratch",
    "title": "Group customers with your own k-means",
    "scenario": "An online shop wants to know which kinds of customers it has. The file `customers.csv` has 12 of them: orders a month, and dollars per order. Write k-means yourself, with NumPy only. Print the total distance for 1 to 5 groups, and choose a number of groups. Then print the size and the averages of each group in the original units. Each run should print the same.",
    "exhibit": "$ cat customers.csv\norders,dollars\n19,10\n22,45\n21,28\n18,60\n2,12\n3,50\n1,30\n2,58\n3,205\n2,240\n1,222\n4,260",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > customers.csv <<'EOF'\norders,dollars\n19,10\n22,45\n21,28\n18,60\n2,12\n3,50\n1,30\n2,58\n3,205\n2,240\n1,222\n4,260\nEOF",
    "hint": "One column goes from 1 to 22, the other from 10 to 260. Which one decides the distance? And what happens if two of your random starting points lie in the same group?",
    "checks": [
      {
        "label": "Brings both columns to the same scale",
        "re": "\\.std\\(|\\.max\\(|ptp\\("
      },
      {
        "label": "Finds the nearest center for each customer",
        "re": "argmin"
      },
      {
        "label": "Moves each center to the mean of its customers",
        "re": "\\.mean\\("
      },
      {
        "label": "Tries more than one start",
        "re": "starts|tries|restarts|n_init"
      },
      {
        "label": "Uses a fixed seed",
        "re": "seed|default_rng\\(\\s*\\d+"
      },
      {
        "label": "Doesn't use scikit-learn",
        "not": "sklearn"
      }
    ],
    "model": "import numpy as np\n\nX = np.loadtxt(\"customers.csv\", delimiter=\",\", skiprows=1)\nZ = (X - X.mean(axis=0)) / X.std(axis=0)            # now both columns count the same\n\n\ndef kmeans(Z, k, starts=10, steps=100, seed=0):\n    rng, best = np.random.default_rng(seed), None\n    for _ in range(starts):                         # one start alone can end in a bad answer\n        centers = Z[rng.choice(len(Z), k, replace=False)]\n        for _ in range(steps):\n            far = ((Z[:, None, :] - centers[None, :, :]) ** 2).sum(axis=2)     # a row per customer, a column per center\n            group = far.argmin(axis=1)\n            new = np.array([Z[group == j].mean(axis=0) if (group == j).any() else centers[j]\n                            for j in range(k)])     # an empty group keeps its center\n            if np.allclose(new, centers):\n                break\n            centers = new\n        total = far.min(axis=1).sum()\n        if best is None or total < best[0]:\n            best = (total, group)\n    return best\n\n\nfor k in range(1, 6):\n    print(k, \"groups, total distance\", round(float(kmeans(Z, k)[0]), 2))\n\ngroup = kmeans(Z, 3)[1]\nfor j in range(3):\n    mine = X[group == j]\n    print(len(mine), \"customers, on average\", mine[:, 0].mean().round(1), \"orders of\", mine[:, 1].mean().round(), \"dollars\")",
    "result": "1 groups, total distance 24.0\n2 groups, total distance 9.29\n3 groups, total distance 0.73\n4 groups, total distance 0.57\n5 groups, total distance 0.43\n4 customers, on average 20.0 orders of 36.0 dollars\n4 customers, on average 2.0 orders of 38.0 dollars\n4 customers, on average 2.5 orders of 232.0 dollars",
    "e": "Bring the columns to the same scale first. Without that, the dollars decide alone: the two groups with small orders get mixed, and nobody sees that one of them orders 20 times a month. Then two steps repeat: each customer goes to the nearest center, and each center moves to the mean of its customers. A third group brings the total distance from 9.29 down to 0.73, a fourth only to 0.57, so three is a good choice. The total always falls with more groups, so the smallest one isn't the goal. The result depends on the start: with a single start, 282 of 1,000 tries ended in a worse answer for these 12 customers. With ten starts, none of 200 tries did. Print the groups in orders and dollars, because nobody in the shop can read a scaled number.",
    "rubric": [
      "Did you say what k-means does before you typed?",
      "What does your code do with a group that has no customers?",
      "Can you name the three groups in plain words? (Often and small, rarely and small, rarely and large.)"
    ],
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-s01"
    ]
  },
  {
    "id": "mle-s02",
    "type": "script",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "level": "Medium",
    "asks": "aieng#b-loss aieng#b-debug",
    "title": "A logistic regression that ends in nan",
    "scenario": "Somebody wrote a logistic regression by hand. From the visits a month and the income, it should predict who comes back. The code runs, but it prints warnings, and at the end the loss is nan. Find the four things that are wrong and repair them. Then show with a check that the gradient is right. Don't use scikit-learn.",
    "exhibit": "$ cat fit.py\nimport numpy as np\n\nrng = np.random.default_rng(0)\nvisits, income = rng.normal(3, 1, 400), rng.normal(5000, 2000, 400)\ny = (visits - 3 + (income - 5000) / 2000 + rng.normal(0, 1, 400) > 0).astype(float)\nX = np.column_stack([visits, income, np.ones(400)])\n\n\ndef loss(w):\n    p = 1 / (1 + np.exp(-X @ w))\n    return -(y * np.log(p) + (1 - y) * np.log(1 - p)).sum()\n\n\ndef gradient(w):\n    p = 1 / (1 + np.exp(-X @ w))\n    return X.T @ (y - p)\n\n\nw = np.zeros(3)\nfor step in range(500):\n    w -= 0.1 * gradient(w)\nprint(\"loss\", loss(w))\n\n$ python3 fit.py\nRuntimeWarning: overflow encountered in exp\nRuntimeWarning: divide by zero encountered in log\nRuntimeWarning: invalid value encountered in multiply\nloss nan",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fit.py <<'EOF'\nimport numpy as np\n\nrng = np.random.default_rng(0)\nvisits, income = rng.normal(3, 1, 400), rng.normal(5000, 2000, 400)\ny = (visits - 3 + (income - 5000) / 2000 + rng.normal(0, 1, 400) > 0).astype(float)\nX = np.column_stack([visits, income, np.ones(400)])\n\n\ndef loss(w):\n    p = 1 / (1 + np.exp(-X @ w))\n    return -(y * np.log(p) + (1 - y) * np.log(1 - p)).sum()\n\n\ndef gradient(w):\n    p = 1 / (1 + np.exp(-X @ w))\n    return X.T @ (y - p)\n\n\nw = np.zeros(3)\nfor step in range(500):\n    w -= 0.1 * gradient(w)\nprint(\"loss\", loss(w))\nEOF",
    "hint": "Start with the sizes: 400 rows, and a column with numbers around 5,000. How large is the first step? Then ask which way it goes. After a small step, a loss must be lower.",
    "checks": [
      {
        "label": "Brings the columns to the same scale",
        "re": "\\.std\\(|\\.max\\("
      },
      {
        "label": "Steps against the gradient",
        "re": "\\(\\s*p\\s*-\\s*y\\s*\\)|-\\s*X\\.T\\s*@\\s*\\(\\s*y\\s*-\\s*p\\s*\\)|\\+="
      },
      {
        "label": "Takes the average gradient, not the sum",
        "re": "@\\s*\\([^)]*\\)\\s*/|\\.mean\\(\\s*(axis\\s*=\\s*)?0"
      },
      {
        "label": "Never takes the log of 0",
        "re": "logaddexp|clip|log1p|1e-|eps|softplus"
      },
      {
        "label": "Compares the gradient with tiny steps of the loss",
        "re": "loss\\([^)]*\\+[^)]*\\)\\s*-\\s*loss\\(|check_grad|approx_fprime"
      },
      {
        "label": "Doesn't use scikit-learn",
        "not": "sklearn"
      }
    ],
    "model": "import numpy as np\n\nrng = np.random.default_rng(0)\nvisits, income = rng.normal(3, 1, 400), rng.normal(5000, 2000, 400)\ny = (visits - 3 + (income - 5000) / 2000 + rng.normal(0, 1, 400) > 0).astype(float)\nscale = lambda column: (column - column.mean()) / column.std()\nX = np.column_stack([scale(visits), scale(income), np.ones(400)])     # 1. one step size now fits both columns\n\n\ndef loss(w):\n    z = X @ w\n    return (np.logaddexp(0, z) - y * z).mean()      # 2. the same loss, but never a log of 0\n\n\ndef gradient(w):\n    p = 1 / (1 + np.exp(-X @ w))\n    return X.T @ (p - y) / len(y)                   # 3. the sign, 4. the average\n\n\ndef slope(w, e=1e-5):                               # move each weight a tiny bit and look at the loss\n    return np.array([(loss(w + e * one) - loss(w - e * one)) / (2 * e) for one in np.eye(len(w))])\n\n\nw = np.array([0.3, -0.2, 0.1])                      # any weights will do for the check\nprint(\"gradient\", gradient(w).round(4), \"slope\", slope(w).round(4))\n\nw = np.zeros(3)\nprint(\"loss before\", round(float(loss(w)), 3))\nfor step in range(500):\n    w -= 0.1 * gradient(w)\nprint(\"loss after\", round(float(loss(w)), 3), \"share right\", round(float(((X @ w > 0) == y).mean()), 2))",
    "result": "gradient [-0.1989 -0.2831  0.0593] slope [-0.1989 -0.2831  0.0593]\nloss before 0.693\nloss after 0.366 share right 0.83",
    "e": "Four things, and each one left in alone shows what it does. **Scale:** the income is around 5,000, so one step size can't fit both columns, and the loss ends above 500,000. **Sign:** the gradient is prediction minus label. Here it's the other way round, so each step goes uphill, from 0.69 to 29.9. **Sum:** with a sum over 400 rows, each step is 400 times larger than with the average, and the loss jumps around 0.8. **Log of 0:** a very sure prediction is exactly 0 or 1. Alone, that did no harm here. Together with the large numbers, it makes the nan. So the nan was only the last sign: whoever repairs just the logarithm hides the other three. `np.logaddexp(0, z)` is log(1 + e^z) without that problem. The check moves each weight a tiny bit and compares the change of the loss with your formula. The three numbers must agree.",
    "rubric": [
      "Did you repair one thing at a time, and run the code after each?",
      "Can you derive the gradient on paper: prediction minus label, times the input?",
      "Why is 0.693 right before training? (It's the logarithm of 2: a chance of 0.5 for two classes.)"
    ],
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-s02"
    ]
  },
  {
    "id": "mle-s03",
    "type": "script",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "level": "Medium",
    "asks": "aieng#c-model",
    "title": "Which deliveries will be late?",
    "scenario": "At 6 a.m., before the vans leave, a delivery service wants to know which customers it should warn. The file `deliveries.csv` has 120 days of deliveries. `day` counts from 0, `km` and `kg` belong to the parcel, `stops` is the number of stops before it, and `depot` and `slot` say where and when the van starts. `late` is 1 if the parcel came late, and `minutes_late` says by how much. Build a first model in about 30 minutes: look at the data, split it, prepare the columns, and compare two models with guessing. Then say what you'd do next. The setup writes the file with `make.py`. Don't read it first, because it shows how the data was made.",
    "exhibit": "$ head -4 deliveries.csv\nid,day,km,kg,stops,depot,slot,late,minutes_late\n1,0,1.9,4.6,10,Ada,am,0,0\n2,0,10.6,,16,Bow,pm,0,0\n3,0,11.5,9.8,30,Bow,am,0,0",
    "setup": "mkdir -p ~/practice && cd ~/practice\n# needs numpy, pandas and scikit-learn: python3 -m pip install pandas scikit-learn\ncat > make.py <<'EOF'\nimport numpy as np, pandas as pd\n\nrng, n = np.random.default_rng(4), 3000\nday = np.sort(rng.integers(0, 120, n))\ndf = pd.DataFrame({\"id\": range(1, n + 1), \"day\": day, \"km\": rng.gamma(2, 6, n).round(1), \"kg\": rng.gamma(2, 4, n).round(1),\n                   \"stops\": rng.integers(5, 40, n), \"depot\": rng.choice([\"Ada\", \"Bow\", \"Cole\", \"Dorn\"], n), \"slot\": rng.choice([\"am\", \"pm\"], n)})\ndf.loc[(df[\"day\"] >= 100) & (rng.random(n) < 0.2), \"depot\"] = \"Elm\"\npush = -4.6 + 0.05 * df[\"km\"] + 0.05 * df[\"stops\"] + 0.9 * (df[\"slot\"] == \"pm\") + 0.8 * (df[\"depot\"] == \"Cole\")\ndf[\"late\"] = (rng.random(n) < 1 / (1 + np.exp(-push))).astype(int)\ndf[\"minutes_late\"] = np.where(df[\"late\"] == 1, rng.integers(15, 90, n), 0)\ndf.loc[rng.random(n) < 0.12, \"kg\"] = np.nan\npd.concat([df, df.sample(40, random_state=0)]).sort_values(\"id\").to_csv(\"deliveries.csv\", index=False)\nEOF\npython3 make.py",
    "hint": "Which column does nobody know at 6 a.m.? And what happens on the day when a depot opens that your model has never seen?",
    "checks": [
      {
        "label": "Removes the double rows",
        "re": "drop_duplicates"
      },
      {
        "label": "Tests on the newest days",
        "re": "\\[?[\\\"']?day[\\\"']?\\]?\\s*[<>]=?\\s*\\d|TimeSeriesSplit|sort_values\\([^)]*day"
      },
      {
        "label": "Fills the gaps in a pipeline",
        "re": "SimpleImputer|KNNImputer|IterativeImputer"
      },
      {
        "label": "Accepts a depot that is new",
        "re": "handle_unknown"
      },
      {
        "label": "Measures more than accuracy",
        "re": "average_precision|roc_auc|precision|recall"
      },
      {
        "label": "Leaves out minutes_late, which nobody knows at 6 a.m.",
        "not": "=\\s+(df|train)?\\[*[\\\"'][^\\n]*minutes_late"
      }
    ],
    "model": "import numpy as np, pandas as pd\nfrom sklearn.compose import make_column_transformer\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import average_precision_score, roc_auc_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\n# 1. Look\ndf = pd.read_csv(\"deliveries.csv\")\nprint(df.shape, \"gaps in kg\", round(df[\"kg\"].isna().mean(), 2), \"doubles\", df.duplicated(\"id\").sum(), \"late\", round(df[\"late\"].mean(), 2))\ndf = df.drop_duplicates(\"id\")\n\n# 2. Only what is known before the van leaves. The last 30 days are the test.\nnumbers, words = [\"km\", \"kg\", \"stops\"], [\"depot\", \"slot\"]\ntrain, test = df[df[\"day\"] < 90], df[df[\"day\"] >= 90]\nprint(\"train\", len(train), \"test\", len(test), \"only in the test\", set(test[\"depot\"]) - set(train[\"depot\"]))\n\n# 3. All steps in one pipeline, so the median and the scale come from the training rows\nprepare = make_column_transformer(\n    (make_pipeline(SimpleImputer(strategy=\"median\", add_indicator=True), StandardScaler()), numbers),\n    (OneHotEncoder(handle_unknown=\"ignore\", sparse_output=False), words))\n\n# 4. A simple model, a second one, and guessing\nfor model in (LogisticRegression(), HistGradientBoostingClassifier(random_state=0)):\n    p = make_pipeline(prepare, model).fit(train[numbers + words], train[\"late\"]).predict_proba(test[numbers + words])[:, 1]\n    first = test[\"late\"].to_numpy()[np.argsort(-p)[:50]].sum()\n    print(type(model).__name__, round(roc_auc_score(test[\"late\"], p), 2), round(average_precision_score(test[\"late\"], p), 2), \"late in the first 50:\", first)\nprint(\"guessing 0.5\", round(test[\"late\"].mean(), 2), \"late in the first 50:\", round(50 * test[\"late\"].mean()))",
    "result": "(3040, 9) gaps in kg 0.11 doubles 40 late 0.11\ntrain 2208 test 792 only in the test {'Elm'}\nLogisticRegression 0.79 0.29 late in the first 50: 17\nHistGradientBoostingClassifier 0.68 0.19 late in the first 50: 12\nguessing 0.5 0.11 late in the first 50: 5",
    "e": "Look first: 40 rows are there twice, 11% of the weights are missing, and 11% of the deliveries are late. So \"never late\" is 89% right, and accuracy tells you little. `minutes_late` gives the answer away. With it, both models reach an AUC of 1.0, but in the morning nobody knows it. Split by day, because the model will always predict days that come later. The test then has a depot that opened after day 100, Elm. With `handle_unknown=\"ignore\"`, its row is all zeros. Without it, the code stops with an error. The simple model wins: of its first 50 deliveries, 17 are late, against 12 with the trees and about 5 with guessing. To choose between the two, the training days are enough: trained on the days before 60 and compared on days 60 to 89, the simple one wins too, with an AUC of 0.72 against 0.62. Then the last 30 days give one honest number. The trees learned the 245 late deliveries of the training days by heart: an AUC of 1.0 there, and 0.68 in the test. Next, I'd give the trees stricter limits, read the late deliveries that the model missed, and ask the drivers what makes a day bad.",
    "rubric": [
      "Did you say out loud what you do, and why?",
      "Can you explain to the dispatcher what \"17 of 50\" means for the morning?",
      "Which column would you ask for next? (For example the weather, or how late this route was last week.)"
    ],
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-s03"
    ]
  },
  {
    "id": "mle-b01",
    "type": "debug",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "asks": "aieng#b-debug",
    "title": "The loss stands still, and nothing complains",
    "scenario": "A small network should predict a price from five inputs. The code runs without an error or a warning, but the loss doesn't fall. For a test, the model then learned only 20 rows, for 1,000 steps. That loss ended at 0.78, and the variance of the 20 labels is 0.78 too. What is wrong?",
    "exhibit": "# X has the shape (2000, 5), y has (2000,). Both are scaled.\ndef loss_fn(out, target):\n    return ((out - target) ** 2).mean()\n\nmodel = nn.Sequential(nn.Linear(5, 32), nn.ReLU(), nn.Linear(32, 1))\nopt = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(5):\n    for i in range(0, 2000, 100):\n        out = model(X[i:i + 100])\n        loss = loss_fn(out, y[i:i + 100])\n        opt.zero_grad()\n        loss.backward()\n        opt.step()\n    print(\"epoch\", epoch, \"loss\", round(loss.item(), 2))\n\nepoch 0 loss 1.25\nepoch 1 loss 1.23\nepoch 2 loss 1.22\nepoch 3 loss 1.23\nepoch 4 loss 1.23\npredictions from -0.19 to 0.03 labels from -3.33 to 4.24\n20 rows, 1,000 steps: loss 0.78 variance of these labels 0.78",
    "options": [
      {
        "t": "The learning rate is too high. With 0.01, Adam jumps over the lowest point, so divide it by 10.",
        "why": "Wrong. Then the loss would jump, and it would end at some other number. Here it ends exactly at the variance of the labels. That's what comes out if the model predicts the average for every row."
      },
      {
        "t": "`zero_grad()` stands before `backward()`, so the gradients are deleted before the step.",
        "why": "Wrong. This order is right: delete the old gradients, compute the new ones, take the step. It would be a bug between `backward()` and `step()`."
      },
      {
        "t": "`out` has the shape (100, 1), and the labels have (100,). So the difference is a table of 100 by 100, and each prediction is compared with all 100 labels.",
        "why": "Right. The best answer to all labels at once is their average, so the model predicts that for every row, and the loss ends at the variance. `model(X[i:i + 100]).squeeze(1)` repairs it, and the loss falls to 0.01. PyTorch's own `mse_loss` warns about the two sizes. A loss that you write yourself doesn't."
      },
      {
        "t": "The model is too small. 32 units can't learn a price from five inputs, so add another layer.",
        "why": "Wrong. Even a small network can learn 20 rows by heart. After the repair, this one does: its loss for the 20 rows falls to 0.00."
      }
    ],
    "a": 2,
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-b01"
    ]
  },
  {
    "id": "mle-d01",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "asks": "aieng#d-recsys aieng#d-rank aieng#d-towers",
    "title": "The home page of an events app",
    "minutes": 35,
    "scenario": "An app lists concerts, markets and sports events. 3 million people use it each month. Each month brings 400,000 new events, and an event stays in the app for about 10 days. The home page has 20 places. Today, it shows the most clicked events nearby. Design something better. Say what you predict, how you find candidates, how you rank them, what happens to events that nobody has seen yet, and how you know that it works.",
    "checks": [
      "Says what a good result is, for example a ticket or a save, before naming a model.",
      "Works out the size: about 130,000 events at a time, and far fewer around one person.",
      "Filters by distance, date and free tickets first, then finds a few hundred candidates, then ranks them.",
      "Describes an event by its text, type, price, place and artist, because an event number says nothing about a new event.",
      "Names position bias, and a correction for it.",
      "Keeps some places for new events, so that they get a chance to be clicked at all.",
      "Splits by time, with recall for the candidates and NDCG for the order, against today's page and corrected for the place.",
      "Plans an A/B test over full weeks, with one main number and guardrails.",
      "Takes out sold-out events in the last step, and says what the page shows if a part is late."
    ],
    "model": "Goal: more people find an event that they go to. So I count tickets and saves, not clicks.\n\nI ask\n- How does the app earn money? Say a fee for each ticket.\n- What is logged? What was shown, at which place, and the clicks, saves and tickets.\n- How fast must a change show? Say a minute for sold out, and an hour for a new event.\n\nThe size\n400,000 events a month, for 10 days each, are about 130,000 at a time. Around one person, it's perhaps two thousand in a large city, and thirty in a small town.\n\nCandidates\nFirst a filter: distance, date, tickets left. Then about 300 from three sources: events close to this person's taste, events from places and artists that they saved, and the most saved ones nearby, counted per time shown. In a small town, the filter is enough.\n\nFor the taste, I train two networks, one for the person and one for the event. The event network reads the text, type, price, place and artist. An event number would tell it nothing, because almost every event is new. This way, a new event has a vector as soon as it's listed.\n\nRanking\nA training row is one event shown to one person. A yes is a save or a ticket within two days. I can't wait much longer, because the event is over after ten. Inputs: distance, weekday, days until the event, the price next to what this person paid before, how close the two vectors are, and how earlier events at this place did. I start with boosted trees.\n\nPeople click what stands on top. So the place is an input in training, and when it serves, all events get the same one.\n\nNew events\nTwo of the 20 places go to events with few shows. Otherwise, the page only learns more about what it already likes.\n\nThe last step\nRules: nothing sold out, at most four of one type, a mix of days. If the ranking is late, the page shows the most saved events nearby, from an hour ago.\n\nTest\nI train on eight weeks and test on the ninth. For the candidates, I look at recall at 300. For the order, it's NDCG at 20, against today's page. That page decided what people saw, so I correct the saves and tickets for the place. Then comes an A/B test, split by person, for two or three full weeks, because weekends are different. The main number is saves and tickets per person. Guardrail metrics: the speed of the page, and the share of events that nobody ever sees.\n\nIn steps\nFirst, count saves per time shown, and add the two places for new events. That's quick to build, and a fair baseline. Then the ranking. The two networks come last, because they only pay off in large cities.",
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-d01"
    ]
  },
  {
    "id": "mle-d02",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "topics": [
      "dsml"
    ],
    "area": "Machine learning",
    "asks": "design#mlsystem aieng#d-serve",
    "title": "Stop fake offers before they go live",
    "minutes": 35,
    "scenario": "On a marketplace, people post 200,000 offers a day. About 1 in 500 is fake: the buyer pays and gets nothing. Buyers report it, often weeks later. When somebody posts an offer, the app waits for your answer, and you have 200 milliseconds. Ten people can check 300 offers a day by hand. Design the system. Say what the score decides, which data you train on, how you stay within the time, what the ten people get to see, and how you notice that the tricks have changed.",
    "checks": [
      "Works out the numbers: 400 fakes a day, and only 300 checks.",
      "Gives the score three ways out: publish, hold for a person, block.",
      "Treats an offer without a report as unknown until enough time has passed, and not as a no.",
      "Uses only what was known when the offer was posted, and names an input that would give the answer away.",
      "Measures how many of the checked offers are fake, and not accuracy.",
      "Keeps some checks for offers with a low score, because otherwise nobody sees what the model misses.",
      "Splits the 200 ms, and says what happens if a part is late or the model is down.",
      "Has rules next to the model, for tricks that are already known.",
      "Starts with scores only, before anything is blocked, and gives sellers a way to complain."
    ],
    "model": "Goal: as few tricked buyers as possible, without blocking honest sellers.\n\nThe numbers\n200,000 offers a day, 1 in 500 fake: that's 400 fakes. Ten people check 300. So even a perfect list isn't enough for them, and the clearest cases must be blocked without a person.\n\nI ask\n- What does a mistake cost? Say $150 for a fake, and $3 for a check. Then a check pays off as soon as 1 in 50 is fake.\n- May we hold an offer back? Say for up to a day.\n\nThree ways out\nVery sure: blocked, and the seller can complain. Unsure: held for a person. The rest goes live at once.\n\nTraining data\nA row is one offer, with all inputs as they were when it was posted. A report makes it a yes. No report isn't a no at first, because reports come weeks later. So a row counts as a no only after 45 days. An input such as \"account closed\" stays out, because it's set after the report.\n\nInputs: the text, the price next to similar offers, the age of the account, the offers from this account and phone in the last hour, and if the pictures were used before.\n\n200 milliseconds\n30 for the network, 50 for the inputs, 60 for the model, 10 for the rules, 50 in reserve. The counts of the last hour come from a stream into the online store. Pictures take longer, so they are checked right after the answer, and a bad result takes the offer down. If the model is down, the rules decide alone, and these offers get their score later.\n\nRules and model\nRules catch known tricks within minutes, such as 30 accounts with one phone number. The model finds what is similar, but not the same.\n\nThe 300 checks\n270 go to the highest scores below the block. 30 go to offers with lower scores, drawn at random. Without them, we only ever learn about the fakes that the model finds.\n\nNumbers to watch\nI train on older months and test on a later one. Of the 270 highest scores a day, how many are fake? How many of all fakes are blocked or held? Accuracy is useless here, because \"never fake\" is 99.8% right. Live, I count the dollars lost per 1,000 offers, and the complaints that were right.\n\nWhen the tricks change\nReports come too late as an alarm. So I watch what is there at once: the share of high scores, how often the ten people say \"not fake\", and the inputs. The model is trained again each week, and a new version must beat the old one on the newest labels.\n\nStart\nTwo weeks with scores only. Then the checks. Blocking comes last.",
    "basis": "original",
    "from": [
      "ml-eng-2026-12-24:mle-d02"
    ]
  }
]);
