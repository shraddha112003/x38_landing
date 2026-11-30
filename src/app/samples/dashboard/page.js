import { CountUp, LiveNumber } from "./CountUp";
import WorldMap, { CITIES } from "./WorldMap";
import { Avatar, Card, Icon, PageHeader, Shell, Sparkline, Status, Trend } from "./ui";

const KPIS = [
  { label: "Revenue", to: 1.28, dec: 2, prefix: "$", suffix: "M", trend: "12.4%", data: [8, 10, 9, 13, 12, 15, 14, 18, 17, 21, 20, 24], color: "#a78bfa", icon: "chart" },
  { label: "Orders", to: 18402, dec: 0, trend: "8.1%", data: [10, 12, 11, 12, 14, 13, 16, 15, 17, 16, 19, 20], color: "#34d399", icon: "cart" },
  { label: "Conversion", to: 3.42, dec: 2, suffix: "%", trend: "-0.4%", data: [14, 15, 13, 14, 12, 13, 12, 11, 12, 11, 12, 11], color: "#fb7185", icon: "up" },
  { label: "Avg. order", to: 69.8, dec: 2, prefix: "$", trend: "4.2%", data: [9, 9, 10, 10, 11, 10, 12, 12, 13, 12, 13, 14], color: "#38bdf8", icon: "box" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE = [72, 78, 74, 86, 92, 89, 101, 108, 112, 128, 136, 152];
const LAST_YEAR = [60, 63, 66, 64, 72, 75, 78, 80, 86, 90, 98, 110];

const SOURCES = [
  ["Organic search", 38, "#a78bfa"],
  ["Paid ads", 24, "#34d399"],
  ["Social", 21, "#38bdf8"],
  ["Email", 17, "#fbbf24"],
];

const FUNNEL = [
  ["Visitors", "84,210", 100],
  ["Viewed a product", "41,630", 49],
  ["Added to cart", "12,904", 15.3],
  ["Started checkout", "6,118", 7.3],
  ["Purchased", "2,881", 3.4],
];

const PRODUCTS = [
  ["Pro Headphones", "Audio", "$349", "1,204", 92, "from-violet-500 to-fuchsia-500", "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"],
  ["Smart Watch S2", "Wearables", "$229", "986", 76, "from-emerald-400 to-teal-500", "M8 2h8l1 4H7zM8 22h8l1-4H7zM6 6h12v12H6zM12 9v3l2 1"],
  ["Mechanical Keyboard", "Accessories", "$159", "742", 58, "from-sky-400 to-indigo-500", "M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8"],
  ["Desk Lamp Duo", "Home office", "$89", "603", 47, "from-amber-300 to-orange-500", "M9 21h6M12 21v-6M7 9l5-6 5 6zM12 9v6"],
];

const ORDERS = [
  ["#10482", "Priya Raman", "Pro Headphones", "$349.00", "Paid", "/samples/lumora/avatars/1.webp"],
  ["#10481", "Daniel Okafor", "Smart Watch S2", "$229.00", "Shipped", "/samples/lumora/avatars/2.webp"],
  ["#10480", "Mia Chen", "Desk Lamp Duo", "$89.50", "Pending", "/samples/lumora/avatars/3.webp"],
  ["#10479", "William Kim", "Travel Backpack", "$129.00", "Paid"],
  ["#10478", "Sofia Davis", "Wireless Charger", "$39.00", "Refunded"],
  ["#10477", "Ethan Brooks", "Mechanical Keyboard", "$159.00", "Shipped"],
];

const ACTIVITY = [
  ["emerald", "New order #10482", "Priya Raman · $349.00"],
  ["violet", "AI insight", "Bundles lift weekend AOV by 9%"],
  ["sky", "Campaign sent", "Winter Sale — 12,400 emails"],
  ["amber", "Low stock", "Smart Watch S2 — 18 left"],
  ["emerald", "New order #10483", "Tokyo · $229.00"],
  ["rose", "Refund issued", "#10478 · $39.00"],
  ["violet", "Goal reached", "Weekly revenue target hit"],
  ["sky", "New review ★★★★★", "“Best headphones I've owned”"],
];
const DOT = { emerald: "bg-emerald-400", violet: "bg-violet-400", sky: "bg-sky-400", amber: "bg-amber-400", rose: "bg-rose-400" };

// Orders by weekday × hour (deterministic pattern: busy evenings and weekends).
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heat = (d, h) => {
  const evening = Math.exp(-((h - 20) ** 2) / 10);
  const lunch = 0.55 * Math.exp(-((h - 13) ** 2) / 5);
  const night = h < 7 ? 0.05 : 0;
  const weekend = d >= 5 ? 1.25 : 1;
  return Math.min(1, (0.08 + evening + lunch + night) * weekend * (0.85 + ((d * 7 + h) % 5) * 0.05));
};

function RevenueChart() {
  const W = 720, H = 220;
  const all = [...REVENUE, ...LAST_YEAR];
  const lo = Math.min(...all), hi = Math.max(...all);
  const y = (v) => 8 + (1 - (v - lo) / (hi - lo)) * (H - 16);
  const path = (arr) => {
    const step = W / (arr.length - 1);
    return arr
      .map((v, i) => {
        if (i === 0) return `M0 ${y(v).toFixed(1)}`;
        const cx = ((i - 0.5) * step).toFixed(1);
        return `C${cx} ${y(arr[i - 1]).toFixed(1)} ${cx} ${y(v).toFixed(1)} ${(i * step).toFixed(1)} ${y(v).toFixed(1)}`;
      })
      .join(" ");
  };
  const cur = path(REVENUE);
  const prev = path(LAST_YEAR);

  return (
    <svg viewBox={`0 0 ${W} ${H + 28}`} className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a78bfa" stopOpacity=".4" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rev-line" x1="0" x2="1">
          <stop offset="0" stopColor="#818cf8" /><stop offset=".6" stopColor="#a78bfa" /><stop offset="1" stopColor="#34d399" />
        </linearGradient>
        <clipPath id="rev-clip"><rect width={W} height={H} /></clipPath>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="0" x2={W} y1={8 + (i * (H - 16)) / 4} y2={8 + (i * (H - 16)) / 4} stroke="white" strokeOpacity=".05" />
      ))}
      <path d={`${cur} L${W} ${H} L0 ${H}Z`} fill="url(#rev)" />
      <path d={prev} fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="5 6" />
      <path d={cur} className="s-draw" style={{ "--len": 900 }} fill="none" stroke="url(#rev-line)" strokeWidth="3" strokeLinecap="round" />
      {/* Scrubber gliding along the line, like someone hovering */}
      <g clipPath="url(#rev-clip)">
        <g>
          <animateMotion dur="9s" repeatCount="indefinite" path={cur} keyPoints="0.15;0.95;0.15" keyTimes="0;0.5;1" calcMode="linear" />
          <line x1="0" x2="0" y1="-260" y2="260" stroke="#a78bfa" strokeOpacity=".35" strokeDasharray="3 4" />
          <circle r="12" fill="#a78bfa" opacity=".25" />
          <circle r="5" fill="#fff" stroke="#a78bfa" strokeWidth="3" />
        </g>
      </g>
      {MONTHS.map((m, i) => (
        <text key={m} x={(i / 11) * W} y={H + 22} fill="#64748b" fontSize="11" textAnchor={i === 0 ? "start" : i === 11 ? "end" : "middle"}>
          {m}
        </text>
      ))}
    </svg>
  );
}

