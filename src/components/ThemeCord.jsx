import { useEffect, useRef, useState } from 'react';

const ANCHOR_X = 32;
const SEGMENTS = 16;
const STEP = 1 / 120; // fixed time step, so the rope comes fully to rest
const GRAVITY = 1250;
const DAMPING = 0.97; // velocity kept per step
const ITERATIONS = 20;
const TOGGLE_STRETCH = 20; // px pulled past the resting length to switch theme
const MAX_STRETCH = 26;
const MAX_RELEASE_SPEED = 11;
const DRAG_THRESHOLD = { mouse: 4, touch: 12 }; // fingers wobble during a tap
const SMALL_SCREEN = '(max-width: 960px)'; // same width as in global.css

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const createRope = (length) =>
  Array.from({ length: SEGMENTS + 1 }, (_, i) => {
    const y = (length / SEGMENTS) * i;
    return { x: ANCHOR_X, y, px: ANCHOR_X, py: y };
  });

const toPath = (points) => {
  const f = (n) => n.toFixed(1);
  let d = `M ${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    d += ` Q ${f(a.x)} ${f(a.y)} ${f((a.x + b.x) / 2)} ${f((a.y + b.y) / 2)}`;
  }
  const end = points[points.length - 1];
  return `${d} L ${f(end.x)} ${f(end.y)}`;
};

/** Hanging rope (Verlet simulation). It only animates while it is moving. */
function Cord({ length, theme, onToggle }) {
  const pathRef = useRef(null);
  const knobRef = useRef(null);
  const ropeRef = useRef(null);
  if (!ropeRef.current) ropeRef.current = createRope(length);
  const heldAtRef = useRef(null); // where the pointer holds the knob, or null
  const dragRef = useRef(null);
  const ignoreClickRef = useRef(false);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    const rope = ropeRef.current;
    const end = rope[SEGMENTS];
    const rest = length / SEGMENTS;
    let raf = null;
    let lastTime = 0;
    let pending = 0;

    const draw = () => {
      pathRef.current?.setAttribute('d', toPath(rope));
      knobRef.current?.setAttribute('transform', `translate(${end.x} ${end.y})`);
    };

    const simulate = () => {
      const held = heldAtRef.current;

      for (let i = 1; i <= SEGMENTS; i += 1) {
        const p = rope[i];
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY * STEP * STEP;
      }
      if (held) {
        end.x = end.px + (held.x - end.px) * 0.5;
        end.y = end.py + (held.y - end.py) * 0.5;
      }

      for (let n = 0; n < ITERATIONS; n += 1) {
        for (let i = 0; i < SEGMENTS; i += 1) {
          const a = rope[i];
          const b = rope[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const fix = (rest - dist) / dist;
          const aFixed = i === 0;
          const bFixed = held && i + 1 === SEGMENTS;
          const share = aFixed || bFixed ? 1 : 0.5;
          if (!aFixed) {
            a.x -= dx * fix * share;
            a.y -= dy * fix * share;
          }
          if (!bFixed) {
            b.x += dx * fix * share;
            b.y += dy * fix * share;
          }
        }
      }

      return rope.reduce((sum, p) => sum + Math.abs(p.x - p.px) + Math.abs(p.y - p.py), 0);
    };

    const tick = (time) => {
      pending += lastTime ? Math.min(0.05, (time - lastTime) / 1000) : STEP;
      lastTime = time;
      let motion = Infinity;
      while (pending >= STEP) {
        motion = simulate();
        pending -= STEP;
      }
      draw();
      raf = heldAtRef.current || motion > 0.05 ? requestAnimationFrame(tick) : null;
    };

    wakeRef.current = () => {
      if (raf !== null) return;
      lastTime = 0;
      pending = 0;
      raf = requestAnimationFrame(tick);
    };
    draw();

    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      wakeRef.current = () => {};
    };
  }, [length]);

  const nudge = (x, y) => {
    if (prefersReducedMotion()) return;
    const end = ropeRef.current[SEGMENTS];
    end.px -= x;
    end.py -= y;
    wakeRef.current();
  };

  const handlePointerDown = (event) => {
    ignoreClickRef.current = false;
    if (event.button !== 0 || prefersReducedMotion()) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, y: event.clientY, hasToggled: false };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const threshold = DRAG_THRESHOLD[event.pointerType] ?? DRAG_THRESHOLD.mouse;
    if (!ignoreClickRef.current && Math.hypot(dx, dy) < threshold) return;
    ignoreClickRef.current = true;

    const reach = Math.hypot(dx, length + dy);
    const scale = Math.min(1, (length + MAX_STRETCH) / (reach || 1));
    heldAtRef.current = { x: ANCHOR_X + dx * scale, y: (length + dy) * scale };
    wakeRef.current();

    if (!drag.hasToggled && reach - length >= TOGGLE_STRETCH) {
      drag.hasToggled = true;
      onToggle();
    }
  };

  const handleRelease = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    heldAtRef.current = null;
    const end = ropeRef.current[SEGMENTS];
    const vx = end.x - end.px;
    const vy = end.y - end.py;
    const scale = Math.min(1, MAX_RELEASE_SPEED / (Math.hypot(vx, vy) || 1));
    end.px = end.x - vx * scale;
    end.py = end.y - vy * scale;
    wakeRef.current();
  };

  // Plain taps and Enter/Space arrive here; the click that ends a drag is skipped
  const handleClick = () => {
    if (ignoreClickRef.current) {
      ignoreClickRef.current = false;
      return;
    }
    onToggle();
    nudge(3, 10);
  };

  const label = `Pull the cord to switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;

  return (
    <div className="theme-cord" onAnimationEnd={() => nudge(3, 6)}>
      <svg width="64" height={length + 40} aria-hidden="true">
        <path ref={pathRef} className="theme-cord-line" />
        <g ref={knobRef}>
          <circle className="theme-cord-knob" r="8" />
          <circle cx="-2.5" cy="-2.5" r="2" fill="rgba(255, 255, 255, 0.6)" />
        </g>
      </svg>
      <button
        type="button"
        className="theme-cord-handle"
        style={{ top: length - 23 }}
        aria-label={label}
        title={label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleRelease}
        onPointerCancel={handleRelease}
        onClick={handleClick}
      />
    </div>
  );
}

export default function ThemeCord({ theme, onToggle }) {
  const [isSmall, setIsSmall] = useState(() => window.matchMedia(SMALL_SCREEN).matches);
  const [wasPulled, setWasPulled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(SMALL_SCREEN);
    const update = () => setIsSmall(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const handleToggle = () => {
    setWasPulled(true);
    onToggle();
  };

  const length = isSmall ? 112 : 176;

  return (
    <>
      <Cord key={length} length={length} theme={theme} onToggle={handleToggle} />
      {!wasPulled && (
        <div className="theme-cord-hint" aria-hidden="true">
          <span>
            pull the
            <br />
            cord!
          </span>
          <svg width="40" height="34" viewBox="0 0 40 34" fill="none">
            <path
              d="M3 31C5 17 16 8 35 9M27 2l9 7-8 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </>
  );
}
