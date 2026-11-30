"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_W = 1280; // websites are rendered at this width, then scaled to fit
const PHONE_W = 390; // phone screen in CSS pixels (iPhone-size)
const PHONE_H = 844;

/**
 * Shows a sample page inside a browser window or a phone, scaled to fit the space it is given.
 * `thumb` = small, non-interactive preview for the gallery cards.
 */
export default function DeviceFrame({ device, src, domain, path, title, thumb = false, iframeRef, onLoad }) {
  const stageRef = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = stageRef.current;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.floor(width), h: Math.floor(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const frameProps = {
    ref: iframeRef,
    src,
    title,
    onLoad,
    loading: thumb ? "lazy" : undefined,
    tabIndex: thumb ? -1 : undefined,
    "aria-hidden": thumb ? true : undefined,
  };

  let content = null;
  if (size && size.w > 0 && size.h > 0) {
    if (device === "phone") {
      const bezel = thumb ? 5 : 11;
      const screenH = Math.max(0, Math.min(size.h - bezel * 2, ((size.w - bezel * 2) * PHONE_H) / PHONE_W));
      const scale = screenH / PHONE_H;
      const screenW = PHONE_W * scale;
      const radius = 50 * scale;
      content = (
        <div className="phone" style={{ padding: bezel, borderRadius: radius + bezel }}>
          {/* clip-path (not just border-radius) so the scaled iframe is really cut to the rounded screen */}
          <div
            className="phone-screen"
            style={{ width: screenW, height: screenH, borderRadius: radius, clipPath: `inset(0 round ${radius}px)` }}
          >
            <iframe {...frameProps} style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})` }} />
            <span
              className="phone-island"
              style={{ top: 11 * scale, width: 110 * scale, height: 32 * scale }}
              aria-hidden="true"
            />
          </div>
        </div>
      );
    } else {
      const bar = thumb ? 16 : 38;
      const viewW = size.w;
      const viewH = Math.max(0, size.h - bar);
      // Big enough: show the desktop layout scaled down. Small screens: show the site's own mobile layout.
      const virtualW = thumb || viewW >= 900 ? DESKTOP_W : viewW;
      const scale = viewW / virtualW;
      content = (
        <div className="browser">
          <div className="browser-bar" style={{ height: bar }}>
            <i />
            <i />
            <i />
            {!thumb && (
              <span className="browser-url">
                {domain}
                {path && path !== "/" ? path : ""}
              </span>
            )}
          </div>
          <div className="browser-view" style={{ height: viewH }}>
            <iframe {...frameProps} style={{ width: virtualW, height: viewH / scale, transform: `scale(${scale})` }} />
          </div>
        </div>
      );
    }
  }

  return (
    <div ref={stageRef} className={`frame-stage${thumb ? " is-thumb" : ""}`}>
      {content}
    </div>
  );
}
