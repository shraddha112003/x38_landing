// Shared pieces for the Lumora AI sample site (dark theme).

const PATHS = {
  chat: "M4 5h16v11H9l-5 4z",
  plug: "M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0zM12 17v4",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  doc: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6",
  check: "M5 12l4 4 10-10",
  arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  card: "M3 6h18v12H3zM3 10h18M7 15h3",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  cloud: "M7 18a5 5 0 1 1 .6-10A6 6 0 0 1 19 9.5 4.5 4.5 0 0 1 18 18z",
  bolt: "M13 3L4 14h7l-1 7 9-11h-7z",
  play: "M8 5l11 7-11 7z",
};

export function Icon({ name, className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="/samples/saas" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
      <span className="relative grid size-8 place-items-center rounded-full bg-[conic-gradient(from_180deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)] shadow-[0_0_24px_rgba(139,92,246,.6)]">
        <span className="size-3 rounded-full bg-[#05060A]" />
      </span>
      Lumora
    </a>
  );
}

export function Nav({ active = "home" }) {
  const links = [
    ["Product", "home"],
    ["Agents", "agents"],
    ["Pricing", "pricing"],
    ["Customers", "customers"],
    ["Docs", "docs"],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#0B0C12]/70 px-3 pl-5 shadow-[0_10px_40px_rgba(0,0,0,.4)] backdrop-blur-xl">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-400 md:flex">
          {links.map(([label, key]) => (
            <a key={key} href="#" className={key === active ? "text-white" : "hover:text-white"}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <a href="#" className="hidden px-3 text-slate-300 sm:block">Sign in</a>
          <a href="#" className="rounded-full bg-white px-4 py-2 text-[#05060A]">Start free</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const cols = {
    Product: ["Ask Lumora", "Agents", "Reports", "Integrations", "Changelog"],
    Company: ["About", "Careers", "Blog", "Press"],
    Resources: ["Docs", "API", "Templates", "Community"],
    Legal: ["Privacy", "Terms", "Security", "DPA"],
  };
  return (
    <footer className="relative border-t border-white/10 bg-[#05060A]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-slate-500">The AI analyst for modern teams. Ask questions, get answers, act faster.</p>
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> All systems operational
          </div>
        </div>
        {Object.entries(cols).map(([title, items]) => (
          <div key={title}>
            <h4 className="text-sm font-semibold text-white">{title}</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              {items.map((i) => (
                <li key={i}><a href="#">{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-slate-600">
        © Lumora AI — a sample design by X38 AI Labs
      </div>
    </footer>
  );
}

/** Person photo with a gradient-initials fallback (used until real photos are added). */
export function Avatar({ name, photo, i = 0, className = "size-11" }) {
  const grads = ["from-violet-500 to-fuchsia-400", "from-cyan-400 to-blue-500", "from-amber-300 to-rose-400", "from-emerald-300 to-cyan-500", "from-pink-400 to-violet-500", "from-sky-300 to-indigo-500"];
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt={name} className={`${className} shrink-0 rounded-full object-cover ring-2 ring-white/10`} />;
  }
  return (
    <span className={`${className} grid shrink-0 place-items-center rounded-full bg-linear-to-br ${grads[i % grads.length]} text-sm font-bold text-white ring-2 ring-white/10`}>
      {name.split(" ").map((n) => n[0]).join("")}
    </span>
  );
}
