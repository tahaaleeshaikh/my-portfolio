import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { setLenis } from '../lib/lenis';

// Momentum scrolling, plus the cursor position used by .spotlight cards.
export const SmoothScroll = () => {
  useEffect(() => {
    const handlePointer = (event) => {
      const card = event.target.closest?.('.spotlight');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });
    let lenis;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: { offset: -72 } });
      setLenis(lenis);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointer);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
};
