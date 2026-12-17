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

import frontendImg from '../assets/services/frontend.webp'
import fullStackImg from '../assets/services/full-stack.webp'
import webScrapingImg from '../assets/services/web-scraping.webp'
import aiAutomationImg from '../assets/services/ai-automation.webp'

// Photos: free-licence stock from Unsplash (links in content/site-plan.md)
export const services: {
  title: string
  image: string
  alt: string
  description: string
  points: string[] // four each, so every service has the same layout
  tools: string[]
}[] = [
  {
    title: 'Frontend & Web Animation',
    image: frontendImg,
    alt: 'Laptop showing code on a dark desk',
    description: 'Responsive sites, scroll animations and animated landing pages.',
    points: [
      'Responsive layouts for phone, tablet and desktop',
      'Scroll animations with GSAP and ScrollTrigger',
      'Smooth UI motion with Framer Motion',
      'Animated details with Anime.js and Lottie',
    ],
    tools: ['GSAP', 'Framer Motion', 'Anime.js', 'ScrollTrigger', 'Lottie', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Full-Stack Development',
    image: fullStackImg,
    alt: 'Network cables plugged into a server',
    description: 'Complete web apps: frontend, REST API and database, connected end to end.',
    points: [
      'Interfaces built with React and Next.js',
      'REST APIs with Node.js, Express, FastAPI or Django',
      'MongoDB and PostgreSQL databases',
      'User login and protected routes with JWT',
    ],
    tools: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Django', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT'],
  },
  {
    title: 'Web Scraping',
    image: webScrapingImg,
    alt: 'HTML code of a web page in browser developer tools',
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
    image: aiAutomationImg,
    alt: 'White robotic arm and hand',
    description: 'Saving hours on repetitive work with Python scripts and AI-powered workflows.',
    points: [
      'Automate repetitive tasks with Python scripts',
      'Connect apps and services through REST APIs',
      'Serve AI features through FastAPI endpoints',
      'Automate browser tasks with Playwright',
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

// description says what each site is; stack was read from each live site's code.
export const projects: {
  name: string
  url: string
  image: string
  description: string
  stack: string[]
  tone: 'dark' | 'red'
}[] = [
  { name: 'Focus Practice', url: 'https://www.focuspractice.co.uk/', image: focusPracticeImg, description: 'Website for a UK tax and accounting practice, with client sign-in.', stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Django'], tone: 'red' },
  { name: 'SoftBuses', url: 'https://softbuses.com/', image: softbusesImg, description: 'Company website for a software and AI automation agency.', stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Anime.js'], tone: 'dark' },
  { name: 'SureScale Solutions', url: 'https://surescalesolutions.com/', image: surescaleImg, description: 'Website for an agency that helps brands sell on Amazon, TikTok Shop and Shopify.', stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'], tone: 'red' },
  { name: '111 W 57', url: 'https://111w57.com/', image: w57Img, description: 'Website for 111 West 57th Street, a residential tower in New York.', stack: ['Nuxt (Vue)', 'Tailwind CSS', 'GSAP', 'Lenis'], tone: 'dark' },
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
