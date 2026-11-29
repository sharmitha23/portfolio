// ─────────────────────────────────────────────────────────────
// DESIGN WORK — image-led collection.
// Export each slide from Canva as JPG/WebP and drop it in
// /public/design/<slug>/01.jpg, 02.jpg … (numbering = `slides`).
// The first image is the cover. Missing files show a placeholder.
// aspect: CSS aspect-ratio of one slide, e.g. '4/5' (1080×1350).
// ─────────────────────────────────────────────────────────────

const gdc = 'Global Dream Connect'

export const designCategories = ['All', 'Carousels', 'LinkedIn']

const ig = (size) => `Instagram carousel · ${size}`

export const designWorks = [
  {
    slug: 'portfolio-mistakes',
    ext: 'png',
    title: 'Portfolio Mistakes Costing You Opportunities',
    category: 'Carousels',
    client: gdc,
    format: 'Carousel · 1200×628',
    aspect: '1200/628',
    slides: 7,
    featured: true,
  },
  { slug: 'rushed-sop', ext: 'png', title: 'That Rushed SOP Isn’t the Real Mistake', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'information-vs-direction', ext: 'png', title: 'Information vs Direction', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'good-vs-weak-topic', ext: 'png', title: 'The Difference Between a Good Topic and a Weak Topic', category: 'Carousels', client: gdc, format: ig('1080×1080'), aspect: '1/1', slides: 4 },
  { slug: 'profile-not-built-12th', ext: 'png', title: 'Your Profile Isn’t Built in 12th Grade', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'gpa-not-whole-story', ext: 'png', title: 'Your GPA Is Not Your Whole Story', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'learning-research-alone', ext: 'png', title: 'The Problem with Learning Research Alone', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 5 },
  { slug: 'dont-pick-university', ext: 'png', title: 'Don’t Pick a University Yet', category: 'Carousels', client: gdc, format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'zalicy-spreadsheet', ext: 'png', title: 'Your Spreadsheet Isn’t Enough Anymore', category: 'Carousels', client: 'Zalicy · Global Dream Connect', format: ig('1080×1350'), aspect: '4/5', slides: 6 },
  { slug: 'research-clear', ext: 'png', title: 'Making Research Clear, Structured, and Accessible', category: 'LinkedIn', client: gdc, format: 'LinkedIn post · launch announcement', aspect: '1/1', slides: 1 },
]

// ext: file type of the slides — 'png' (sharpest for text-heavy designs) or 'jpg' (default).
export const slidePath = (work, i) => `/design/${work.slug}/${String(i + 1).padStart(2, '0')}.${work.ext || 'jpg'}`
