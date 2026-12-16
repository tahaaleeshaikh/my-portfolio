import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// Renders the final value (for search engines and no-JS), then counts up when seen.
export const CountUp = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (latest) => { ref.current.textContent = `${Math.round(latest)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, suffix]);

  return <span ref={ref}>{`${value}${suffix}`}</span>;
};
