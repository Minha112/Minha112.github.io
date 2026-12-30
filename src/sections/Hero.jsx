import { ArrowDown, Bold, Download } from 'lucide-react';
import ShuffleText from '../components/ShuffleText';
import { PROFILE } from '../data/profile';

export default function Hero({ onDownloadCv }) {
  return (
    <section id="hero" className="hero" aria-label="Introduction">

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label={`Hello, I'm ${PROFILE.heroName}`}>
            <span aria-hidden="true">Hello, I&apos;m </span>
            <ShuffleText text={PROFILE.heroName} />
          </h1>

          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-intro">{PROFILE.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore my work</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onDownloadCv}
            >
              <Download size={17} aria-hidden="true" />
              <span>{PROFILE.cv.label}</span>
            </button>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-frame">
            <img
              src={PROFILE.heroPortrait.src}
              alt={PROFILE.heroPortrait.alt}
              className="hero-portrait-img"
              width="320"
              height="372"
              draggable="false"
            />
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-hint" aria-label="Scroll to About section">
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
