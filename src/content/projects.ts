export interface Project {
  id: string
  title: string
  role: string
  description: string
  tags: string[]
  link?: string
}

export const projects: Project[] = [
  {
    id: 'koinx',
    title: 'KoinX',
    role: 'Lead Product Designer',
    description:
      'Crypto tax & accounting platform for investors and tax professionals. Led design for a multi-role fintech platform — simplifying complex tax and compliance logic into clear dashboards and guided workflows, and designing internal admin & CMS tools for content, crypto listings, and calculators.',
    tags: ['Fintech', 'Crypto Tax', 'Design System', 'CMS'],
    link: 'https://www.koinx.com/',
  },
  {
    id: 'futureforward',
    title: 'FutureForward',
    role: 'Senior Product Designer',
    description:
      'AI-assisted education & research planning platform for students and mentors. Designed the end-to-end experience — structured workflows for profile building, research tracking, and AI-assisted insights — delivering a cohesive experience across platform, branding, and marketing.',
    tags: ['EdTech', 'AI', 'Branding'],
    link: 'https://www.futureforward.app/',
  },
  {
    id: 'buyproperly',
    title: 'BuyProperly',
    role: 'Lead Product Designer',
    description:
      'AI-driven alternative investment platform for individual investors and partner firms. Led UX across the B2B/B2C web applications and company website — translating complex investment and AI concepts into intuitive, trust-focused experiences with scalable UX patterns.',
    tags: ['Fintech', 'AI', 'Investments'],
    link: 'https://www.buyproperly.com/',
  },
]
