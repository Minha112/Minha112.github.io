import { useEffect, useRef } from 'react';

const DRAG_THRESHOLD = 6;

/**
 * Lets a mouse drag a horizontally scrolling list. Touch and trackpads already
 * scroll natively, so they are left alone. A drag never counts as a click.
 */
export default function useDragScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return undefined;

    let pressed = false;
    let dragged = false;
    let startX = 0;
    let startScroll = 0;
    let settleTimer;

    const onDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      // Pressing the scrollbar itself must keep working normally
      if (event.target === list) return;
      pressed = true;
      dragged = false;
      startX = event.clientX;
      startScroll = list.scrollLeft;
    };

    const onMove = (event) => {
      if (!pressed) return;
      const distance = event.clientX - startX;
      if (!dragged && Math.abs(distance) > DRAG_THRESHOLD) {
        dragged = true;
        clearTimeout(settleTimer);
        list.classList.add('is-dragging');
      }
      if (dragged) list.scrollLeft = startScroll - distance;
    };

    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      if (!dragged) return;

      // Glide to the nearest card, then hand over to CSS scroll snapping
      const first = list.firstElementChild;
      const step = first.nextElementSibling
        ? first.nextElementSibling.offsetLeft - first.offsetLeft
        : first.offsetWidth;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.scrollTo({
        left: Math.round(list.scrollLeft / step) * step,
        behavior: calm ? 'auto' : 'smooth',
      });
      settleTimer = setTimeout(() => list.classList.remove('is-dragging'), 450);
      // The click that ends a drag fires right after this event
      setTimeout(() => {
        dragged = false;
      }, 0);
    };

    const onClick = (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
    };

    list.addEventListener('pointerdown', onDown);
    list.addEventListener('click', onClick, true);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      clearTimeout(settleTimer);
      list.removeEventListener('pointerdown', onDown);
      list.removeEventListener('click', onClick, true);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return ref;
}
