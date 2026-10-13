import { PORTFOLIO_CONFIG } from '@/config/portfolio.config';

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    name: 'Email',
    value: PORTFOLIO_CONFIG.profile.email,
    url: PORTFOLIO_CONFIG.socials.emailMailto,
    iconName: 'Mail'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    value: 'gaurav-sapkarofficial',
    url: PORTFOLIO_CONFIG.socials.linkedin,
    iconName: 'Linkedin'
  },
  {
    id: 'github',
    name: 'GitHub',
    value: 'gauravsp1555',
    url: PORTFOLIO_CONFIG.socials.github,
    iconName: 'Github'
  }
];
