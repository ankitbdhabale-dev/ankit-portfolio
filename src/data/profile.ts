export type SkillGroup = {
  category: string
  description: string
  items: string[]
}

export type ProjectItem = {
  slug: string
  name: string
  badge: string
  description: string
  highlights: string[]
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  liveLabel?: string
}

export type LearningNote = {
  title: string
  detail: string
}

export const profile = {
  name: 'Ankit B Dhabale',
  shortName: 'Ankit Dhabale',
  initials: 'ABD',
  course: 'Computer Science (AI/ML)',
  college: 'Newtoon School of Technology',
  year: 'First-year student',
  email: 'ankitbdhabale2007@gmail.com',
  github: 'https://github.com/ankitbdhabale-dev',
  linkedin: 'https://www.linkedin.com/in/ankit-dhabale-a77ba4431/',
  heroSummary:
    'I’m a first-year CS student studying AI/ML at Newtoon School of Technology. I build web apps to put what I learn into practice, especially tools that make studying a little easier.',
  learningApproach: [
    {
      title: 'Fundamentals first',
      detail: 'I’m working through programming, logic, and math so I can understand the code I write.',
    },
    {
      title: 'Learn by shipping',
      detail: 'Study Buddy gave me a reason to connect a React interface to a Python API.',
    },
    {
      title: 'Calm, usable interfaces',
      detail: 'Focusing on readability, keyboard navigation, and motion that stays out of the way.',
    },
  ] satisfies LearningNote[],
  skills: [
    {
      category: 'Web Development',
      description: 'Building responsive, accessible interfaces with modern frontend fundamentals.',
      items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'AI / ML & Backend',
      description: 'Exploring machine learning concepts alongside Python APIs and document workflows.',
      items: ['Python', 'FastAPI', 'PDF text extraction (pypdf)', 'AI / ML foundations'],
    },
    {
      category: 'UI & Motion Craft',
      description: 'I care about readable layouts, keyboard access, and motion that feels comfortable.',
      items: ['Responsive layouts', 'Semantic HTML', 'GSAP & ScrollTrigger', 'Lenis', 'Three.js & Vanta'],
    },
    {
      category: 'Developer Tools',
      description: 'Everyday tooling for version control, bundling, and component composition.',
      items: ['Git', 'GitHub', 'Vite', 'Component registries'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      slug: 'study-buddy',
      name: 'Study Buddy',
      badge: 'Featured Project · Full-Stack',
      description:
        'An academic companion and PDF study workspace where students can upload study PDFs, ask questions about their material, and review matching passages in a focused chat interface.',
      highlights: [
        'Upload PDFs and extract document text in memory with FastAPI and pypdf',
        'Ask questions and inspect ranked excerpt matches from your study material',
        'Responsive React and Vite workspace built for focused reading',
      ],
      tags: ['React', 'Vite', 'FastAPI', 'Python', 'pypdf'],
      liveUrl: 'https://study-buddy-phi-wine.vercel.app/',
      liveLabel: 'Live Demo',
      repoUrl: 'https://github.com/ankitbdhabale-dev/study-buddy',
    },
    {
      slug: 'portfolio',
      name: 'Personal Portfolio Website',
      badge: 'Personal Project · Frontend',
      description:
        'I built this site with React, TypeScript, Vite, and Tailwind CSS to share my work and practice responsive layouts and interaction design.',
      highlights: [
        'Lenis smooth scrolling synchronized with GSAP ScrollTrigger',
        'Interactive laptop workspace with section navigation and playback controls',
        'Centered, responsive MacBook scroll showcase that respects reduced-motion settings',
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis'],
      liveUrl: '#showcase',
      liveLabel: 'View Showcase',
    },
  ] satisfies ProjectItem[],
}
