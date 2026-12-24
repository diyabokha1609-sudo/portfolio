/**
 * Central portfolio content for Diya Vijay Bhai Bokha.
 * Update projects, email service endpoint, or real social URLs here.
 */

export const PERSONAL = {
  fullName: 'Diya Vijay Bhai Bokha',
  firstName: 'Diya',
  heroHeading: "Hello, I'm Diya.",
  creativeHeadline: 'Turning Ideas Into Digital Experiences.',
  subtitle: 'BCA Student | Aspiring Developer | Exploring AI & Machine Learning',
  education: 'Bachelor of Computer Applications (BCA)',
  status: 'Fresher',
  learning: 'Artificial Intelligence and Machine Learning',
  email: 'diyabokha169@gmail.com',
  aboutLead:
    "Hi, I'm Diya Vijay Bhai Bokha — a Bachelor of Computer Applications (BCA) student drawn to the intersection of thoughtful design, clean code, and intelligent technology.",
  aboutBody: [
    'As a fresher stepping into the world of software development, I enjoy turning curiosity into structured understanding — crafting responsive web interfaces, writing clear logic with Python, and organizing data with SQL.',
    'Right now, my energy is focused on strengthening my core foundations while exploring Artificial Intelligence and Machine Learning to see how intelligent systems can shape genuinely helpful digital experiences.',
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_FACTS = [
  { index: '01', label: 'Full Name', value: 'Diya Vijay Bhai Bokha' },
  { index: '02', label: 'Education', value: 'Bachelor of Computer Applications (BCA)' },
  { index: '03', label: 'Status', value: 'Fresher' },
  { index: '04', label: 'Currently Learning', value: 'Artificial Intelligence & Machine Learning' },
];

export const SKILLS = [
  {
    id: 'html',
    index: '01',
    name: 'HTML',
    domain: 'Web Architecture',
    tagline: 'Semantic structure & accessible digital foundations.',
    accent: 'from-violet-500 via-purple-500 to-fuchsia-500',
    glow: 'rgba(168, 85, 247, 0.34)',
  },
  {
    id: 'python',
    index: '02',
    name: 'Python',
    domain: 'Core Programming',
    tagline: 'Expressive problem-solving & pathway into AI/ML.',
    accent: 'from-blue-500 via-indigo-500 to-purple-500',
    glow: 'rgba(99, 102, 241, 0.34)',
  },
  {
    id: 'sql',
    index: '03',
    name: 'SQL',
    domain: 'Data & Queries',
    tagline: 'Structured relational thinking and organized data.',
    accent: 'from-sky-400 via-blue-500 to-violet-500',
    glow: 'rgba(56, 189, 248, 0.32)',
  },
  {
    id: 'javascript',
    index: '04',
    name: 'JavaScript',
    domain: 'Interactivity',
    tagline: 'Dynamic logic that brings web experiences to life.',
    accent: 'from-purple-500 via-violet-500 to-sky-400',
    glow: 'rgba(124, 58, 237, 0.35)',
  },
];

export const JOURNEY_STEPS = [
  {
    phase: 'PHASE 01',
    title: 'Entering Computer Applications',
    description:
      'Began my Bachelor of Computer Applications (BCA) journey with curiosity about how software, logic, and digital products work behind the screen.',
    tag: 'BCA Foundation',
  },
  {
    phase: 'PHASE 02',
    title: 'Crafting With the Web',
    description:
      'Exploring how HTML and JavaScript combine structure with interactivity to create clean, responsive digital experiences.',
    tag: 'HTML · JavaScript',
  },
  {
    phase: 'PHASE 03',
    title: 'Thinking in Logic & Data',
    description:
      'Developing structured problem-solving habits through Python programming and understanding how relational databases work using SQL.',
    tag: 'Python · SQL',
  },
  {
    phase: 'PHASE 04',
    title: 'Exploring AI & Machine Learning',
    description:
      'Actively learning the foundations of Artificial Intelligence and Machine Learning — moving steadily toward building intelligent digital systems.',
    tag: 'Next Frontier',
    active: true,
  },
];

/**
 * Projects array — leave empty until real projects are completed.
 * Example entry:
 * {
 *   id: 'my-first-project',
 *   title: 'Project Name',
 *   description: 'Short authentic description.',
 *   technologies: ['Python', 'HTML', 'JavaScript'],
 *   image: '/images/project.png',
 *   githubUrl: 'https://github.com/your-username/repo',
 *   liveUrl: 'https://example.com',
 * }
 */
export const PROJECTS = [];

/**
 * Contact & Social configuration.
 * Add ONLY real profile URLs (starting with https://).
 * Empty URLs are automatically hidden from the UI.
 */
export const CONTACT_CONFIG = {
  formEndpoint: '', // Optional POST endpoint (e.g. Formspree / Web3Forms)
  socials: [
    // Example when ready:
    // { name: 'GitHub', key: 'github', url: 'https://github.com/your-username' },
    // { name: 'LinkedIn', key: 'linkedin', url: 'https://linkedin.com/in/your-handle' },
    // { name: 'Instagram', key: 'instagram', url: 'https://instagram.com/your-handle' },
  ],
};
