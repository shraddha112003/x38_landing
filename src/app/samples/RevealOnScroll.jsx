"use client";

import { useEffect } from "react";

/**
 * Fades up elements marked [data-reveal] when they scroll into view (adds the `in` class).
 *
 * Render this INSIDE each sample page (as the last child), not in a layout: its effect then
 * runs only after that page has finished hydrating, so adding classes can't cause a
 * hydration mismatch.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
