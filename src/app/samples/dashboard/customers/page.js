import { CountUp } from "../CountUp";
import { Avatar, Card, Icon, PageHeader, Shell, Status, Trend } from "../ui";

const STATS = [
  { label: "Total customers", to: 24816, trend: "9.6%", color: "#a78bfa" },
  { label: "Active this month", to: 11204, trend: "6.1%", color: "#34d399" },
  { label: "Repeat purchase rate", to: 38.2, dec: 1, suffix: "%", trend: "4.8%", color: "#38bdf8" },
  { label: "Customer lifetime value", to: 412, prefix: "$", trend: "-1.3%", color: "#fbbf24" },
];

const SEGMENTS = [
  { name: "Champions", count: 3412, share: 14, text: "Buy often, spend the most", color: "from-violet-500 to-fuchsia-400" },
  { name: "Loyal", count: 6870, share: 28, text: "Regular buyers, steady spend", color: "from-emerald-400 to-teal-400" },
  { name: "At risk", count: 2104, share: 8, text: "No purchase in 60+ days", color: "from-amber-400 to-orange-400" },
  { name: "New", count: 4980, share: 20, text: "First order in the last 30 days", color: "from-sky-400 to-indigo-400" },
];

// Retention % by signup month (rows) and months since signup (columns).
const COHORTS = [
  ["Jan", [100, 62, 51, 46, 42, 40, 38, 37]],
  ["Feb", [100, 64, 53, 47, 44, 41, 39]],
  ["Mar", [100, 59, 49, 44, 41, 39]],
  ["Apr", [100, 66, 55, 49, 46]],
  ["May", [100, 68, 57, 51]],
  ["Jun", [100, 70, 59]],
  ["Jul", [100, 72]],
  ["Aug", [100]],
];

// Last item = photo (optional). The three headshots are shared with the Lumora sample.
const CUSTOMERS = [
  ["Priya Raman", "priya@orbitly-co.demo", "Pro", "$2,840", 28, "Active", "2h ago", "/samples/lumora/avatars/1.webp"],
  ["Daniel Okafor", "daniel@fernway-io.demo", "Business", "$5,920", 47, "Active", "5h ago", "/samples/lumora/avatars/2.webp"],
  ["Mia Chen", "mia@kestrel-app.demo", "Starter", "$640", 7, "New", "1d ago", "/samples/lumora/avatars/3.webp"],
  ["William Kim", "will@kimstudio-design.demo", "Business", "$6,410", 52, "Active", "1d ago"],
  ["Sofia Davis", "sofia@harbor-app.demo", "Starter", "$210", 3, "At risk", "64d ago"],
  ["Ethan Brooks", "ethan@northpeak-dev.demo", "Pro", "$1,330", 14, "Active", "3d ago"],
  ["Ava Thompson", "ava@moss-studio.demo", "Business", "$4,980", 41, "Active", "6h ago"],
  ["Noah Patel", "noah@quillstack-com.demo", "Starter", "$95", 1, "New", "12h ago"],
  ["Mia Hernandez", "mia@tidewater-co.demo", "Pro", "$880", 9, "Churned", "4mo ago"],
  ["Lucas Wright", "lucas@coastline-io.demo", "Pro", "$2,150", 23, "Active", "2d ago"],
];

function heat(v) {
  if (v === 100) return "bg-violet-500 text-white";
  if (v >= 60) return "bg-violet-500/70 text-white";
  if (v >= 50) return "bg-violet-500/50 text-white";
  if (v >= 44) return "bg-violet-500/35 text-violet-100";
  if (v >= 40) return "bg-violet-500/25 text-violet-200";
  return "bg-violet-500/15 text-violet-200";
}

