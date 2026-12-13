import { useEffect, useState } from 'react';

/**
 * Tracks whether an element is on screen right now (true while visible, false once scrolled away).
 * Unlike useInView, which flips to true once and stays, this follows the element both ways,
 * so videos can pause when scrolled past and resume when scrolled back to.
 *
 * @param {React.RefObject<Element>} ref
 * @param {number} threshold share of the element that must be visible (0–1)
 */
export function useOnScreen(ref, threshold = 0.25) {
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return onScreen;
}
