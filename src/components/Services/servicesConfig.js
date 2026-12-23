export const SERVICES_CONTENT = {
  eyebrow: 'Work with me',
  title: 'AI retrieval and development services',
  description:
    'Fixed-scope, remote work for teams building chat assistants, retrieval-augmented search, or AI features. Each project includes measurements on your data.',
  availability: 'Booking from 10 December 2026',
  offer: 'First two clients: 30% off in exchange for a public case study.',
  email: 'deepanjalshukla720@gmail.com',
  items: [
    {
      id: 'audit',
      name: 'Retrieval audit',
      price: '$250',
      time: '5 days',
      summary:
        'I run your retriever against your conversations (or the LongMemEval benchmark) and measure how often the facts the model needs actually reach its context.',
      deliverables: [
        'Recall report: overall, per question type, per budget',
        'The failing questions, each with the reason it failed',
        'Top three fixes ranked by expected gain',
      ],
      proof: 'Found a ranking bug in a Next.js + Postgres app: answer kept in context 56% → 85% over 479 questions.',
      proofHref: 'https://github.com/Deepanjal-s/memory-recall-bench/tree/main/results',
      sample: { label: 'See a sample audit report', href: '/sample-audit.html' },
    },
    {
      id: 'fix',
      name: 'Fix and ship',
      price: 'from $600',
      time: '1–2 weeks',
      summary:
        'I implement the fixes in your codebase: BM25 re-ranking, hybrid search, embeddings, re-rankers, chunk sizes, plus a retrieval regression test in your CI so it stays fixed.',
      deliverables: [
        'Pull requests with tests',
        'Before/after numbers on the same questions',
        'A CI check that fails if retrieval regresses',
      ],
      proof: 'ai-chat-memory: BM25 re-rank fix took all-evidence recall at 4k from 28% to 61%, guarded by a LongMemEval retrieval test in GitHub Actions.',
      proofHref: 'https://github.com/Deepanjal-s/ai-chat-memory',
    },
    {
      id: 'build',
      name: 'AI feature build',
      price: 'from $400',
      time: '1–2 weeks',
      summary:
        'A small, production-ready AI feature in your React/Next.js, Node or Python app: search over your data, summaries, extraction, automations.',
      deliverables: [
        'Working feature behind your auth',
        'Cost and latency estimate per request',
        'Tests and a short handover doc',
      ],
      proof: 'Open-source evaluation harness with more than 140 tests, real-library adapters (mem0, LlamaIndex) and CI.',
      proofHref: 'https://github.com/Deepanjal-s/memory-recall-bench',
    },
  ],
}

