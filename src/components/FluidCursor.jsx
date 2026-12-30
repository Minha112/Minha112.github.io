import { useEffect, useRef } from 'react';
import { createFluid } from '../lib/fluid';

const FADE_SECONDS = 6; // the smoke is invisible by then, so drawing stops

/** Colourful smoke that follows the mouse. Off for touch and reduced motion. */
export default function FluidCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let fluid; // undefined: not started yet, null: not supported
    let raf = null;
    let lastTime = 0;
    let quietFor = 0;
    let last = null;
    let move = null;

    const isEnabled = () => canHover.matches && !reducedMotion.matches;

    const stop = () => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      move = null;
      last = null;
      canvas.style.display = 'none';
    };

    const tick = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 1 / 60);
      lastTime = time;
      if (move) {
        fluid.stir(move.x, move.y, move.dx, move.dy, dt);
        move = null;
        quietFor = 0;
      }
      fluid.step(dt);
      quietFor += dt;
      if (quietFor > FADE_SECONDS) {
        fluid.clear();
        stop();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      quietFor = 0;
      if (raf !== null) return true;
      canvas.style.display = 'block';
      if (fluid === undefined) fluid = createFluid(canvas);
      if (!fluid) {
        stop();
        return false;
      }
      fluid.resize();
      lastTime = performance.now();
      raf = requestAnimationFrame(tick);
      return true;
    };

    const handleMove = (event) => {
      if (event.pointerType === 'touch' || !isEnabled()) return;
      const x = event.clientX / window.innerWidth;
      const y = 1 - event.clientY / window.innerHeight;
      if (last && wake()) {
        move = {
          x,
          y,
          dx: (move?.dx ?? 0) + x - last.x,
          dy: (move?.dy ?? 0) + y - last.y,
        };
      }
      last = { x, y };
    };

    const handleDown = (event) => {
      if (event.pointerType === 'touch' || !isEnabled() || !wake()) return;
      fluid.burst(event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
    };

    const handleResize = () => {
      if (raf !== null) fluid.resize();
    };

    const handleContextLost = () => {
      stop();
      fluid = null;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);
    reducedMotion.addEventListener('change', stop);

    return () => {
      stop();
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      reducedMotion.removeEventListener('change', stop);
    };
  }, []);

  return <canvas ref={canvasRef} className="fluid-cursor-canvas" aria-hidden="true" />;
}
