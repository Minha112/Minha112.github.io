import { PROFILE } from '../data/profile';

const LINKS = [
  {
    name: 'Email',
    href: `mailto:${PROFILE.email}`,
    logo: '/images/brands/gmail.svg',
    label: `Send an email to ${PROFILE.email}`,
  },
  {
    name: 'GitHub',
    href: PROFILE.github,
    logo: '/images/brands/github.svg',
    label: `Visit ${PROFILE.name} on GitHub`,
  },
  {
    name: 'LinkedIn',
    href: PROFILE.linkedin,
    logo: '/images/brands/linkedin.svg',
    label: `Visit ${PROFILE.name} on LinkedIn`,
  },
];

/** Contact links shown with their original brand logos. */
export default function ContactIcons() {
  return (
    <ul className="contact-icons" aria-label="Contact links">
      {LINKS.map(({ name, href, logo, label }) => {
        const newTab = href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {};
        return (
          <li key={name}>
            <a href={href} className="contact-icon" aria-label={label} title={name} {...newTab}>
              <img src={logo} alt="" width="24" height="24" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
