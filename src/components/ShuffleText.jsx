import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHJKLMNOPQRSTUVXYZabcdefghkmnopqrsuvxyz0123456789#%&*+=?<>/';
const FRAME_MS = 50;
const FRAMES_PER_LETTER = 14;
const FRAMES_BETWEEN_LETTERS = 2;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * Types `text` in one letter at a time, each cycling through random glyphs
 * before settling. The real letters always hold the layout, so nothing shifts.
 * Decorative only: give the parent element an accessible label.
 */
export default function ShuffleText({ text }) {
  const letters = Array.from(text);
  const lastFrame = letters.length * FRAMES_BETWEEN_LETTERS + FRAMES_PER_LETTER;
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setFrame(lastFrame);
      return undefined;
    }

    let current = 0;
    setFrame(0);
    const timer = window.setInterval(() => {
      current += 1;
      setFrame(current);
      if (current >= lastFrame) window.clearInterval(timer);
    }, FRAME_MS);
    return () => window.clearInterval(timer);
  }, [text, lastFrame]);

  return (
    <span className="shuffle-text" aria-hidden="true">
      {letters.map((letter, index) => {
        const age = frame - (index + 1) * FRAMES_BETWEEN_LETTERS;
        const isSettled = age >= FRAMES_PER_LETTER;
        return (
          <span key={`${letter}-${index}`} className="shuffle-letter">
            <span className={isSettled ? undefined : 'shuffle-letter-final'}>{letter}</span>
            {age >= 0 && !isSettled && (
              <span className="shuffle-letter-glyph">{randomGlyph()}</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
