export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  monogram: 'HN',
  fullName: 'Himananda Jaisubodh Nair',
  role: 'Frontend Web Developer',
  heroHeading: "Hi, I'm Himananda Jaisubodh Nair.",
  heroTitle: 'Frontend Developer crafting clean and meaningful digital experiences.',
  heroSupporting:
    "I'm passionate about building thoughtful, accessible, and performant web interfaces where clear typography, structured layouts, and subtle interaction details work together effortlessly.",
  email: 'himananda.nair@example.com',
  location: 'India',
  availability: 'Open to frontend roles & select collaborations',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Approach',
    value: 'Minimalism with purpose',
    detail: 'Every element earns its place through clarity and usability.',
  },
  {
    label: 'Craft',
    value: 'Component architecture',
    detail: 'Reusable, maintainable React systems with predictable state.',
  },
  {
    label: 'Standard',
    value: 'Accessibility & speed',
    detail: 'Semantic HTML, keyboard navigation, and fast load times.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Core Frontend',
    description: 'Foundational languages and frameworks for modern web applications.',
    items: ['React', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Styling & UI Systems',
    description: 'Translating editorial typography and spacing into scalable interfaces.',
    items: ['Design Systems', 'CSS Architecture', 'Responsive Layout', 'Tailwind CSS', 'Figma'],
  },
  {
    category: 'Engineering & Quality',
    description: 'Workflows and practices that keep interfaces reliable and fast.',
    items: ['Vite', 'Git & GitHub', 'REST APIs', 'Web Accessibility (WCAG)', 'Performance Optimization'],
  },
];

export const PROJECTS = [
  {
    id: 'kanso-notes',
    title: 'Kanso — Editorial Note Workspace',
    year: '2026',
    category: 'Web Application',
    description:
      'A distraction-free markdown writing environment designed around calm typography, keyboard-first navigation, and instant local persistence.',
    stack: ['React', 'TypeScript', 'CSS Modules', 'LocalStorage'],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
  {
    id: 'forma-ui',
    title: 'Forma — Minimalist Component Kit',
    year: '2025',
    category: 'Design System',
    description:
      'A lightweight React UI library featuring accessible primitives—dialogs, menus, and form controls—built with strict WCAG contrast and focus management.',
    stack: ['React', 'ARIA Primitives', 'Vite', 'Storybook'],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
  {
    id: 'atelier-weather',
    title: 'Atelier — Calm Weather & Daylight',
    year: '2025',
    category: 'Frontend Interface',
    description:
      'An understated weather and golden-hour dashboard presenting hourly forecasts, UV indices, and sunrise timelines in an editorial grid.',
    stack: ['React', 'Open-Meteo API', 'Responsive Grid', 'SVG Charts'],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
  {
    id: 'folio-archive',
    title: 'Monograph — Curated Reading Tracker',
    year: '2024',
    category: 'Personal Tool',
    description:
      'A clean catalog for tracking essays, design books, and reading notes with instant filtering, tag organization, and minimalist list/grid views.',
    stack: ['JavaScript', 'React', 'CSS Variables', 'Fuse.js'],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
];
