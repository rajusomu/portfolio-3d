export interface ProfileLink {
  label: string
  url: string
}

export const profile = {
  name: 'Raju Somu',
  title: 'Lead Product Designer',
  bio: 'Product designer with 9+ years of experience leading design for complex B2B and enterprise SaaS platforms across fintech, health-tech, and AI. I specialize in workflow-driven systems, design systems, and digital transformation — translating complex business and technical requirements into clear, scalable product experiences used by thousands of users.',
  email: 'raju1480@gmail.com',
  phone: '+91-8886414740',
  resumeUrl: '/resume.pdf',
  links: [
    { label: 'Dribbble', url: 'https://dribbble.com/rajusomu' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/rajusomu' },
  ] satisfies ProfileLink[],
}
