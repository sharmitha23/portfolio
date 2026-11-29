// kind: 'internship' | 'hackathon' | 'community' | 'collaboration'
// link: optional { label, href } — hidden when null.

export const experience = [
  {
    kind: 'internship',
    org: 'Global Dream Connect',
    role: 'Graphic Designer Intern',
    date: 'Jun – Sep 2026',
    summary:
      'Designed 10+ Instagram carousel posts (1080×1350) in Canva for a student audience, on admissions topics: research guidance, GPA requirements and SOP strategy.',
    points: [
      'Planned each carousel slide by slide, varying composition across slides instead of repeating one template',
      'Turned client-provided copy into multi-slide visual stories that are short and scannable',
      'Kept typography, colour and layout consistent with the brand across every post',
      'Designed a carousel for Zalicy, the company’s own product brand',
    ],
    learned: null,
    link: { label: 'See the carousels', href: '#design' },
  },
  {
    kind: 'hackathon',
    org: 'Junction 2026',
    role: 'Builder · S-Bank challenge',
    date: '2026',
    summary: 'Built OMA, an AI financial coaching app, for S-Bank’s challenge. In a two-person team, I built the entire app: frontend, backend and AI integration.',
    points: [],
    learned: null,
    link: { label: 'OMA case study', href: '/work/oma' },
  },
  {
    kind: 'hackathon',
    org: 'OSC Build 0.1',
    role: 'Frontend developer',
    date: '2026',
    summary: 'Built the patient-intake and triage interface for the AI Triage System, an emergency decision-support tool, in a four-person team.',
    points: [],
    learned: 'Cleared the first selection round',
    link: { label: 'AI Triage case study', href: '/work/ai-triage' },
  },
]

export const certifications = [
  'iStudio — UX Design',
  'IBM SkillsBuild — Data Fundamentals',
  'Cisco — Operating Systems',
  'Saylor — Computer Architecture',
]
