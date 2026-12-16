import type { NavLink } from '@/types';

export const primaryNavLinks: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Process', href: '/process' },
];

export const primaryCtaLink: NavLink = {
  label: 'Contact Us',
  href: '/contact',
};

export const footerNavigation = {
  company: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Our Process', href: '/process' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  services: [
    { label: 'All Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Start a Project', href: '/contact' },
  ],
};
