export const PROJECTS_CONTENT = {
  title: 'Selected Work',
  description:
    'AI retrieval experiments, a searchable chat archive, and a full-stack learning portal.',
  items: [
    {
      id: 'memory-recall-bench',
      title: 'memory-recall-bench',
      featured: true,
      description:
        'I built an open benchmark to test whether chat assistants find the evidence they need and answer correctly. On LongMemEval, keeping only the closest matches beat filling the prompt. On a second benchmark, LoCoMo, the same rule lost, so a setting like this needs testing on your own data.',
      comparison: {
        label: 'Correct answers · Qwen3-4B, 8k tokens',
        results: [
          { label: 'LongMemEval · fill the budget', value: '62.0' },
          { label: 'LongMemEval · keep close matches', value: '68.3' },
          { label: 'LoCoMo · fill the budget', value: '64.4' },
          { label: 'LoCoMo · keep close matches', value: '60.2' },
        ],
      },
      tech: ['Python', 'PyTorch', 'Transformers', 'GitHub Actions'],
      links: [
        { label: 'Benchmark results', href: 'https://github.com/Deepanjal-s/memory-recall-bench/tree/main/results#december-results-on-context-caps' },
        { label: 'Source', href: 'https://github.com/Deepanjal-s/memory-recall-bench' },
        { label: 'Sample audit', href: '/sample-audit.html' },
      ],
    },
    {
      id: 'ai-chat-memory',
      title: 'AI Chat Memory',
      featured: true,
      description:
        'I built a self-hosted chat archive with source-message citations, then used the benchmark to diagnose a ranking problem. BM25 more than doubled the share of questions with all evidence in context at the same 4k-token budget.',
      comparison: {
        label: 'All-evidence recall · 4k tokens',
        results: [
          { label: 'PostgreSQL baseline', value: 28 },
          { label: 'BM25 re-rank', value: 61 },
        ],
      },
      tech: ['TypeScript', 'PostgreSQL', 'BM25', 'RAG'],
      links: [
        { label: 'Read the case study', href: '/case-studies/chat-memory.html' },
        { label: 'Source & setup', href: 'https://github.com/Deepanjal-s/ai-chat-memory' },
      ],
    },
    {
      id: 'threadrecall',
      title: 'threadrecall',
      description:
        'A small memory library for local models. It stores chat messages in SQLite and gives the model a short, dated excerpt instead of filling the prompt. Works from Python, on the command line and as an MCP server.',
      tech: ['Python', 'SQLite', 'BM25', 'MCP'],
      links: [
        { label: 'Source & docs', href: 'https://github.com/Deepanjal-s/threadrecall' },
      ],
    },
    {
      id: 'documind',
      title: 'DocuMind Study Assistant',
      description:
        'A document-question-answering prototype with hybrid retrieval, page citations, quizzes and flashcards. Includes sample notes, offline retrieval fallback and documented tests. Generated answers still require verification against the sources.',
      tech: ['Python', 'Streamlit', 'Gemini', 'RAG'],
      links: [
        { label: 'Source & demo guide', href: 'https://github.com/Deepanjal-s/documind-rag-study-assistant' },
      ],
    },
    {
      id: 'saarthi',
      title: 'Saarthi Personal AI Agent',
      description:
        'A Python agent prototype using Gemini function calling and SQLite for tasks, notes, expenses and memory. Exposes tool-call traces; external calendar integration and desktop notifications remain future work.',
      tech: ['Python', 'Streamlit', 'SQLite', 'Gemini'],
      links: [
        { label: 'Source & setup', href: 'https://github.com/Deepanjal-s/saarthi-personal-ai-agent' },
      ],
    },
    {
      id: 'solar-cycle-25',
      title: 'Solar Cycle 25 forecast',
      description:
        'Sunspot data since 1749 (SILSO): finds every solar cycle, fits the Hathaway cycle shape, and backtests three end-of-cycle forecasters on cycles they never saw. The best (0.43-year average error) dates the start of Cycle 26 to about 2030. Pulls fresh data whenever it is re-run.',
      tech: ['Python', 'NumPy', 'SciPy', 'Kaggle'],
      links: [
        { label: 'Notebook', href: 'https://www.kaggle.com/code/deepanjalshukla95/solar-cycle-25-when-will-it-end' },
      ],
    },
    {
      id: 'wdc-portal',
      title: 'WDC Learning Portal',
      featured: true,
      description:
        'A full-stack portal for NIT Sikkim’s Web Development Cell. Students can follow a UI/UX roadmap, access curated resources, and track completed tasks as they prepare for recruitment.',
      image: {
        src: '/wdc-learning-portal.webp',
        alt: 'WDC Learning Portal welcome and sign-in screen',
        width: 1200,
        height: 500,
      },
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      links: [
        { label: 'Live site', href: 'https://wdc-learning-portal.vercel.app/' },
        { label: 'Source & setup', href: 'https://github.com/Deepanjal-s/wdc-learning-portal' },
      ],
    },
    {
      id: 'street-vendor',
      title: 'Street Vendor Platform',
      description:
        'A hyperlocal food-ordering project with customer, vendor, and delivery-partner workflows. Customers browse menus and place orders; vendors manage menus and incoming orders. Payment integration and real-time tracking remain future improvements.',
      tech: ['React', 'Express', 'MongoDB', 'JWT'],
      links: [
        { label: 'Live site', href: 'https://street-vendor-react-ctae.vercel.app/' },
        { label: 'Source & setup', href: 'https://github.com/Deepanjal-s/street-vendor-react' },
      ],
    },
    {
      id: 'big-oh-no',
      title: 'big-oh-no',
      description:
        'A zero-dependency TypeScript library that catches accidentally quadratic code in tests. Instead of brittle millisecond limits, it measures how running time grows as input doubles and fails when growth exceeds the allowed complexity. Works in Vitest, Jest and node:test.',
      tech: ['TypeScript', 'Vitest', 'Jest', 'Node.js'],
      links: [
        { label: 'Source & docs', href: 'https://github.com/Deepanjal-s/big-oh-no' },
      ],
    },
    {
      id: 'vehicle-tracking',
      title: 'Vehicle Tracking System',
      description:
        'A GPS-tracking prototype pairing a FastAPI backend with a Flutter dashboard. Explores MQTT ingestion, user-to-vehicle assignment, location history, and a map refreshed through polling. The client currently requires local API configuration.',
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'MQTT', 'Flutter'],
      links: [
        { label: 'Backend', href: 'https://github.com/Deepanjal-s/vehicle-tracking-backend' },
        { label: 'Flutter client', href: 'https://github.com/Deepanjal-s/vehicle-tracking-flutter' },
      ],
    },
    {
      id: 'interactive-learning',
      title: 'HTML Interactive Learning',
      description:
        'Browser-based classroom activities with a searchable catalog and embedded activity variations. Includes food-detective and Pythagoras activities, with a documented contribution workflow for expanding the collection.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      links: [
        { label: 'Source & activities', href: 'https://github.com/Deepanjal-s/html_interactive_learning' },
      ],
    },
    {
      id: 'raktkoshika',
      title: 'Raktkoshika',
      description:
        'A blood-request coordination demo with Marathi, Hindi, and English interfaces. Explores caregiver and coordinator workflows using fictional centres and synthetic records. This is a review prototype, not a live medical service.',
      tech: ['React', 'TypeScript'],
      links: [
        { label: 'Source & limitations', href: 'https://github.com/Deepanjal-s/raktkoshika' },
      ],
    },
    {
      id: 'problem-solving',
      title: 'DSA & Problem Solving',
      description:
        'My C/C++ problem-solving practice, covering arrays, hashing, two pointers, sliding windows, and stacks. Working toward NeetCode 150 while strengthening algorithmic reasoning and core computer science fundamentals.',
      tech: ['C', 'C++', 'Data Structures', 'Algorithms'],
      links: [
        { label: 'Browse solutions', href: 'https://github.com/Deepanjal-s/leetcode-solutions' },
      ],
    },
    {
      id: 'portfolio',
      title: 'Developer Portfolio',
      description:
        'This responsive portfolio brings together my projects, skills, and achievements. Built with reusable React components, configurable content, light and dark themes, and direct links to source repositories.',
      tech: ['React', 'Tailwind CSS', 'Vite'],
      links: [
        { label: 'Source code', href: 'https://github.com/Deepanjal-s/Portfolio' },
      ],
    },
  ],
}
