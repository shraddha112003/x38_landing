"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (v, decimals) =>
  v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Number that counts up from 0 when it scrolls into view. */
export function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1800 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setV(to);
        return;
      }
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        setV(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {fmt(v, decimals)}
      {suffix}
    </span>
  );
}

// Fixed sequence so the "live" number moves believably (and renders the same on server and client).
const STEPS = [3, -2, 5, 1, -4, 6, -1, 2, -3, 4, 2, -5, 3, 1, -2];

/** A "live" counter that keeps ticking up and down a little. */
export function LiveNumber({ base }) {
  const [v, setV] = useState(base);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setV((x) => x + STEPS[i++ % STEPS.length]);
    }, 1400);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{fmt(v, 0)}</span>;
}
