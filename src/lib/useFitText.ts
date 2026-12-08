import { useLayoutEffect, useRef } from 'react';

/**
 * Keeps text on one line: at its normal CSS size when it fits, otherwise scaled down to span its
 * container exactly. Re-fits on resize and once web fonts load.
 *
 * Put `containerRef` on the element holding the available width (with `[contain:inline-size]`)
 * and `textRef` on the text itself (`w-max whitespace-nowrap`). Use em letter spacing so it scales.
 * `content` re-triggers the fit when the text changes.
 */
export function useFitText<Container extends HTMLElement, Text extends HTMLElement>(
  content?: unknown
) {
  const containerRef = useRef<Container>(null);
  const textRef = useRef<Text>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    const fit = () => {
      // Reset to the CSS size first (this also handles breakpoints)
      text.style.fontSize = '';
      const available = container.clientWidth;
      if (available === 0) return;

      let size = parseFloat(getComputedStyle(text).fontSize);
      // Width is nearly proportional to font size, but fixed gaps aren't, so refine a few times.
      // Rounded down so the text never overflows.
      for (let pass = 0; pass < 3; pass++) {
        const width = text.offsetWidth;
        if (width <= available) break;
        size = Math.floor(size * (available / width) * 100) / 100;
        text.style.fontSize = `${size}px`;
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(container);
    let active = true;
    document.fonts?.ready.then(() => active && fit());

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [content]);

  return { containerRef, textRef };
}