export default function DashboardCustomers() {
  return (
    <Shell active="customers">
      <PageHeader
        title="Customers"
        subtitle="Everyone who has bought from you, and how they behave."
        action={
          <span className="flex items-center gap-2 rounded-xl bg-violet-500 px-3 py-2 font-medium text-white">
            <Icon name="plus" className="size-4" /> Add customer
          </span>
        }
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((s, i) => (
          <Card key={s.label} delay={i * 0.06} className="pb-kpi" style={{ "--pb-c": s.color }}>
            <p className="text-sm text-slate-400">{s.label}</p>
            <p className="mt-2 text-[26px] font-semibold tracking-tight text-white">
              <CountUp to={s.to} decimals={s.dec || 0} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500"><Trend value={s.trend} /> vs last month</div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SEGMENTS.map((s, i) => (
          <Card key={s.name} delay={i * 0.06}>
            <div className="flex items-center justify-between">
              <p className="font-medium text-white">{s.name}</p>
              <span className="text-xs text-slate-500">{s.share}% of base</span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-white"><CountUp to={s.count} /></p>
            <p className="mt-1 text-sm text-slate-400">{s.text}</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
              <div className={`s-grow-x h-full rounded-full bg-linear-to-r ${s.color}`} style={{ width: `${s.share * 3}%` }} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Retention by cohort</p>
              <p className="mt-1 text-xs text-slate-500">% of customers still buying, by months since first order</p>
            </div>
            <span className="rounded-lg bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-400">Improving</span>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-separate border-spacing-1 text-center text-xs">
              <thead className="text-slate-500">
                <tr>
                  <th className="w-12 text-left font-medium" />
                  {Array.from({ length: 8 }, (_, i) => (
                    <th key={i} className="pb-1 font-medium">M{i}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COHORTS.map(([month, vals]) => (
                  <tr key={month}>
                    <td className="text-left text-slate-400">{month}</td>
                    {Array.from({ length: 8 }, (_, i) => (
                      <td key={i} className={`h-9 rounded-md ${vals[i] ? heat(vals[i]) : "bg-white/[0.02]"}`}>
                        {vals[i] ? `${vals[i]}%` : ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="xl:col-span-2" delay={0.08}>
          <p className="text-sm text-slate-400">New customers per week</p>
          <div className="mt-6 flex h-52 items-end gap-2">
            {[38, 44, 41, 52, 48, 57, 61, 55, 66, 72, 69, 80].map((v, i) => (
              <div
                key={i}
                className={`s-bar flex-1 rounded-t-md ${i === 11 ? "bg-linear-to-t from-emerald-500 to-emerald-300" : "bg-white/10"}`}
                style={{ height: `${v}%`, animationDelay: `${i * 0.05}s` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-xs text-slate-500"><span>12 weeks ago</span><span>This week</span></div>
          <div className="mt-5 rounded-xl bg-emerald-400/10 p-3 text-sm text-emerald-200 ring-1 ring-emerald-400/20">
            <span className="font-semibold">+16%</span> more new customers than the previous 12 weeks.
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-400">All customers</p>
          <div className="flex gap-2 text-xs">
            {["All", "Active", "New", "At risk", "Churned"].map((f, i) => (
              <span key={f} className={`rounded-lg px-3 py-1.5 ${i === 0 ? "bg-white/10 text-white" : "text-slate-400"}`}>{f}</span>
            ))}
          </div>
        </div>
        <table className="mt-4 w-full text-left text-sm">
          <thead className="text-xs text-slate-500">
            <tr>
              <th className="pb-3 font-medium">Customer</th>
              <th className="hidden pb-3 font-medium md:table-cell">Plan</th>
              <th className="pb-3 font-medium">Lifetime spend</th>
              <th className="hidden pb-3 font-medium sm:table-cell">Orders</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="hidden pb-3 font-medium lg:table-cell">Last active</th>
            </tr>
          </thead>
          <tbody>
            {CUSTOMERS.map(([name, email, plan, spend, orders, status, last, photo], i) => (
              <tr key={email} className="border-t border-white/5">
                <td className="py-3">
                  <span className="flex items-center gap-3">
                    <Avatar name={name} i={i} photo={photo} />
                    <span>
                      <span className="block font-medium text-white">{name}</span>
                      <span className="text-xs text-slate-500">{email}</span>
                    </span>
                  </span>
                </td>
                <td className="hidden py-3 text-slate-300 md:table-cell">{plan}</td>
                <td className="py-3 font-medium text-white">{spend}</td>
                <td className="hidden py-3 text-slate-300 sm:table-cell">{orders}</td>
                <td className="py-3"><Status value={status} /></td>
                <td className="hidden py-3 text-slate-400 lg:table-cell">{last}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>Showing 1–10 of 24,816</span>
          <span className="flex gap-1">
            {["‹", "1", "2", "3", "…", "2482", "›"].map((p, i) => (
              <span key={i} className={`grid size-7 place-items-center rounded-md ${p === "1" ? "bg-violet-500 text-white" : "bg-white/5"}`}>{p}</span>
            ))}
          </span>
        </div>
      </Card>
    </Shell>
  );
}
