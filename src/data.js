// Edit this file to update the whole site. Nothing else needs touching.

export const profile = {
  handle: 'sammie-web',
  name: 'Samuel Osaherhumwen Amayanevbo',
  alias: 'Sammie Web',
  title: 'Full-Stack Web Developer | Mobile App Developer',
  about:
    'I build fast, user-friendly web and mobile apps, from system design through deployment. I work across React, Next.js, Node, PHP/Laravel, REST APIs, and database-driven products from Benin City, Nigeria.',
  openToWork: true,
  email: 'amayanevbosamuel@gmail.com',
  github: 'https://github.com/Sammie-web',
  portfolio: 'https://sammie-web.vercel.app',
  cv: '/Sammie Resume Updated.pdf',
}

export const skillRows = [
  { dir: 'frontend/', items: 'javascript typescript react next.js tailwind framer-motion' },
  { dir: 'backend/', items: 'node express php laravel rest-apis' },
  { dir: 'data/tools/', items: 'mongodb mysql postgresql git github wix wordpress' },
]

// `live` is a verified public deployment; `repo` links to the matching source.
export const projects = [
  {
    name: 'Neybor',
    kind: 'location-based marketplace',
    status: 'building',
    text: 'A service marketplace launching in Benin City, with map-first discovery, role-based access, and transactional booking assignment to prevent double-booking.',
    stack: ['react native', 'expo', 'laravel', 'mysql'],
    privateRepo: true,
  },
  {
    name: 'AcademiQ',
    kind: 'academic performance platform',
    status: 'complete',
    text: 'A React and Laravel platform with GPA simulation, gamification, and an early-warning system for students at risk.',
    stack: ['react', 'laravel', 'recharts', 'framer motion'],
    repo: 'https://github.com/Sammie-web/academiq',
  },
  {
    name: 'Fraud Detection & Prevention Dashboard',
    kind: 'financial analytics dashboard',
    status: 'complete',
    text: 'A React and Laravel demo for geographic anomaly detection, transaction analytics, risk forecasting, and fraud-operations tooling.',
    stack: ['react', 'tailwind', 'laravel', 'recharts'],
    repo: 'https://github.com/Sammie-web/FraudGuard-AI-Full-Stack-Demo',
  },
  {
    name: 'Amour',
    kind: 'AI couples platform',
    status: 'complete',
    text: 'An AI relationship platform with partner linking, daily check-ins, shared goals, conversation coaching, and notifications.',
    stack: ['javascript', 'php', 'openai'],
    repo: 'https://github.com/Sammie-web/amour',
  },
  {
    name: 'Resume Parser API',
    kind: 'api',
    status: 'building',
    text: 'Parses uploaded resumes into structured JSON, with MongoDB storage, client API keys, rate limits, and a React dashboard.',
    stack: ['node', 'express', 'mongodb', 'react'],
    repo: 'https://github.com/Sammie-web/Resume-Parser',
  },
  {
    name: 'Studybud',
    kind: 'AI lecture notes assistant',
    status: 'building',
    text: 'An in-progress study tool for turning lecture notes and PDFs into AI-generated summaries, flashcards, and quizzes.',
    stack: ['openrouter', 'google gemma'],
    sourcePending: true,
  },
  {
    name: 'Staffroom',
    kind: 'teacher recruitment platform',
    status: 'live',
    text: 'A Nigerian teacher recruitment platform with a responsive React dashboard, mobile-first navigation, and motion design.',
    stack: ['react', 'framer motion'],
    repo: 'https://github.com/staffroom2026-creator/front-end-sr',
    live: 'https://front-end-sr.vercel.app/',
  },
  {
    name: 'FocusLearn',
    kind: 'e-learning platform',
    status: 'live',
    text: 'An e-learning project focused on student retention, with a public web deployment and a separate backend repository.',
    stack: ['react', 'typescript', 'node', 'mongodb'],
    repo: 'https://github.com/Sammie-web/Focus-Learn',
    live: 'https://focus-learn-cyan.vercel.app/',
  },
]

export const experience = [
  {
    role: 'Assistant Full Stack Web Developer',
    org: 'Private Development Team',
    when: 'Mar 2026 – Present',
    text: 'Build and maintain full-stack apps, ship React features and PHP/Laravel backend logic, and contribute to code reviews and sprint planning.',
    stack: ['react', 'php', 'laravel'],
  },
  {
    role: 'Full Stack Web Developer (Contract)',
    org: "D'RANIK TECHS",
    when: 'Sep 2025 – Dec 2025',
    text: 'Delivered a client project end to end, from database design and requirements gathering to responsive React interfaces backed by Laravel APIs.',
    stack: ['react', 'php', 'laravel', 'rest apis'],
  },
  {
    role: 'IT Consultant (Part-time)',
    org: 'Dencosoft Technovation',
    when: 'Oct 2021 – Jul 2023',
    text: 'Analysed client needs and designed IT solutions for healthcare and hospitality, providing ongoing technical support and troubleshooting.',
    stack: ['IT consulting', 'client support', 'troubleshooting'],
  },
  {
    role: 'Freelance Web Developer / Designer',
    org: 'GLAG',
    when: 'May 2021 – Sep 2021',
    text: 'Designed and built customer-friendly Wix and WordPress websites, then handled content updates, performance monitoring, and fixes.',
    stack: ['wix', 'wordpress', 'web design'],
  },
]

export const education = [
  {
    qualification: 'B.Sc. Computer Science',
    institution: 'University of Benin, Benin City',
    when: 'Aug 2026',
  },
  {
    qualification: 'Full Stack Web Developer Certificate',
    institution: 'Complete Computers',
    when: 'Feb 2023',
  },
  {
    qualification: 'SSCE',
    institution: 'Child First Academy, Benin City',
    when: 'Jun 2021',
  },
]

export const stack = [
  { group: 'frontend', items: ['javascript', 'typescript', 'react', 'next.js', 'react native', 'tailwind', 'framer motion'] },
  { group: 'backend', items: ['node', 'express', 'php', 'laravel', 'rest apis', 'mongodb', 'mysql', 'postgresql'] },
  { group: 'tools', items: ['git', 'github', 'vs code', 'wix', 'wordpress', 'openai api', 'openrouter'] },
]

export const principles = [
  'Ship small, ship often. A live page beats a perfect plan.',
  'Keep the UI simple. Less on screen means less to think about.',
  'Write code the next person can read, including future me.',
]
