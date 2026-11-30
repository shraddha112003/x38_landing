"use client";

import { useEffect, useRef, useState } from "react";
import DeviceFrame from "./DeviceFrame";
import SamplePlayer from "./SamplePlayer";

/** Cards with live previews; clicking one opens the sample in a popup player. */
export default function ShowcaseGallery({ samples }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (active && d && !d.open) {
      d.showModal();
      document.documentElement.classList.add("modal-open");
    }
  }, [active]);

  const open = (sample, e) => {
    triggerRef.current = e.currentTarget;
    setActive(sample);
  };
  const close = () => dialogRef.current?.close();
  const handleClosed = () => {
    document.documentElement.classList.remove("modal-open");
    setActive(null);
    triggerRef.current?.focus();
  };

  return (
    <>
      <div className="work-grid">
        {samples.map((s, i) => (
          <article key={s.id} className="work-card rise" style={{ transitionDelay: `${0.35 + i * 0.12}s` }}>
            <div className="work-thumb">
              <DeviceFrame thumb device={s.device} src={s.pages[0].path} title={`${s.name} preview`} />
              <span className="work-play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>
                Play
              </span>
            </div>
            <div className="work-meta">
              <div className="work-tags">
                <span className="work-badge">Sample</span>
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <h3>
                {s.name} <span>· {s.type}</span>
              </h3>
              <p>{s.text}</p>
              <button type="button" className="work-open" onClick={(e) => open(s, e)}>
                Open sample <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="player-dialog"
        aria-label={active ? `${active.name} sample design` : "Sample design"}
        onClose={handleClosed}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the dimmed backdrop
        }}
      >
        {active && <SamplePlayer key={active.id} sample={active} onClose={close} />}
      </dialog>
    </>
  );
}
