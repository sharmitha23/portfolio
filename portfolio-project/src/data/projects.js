// ─────────────────────────────────────────────────────────────
// PROJECTS — add a new object to this array and it appears on the
// home index and gets its own page at /work/<slug>.
//
// type:    'hackathon' | 'uiux' | 'software' | 'experimental'
//          (each type gets its own case-study layout + colour)
// status:  'deployed' | 'source' | 'in-development' | 'TODO'
// live:    only shown when it's a real URL (not null / TODO)
// github:  same rule
// images:  files in /public/projects/<slug>/ — e.g.
//          { src: '/projects/oma/01.jpg', caption: 'Dashboard' }
//          Until you add some, a generated cover + placeholder shows.
// Strings starting with "TODO" render as visible placeholders.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'oma',
    title: 'OMA',
    tagline: 'Your money. Your understanding.',
    type: 'hackathon',
    event: 'Junction 2026 · S-Bank challenge',
    year: '2026',
    status: 'deployed',
    live: 'https://oma-4qvl.onrender.com/',
    github: 'https://github.com/sharmitha23/oma-sbank',
    team: 'Two-person team',
    role: 'Full-stack developer — built the entire app',
    overview:
      'An AI-powered personal financial coaching app built for S-Bank’s challenge at Junction 2026. OMA helps people understand their own money, rather than just showing them numbers.',
    purpose:
      'People can see their balance and transactions, but not what they mean: why money runs out before payday, which habits cost the most, or how much is actually safe to spend. OMA explains the numbers the way a friend who is good with money would — in Finnish, Swedish or English.',
    built: [
      'Three baskets: every expense sorted into fixed essentials, occasional essentials or everyday spending — and OMA asks when it is unsure instead of guessing',
      'A step-by-step “safe to spend” pay-cycle budget, capped by the real account balance',
      'Ask OMA: natural-language questions answered with charts and a “Show the math” panel',
      'Pay-cycle insight, what-if savings goals and comparison with S-Bank customers the same age',
      'Guardrails: the AI never does arithmetic — it calls 16 deterministic engine tools, every € figure is checked, and an offline rule engine answers if the model is unavailable',
    ],
    contributions: [
      'Built the entire app myself — frontend, backend and AI integration',
      'Mobile-first React frontend with hand-built SVG charts, in Finnish, Swedish and English',
      'FastAPI + pandas financial engine that computes every figure and the vetted advice',
      'AI coaching layer: tool calling, a figure-level grounding check and an offline fallback',
      'Deployed the live demo on Render',
    ],
    stack: ['React', 'Vite', 'SVG charts', 'Python', 'FastAPI', 'pandas', 'Claude API', 'LLM tool calling', 'Render'],
    outcome: null,
    imageLayout: 'phone',
    images: [
      { src: '/projects/oma/home-fi.png', caption: 'Home — safe to spend (Finnish)' },
      { src: '/projects/oma/safe-to-spend-fi.png', caption: 'How safe-to-spend is calculated, step by step' },
      { src: '/projects/oma/ask-payday-fi.png', caption: 'Ask OMA — “Why do I run out before payday?”' },
      { src: '/projects/oma/pay-cycle-peers-en.png', caption: 'Pay-cycle spending and people your age (English)' },
      { src: '/projects/oma/next-steps-fi.png', caption: 'Vetted next steps' },
      { src: '/projects/oma/debt-guard-sv.png', caption: 'Safety guard for debt questions (Swedish)' },
    ],
  },
  {
    slug: 'ai-triage',
    title: 'AI Triage System',
    tagline: 'AI-assisted emergency triage and resource allocation',
    type: 'hackathon',
    event: 'OSC Build 0.1',
    year: '2026',
    status: 'deployed',
    live: 'https://ai-triage-system-three.vercel.app/',
    github: 'https://github.com/tanvirkashyap/AI_triage_system',
    team: 'Four-person team',
    role: 'Frontend developer',
    overview:
      'A clinical decision-support tool for emergencies and mass-casualty situations. It takes a patient’s vitals and symptoms, produces a criticality score, classifies severity (stable, moderate, critical), ranks patients in a live queue and helps allocate ICU beds — recommending alternate hospitals when one overflows. I built the React frontend that sits in front of the team’s model.',
    purpose: 'In a surge, hospitals and first responders have more patients than beds and seconds to decide. The system helps them prioritise consistently — it supports clinical judgement, it does not replace it.',
    built: ['Patient intake form for vitals, symptoms and pain level', 'Live, ranked patient queue with severity and category', 'Dashboard for the overall triage picture', 'API service layer connecting to the FastAPI scoring backend'],
    contributions: [
      'Built the patient-intake and triage interface from scratch — patient form, ranked patient list, dashboard and API service',
      'Designed a scannable layout so medical staff can spot critical cases at a glance',
      'Redesigned the UI with a medical-blue theme in a second iteration',
      'Git branching workflow for the team — every frontend change went in through a feature branch and pull request',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'FastAPI', 'scikit-learn', 'Vercel'],
    outcome: 'Cleared the first selection round at OSC Build 0.1.',
    images: [],
  },
  {
    slug: 'resumeiq',
    title: 'AI Resume Analyzer',
    tagline: 'Resume scoring and job matching',
    type: 'software',
    status: 'source',
    live: null,
    github: 'https://github.com/tanvirkashyap/resume_analyzer',
    team: 'Four-person team',
    role: 'Frontend developer',
    overview:
      'A resume analyser with a three-part architecture: a React frontend, a Java Spring Boot backend and a Python FastAPI machine-learning service, plus a Selenium-based job scraper.',
    purpose: 'Upload a resume and see how well it matches a role: a match score, the keywords you already have, the ones you are missing, and specific suggestions for what to add.',
    built: ['Responsive screens for resume upload, job search and results', 'Dashboards for resume score, job-match percentage and skill-gap suggestions', 'React + Vite + Tailwind frontend', 'Integration with Spring Boot API and FastAPI ML service (PDF parsing with pdfplumber, NLP with spaCy, scoring with scikit-learn)', 'Selenium job-scraper integration for LinkedIn and Indeed listings'],
    contributions: [
      'Owned the frontend end to end',
      'Debugged API field-name mismatches between services',
      'Fixed the ML mapping, scraper, scoring and suggestion logic',
      'Resolved the team’s Git workflow issues',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'Spring Boot', 'FastAPI', 'spaCy', 'scikit-learn', 'Selenium'],
    images: [],
  },
  {
    slug: 'discipline-app',
    title: 'Discipline',
    tagline: 'A habit and goal dashboard',
    type: 'software',
    status: 'source',
    live: null,
    github: 'https://github.com/sharmitha23/discipline-app',
    role: 'Solo — concept to build',
    overview: 'A personal habit and goal-tracking dashboard (working name “Dayo”), conceptualised and built independently in React. Log each day, then see your consistency as charts and a calendar heatmap.',
    purpose: 'A tracker I actually wanted to use — quick to log, honest about streaks.',
    built: ['Daily log for habits, sleep and water', 'Analytics with Chart.js charts and a calendar heatmap', 'Light / dark theme, with everything saved in the browser via localStorage'],
    contributions: ['Designed and built the whole project'],
    stack: ['React', 'JavaScript', 'Chart.js', 'CSS', 'localStorage'],
    images: [],
  },
  {
    slug: 'reaction-speed',
    title: 'Reaction Speed',
    tagline: 'How fast are you, really?',
    type: 'experimental',
    status: 'deployed',
    live: 'https://sharmitha23.github.io/Reaction-Speed-Game/',
    github: 'https://github.com/sharmitha23/Reaction-Speed-Game',
    role: 'Solo project',
    overview: 'A browser reaction-speed tester with randomised colour prompts, several difficulty levels and real-time response measurement.',
    purpose: 'A small experiment in timing, feedback and making waiting feel tense.',
    built: ['Randomised colour prompts', 'Easy, Medium and Hard difficulty levels', 'Real-time response measurement, average time and attempt count', 'Best score saved with localStorage', 'Animated gradient background and glass UI'],
    contributions: ['Designed and built the whole project'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    images: [],
  },
]

export const typeMeta = {
  hackathon: { label: 'Hackathon', accent: '#ff5a2b', code: 'HX' },
  uiux: { label: 'UI/UX Case Study', accent: '#9db4ff', code: 'UX' },
  software: { label: 'Software', accent: '#d8d4cb', code: 'SW' },
  experimental: { label: 'Experiment', accent: '#c6f24e', code: 'EX' },
}

export const statusMeta = {
  deployed: { label: 'Live', dot: '#6ee7a0' },
  source: { label: 'Source on GitHub', dot: '#d8d4cb' },
  'in-development': { label: 'In development', dot: '#ffb547' },
  TODO: { label: 'Status — to add', dot: '#555' },
}
