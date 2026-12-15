// Site content. Source of truth: content/profile.md — keep the two in sync.

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Skills', href: '#skills' },
]

export const hero = {
  name: ['Muhammad Rafay', 'Bin Asif'], // one entry per headline line
  role: 'Full-Stack Developer',
  tagline: 'Building interactive web apps with smooth animations and solid backends.',
  location: 'Bahawalpur, Pakistan',
  education: 'BS Computer Science, IUB',
  languages: 'Urdu, English',
  github: 'https://github.com/rafayasif06',
}

export const services: { title: string; description: string; points?: string[]; tools: string[] }[] = [
  {
    title: 'Frontend & Web Animation',
    description: 'Responsive sites, scroll animations and animated landing pages.',
    tools: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'ScrollTrigger', 'Framer Motion', 'Lottie', 'Anime.js'],
  },
  {
    title: 'Full-Stack Development',
    description: 'Frontend, REST API and database, connected end to end.',
    tools: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Django', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT'],
  },
  {
    title: 'Web Scraping',
    description: 'Turning website data into clean, structured datasets you can use.',
    points: [
      'Extract data from websites into clean tables',
      'Clean and organize the data with Pandas',
      'Export to CSV, Excel or JSON',
      'Reusable scripts you can run again anytime',
    ],
    tools: ['Python', 'Playwright', 'BeautifulSoup', 'Pandas', 'NumPy'],
  },
  {
    title: 'AI Automation',
    description: 'Saving hours on repetitive work with Python scripts and AI-powered workflows.',
    points: [
      'Automate repetitive tasks with Python scripts',
      'Connect apps and services through REST APIs',
      'Serve AI features through FastAPI endpoints',
    ],
    tools: ['Python', 'Playwright', 'FastAPI', 'REST APIs', 'Pandas'],
  },
]

// Most recent first. Where the end date is not confirmed yet, only the start date is shown.
export const experience = [
  {
    role: 'AI Automation & Web Scraping',
    company: 'Freelance',
    date: 'Jan 2025 ',
    points: [
      'Web scrapers that turn website data into clean, structured datasets',
      'Data cleaning and export to CSV, Excel or JSON',
      'Python scripts that automate repetitive tasks',
      'Connecting apps and services through REST APIs',
    ],
    tags: ['Python', 'Playwright', 'BeautifulSoup', 'Pandas', 'FastAPI', 'REST APIs'],
  },
  {
    role: 'Software Engineer',
    company: 'SoftBuses',
    date: 'Nov 2024',
    points: [
      'Built React.js and Next.js interfaces',
      'Responsive layouts and UI animations',
      'Reusable components',
      'Frontend API integration',
      'Improved page structure and user interactions',
    ],
    tags: ['React.js', 'Next.js'],
  },
  {
    role: 'Full Stack Developer (freelance)',
    company: 'Upwork | Fiverr',
    date: 'Sep 2024',
    points: ['Freelance full-stack web development projects'],
    tags: ['Full-Stack', 'Web Development'],
  },
]

import focusPracticeImg from '../assets/projects/focuspractice.webp'
import softbusesImg from '../assets/projects/softbuses.webp'
import surescaleImg from '../assets/projects/surescalesolutions.webp'
import w57Img from '../assets/projects/111w57.webp'

// description, stack and role are still to be confirmed in content/profile.md — left empty on purpose.
// Cards show "Details coming soon" for empty fields, so nothing made-up appears.
export const projects: {
  name: string
  url: string
  image: string
  description: string
  stack: string[]
  role: string
  tone: 'dark' | 'red'
}[] = [
  { name: 'Focus Practice', url: 'https://www.focuspractice.co.uk/', image: focusPracticeImg, description: '', stack: [], role: '', tone: 'red' },
  { name: 'SoftBuses', url: 'https://softbuses.com/', image: softbusesImg, description: '', stack: [], role: '', tone: 'dark' },
  { name: 'SureScale Solutions', url: 'https://surescalesolutions.com/', image: surescaleImg, description: '', stack: [], role: '', tone: 'red' },
  { name: '111 W 57', url: 'https://111w57.com/', image: w57Img, description: '', stack: [], role: '', tone: 'dark' },
]

export const workflow = [
  { title: 'Understand', text: 'Requirements and the goal you want to reach.' },
  { title: 'Review', text: 'The design reference and the scope of work.' },
  { title: 'Agree', text: 'Budget, deadline and deliverables, before any work starts.' },
  { title: 'Build', text: 'In phases, with regular updates along the way.' },
  { title: 'Deliver', text: 'The finished work, with revisions within the agreed scope.' },
]

// From content/profile.md section 6.
export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'React Router'] },
  { group: 'Animation', items: ['GSAP', 'ScrollTrigger', 'Framer Motion', 'Anime.js', 'Lottie', 'SVG/CSS animation'] },
  { group: 'Languages', items: ['JavaScript', 'Python', 'C++', 'Java'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Django', 'REST APIs'] },
  { group: 'Databases', items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'SQLAlchemy'] },
  { group: 'Auth', items: ['JWT', 'OAuth', 'bcrypt', 'Cookie sessions'] },
  { group: 'Data', items: ['NumPy', 'Pandas'] },
  { group: 'Scraping & Automation', items: ['Playwright', 'BeautifulSoup'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'npm', 'Vercel', 'pgAdmin', 'Uvicorn'] },
]

export const contact = {
  email: 'rafayasif1129@gmail.com',
  location: 'Bahawalpur, Pakistan',
  links: [
    { label: 'GitHub', handle: '@rafayasif06', href: 'https://github.com/rafayasif06' },
    { label: 'LinkedIn', handle: 'muhammad-rafay-bin-asif', href: 'https://www.linkedin.com/in/muhammad-rafay-bin-asif/' },
  ],
}
