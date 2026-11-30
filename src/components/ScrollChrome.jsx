"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { NAV_LINKS } from "@/lib/content";

/**
 * Fixed page chrome: scroll progress bar and header.
 * Also drives the scene reveal (`.on`) and the scroll-linked parallax variables.
 */
export default function ScrollChrome() {
  const [solid, setSolid] = useState(false);
  const progRef = useRef(null);

  useEffect(() => {
    const scenes = [...document.querySelectorAll(".scene")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A section reveals as soon as its top is a little way into the screen.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("on");
        });
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    scenes.forEach((s) => io.observe(s));

    let ticking = false;
    const update = () => {
      const H = window.innerHeight;
      const max = document.documentElement.scrollHeight - H;
      if (progRef.current) {
        progRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
      setSolid(window.scrollY > 40);
      if (!reduce) {
        scenes.forEach((s) => {
          const { top, bottom } = s.getBoundingClientRect();
          // --r: > 0 while the section comes up from below, < 0 once its end leaves at the top.
          // Measured from its bottom edge when leaving, so tall sections never fade mid-read.
          const r = top > 0 ? Math.min(1.2, top / H) : Math.max(-1.2, Math.min(0, bottom / H - 0.5));
          // --a: how much it fades (only near the very bottom or top of the screen).
          const a = r > 0 ? r - 0.6 : -r - 0.15;
          s.style.setProperty("--r", r.toFixed(3));
          s.style.setProperty("--a", Math.max(0, Math.min(1, a)).toFixed(3));
        });
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="prog" ref={progRef} aria-hidden="true" />

      <header className={`site-header${solid ? " solid" : ""}`}>
        <Logo />
        <nav className="top" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn hot" href="#contact">
            Start a project
          </a>
        </nav>
      </header>
    </>
  );
}