function Donut() {
  const C = 2 * Math.PI * 60;
  const segments = SOURCES.map(([label, pct, color], i) => ({
    label,
    color,
    len: (pct / 100) * C,
    start: (SOURCES.slice(0, i).reduce((sum, s) => sum + s[1], 0) / 100) * C,
  }));
  return (
    <svg viewBox="0 0 160 160" className="size-40" aria-hidden="true">
      <circle cx="80" cy="80" r="60" fill="none" stroke="white" strokeOpacity=".05" strokeWidth="18" />
      {segments.map(({ label, color, len, start }) => (
        <circle key={label} cx="80" cy="80" r="60" fill="none" stroke={color} strokeWidth="18" strokeDasharray={`${len - 3} ${C - len + 3}`} strokeDashoffset={-start} transform="rotate(-90 80 80)" />
      ))}
      <g transform="rotate(0 80 80)">
        <animateTransform attributeName="transform" type="rotate" from="0 80 80" to="360 80 80" dur="18s" repeatCount="indefinite" />
        <circle cx="80" cy="12" r="3" fill="#fff" opacity=".7" />
      </g>
      <text x="80" y="76" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="600">84.2k</text>
      <text x="80" y="96" textAnchor="middle" fill="#64748b" fontSize="11">visitors</text>
    </svg>
  );
}