export const CASE_STUDIES = [
  {
    id: 'ai-chat-memory',
    portfolioHref: '/case-studies/chat-memory.html',
    title: 'A chat app that kept losing the answer',
    context: 'Next.js + PostgreSQL chat assistant with long-term memory (ai-chat-memory).',
    problem:
      'Memory search used PostgreSQL ts_rank_cd. It has no inverse document frequency, so long, rambling messages outranked the short one that held the fact.',
    method: [
      'Ran the app’s retrieval against all 479 LongMemEval questions with memory-recall-bench',
      'Read the failing questions to find the pattern (long messages winning)',
      'Replaced the ranking with BM25 re-ranking, then added on-device embeddings',
      'Added a retrieval regression test to GitHub Actions so the fix stays fixed',
      'Audited the remaining misses (81% were found but ranked too low) and added an on-device re-ranker: 61% → 70% all evidence kept',
    ],
    results: [
      { value: '56% → 85%', label: 'answer kept in a 4k context' },
      { value: '163 / 8', label: 'questions fixed / broken' },
      { value: '28% → 61%', label: 'all evidence kept at 4k' },
    ],
    href: 'https://github.com/Deepanjal-s/memory-recall-bench/tree/main/results#case-study-finding-and-fixing-a-ranking-bug-in-a-real-app',
  },
  {
    id: 'locomo-reversal',
    title: 'A rule that won on one benchmark and lost on the next',
    context:
      'Follow-up on LoCoMo (1,527 questions) with a Qwen3-4B reader and judge. I used AI coding assistants for the code and analysis.',
    problem:
      'Keeping only the messages that score close to the best match beat filling an 8k prompt on LongMemEval, 68.3% to 62.0%. Would the same rule win on other data?',
    method: [
      'Committed the plan and the prediction before running it',
      'Ran the same rules with the same reader, judge and 8k budget on LoCoMo',
      'The prediction was wrong: filling the budget won, 64.4% to 60.2%',
      'Tested one explanation by shortening the LongMemEval histories from about 122k to 10k tokens: the lead shrank from 6.3 to 1.3 points and did not reverse',
    ],
    results: [
      { value: '+6.3 pts', label: 'keep fewer vs fill, LongMemEval' },
      { value: '−4.2 pts', label: 'the same rule on LoCoMo' },
      { value: '134 / 198', label: 'fixed / broken on LoCoMo (p=0.023)' },
    ],
    href: 'https://github.com/Deepanjal-s/memory-recall-bench/tree/main/results#december-results-on-context-caps',
  },
  {
    id: 'recall-vs-accuracy',
    title: 'More memory, same answers: what actually helped',
    context: 'Open research on LongMemEval with a Qwen3-4B reader and judge on free Kaggle GPUs.',
    problem:
      'Giving the model 4× more context (4k → 16k tokens) raised recall from 63% to 90%, but answer accuracy stayed flat: the extra messages distract the reader.',
    method: [
      'Measured judged answer accuracy, not just recall, on all 479 questions',
      'Paired per-question comparisons with sign tests, so gains are not noise',
      'Added a cross-encoder re-ranker (bge-reranker-v2-m3) over the top 100 candidates',
      'Kept the context mid-sized (8k) instead of widening it',
    ],
    results: [
      { value: '59.1% → 64.9%', label: 'answer accuracy, best setup in this run' },
      { value: '63 / 35', label: 'fixed / broken vs the old setup (p≈0.006)' },
      { value: '+8.4 pts', label: 'all-evidence recall at 4k' },
    ],
    href: 'https://github.com/Deepanjal-s/memory-recall-bench/tree/main/results#re-ranking-precision-at-small-budgets-all-479-kaggle-gpu',
  },
  {
    id: 'packing-negative',
    title: 'Recall went up, answers did not',
    context: 'Negative result on LongMemEval (479 questions) with a Qwen3-4B reader.',
    problem:
      'Changing how the context is packed (dropping the recent-message window) raised all-evidence recall at 4k from 72.9% to 83.1%. The open question was whether the model would answer better.',
    method: [
      'Ran judged answer accuracy on the same 479 questions before and after the change',
      'Compared answers question by question with a sign test',
      'Repeated the run at an 8k budget (62.6% → 62.0%)',
      'Lesson: recall is not accuracy; measure the answers',
    ],
    results: [
      { value: '72.9% → 83.1%', label: 'all-evidence recall at 4k' },
      { value: '64.3% → 63.3%', label: 'answer accuracy at 4k' },
      { value: '34 / 39', label: 'fixed / broken (p=0.64)' },
    ],
    href: 'https://dev.to/deepanjal_shukla/i-gave-my-chatbot-4x-more-memory-it-answered-no-better-g04',
    hrefLabel: 'Read the write-up',
    links: [{ label: 'Benchmark code and data', href: 'https://github.com/Deepanjal-s/memory-recall-bench' }],
  },
  {
    id: 'arktype-1726',
    title: 'Fixing ISO-8601 date validation in arktype',
    context: 'Open-source contribution to arktype, a TypeScript validation library.',
    problem:
      'string.date.iso accepted days that do not exist, and .parse rolled them into the next month (issue #1726).',
    method: [
      'Reproduced the bug and found the cause: the ISO regex only bounded the day to 01–31',
      'Wrote per-month day ranges with a leap-year check into the regex, so the JSON Schema pattern still works',
      'Added tests that failed before the fix and ran an exhaustive fuzz of the new regex',
      'The maintainer merged the fix upstream as a co-authored commit',
    ],
    results: [
      { value: '#1726', label: 'issue fixed' },
      { value: 'c4cab7a', label: 'co-authored commit, Nov 2026' },
      { value: '3.0.0 beta', label: 'shipped in' },
    ],
    href: 'https://github.com/arktypeio/arktype/issues/1726',
    hrefLabel: 'See the issue',
  },
  {
    id: 'mealie-9164',
    title: 'Naming checkboxes for screen readers in mealie',
    context: 'Open-source contribution to mealie, a self-hosted recipe manager.',
    problem:
      'Screen readers got no name for the checkboxes beside ingredients and shopping-list items, so a listener could not tell which item a box belonged to (issue #9159).',
    method: [
      'Gave each checkbox a label with the same text its row shows, including the recipe scale',
      'Found the same gap in two more components and fixed them too',
      'Wrote tests that mount the real checkbox and fail without the fix',
      'The maintainers merged the pull request',
    ],
    results: [
      { value: '#9159', label: 'issue fixed' },
      { value: '4', label: 'components fixed' },
      { value: '#9164', label: 'merged 28 Nov 2026' },
    ],
    href: 'https://github.com/mealie-recipes/mealie/pull/9164',
    hrefLabel: 'See the pull request',
  },
]
