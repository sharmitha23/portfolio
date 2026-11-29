// ─────────────────────────────────────────────────────────────
// Anything starting with "TODO" renders as a visible dashed
// placeholder on the site. Replace it with real content.
// Set a link to null to hide its button entirely.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Sharmitha',
  lastName: 'Selvakumar',
  location: 'Bangalore, India',
  education: 'B.Tech Computer Science · REVA University · Class of 2028',
  // Put your photo at /public/portrait.jpg (portrait orientation, ~1200px tall).
  portrait: '/portrait.jpg',
  roles: ['Frontend Development', 'UI/UX Design', 'Graphic Design'],
  intro:
    'I build interfaces in React and design for screens and feeds — usually both on the same project. Most of my work starts as a layout problem and ends as working code.',
  about: [
    'I’m a Computer Science undergraduate at REVA University in Bangalore. In team projects and hackathons I’m usually the person who owns the frontend: turning a backend, a model or a rough idea into something people can actually use.',
    'Outside code, I design. I’ve made Instagram carousels, logos and LinkedIn content for real audiences, which taught me that a layout has about a second to earn attention — and that the same is true of an interface.',
    'I care about the space between those two: how something is built, and how it looks and feels once it is.',
  ],
  interests: ['Interface systems', 'Editorial layout', 'Typography', 'Creative technology', 'Data visualisation'],
  links: {
    email: 'sharmithass.23@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sharmitha-selvakumar-837787344/',
    github: 'https://github.com/sharmitha23',
    resume: '/Sharmitha-Selvakumar-Resume.pdf', // e.g. '/Sharmitha-Selvakumar-Resume.pdf' (put the file in /public)
    other: [], // e.g. [{ label: 'Behance', href: 'https://…' }]
  },
}

export const isTodo = (v) => typeof v === 'string' && v.startsWith('TODO')
