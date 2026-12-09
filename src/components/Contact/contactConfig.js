import { HERO_SOCIALS } from '../Hero/heroConfig'

export const CONTACT_CONTENT = {
  eyebrow: 'Contact',
  title: 'Get in touch',
  description:
    'For internship opportunities and collaborations, reach me by email or LinkedIn.',
  availability:
    'Open to software engineering internships and project collaborations.',
  methods: [
    {
      id: 'email',
      label: 'Email',
      value: 'deepanjalshukla720@gmail.com',
      href: 'mailto:deepanjalshukla720@gmail.com',
      icon: 'email',
    },
    {
      id: 'location',
      label: 'Location',
      value: 'National Institute of Technology Sikkim',
      href: null,
      icon: 'location',
    },
  ],
  socials: {
    title: 'Connect with me',
    items: HERO_SOCIALS.filter(({ icon }) => icon !== 'email'),
  },
}
