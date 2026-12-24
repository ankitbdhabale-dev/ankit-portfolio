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
  disclosure: string
  liveUrl?: string
  repoUrl?: string
  liveLabel?: string
}

export type LearningNote = {
  title: string
  detail: string
}

export const studyBuddyDisclosure = 'Study Buddy was completely built using AI. I do not have knowledge of the underlying code written in it.'
export const portfolioDisclosure = 'This portfolio website was built using AI.'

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
    'I’m a first-year CS student studying AI/ML at Newtoon School of Technology. I’m learning Python, terminal basics, and Git and GitHub basics.',
  learningApproach: [
    {
      title: 'Fundamentals first',
      detail: 'I’m learning Python basics and practicing programming fundamentals.',
    },
    {
      title: 'Project transparency',
      detail: studyBuddyDisclosure,
    },
    {
      title: 'Everyday tools',
      detail: 'I’m practicing terminal navigation, file operations, and Git and GitHub basics.',
    },
  ] satisfies LearningNote[],
  skills: [
    {
      category: 'Python',
      description: 'Basics and core programming.',
      items: ['Python'],
    },
    {
      category: 'CLI Basics',
      description: 'Terminal navigation, file operations, and running scripts.',
      items: ['Terminal navigation', 'File operations', 'Running scripts'],
    },
    {
      category: 'Git & GitHub Basics',
      description: 'Everyday version control and collaboration basics.',
      items: ['Clone', 'Status', 'Add', 'Commit', 'Push', 'Pull', 'Branching', 'PR basics'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      slug: 'study-buddy',
      name: 'Study Buddy',
      badge: 'Featured Project',
      description: 'A study workspace for uploading PDFs, asking questions, and reviewing matching passages.',
      disclosure: studyBuddyDisclosure,
      highlights: [
        'Upload study PDFs',
        'Ask questions about the material',
        'Review matching passages',
      ],
      liveUrl: 'https://study-buddy-phi-wine.vercel.app/',
      liveLabel: 'Live Demo',
      repoUrl: 'https://github.com/ankitbdhabale-dev/study-buddy',
    },
    {
      slug: 'portfolio',
      name: 'Personal Portfolio Website',
      badge: 'Personal Project',
      description: 'A personal website for presenting my work, education, and skills.',
      disclosure: portfolioDisclosure,
      highlights: [
        'Interactive laptop workspace with section navigation and playback controls',
        'Responsive layout with reduced-motion support',
      ],
      liveUrl: '#showcase',
      liveLabel: 'View Showcase',
    },
  ] satisfies ProjectItem[],
}
