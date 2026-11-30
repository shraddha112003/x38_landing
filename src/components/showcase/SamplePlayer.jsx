"use client";

import { useEffect, useRef, useState } from "react";
import DeviceFrame from "./DeviceFrame";

const START_DELAY = 900; // ms to wait at the top before scrolling
const END_HOLD = 1600; // ms to wait at the bottom before looping

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Popup player: shows one sample in its device frame and auto-scrolls it like a video.
 * Scrolling (or touching) inside the sample pauses playback so the visitor can explore.
 */
export default function SamplePlayer({ sample, onClose }) {
  const [pageIdx, setPageIdx] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const iframeRef = useRef(null);
  const fillRef = useRef(null);
  const playingRef = useRef(playing);
  const st = useRef({ win: null, pos: 0, hold: 0, atEnd: false });

  const page = sample.pages[pageIdx];

  const maxScroll = (win) => {
    try {
      return Math.max(0, win.document.documentElement.scrollHeight - win.innerHeight);
    } catch {
      return 0;
    }
  };

  const updateProgress = () => {
    const { win } = st.current;
    if (!win || !fillRef.current) return;
    const max = maxScroll(win);
    fillRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, win.scrollY / max) : 0})`;
  };

  const handleLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      void win.document; // same-origin check
    } catch {
      return;
    }
    st.current = { win, pos: 0, hold: performance.now() + START_DELAY, atEnd: false };
    const pause = () => setPlaying(false);
    ["wheel", "touchstart", "keydown", "mousedown"].forEach((ev) => win.addEventListener(ev, pause, { passive: true }));
    win.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  };

  // Resume from wherever the visitor left the page.
  useEffect(() => {
    playingRef.current = playing;
    const s = st.current;
    if (playing && s.win) {
      s.pos = s.win.scrollY;
      s.hold = 0;
    }
  }, [playing]);

  // Auto-scroll loop.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = st.current;
      if (s.win && playingRef.current && now >= s.hold) {
        const max = maxScroll(s.win);
        if (max > 0) {
          if (s.atEnd) {
            s.atEnd = false;
            s.pos = 0;
            s.win.scrollTo(0, 0);
            s.hold = now + START_DELAY;
          } else {
            s.pos = Math.min(max, s.pos + sample.speed * dt);
            s.win.scrollTo(0, s.pos);
            if (s.pos >= max) {
              s.atEnd = true;
              s.hold = now + END_HOLD;
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sample.speed]);

  const choosePage = (i) => {
    if (i === pageIdx) return;
    st.current.win = null;
    if (fillRef.current) fillRef.current.style.transform = "scaleX(0)";
    setPageIdx(i);
    if (!prefersReducedMotion()) setPlaying(true);
  };

  const seek = (e) => {
    const { win } = st.current;
    if (!win) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = ratio * maxScroll(win);
    st.current.pos = y;
    st.current.atEnd = false;
    st.current.hold = 0;
    win.scrollTo(0, y);
  };

  return (
    <div className="player">
      <div className="player-head">
        <div className="player-title">
          <span className="player-badge">Sample design</span>
          <h3>{sample.name}</h3>
          <span className="player-type">{sample.type}</span>
        </div>
        {sample.pages.length > 1 && (
          <div className="player-tabs" role="tablist" aria-label={`${sample.name} pages`}>
            {sample.pages.map((p, i) => (
              <button key={p.path} type="button" role="tab" aria-selected={i === pageIdx} onClick={() => choosePage(i)}>
                {p.label}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="player-close" onClick={onClose} aria-label="Close sample">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="player-stage">
        <DeviceFrame
          device={sample.device}
          src={page.path}
          domain={sample.domain}
          path={page.path.replace(`/samples/${sample.id}`, "") || "/"}
          title={`${sample.name} — ${page.label} (sample design)`}
          iframeRef={iframeRef}
          onLoad={handleLoad}
        />
      </div>

      <div className="player-bar">
        <button
          type="button"
          className="player-play"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
          )}
        </button>
        <div className="player-track" onPointerDown={seek} aria-hidden="true">
          <div className="player-rail">
            <div className="player-fill" ref={fillRef} />
          </div>
        </div>
        <span className="player-hint">
          {playing ? "Playing · scroll inside to explore yourself" : "Paused · scroll to explore, or press play"}
        </span>
      </div>
    </div>
  );
}
