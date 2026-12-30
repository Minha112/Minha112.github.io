import { ArrowUp } from 'lucide-react';
import ContactIcons from '../components/ContactIcons';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h2 className="footer-title">
              Thanks for visiting. <span>My inbox is open.</span>
            </h2>
            <p className="footer-role">
              {PROFILE.role}
            </p>
          </div>
          <ContactIcons />
        </div>

        <div className="footer-name" aria-hidden="true">
          <span className="footer-name-text">
            {Array.from(PROFILE.name).map((letter, index) => (
              <span key={`${letter}-${index}`}>{letter}</span>
            ))}
          </span>
        </div>

        <div className="footer-bottom">
          <nav aria-label="Footer">
            <ul className="footer-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="footer-copy">
            &copy; {year} {PROFILE.name}
          </p>

          <button type="button" className="footer-to-top" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
