export const linkedin = 'https://www.linkedin.com/in/saweez-alam/'
export const github = 'https://github.com/saweezalam'
export const email = 'saweezalam90@gmail.com'
export const resumeUrl = '/resume.pdf'
export const resumeFileName = 'Saweez-Alam-Resume.pdf'

export type SkillGroup = { title: string; items: string[] }
export type Job = { company: string; role: string; period: string; body: string; tech: string[] }
export type PreviewLayout = 'portal' | 'inspection' | 'editorial'
export type Project = { title: string; body: string; tech: string[]; layout: PreviewLayout }
export type Step = { title: string; body: string }

export const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Contact'] as const

export const skills: SkillGroup[] = [
  {
    title: 'Frontend engineering',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Redux Toolkit', 'Context API', 'React Router', 'REST APIs', 'Axios'],
  },
  {
    title: 'UI engineering',
    items: ['Design systems', 'Figma-to-code', 'Reusable components', 'Responsive design', 'Accessibility', 'SCSS', 'Material UI', 'Tailwind CSS', 'Bootstrap', 'Styled Components', 'WordPress / ACF'],
  },
  {
    title: 'Engineering practices',
    items: ['Component architecture', 'Performance optimization', 'Code splitting', 'Cross-browser testing', 'Jest', 'Code review', 'UX audits', 'Design handoff', 'Mentoring'],
  },
  {
    title: 'Tools & workflow',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Figma', 'Vercel', 'Firebase', 'GitHub Copilot', 'Cursor', 'Claude'],
  },
]

export const work: Job[] = [
  {
    company: '10Pearls',
    role: 'Staff UX Engineer / Frontend Engineer',
    period: 'Mar 2020 — Present',
    body: 'Lead frontend development for enterprise applications. Build reusable components and shared UI libraries, integrate REST APIs, and work with UX, backend, and product teams. Improve performance through code splitting and lazy loading, review code, and mentor junior developers.',
    tech: ['React.js', 'Next.js', 'TypeScript', 'Redux', 'Context API', 'Axios'],
  },
  {
    company: 'Creative Chaos',
    role: 'Frontend Developer',
    period: 'Aug 2018 — Mar 2020',
    body: 'Translated PSD and Figma designs into responsive, cross-browser interfaces. Built reusable UI components and custom WordPress themes for financial services, insurance, and citizen-science projects.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'SCSS', 'WordPress', 'ACF', 'Pods'],
  },
  {
    company: 'JoChaho.pk',
    role: 'Junior Developer',
    period: 'Sep 2016 — Nov 2016',
    body: 'Maintained live websites, modified WordPress themes and plugins, and diagnosed and fixed bugs.',
    tech: ['WordPress'],
  },
]

export const projects: Project[] = [
  { title: 'Automotive Equipment Management Portal', body: 'The frontend organizes multiple role-based portals in a shared monorepo.', tech: ['React.js', 'TypeScript', 'Material UI', 'SCSS', 'Monorepo'], layout: 'portal' },
  { title: 'Visual Quality Inspection Platform', body: 'Visual quality control platform for automated defect detection and analysis.', tech: ['React.js', 'TypeScript', 'AI/ML'], layout: 'inspection' },
  { title: 'Luxury Real Estate Website', body: 'Custom design system and responsive frontend for a global real estate website.', tech: ['Next.js', 'Styled Components', 'Next Image'], layout: 'editorial' },
  { title: 'Real Estate Investment Website', body: 'Mobile-first frontend for a property portfolio and investor relations content.', tech: ['React.js', 'Gatsby', 'Bootstrap', 'SCSS'], layout: 'editorial' },
  { title: 'Dog Owner Community Website', body: 'Community website connecting dog owners with parks, events, and outdoor activities.', tech: ['React.js', 'Bootstrap', 'SCSS'], layout: 'editorial' },
  { title: 'Affordable Housing Developer Website', body: 'Enterprise website for an affordable housing and real estate development group.', tech: ['React.js', 'WordPress', 'SCSS'], layout: 'editorial' },
  { title: 'Environmental Citizen Science Platform', body: 'Citizen-science platform for tracking litter and sharing community impact data.', tech: ['React.js', 'SCSS', 'Bootstrap'], layout: 'portal' },
  { title: 'Mutual Fund Information Website', body: 'Custom WordPress theme using ACF, Flexbox layouts, and modular SCSS.', tech: ['WordPress', 'ACF', 'Flexbox', 'SCSS'], layout: 'editorial' },
  { title: 'Asset Management Website', body: 'Custom WordPress theme with ACF field groups, Flexbox layouts, and component-level SCSS.', tech: ['WordPress', 'ACF', 'Flexbox', 'SCSS'], layout: 'editorial' },
  { title: 'Life Insurance Website', body: 'Custom WordPress theme with ACF-managed content, Flexbox layouts, and scalable SCSS.', tech: ['WordPress', 'ACF', 'Flexbox', 'SCSS'], layout: 'editorial' },
]

export const approach: Step[] = [
  { title: 'Analyze', body: 'Review Figma for edge cases, interface states, and opportunities to reuse components.' },
  { title: 'Architect', body: 'Plan component hierarchy, state management, and API integration before building.' },
  { title: 'Execute', body: 'Translate the design into responsive, accessible components without losing its details.' },
  { title: 'Optimize', body: 'Improve rendering and bundle size, and refine interactions that affect the user experience.' },
]