export default function DashboardOverview() {
  return (
    <Shell active="overview">
      <PageHeader
        title="Good morning, Alex"
        subtitle={
          <span className="flex items-center gap-2">
            <span className="relative flex size-2"><span className="s-ping absolute inline-flex size-full rounded-full bg-emerald-400" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
            <span><b className="text-white"><LiveNumber base={1284} /></b> shoppers on your store right now</span>
          </span>
        }
        action={
          <span className="flex items-center gap-2 rounded-xl bg-violet-500 px-3 py-2 font-medium text-white shadow-lg shadow-violet-500/30">
            <Icon name="down" className="size-4" /> Export
          </span>
        }
      />

      {/* KPIs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k, i) => (
          <Card key={k.label} delay={i * 0.06} className="pb-kpi" style={{ "--pb-c": k.color }}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{k.label}</p>
              <span className="grid size-8 place-items-center rounded-lg bg-white/5" style={{ color: k.color }}><Icon name={k.icon} className="size-4" /></span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <div>
                <p className="text-[26px] font-semibold tracking-tight text-white">
                  <CountUp to={k.to} decimals={k.dec} prefix={k.prefix} suffix={k.suffix} />
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-xs text-slate-500"><Trend value={k.trend} /> YoY</div>
              </div>
              <div className="w-24 shrink-0"><Sparkline data={k.data} color={k.color} id={`sp-${i}`} /></div>
            </div>
          </Card>
        ))}
      </div>

      {/* Revenue + AI copilot */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Revenue</p>
              <p className="mt-1 flex items-center gap-2 text-2xl font-semibold text-white">
                <CountUp to={1284390} prefix="$" duration={2200} /> <Trend value="12.4%" />
              </p>
            </div>
            <div className="flex gap-1 rounded-lg bg-white/5 p-1 text-xs">
              {["12M", "6M", "30D", "7D"].map((r, i) => (
                <span key={r} className={`rounded-md px-2.5 py-1 ${i === 0 ? "bg-white/10 text-white" : "text-slate-500"}`}>{r}</span>
              ))}
            </div>
          </div>
          <div className="mt-6"><RevenueChart /></div>
          <div className="mt-2 flex gap-5 text-xs text-slate-400">
            <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded bg-violet-400" />2026</span>
            <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded border-t-2 border-dashed border-slate-500" />2025</span>
          </div>
        </Card>

        <Card glow delay={0.08} className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-violet-500 to-emerald-400 text-white shadow-lg shadow-violet-500/30">
              <Icon name="spark" className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-white">AI Copilot</p>
              <p className="text-xs text-slate-500">Today&apos;s briefing · updated 2 min ago</p>
            </div>
          </div>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
            <p className="pb-write">📈 Revenue is <b className="text-emerald-300">+18%</b> week on week, led by Pro Headphones.</p>
            <p className="pb-write">⚠️ Smart Watch S2 sells out in <b className="text-amber-300">4 days</b>. Reorder 300 units.</p>
            <p className="pb-write">💡 Weekend bundles could add <b className="text-violet-300">$42k</b> this month.</p>
          </div>
          <div className="mt-auto flex flex-wrap gap-2 pt-5 text-xs">
            {["Create reorder", "Launch bundle", "Ask a question"].map((c, i) => (
              <span key={c} className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-white text-slate-900" : "bg-white/5 text-slate-300 ring-1 ring-white/10"}`}>{c}</span>
            ))}
          </div>
        </Card>
      </div>

      {/* Live map + traffic */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Live orders worldwide</p>
              <p className="mt-1 text-2xl font-semibold text-white"><CountUp to={6890} /> <span className="text-sm font-normal text-slate-500">orders today</span></p>
            </div>
            <span className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex size-2"><span className="s-ping absolute inline-flex size-full rounded-full bg-emerald-400" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
              Live · shipping from London
            </span>
          </div>
          <div className="mt-4"><WorldMap /></div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
            {[...CITIES].sort((a, b) => b[3] - a[3]).slice(0, 5).map(([name, , , n]) => (
              <span key={name}><b className="text-white">{n.toLocaleString("en-US")}</b> {name}</span>
            ))}
          </div>
        </Card>

        <Card delay={0.08}>
          <p className="text-sm text-slate-400">Traffic sources</p>
          <div className="mt-4 flex justify-center"><Donut /></div>
          <ul className="mt-5 space-y-3 text-sm">
            {SOURCES.map(([label, pct, color]) => (
              <li key={label}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-300"><span className="size-2.5 rounded-full" style={{ background: color }} />{label}</span>
                  <span className="font-medium text-white">{pct}%</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                  <div className="s-grow-x h-full rounded-full" style={{ width: `${pct * 2.2}%`, background: color }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Funnel + heatmap + top products */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-400">Conversion funnel</p>
          <ul className="mt-5 space-y-3.5">
            {FUNNEL.map(([label, n, pct], i) => (
              <li key={label}>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{label}</span>
                  <span className="text-white">{n} <span className="text-xs text-slate-500">{pct}%</span></span>
                </div>
                <div className="mt-1.5 h-7 overflow-hidden rounded-lg bg-white/[.04]">
                  <div
                    className="s-grow-x h-full rounded-lg bg-linear-to-r from-violet-600 to-violet-400"
                    style={{ width: `${Math.max(pct, 6)}%`, opacity: 1 - i * 0.14, animationDelay: `${i * 0.12}s` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card delay={0.06}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">When customers order</p>
            <span className="text-xs text-slate-500">by hour</span>
          </div>
          <div className="mt-5 space-y-1">
            {DAYS.map((d, di) => (
              <div key={d} className="flex items-center gap-1.5">
                <span className="w-7 text-[10px] text-slate-500">{d}</span>
                <div className="grid flex-1 grid-cols-24 gap-[3px]">
                  {Array.from({ length: 24 }, (_, h) => (
                    <span
                      key={h}
                      className="pb-cell aspect-square rounded-[3px] bg-violet-400"
                      style={{ "--o": heat(di, h).toFixed(2), transitionDelay: `${(di * 24 + h) * 4}ms` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between pl-9 text-[10px] text-slate-500"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span></div>
          <p className="mt-4 rounded-xl bg-white/[.03] p-3 text-xs text-slate-400">Peak: <b className="text-white">Sat 8–9pm</b>. Schedule promos for Friday evening.</p>
        </Card>

        <Card delay={0.12}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Top products</p>
            <a href="#" className="text-xs font-medium text-violet-300">View all</a>
          </div>
          <ul className="mt-4 space-y-4">
            {PRODUCTS.map(([name, cat, price, sold, pct, grad, icon], i) => (
              <li key={name} className="flex items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br ${grad} text-white shadow-lg`}>
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-sm"><b className="truncate font-medium text-white">{name}</b><span className="text-white">{price}</span></div>
                  <div className="mt-0.5 flex justify-between text-xs text-slate-500"><span>{cat}</span><span>{sold} sold</span></div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                    <div className="s-grow-x h-full rounded-full bg-linear-to-r from-violet-500 to-emerald-400" style={{ width: `${pct}%`, animationDelay: `${i * 0.1}s` }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Orders + live activity */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Recent orders</p>
            <a href="#" className="text-xs font-medium text-violet-300">View all</a>
          </div>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="text-xs text-slate-500">
              <tr>
                <th className="pb-3 font-medium">Order</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="hidden pb-3 font-medium sm:table-cell">Product</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map(([id, name, product, amount, status, photo], i) => (
                <tr key={id} className="border-t border-white/5">
                  <td className="py-3 text-slate-400">{id}</td>
                  <td className="py-3"><span className="flex items-center gap-2.5 text-white"><Avatar name={name} i={i} size="size-8" photo={photo} />{name}</span></td>
                  <td className="hidden py-3 text-slate-400 sm:table-cell">{product}</td>
                  <td className="py-3 font-medium text-white">{amount}</td>
                  <td className="py-3"><Status value={status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card delay={0.06} className="flex flex-col">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Live activity</p>
            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="relative flex size-2"><span className="s-ping absolute inline-flex size-full rounded-full bg-emerald-400" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
              Live
            </span>
          </div>
          <div className="relative mt-4 h-[300px] overflow-hidden [mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)]">
            <ul className="pb-stream space-y-3">
              {[...ACTIVITY, ...ACTIVITY].map(([c, title, text], i) => (
                <li key={i} className="flex gap-3 rounded-xl bg-white/[.03] p-3">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${DOT[c]}`} />
                  <div className="flex-1 text-sm">
                    <div className="flex justify-between"><span className="font-medium text-white">{title}</span><span className="text-xs text-slate-500">{(i % 8) * 3 + 1}m</span></div>
                    <p className="text-slate-400">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </Shell>
  );
}
