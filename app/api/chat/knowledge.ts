// Public-facing summaries from Ansh's GitHub and portfolio discussions, December 2026.
// Keep raw chats, credentials and unpublished repository details out of these notes.
const notes = [
  {
    match: /\b(history|timeline|journey|progress\w*|evolv\w*|evolution|previous\w*|earl\w*|past|start\w*|used to|background|over time|recent\w*|latest|before|202[56]|learning now|these days|lately|growth)\b/i,
    facts: `Use these three periods for a timeline. The earliest documented work may not be Ansh's first work.
- 2025 — Ansh led a team building a rail scheduling prototype and volunteered on the Kalki Foundation website. He started EduNeev in November.
- Early 2026 — He worked on EduNeev through February, Let's Bunk in March and CampusBite in April.
- Late 2026 — He matched business records for Amazon ML, practiced ML in Python and solved algorithm problems in C++. He personalized this portfolio in December.`,
  },
  {
    match: /\b(rail\w*|sih|hackathons?|lead\w*|team\w*|infrastructure|optimization|genkit)\b/i,
    facts: "Railway is an earlier Smart India Hackathon prototype with scenario controls and performance indicators. Railways contains RailFlow Optimizer. Count these as one line of work. The controller reviews suggested actions using sample data. There is no evidence of deployment by Indian Railways.",
  },
  {
    match: /\b(amazon|entity|resolution|record matching|blocking|normali[sz]\w*|recall|precision|fuzzy|metrics?|trade.?offs?|results?|accuracy|benchmark\w*|data matching|businesses|measur\w*)\b/i,
    // Amazon-ML/part3_m555_blocking_tradeoff_handoff.md, executive evidence summary
    facts: "Amazon ML tested blocking, which shortlists possible matches before comparing records in detail. Adding rule set M5.2 to M4 at threshold 250 raised candidate-pair recall from 39.0% to 67.8% for source 2 and 38.3% to 65.9% for source 3. The fixed 20% validation split had 441,365 source-1 entities. Broader shortlists cost more comparisons. These percentages measure true pairs retained for comparison. Final accuracy, F0.5 and leaderboard rank are unknown.",
  },
  {
    match: /\b(bunk|attendance|lab\w*|holidays?|bugs?|debug\w*|test\w*|edge cases?|mistakes?|fix\w*|tricky|challenges?|difficult\w*)\b/i,
    facts: "Let's Bunk had a lab-day counting error. A regression test covers six regular lectures plus one lab worth two lectures. That day should count as eight. A separate safeguard uses the low end of an attendance range. The 91/100 score measures site experience, never calculation accuracy. The project's purpose is known, but personal attendance anecdotes are unverified.",
  },
  {
    match: /\b(campus\s?bite|innovex|canteen|food|orders?|queue\w*|lunch|fastapi|sqlite|fallback|preorders?)\b/i,
    facts: "CampusBite (innovex--2, April 2026) is a campus canteen prototype aimed at shorter lunch queues. Students preorder before noon, vendors update order status and students collect by token. It includes menu editing and order analytics. React, Vite and TypeScript power the UI. FastAPI and SQLite handle orders. Gemini suggests meals with a rule-based fallback using order history and time. Individual team roles and real wait-time savings are unknown.",
  },
  {
    match: /\b(ml|machine learning|data science|scikit|coursework|experiments?|exercises?|classification|regression|svm|pca|lda|dbscan|k.?means|cluster\w*|forest|q.?learning|reinforcement|grid\s?world|titanic|python|practicals?)\b/i,
    facts: "ML contains 11 Python learning exercises. Examples include Titanic data preparation, PCA and LDA, housing price regression, polynomial regression, L1 and L2 regularization, precision, recall and F1, linear versus RBF SVMs on Iris, K-means, DBSCAN, logistic regression versus random forest, and a Q-learning agent in a 4 by 4 grid. Describe them as practice.",
  },
  {
    match: /\b(oops?|object.oriented|java|dsa|data structures?|leetcode|algorithms?|competitive|practice|coursework|problem.solving|programming)\b|c\+\+/i,
    facts: "The public oops repository contains Java OOP exercises such as ATM, library, shopping and student record programs. Ansh also practices algorithms in C++ with arrays, strings and trees. The 100+ LeetCode figure describes total problems solved.",
  },
  {
    match: /\b(portfolio|ask me|chat\w*|assistant|llms?|gemini|nvidia|design|ui|ux|feedback|interface|personaliz\w*|train\w*|fine.tun\w*)\b/i,
    facts: "Ansh adapted an existing macOS-style portfolio with coding assistance. He asked to align the greeting with the dock, improve font and icon readability, and open project details from each folder. He wanted scannable chat replies with one bullet per project. This Next.js and TypeScript app uses React and GSAP. Ask Me selects relevant portfolio notes at request time and streams answers from Gemini with NVIDIA as backup. No custom model training is involved.",
  },
  {
    match: /\b(stock\w*|trad\w*|financ\w*|fork\w*|prediction models?)\b/i,
    facts: "Stock-Prediction-Models is a fork of huseinzol05/Stock-Prediction-Models. Credit the upstream author. Any changes by Ansh are unknown.",
  },
  {
    match: /\b(intern\w*|roles?|hire|hiring|career|goals?|jobs?|opportunit\w*|looking for|strengths?|fit|available|availability)\b/i,
    facts: "Ansh has expressed interest in software engineering internships, especially building full-stack applications and integrating AI APIs. His studies and entity matching work are also relevant to applied ML. Current availability, start date and employment offers are unknown.",
  },
];

// An inventory request needs the broader context, including attribution for the fork.
const inventory = /\b(github|repos?|repositories|repository|open.source|codebases?|other work|other projects?|outside|else|beyond|additional|side projects?)\b/i;

const publicRepos = `Public repository index, December 2026. Each entry links a repository to its purpose.
- Railway and Railways — rail prototypes, grouped under RailFlow Optimizer
- Amazon-ML — Business Entity Resolution
- School-Management-System — EduNeev
- innovex--2 — CampusBite
- Portfolio — this site
- ML and oops — Python scripts and Java practice respectively
- Stock-Prediction-Models — upstream fork
- Anshsrivastavaaa — profile README`;

export function relevantNotes(question: string, recentExchange: string) {
  // Only these curated strings can enter the system prompt, even on follow-ups.
  const context = question + "\n" + recentExchange;
  const includeInventory = inventory.test(context);
  const selected = notes
    .filter(note => includeInventory || note.match.test(context))
    .map(note => note.facts);
  if (includeInventory) selected.push(publicRepos);
  return selected;
}
