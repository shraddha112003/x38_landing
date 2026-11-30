"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import HeroOrb from "./HeroOrb";
import { Avatar, Footer, Icon, Nav } from "./ui";

/** Percentage with fixed decimals, so server and browser render the exact same style value. */
const pct = (v) => `${v.toFixed(3)}%`;

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ------------------------------------------------------------------ content */

const LOGOS = ["Orbitly", "Fernway", "KESTREL", "quanta labs", "Bluepeak", "MONOGRAM", "Northvale", "Saltwire", "Heliox", "pinegrove"];

const STATEMENT =
  "Lumora reads every number in your business, spots every change, and tells you what matters — before you even ask.";
const HIGHLIGHT = new Set(["every", "change,", "matters", "before"]);

const FEATURES = [
  {
    key: "ask",
    title: "Ask in plain English.",
    text: "Type a question the way you'd ask a colleague. Lumora writes the query, builds the chart and explains the answer.",
    points: ["No SQL, no tickets", "Charts in seconds", "Shows its working"],
  },
  {
    key: "agents",
    title: "Agents that never blink.",
    text: "Set an agent on any metric. It checks every hour and pings you the moment something moves — with the reason why.",
    points: ["Slack & email alerts", "Root-cause on every spike", "Zero false-alarm fatigue"],
  },
  {
    key: "reports",
    title: "Reports that write themselves.",
    text: "Monday's numbers, written up and in your leadership channel before anyone logs on.",
    points: ["Weekly & monthly digests", "Plain-English summaries", "Auto-shared to Slack"],
  },
  {
    key: "forecast",
    title: "See next quarter, today.",
    text: "Forecasts that learn from your history and tell you how confident they are — so you can plan without guessing.",
    points: ["Revenue & demand forecasts", "Confidence ranges", "What-if scenarios"],
  },
];

const INNER = [
  ["db", "Postgres"],
  ["card", "Payments"],
  ["users", "CRM"],
  ["grid", "Sheets"],
  ["chat", "Slack"],
  ["mail", "Email"],
];
const OUTER = [
  ["cloud", "Warehouse"],
  ["chart", "Ads"],
  ["bolt", "Webhooks"],
  ["doc", "Docs"],
  ["trend", "Analytics"],
  ["shield", "SSO"],
  ["db", "MySQL"],
  ["card", "Billing"],
];

const STATS = [
  { to: 3.2, dec: 1, suffix: "×", label: "faster reporting" },
  { to: 40, dec: 0, suffix: " hrs", label: "saved per analyst, monthly" },
  { to: 80, dec: 0, suffix: "+", label: "data integrations" },
  { to: 99.9, dec: 1, suffix: "%", label: "uptime, every month" },
];

const STEPS = [
  { n: "01", title: "Connect your data", text: "Pick your sources and sign in. Lumora maps your tables, metrics and teams automatically — usually in under ten minutes.", visual: "connect" },
  { n: "02", title: "Ask your first question", text: "“What drove revenue last month?” Get a chart, a plain-English answer and the query behind it.", visual: "ask" },
  { n: "03", title: "Let the agents watch", text: "Turn any answer into an agent. From now on, you hear about changes before your customers do.", visual: "watch" },
];

// photo: small face crops in /public/samples/lumora/avatars/ (null = gradient initials)
const QUOTES = [
  { quote: "We replaced four dashboards and a weekly meeting with one question in Lumora.", name: "Priya Raman", role: "Head of Growth, Orbitly", photo: "/samples/lumora/avatars/1.webp" },
  { quote: "The anomaly agent caught a billing bug on a Sunday. It paid for itself that weekend.", name: "Daniel Okafor", role: "CFO, Fernway", photo: "/samples/lumora/avatars/2.webp" },
  { quote: "Our PMs finally answer their own data questions. The data team loves it too.", name: "Mia Chen", role: "VP Product, Kestrel", photo: "/samples/lumora/avatars/3.webp" },
  { quote: "The Monday report used to take me half a day. Now it's waiting in Slack at 9am.", name: "Lucas Moreau", role: "Ops Lead, Bluepeak", photo: null },
  { quote: "Forecasts with honest confidence ranges changed how we plan inventory.", name: "Aisha Bello", role: "Supply Chain, Monogram", photo: null },
  { quote: "Set up on a Friday afternoon. By Monday the whole company was using it.", name: "Tom Lindqvist", role: "CEO, Northvale", photo: null },
];

