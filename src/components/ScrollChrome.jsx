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

    // A scene counts as "in view" once it crosses the middle band of the viewport.
    // This works for scenes taller than the screen too (e.g. stacked cards on phones).
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("on");
        });
      },
      { rootMargin: "-40% 0px -40% 0px" },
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
          const r = s.getBoundingClientRect().top / H;
          const c = Math.max(-1.2, Math.min(1.2, r));
          s.style.setProperty("--r", c.toFixed(3));
          s.style.setProperty("--a", Math.max(0, Math.min(1, Math.abs(c) - 0.35)).toFixed(3));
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
