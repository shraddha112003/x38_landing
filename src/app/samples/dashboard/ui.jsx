// Shared pieces for the Pulseboard analytics dashboard sample.

import RevealOnScroll from "../RevealOnScroll";

const PATHS = {
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6",
  cart: "M3 4h2l2.4 11h10.2L20 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  mega: "M3 10v4h3l6 4V6L6 10zM16 8a5 5 0 0 1 0 8",
  cog: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  down: "M12 4v12M6 11l6 6 6-6M4 20h16",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  plus: "M12 5v14M5 12h14",
  up: "M7 17L17 7M9 7h8v8",
  dn: "M7 7l10 10M17 9v8H9",
};

export function Icon({ name, className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Dashboard frame: sidebar + top bar around the page content. */
export function Shell({ active, children }) {
  return (
    <div className="flex">
      <Sidebar active={active} />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="px-6 pb-16 pt-6 lg:px-8">{children}</main>
      </div>
      {/* Rendered by each dashboard page (Shell is used inside the page), so it runs after hydration. */}
      <RevealOnScroll />
    </div>
  );
}

function Sidebar({ active }) {
  const groups = [
    ["Analytics", [["grid", "Overview", "overview"], ["chart", "Reports"], ["users", "Customers", "customers"], ["cart", "Orders"]]],
    ["Store", [["box", "Products"], ["mega", "Campaigns"], ["cog", "Settings"]]],
  ];
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-[#0D111A] p-5 lg:flex">
      <div className="flex items-center gap-2.5 px-2 text-lg font-bold text-white">
        <span className="grid size-8 place-items-center rounded-lg bg-linear-to-br from-violet-500 to-emerald-400">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M3 12h4l2-6 4 12 2-6h6" />
          </svg>
        </span>
        Pulseboard
      </div>
      {groups.map(([title, items]) => (
        <div key={title} className="mt-8">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <ul className="mt-2 space-y-1 text-sm">
            {items.map(([icon, label, key]) => (
              <li key={label}>
                <a
                  href="#"
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
                    key && key === active ? "bg-white/[0.07] font-medium text-white" : "text-slate-400"
                  }`}
                >
                  <Icon name={icon} className="size-[18px]" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="mt-auto rounded-2xl bg-linear-to-br from-violet-600/30 to-emerald-500/20 p-4 ring-1 ring-white/10">
        <p className="flex items-center gap-2 text-sm font-semibold text-white"><Icon name="spark" className="size-4" /> AI insights</p>
        <p className="mt-1 text-xs text-slate-400">Repeat buyers grew 18% after the loyalty launch.</p>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/5 bg-[#0A0D14]/80 px-6 backdrop-blur-xl lg:px-8">
      <div className="flex w-full max-w-md items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm text-slate-500 ring-1 ring-white/5">
        <Icon name="search" className="size-4" /> Search orders, customers…
        <kbd className="ml-auto rounded bg-white/10 px-1.5 text-[11px]">⌘K</kbd>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <span className="relative grid size-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/5">
          <Icon name="bell" className="size-[18px]" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose-400" />
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-amber-300 to-rose-400 text-xs font-bold text-slate-900">AK</span>
      </div>
    </header>
  );
}

export function Card({ children, className = "", reveal = true, delay = 0, glow = false, style }) {
  return (
    <div
      {...(reveal ? { "data-reveal": true } : {})}
      style={{ ...(delay ? { transitionDelay: `${delay}s` } : {}), ...style }}
      className={`rounded-2xl bg-[#0F1320]/90 p-5 ring-1 ring-white/[0.06] ${glow ? "pb-glow ring-0" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function Trend({ value }) {
  const up = !String(value).startsWith("-");
  return (
    <span className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold ${up ? "bg-emerald-400/10 text-emerald-400" : "bg-rose-400/10 text-rose-400"}`}>
      <Icon name={up ? "up" : "dn"} className="size-3" /> {String(value).replace("-", "")}
    </span>
  );
}

/** Smooth SVG path through the data points, scaled into a w × h box. */
export function smoothPath(data, w, h, pad = 6) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, pad + (1 - (v - min) / span) * (h - pad * 2)]);
  return pts
    .map(([x, y], i) => {
      if (i === 0) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const [px, py] = pts[i - 1];
      const cx = ((px + x) / 2).toFixed(1);
      return `C${cx} ${py.toFixed(1)} ${cx} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function Sparkline({ data, color = "#34d399", id }) {
  const d = smoothPath(data, 120, 36, 3);
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-full max-w-28" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L120 36 L0 36Z`} fill={`url(#${id})`} />
      <path d={d} className="s-draw" style={{ "--len": 220 }} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Avatar({ name, i = 0, size = "size-9", photo }) {
  const grads = ["from-violet-400 to-fuchsia-400", "from-emerald-300 to-teal-500", "from-amber-300 to-orange-500", "from-sky-300 to-indigo-500", "from-rose-300 to-pink-500"];
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt={name} className={`${size} shrink-0 rounded-full object-cover ring-2 ring-white/10`} />;
  }
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-linear-to-br ${grads[i % grads.length]} text-xs font-bold text-slate-900`}>
      {name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
    </span>
  );
}

export function Status({ value }) {
  const map = {
    Paid: "bg-emerald-400/10 text-emerald-400",
    Shipped: "bg-sky-400/10 text-sky-400",
    Pending: "bg-amber-400/10 text-amber-400",
    Refunded: "bg-rose-400/10 text-rose-400",
    Active: "bg-emerald-400/10 text-emerald-400",
    "At risk": "bg-amber-400/10 text-amber-400",
    Churned: "bg-rose-400/10 text-rose-400",
    New: "bg-violet-400/10 text-violet-300",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${map[value] || "bg-white/10"}`}>{value}</span>;
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="s-fade-up flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">{title}</h1>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
      <div className="flex gap-2 text-sm">
        <span className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
          <Icon name="cal" className="size-4 text-slate-400" /> Jan – Dec 2026 ▾
        </span>
        {action}
      </div>
    </div>
  );
}