/* ------------------------------------------------------------------ visuals */

const CHART = "M0 190 C 60 180, 90 150, 140 158 S 230 120, 280 128 S 360 70, 420 86 S 520 40, 600 30";

function ProductScreen() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B12] text-[12px] shadow-[0_40px_120px_rgba(76,29,149,.45)]">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-6 flex gap-1 text-[11px]">
          <span className="rounded-md bg-white/10 px-3 py-1 text-white">Ask</span>
          <span className="px-3 py-1 text-slate-500">Dashboards</span>
          <span className="px-3 py-1 text-slate-500">Agents</span>
        </div>
        <span className="ml-auto rounded-md bg-white/5 px-3 py-1 text-[11px] text-slate-500">⌘K Search</span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[52px_1fr_300px]">
        <div className="flex flex-col items-center gap-4 border-r border-white/5 py-4 text-slate-600">
          {["spark", "chart", "bell", "doc", "users"].map((i, k) => (
            <span key={i} className={`grid size-8 place-items-center rounded-lg ${k === 0 ? "bg-violet-500/20 text-violet-300" : ""}`}><Icon name={i} className="size-4" /></span>
          ))}
        </div>
        <div className="flex min-h-0 flex-col gap-3 p-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Revenue", "$2.48M", "+18.2%", "text-emerald-400"],
              ["Active users", "48.2k", "+9.4%", "text-emerald-400"],
              ["Churn", "1.8%", "−0.6%", "text-cyan-300"],
            ].map(([l, v, d, c]) => (
              <div key={l} className="rounded-xl border border-white/5 bg-white/[.03] p-3">
                <p className="text-[11px] text-slate-500">{l}</p>
                <p className="mt-1 text-lg font-bold text-white">{v}</p>
                <p className={`text-[11px] font-semibold ${c}`}>{d}</p>
              </div>
            ))}
          </div>
          <div className="relative min-h-0 flex-1 rounded-xl border border-white/5 bg-white/[.02] p-3">
            <div className="flex justify-between text-[11px] text-slate-500"><span>Revenue · last 12 months</span><span className="text-violet-300">● Live</span></div>
            <svg viewBox="0 0 600 210" preserveAspectRatio="none" className="absolute inset-x-3 bottom-3 h-[78%] w-[calc(100%-24px)]">
              <defs>
                <linearGradient id="lu-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".45" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></linearGradient>
                <linearGradient id="lu-line" x1="0" x2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset=".6" stopColor="#22d3ee" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
              </defs>
              {[50, 100, 150].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="white" strokeOpacity=".05" />)}
              <path d={`${CHART} L600 210 L0 210Z`} fill="url(#lu-fill)" />
              <path d={CHART} className="lu-draw" fill="none" stroke="url(#lu-line)" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="600" cy="30" r="5" fill="#f472b6"><animate attributeName="r" values="4;9;4" dur="2s" repeatCount="indefinite" /></circle>
            </svg>
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-3 border-l border-white/5 p-4">
          <p className="flex items-center gap-2 text-[11px] font-semibold text-violet-300"><Icon name="spark" className="size-3.5" /> Ask Lumora</p>
          <div className="ml-auto rounded-2xl rounded-tr-sm bg-violet-600 px-3 py-2 text-white">Why did churn drop in Q3?</div>
          <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[.03] p-3 text-slate-300">
            Churn fell <b className="text-white">0.6 pts</b> after the onboarding revamp on Jul 12. New users who finished setup churned 41% less.
            <div className="mt-3 flex h-14 items-end gap-1.5">
              {[30, 46, 38, 60, 52, 74, 88].map((h, i) => (
                <span key={i} className="lu-bar flex-1 rounded-t bg-linear-to-t from-violet-600 to-cyan-400" style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          </div>
          <div className="lu-dots-typing w-fit rounded-full bg-white/5 px-3 py-2"><i /><i /><i /></div>
          <div className="mt-auto rounded-xl border border-white/10 bg-white/[.03] px-3 py-2.5 text-slate-500">Ask a follow-up…</div>
        </div>
      </div>
    </div>
  );
}

function FeatureVisual({ kind }) {
  if (kind === "ask") {
    return (
      <div className="flex h-full flex-col justify-center gap-4 p-8">
        <div className="ml-auto rounded-2xl rounded-tr-sm bg-violet-600 px-5 py-3 text-white shadow-lg shadow-violet-600/30">
          <span className="lu-type">Why did churn spike in March?</span>
        </div>
        <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[.04] p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-violet-300"><Icon name="spark" className="size-4" /> Lumora</p>
          <p className="mt-2 text-slate-300">EU churn rose <b className="text-white">3.1%</b> after the Mar 4 price change. Annual plans were unaffected.</p>
          <div className="mt-4 flex h-28 items-end gap-2">
            {[40, 52, 88, 61, 47, 44, 39, 42].map((h, i) => (
              <span key={i} className={`lu-bar flex-1 rounded-t-md ${i === 2 ? "bg-linear-to-t from-rose-500 to-pink-400" : "bg-white/15"}`} style={{ height: `${h}%`, animationDelay: `${0.6 + i * 0.06}s` }} />
            ))}
          </div>
          <div className="mt-4 flex gap-2 text-xs">
            <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-cyan-300">SELECT region, churn…</span>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-300">Confidence: high</span>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "agents") {
    const alerts = [
      ["emerald", "Revenue agent", "MRR up 6.2% this week — annual upgrades"],
      ["amber", "Churn agent", "3 enterprise accounts show low usage"],
      ["rose", "Inventory agent", "SKU-2041 sells out in 4 days"],
      ["cyan", "Signups agent", "Organic signups +22% after launch post"],
      ["violet", "Billing agent", "Failed payments back to normal"],
      ["amber", "Support agent", "Ticket volume 2× on Android 15"],
    ];
    const dot = { emerald: "bg-emerald-400", amber: "bg-amber-400", rose: "bg-rose-400", cyan: "bg-cyan-400", violet: "bg-violet-400" };
    return (
      <div className="relative h-full overflow-hidden p-6 [mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)]">
        <div className="lu-stream space-y-3">
          {[...alerts, ...alerts].map(([c, t, d], i) => (
            <div key={i} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-4">
              <span className="relative mt-1.5 flex size-2.5 shrink-0">
                <span className={`lu-pulse absolute inline-flex size-full rounded-full ${dot[c]}`} />
                <span className={`relative inline-flex size-2.5 rounded-full ${dot[c]}`} />
              </span>
              <div className="flex-1">
                <div className="flex justify-between text-sm"><b className="text-white">{t}</b><span className="text-slate-500">{(i % 6) + 1}m ago</span></div>
                <p className="mt-1 text-sm text-slate-400">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "reports") {
    return (
      <div className="relative flex h-full items-center justify-center p-8">
        <div className="lu-float w-full max-w-md rounded-2xl bg-white p-6 text-slate-800 shadow-2xl shadow-violet-900/40">
          <div className="flex items-center justify-between">
            <p className="font-bold">Weekly business review</p>
            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-700">Auto-written</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Mon, 9:00 · for #leadership</p>
          <div className="mt-4 space-y-2">
            {[92, 80, 86, 60].map((w, i) => <div key={i} className="h-2 rounded-full bg-slate-200" style={{ width: `${w}%` }} />)}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[["Revenue", "+12%"], ["Orders", "+8%"], ["NPS", "62"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] text-slate-400">{k}</p><p className="font-bold">{v}</p></div>
            ))}
          </div>
          <div className="mt-4 flex h-16 items-end gap-1.5">
            {[30, 42, 38, 55, 50, 68, 74, 90].map((h, i) => <span key={i} className="lu-bar flex-1 rounded-t bg-violet-500" style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }} />)}
          </div>
        </div>
        <div className="lu-float slow absolute bottom-10 right-6 flex items-center gap-2 rounded-full border border-white/10 bg-[#11131c] px-4 py-2 text-sm text-white shadow-xl">
          <Icon name="check" className="size-4 text-emerald-400" /> Sent to #leadership
        </div>
      </div>
    );
  }
  // forecast
  return (
    <div className="flex h-full flex-col justify-center p-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-400">Q4 revenue forecast</p>
          <p className="text-4xl font-extrabold text-white">$3.1M <span className="text-base font-semibold text-emerald-400">±4%</span></p>
        </div>
        <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">92% confidence</span>
      </div>
      <svg viewBox="0 0 600 260" className="mt-6 w-full">
        <defs>
          <linearGradient id="lu-band" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee" stopOpacity=".05" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".3" /></linearGradient>
        </defs>
        {[60, 120, 180, 240].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="white" strokeOpacity=".05" />)}
        <path d="M340 140 C 420 120, 480 80, 600 40 L600 120 C 480 150, 420 165, 340 150Z" fill="url(#lu-band)" />
        <path d="M0 220 C 60 210, 100 190, 150 195 S 250 160, 340 145" fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" className="lu-draw" />
        <path d="M340 145 C 420 130, 480 105, 600 80" fill="none" stroke="#22d3ee" strokeWidth="4" strokeDasharray="10 10" strokeLinecap="round" />
        <line x1="340" x2="340" y1="20" y2="250" stroke="white" strokeOpacity=".25" strokeDasharray="4 6" />
        <circle cx="340" cy="145" r="14" fill="#22d3ee" opacity=".25"><animate attributeName="r" values="8;18;8" dur="2s" repeatCount="indefinite" /></circle>
        <circle cx="340" cy="145" r="6" fill="#fff" />
        <text x="350" y="30" fill="#94a3b8" fontSize="14">Today</text>
      </svg>
    </div>
  );
}

function StepVisual({ kind }) {
  if (kind === "connect") {
    return (
      <div className="relative grid h-full place-items-center">
        <div className="relative size-64">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/15" />
          <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-linear-to-br from-violet-600 to-cyan-500 text-white shadow-[0_0_60px_rgba(139,92,246,.6)]">
            <Icon name="spark" className="size-8" />
          </span>
          {[["db", 0], ["card", 72], ["users", 144], ["grid", 216], ["chat", 288]].map(([ic, a]) => (
            <span
              key={ic}
              className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/10 bg-[#141622] text-slate-200"
              style={{ left: pct(50 + 50 * Math.cos((a * Math.PI) / 180)), top: pct(50 + 50 * Math.sin((a * Math.PI) / 180)) }}
            >
              <Icon name={ic} className="size-5" />
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "ask") {
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        <div className="ml-auto rounded-2xl rounded-tr-sm bg-violet-600 px-4 py-2.5 text-white">What drove revenue last month?</div>
        <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[.04] p-4 text-slate-300">
          <b className="text-white">Annual upgrades (+$84k)</b> and the new Pro tier (+$51k) drove 72% of growth.
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[72%] rounded-full bg-linear-to-r from-violet-500 to-cyan-400" /></div>
        </div>
      </div>
    );
  }
  return (
    <div className="grid h-full place-items-center">
      <div className="relative grid size-40 place-items-center">
        <span className="lu-pulse absolute inset-0 rounded-full bg-violet-500/40" />
        <span className="lu-pulse absolute inset-0 rounded-full bg-cyan-400/30" style={{ animationDelay: "1.2s" }} />
        <span className="relative grid size-24 place-items-center rounded-full bg-linear-to-br from-violet-600 to-pink-500 text-white shadow-[0_0_60px_rgba(244,114,182,.5)]">
          <Icon name="eye" className="size-10" />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export default function LumoraHome() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(min-width: 900px)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions;
          if (reduce) return;

          // Hero: entrance
          gsap
            .timeline({ defaults: { ease: "expo.out" } })
            .from(".h-orb", { scale: 0.5, opacity: 0, duration: 2.2 }, 0)
            .from(".h-badge", { y: 20, opacity: 0, duration: 1 }, 0.2)
            .from(".h-word > span", { yPercent: 120, rotate: 5, opacity: 0, filter: "blur(12px)", duration: 1.4, stagger: 0.08 }, 0.3)
            .from(".h-sub", { y: 24, opacity: 0, duration: 1.2 }, 0.8)
            .from(".h-cta > *", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.95);

          // Hero: content drifts up and fades as you scroll away
          const heroOut = { trigger: ".s-hero", start: "top top", end: "bottom top", scrub: true };
          gsap.to(".h-copy", { yPercent: -40, opacity: 0, ease: "none", scrollTrigger: heroOut });
          gsap.to(".lu-grid-floor", { opacity: 0, yPercent: 20, ease: "none", scrollTrigger: heroOut });

          // Product reveal: the screen tilts up and flattens, cards fly in (pinned)
          gsap
            .timeline({ scrollTrigger: { trigger: ".s-reveal", start: "top top", end: "+=140%", scrub: 1, pin: true } })
            .fromTo(".rv-screen", { rotateX: 48, scale: 0.72, y: 120 }, { rotateX: 0, scale: 1, y: 0, ease: "none", duration: 1 })
            .to(".rv-title", { y: -60, opacity: 0, ease: "none", duration: 0.5 }, 0.4)
            .from(".rv-card-l", { x: -320, opacity: 0, rotate: -10, ease: "power2.out", duration: 0.5 }, 0.45)
            .from(".rv-card-r", { x: 320, opacity: 0, rotate: 10, ease: "power2.out", duration: 0.5 }, 0.55)
            .from(".rv-card-b", { y: 200, opacity: 0, ease: "power2.out", duration: 0.5 }, 0.65);

          // Statement: words light up one by one (pinned)
          gsap.fromTo(
            ".st-w",
            { opacity: 0.12, filter: "blur(4px)" },
            { opacity: 1, filter: "blur(0px)", stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".s-statement", start: "top top", end: "+=130%", scrub: true, pin: true } },
          );

          // Features: horizontal scroll (desktop only; phones get a vertical stack)
          if (desktop) {
            const track = root.current.querySelector(".hz-track");
            const dist = () => track.scrollWidth - window.innerWidth;
            const hz = { trigger: ".s-features", start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: true, invalidateOnRefresh: true };
            gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: hz });
            gsap.fromTo(".hz-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...hz, pin: false } });
          }

          // Integrations orbit zooms in
          gsap.fromTo(
            ".orbit-wrap",
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: ".s-orbit", start: "top bottom", end: "center center", scrub: true } },
          );

          // Counters
          root.current.querySelectorAll(".counter").forEach((el) => {
            const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0);
            const o = { v: 0 };
            el.textContent = (0).toFixed(dec);
            gsap.to(o, {
              v: to,
              duration: 2.2,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%" },
              onUpdate: () => (el.textContent = o.v.toFixed(dec)),
            });
          });

          // Steps: cards stack; earlier ones shrink back as the next arrives
          const cards = gsap.utils.toArray(".stack-card");
          cards.forEach((card, i) => {
            if (i === cards.length - 1) return;
            gsap.to(card, {
              scale: 0.9,
              opacity: 0.35,
              ease: "none",
              scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true },
            });
          });

          // Final CTA: giant words grow into place
          const ctaIn = { trigger: ".s-cta", start: "top bottom", end: "center center", scrub: true };
          gsap.fromTo(".cta-giant", { scale: 0.5, opacity: 0.15, letterSpacing: "0.25em" }, { scale: 1, opacity: 1, letterSpacing: "-0.04em", ease: "none", scrollTrigger: ctaIn });
          gsap.fromTo(".cta-glow", { scale: 0.3, opacity: 0 }, { scale: 1.1, opacity: 1, ease: "none", scrollTrigger: ctaIn });

          // Everything else: fade up on enter
          gsap.utils.toArray(".fx-up").forEach((el) => {
            gsap.from(el, { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
          });

          // Mouse spotlight in the hero
          const hero = root.current.querySelector(".s-hero");
          const spot = (e) => {
            const r = hero.getBoundingClientRect();
            hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
            hero.style.setProperty("--my", `${e.clientY - r.top}px`);
          };
          hero.addEventListener("pointermove", spot);
          return () => hero.removeEventListener("pointermove", spot);
        },
      );

      // Layout can shift once web fonts arrive; recalculate trigger positions.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  const words = STATEMENT.split(" ");

  return (
    <div ref={root} className="overflow-x-clip">
      <Nav active="home" />

      {/* ---------------- HERO ---------------- */}
      <section
        className="s-hero relative flex h-screen min-h-[680px] items-center justify-center overflow-hidden"
        style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,40%), rgba(139,92,246,.12), transparent 60%)" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(76,29,149,.45),transparent_70%)]" />
        <div className="lu-grid-floor pointer-events-none" />
        <HeroOrb className="h-orb pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[84%] max-h-[800px] -translate-x-1/2 -translate-y-1/2" />
        {/* soft dark backdrop so the copy stays readable over the orb */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_34%_at_50%_52%,rgba(5,6,10,.62),transparent)]" />

        <div className="h-copy relative z-10 mx-auto max-w-5xl px-6 text-center">
          <a href="#" className="h-badge inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-slate-300 backdrop-blur-md">
            <span className="rounded-full bg-linear-to-r from-violet-500 to-cyan-400 px-2 py-0.5 text-xs font-bold text-white">New</span>
            Lumora Agents 2.0 — now watching 24/7
            <Icon name="arrow" className="size-4" />
          </a>
          <h1 className="mt-8 text-[clamp(3rem,7.2vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white [text-shadow:0_10px_60px_rgba(0,0,0,.6)]">
            {["Your", "AI", "analyst"].map((w) => (
              <span key={w} className="h-word inline-block overflow-hidden pb-2 align-top"><span className="inline-block">{w}&nbsp;</span></span>
            ))}
            <br />
            <span className="h-word inline-block overflow-hidden pb-2 align-top"><span className="inline-block">that&nbsp;</span></span>
            {["never", "sleeps."].map((w) => (
              <span key={w} className="h-word inline-block overflow-hidden pb-2 align-top"><span className="lu-gradient-text inline-block">{w}&nbsp;</span></span>
            ))}
          </h1>
          <p className="h-sub mx-auto mt-6 max-w-xl text-lg text-slate-300 [text-shadow:0_4px_30px_rgba(0,0,0,.8)]">
            Ask anything about your business in plain English. Lumora finds the answer, draws the chart — and keeps watching for you.
          </p>
          <div className="h-cta mt-10 flex flex-wrap justify-center gap-3">
            <a href="#" className="group relative overflow-hidden rounded-full bg-white px-7 py-3.5 font-semibold text-[#05060A] shadow-[0_0_40px_rgba(139,92,246,.5)]">
              Start free trial
            </a>
            <a href="#" className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-md">
              <span className="grid size-6 place-items-center rounded-full bg-white/15"><Icon name="play" className="size-3" /></span>
              Watch the film
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500">
          <span className="h-10 w-px bg-linear-to-b from-transparent via-violet-400 to-transparent" />
          Scroll
        </div>
      </section>

      {/* ---------------- LOGOS ---------------- */}
      <section className="relative border-y border-white/5 bg-[#07080D] py-10">
        <p className="text-center text-sm text-slate-500">Trusted by 2,000+ data-driven teams</p>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="lu-marquee flex gap-20 pr-20 text-2xl font-bold text-slate-600">
            {[...LOGOS, ...LOGOS].map((l, i) => <span key={i} className="whitespace-nowrap">{l}</span>)}
          </div>
        </div>
      </section>

      {/* ---------------- PRODUCT REVEAL (pinned) ---------------- */}
      <section className="s-reveal relative flex h-screen min-h-[680px] flex-col items-center justify-center overflow-hidden px-6 [perspective:1400px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_60%,rgba(34,211,238,.12),transparent)]" />
        <div className="rv-title absolute top-[12%] z-10 text-center">
          <p className="font-semibold text-cyan-300">The workspace</p>
          <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-white">Every answer, one screen away.</h2>
        </div>
        <div className="relative mt-16 w-[min(1000px,88vw)]" style={{ height: "min(600px, 66vh)" }}>
          <div className="rv-screen h-full [transform-style:preserve-3d]" style={{ transformOrigin: "50% 100%" }}>
            <ProductScreen />
          </div>
          <div className="rv-card-l absolute -left-14 top-16 hidden w-60 rounded-2xl border border-white/10 bg-[#11131c]/90 p-4 shadow-2xl backdrop-blur-xl lg:block">
            <p className="flex items-center gap-2 text-xs font-semibold text-rose-400">
              <span className="relative flex size-2"><span className="lu-pulse absolute inline-flex size-full rounded-full bg-rose-400" /><span className="relative inline-flex size-2 rounded-full bg-rose-500" /></span>
              Anomaly detected
            </p>
            <p className="mt-2 text-sm font-semibold text-white">Signups −18% vs last Tuesday</p>
            <p className="mt-1 text-xs text-slate-500">2 min ago · Growth agent</p>
          </div>
          <div className="rv-card-r absolute -right-14 top-1/3 hidden w-60 rounded-2xl border border-white/10 bg-[#11131c]/90 p-4 shadow-2xl backdrop-blur-xl lg:block">
            <p className="text-xs font-semibold text-cyan-300">Forecast · Q4</p>
            <p className="mt-1 text-2xl font-extrabold text-white">$3.1M</p>
            <svg viewBox="0 0 200 40" className="mt-2 w-full"><path d="M0 34 C 40 30, 60 24, 90 26 S 150 10, 200 6" fill="none" stroke="#22d3ee" strokeWidth="2.5" /></svg>
          </div>
          <div className="rv-card-b absolute -bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#11131c]/90 px-5 py-3 text-sm text-white shadow-2xl backdrop-blur-xl lg:flex">
            <Icon name="check" className="size-4 text-emerald-400" /> Weekly report sent to <b>#leadership</b>
          </div>
        </div>
      </section>

      {/* ---------------- STATEMENT (pinned, words light up) ---------------- */}
      <section className="s-statement relative flex h-screen items-center justify-center px-6">
        <div className="lu-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
        <p className="relative max-w-5xl text-center text-[clamp(2rem,4.6vw,4.2rem)] font-extrabold leading-[1.12] tracking-tight text-white">
          {words.map((w, i) => (
            <span key={i} className={`st-w inline-block ${HIGHLIGHT.has(w) ? "lu-gradient-text" : ""}`}>
              {w}&nbsp;
            </span>
          ))}
        </p>
      </section>

      {/* ---------------- FEATURES (pinned horizontal scroll) ---------------- */}
      <section className="s-features relative overflow-hidden py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto mb-10 flex w-full max-w-6xl items-end justify-between px-6">
          <div>
            <p className="font-semibold text-violet-300">Capabilities</p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-white">Four superpowers. One tool.</h2>
          </div>
          <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-white/10 lg:block">
            <div className="hz-progress h-full origin-left rounded-full bg-linear-to-r from-violet-500 to-cyan-400" />
          </div>
        </div>
        <div className="hz-track flex flex-col gap-6 px-6 lg:w-max lg:flex-row lg:pl-[max(24px,calc((100vw-72rem)/2+24px))] lg:pr-[10vw]">
          {FEATURES.map((f, i) => (
            <article key={f.key} className="lu-border grid shrink-0 overflow-hidden lg:h-[62vh] lg:min-h-[440px] lg:w-[min(1000px,78vw)] lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="lu-gradient-text text-6xl font-extrabold">0{i + 1}</span>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">{f.title}</h3>
                <p className="mt-4 text-lg text-slate-400">{f.text}</p>
                <ul className="mt-6 space-y-2 text-slate-300">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="grid size-5 place-items-center rounded-full bg-violet-500/20 text-violet-300"><Icon name="check" className="size-3" /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative min-h-[340px] border-t border-white/5 bg-[radial-gradient(80%_80%_at_70%_30%,rgba(139,92,246,.18),transparent)] lg:border-l lg:border-t-0">
                <FeatureVisual kind={f.key} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- INTEGRATIONS ORBIT ---------------- */}
      <section className="s-orbit relative overflow-hidden px-6 py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="fx-up">
            <p className="font-semibold text-cyan-300">Integrations</p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold leading-tight tracking-tight text-white">Plugs into everything you already use.</h2>
            <p className="mt-5 text-lg text-slate-400">Databases, payments, CRM, spreadsheets, ads and chat. Connect in a couple of clicks — your data never leaves your control.</p>
            <a href="#" className="mt-8 inline-flex items-center gap-2 font-semibold text-white">Browse 80+ integrations <Icon name="arrow" className="size-4" /></a>
          </div>
          <div className="orbit-wrap relative mx-auto aspect-square w-full max-w-[560px]">
            <div className="absolute inset-[18%] rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.25),transparent_60%)]" />
            <span className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)] shadow-[0_0_80px_rgba(139,92,246,.7)]">
              <span className="grid size-24 place-items-center rounded-full bg-[#05060A] text-lg font-extrabold text-white">Lumora</span>
            </span>
            {[
              [INNER, 32, ""],
              [OUTER, 50, "reverse"],
            ].map(([items, r, dir]) => (
              <div key={r} className={`lu-orbit ${dir} absolute inset-0`}>
                {items.map(([ic, label], i) => {
                  const a = (i / items.length) * Math.PI * 2;
                  return (
                    <span key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: pct(50 + r * Math.cos(a)), top: pct(50 + r * Math.sin(a)) }}>
                      <span className="lu-orbit-item flex flex-col items-center gap-1.5">
                        <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-[#121420] text-slate-200 shadow-lg">
                          <Icon name={ic} className="size-5" />
                        </span>
                        <span className="text-[11px] text-slate-500">{label}</span>
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="fx-up">
              <div className="lu-gradient-text text-6xl font-extrabold tracking-tight">
                <span className="counter" data-to={s.to} data-dec={s.dec}>{s.to.toFixed(s.dec)}</span>{s.suffix}
              </div>
              <p className="mt-2 text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- HOW IT WORKS (stacking cards) ---------------- */}
      <section className="px-6 pb-32 pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="fx-up mb-16 text-center">
            <p className="font-semibold text-violet-300">How it works</p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-white">Up and running in an afternoon.</h2>
          </div>
          <div className="space-y-10">
            {STEPS.map((s, i) => (
              <div key={s.n} className="stack-card lu-border sticky grid min-h-[420px] origin-top overflow-hidden lg:h-[58vh] lg:grid-cols-2" style={{ top: `calc(12vh + ${i * 28}px)` }}>
                <div className="flex flex-col justify-center p-10 lg:p-14">
                  <span className="text-sm font-bold text-slate-500">STEP {s.n}</span>
                  <h3 className="mt-3 text-4xl font-extrabold tracking-tight text-white">{s.title}</h3>
                  <p className="mt-4 max-w-md text-lg text-slate-400">{s.text}</p>
                </div>
                <div className="min-h-[280px] border-t border-white/5 bg-[radial-gradient(70%_70%_at_50%_50%,rgba(34,211,238,.12),transparent)] lg:border-l lg:border-t-0">
                  <StepVisual kind={s.visual} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS (two marquees) ---------------- */}
      <section className="overflow-hidden py-24">
        <h2 className="fx-up px-6 text-center text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-white">Teams that stopped guessing.</h2>
        <div className="mt-14 space-y-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          {[QUOTES, [...QUOTES].reverse()].map((row, r) => (
            <div key={r} className={`lu-marquee flex gap-6 pr-6 ${r ? "reverse" : ""}`}>
              {[...row, ...row].map((q, i) => (
                <figure key={i} className="w-[380px] shrink-0 rounded-3xl border border-white/10 bg-white/[.03] p-7">
                  <div className="text-amber-300">★★★★★</div>
                  <blockquote className="mt-3 text-lg text-slate-200">“{q.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Avatar name={q.name} photo={q.photo} i={i} className="size-12" />
                    <span>
                      <b className="block text-sm text-white">{q.name}</b>
                      <span className="text-sm text-slate-500">{q.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FINAL CTA ---------------- */}
      <section className="s-cta relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="cta-glow pointer-events-none absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.45),rgba(34,211,238,.15)_40%,transparent_70%)] blur-2xl" />
        <h2 className="cta-giant lu-gradient-text relative pb-[0.12em] text-[clamp(4rem,13vw,12rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">Ask anything.</h2>
        <p className="fx-up relative mt-8 max-w-xl text-xl text-slate-300">Give every team an analyst that never sleeps. Your first insight is on us.</p>
        <div className="fx-up relative mt-10 flex flex-wrap justify-center gap-3">
          <a href="#" className="rounded-full bg-white px-8 py-4 font-semibold text-[#05060A] shadow-[0_0_50px_rgba(139,92,246,.6)]">Start free trial</a>
          <a href="#" className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white">Book a demo</a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
