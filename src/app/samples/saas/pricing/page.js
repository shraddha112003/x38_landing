import RevealOnScroll from "../../RevealOnScroll";
import { Footer, Icon, Nav } from "../ui";

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    per: "forever",
    text: "For individuals exploring their data.",
    cta: "Start free",
    features: ["1 data source", "100 questions / month", "Basic charts", "Community support"],
  },
  {
    name: "Growth",
    price: "$49",
    per: "per seat / month",
    text: "For teams that run on data every day.",
    cta: "Start 14-day trial",
    popular: true,
    features: ["Unlimited sources", "Unlimited questions", "3 AI agents", "Scheduled reports", "Slack & email alerts", "Priority support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    per: "annual plans",
    text: "For organisations with advanced needs.",
    cta: "Talk to sales",
    features: ["Everything in Growth", "Unlimited agents", "SSO & SCIM", "Row-level security", "Dedicated success manager", "Custom contracts"],
  },
];

const ROWS = [
  ["Data sources", "1", "Unlimited", "Unlimited"],
  ["Questions per month", "100", "Unlimited", "Unlimited"],
  ["AI agents", "—", "3", "Unlimited"],
  ["Scheduled reports", "—", "✓", "✓"],
  ["Slack & email alerts", "—", "✓", "✓"],
  ["SSO & SCIM", "—", "—", "✓"],
  ["Audit logs", "—", "30 days", "Unlimited"],
  ["Support", "Community", "Priority", "Dedicated"],
];

const FAQ = [
  ["Do I need to know SQL?", "No. Ask in plain English. Lumora writes and runs the queries for you, and shows its work if you want to check."],
  ["Is my data safe?", "Data is encrypted in transit and at rest, and Lumora only reads from your sources. Enterprise plans add SSO and row-level security."],
  ["Can I change plans later?", "Yes. Upgrade, downgrade or cancel at any time. Changes are prorated to the day."],
  ["What counts as a seat?", "Anyone who can ask questions. Viewers of shared dashboards and reports are always free."],
  ["Do you offer discounts?", "Annual plans save 20%. Startups and non-profits get an extra 50% off the first year."],
];

export default function SaasPricing() {
  return (
    <div className="overflow-x-clip">
      <Nav active="pricing" />

      <section className="relative overflow-hidden px-6 pb-12 pt-36 text-center">
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.35),transparent_65%)]" />
        <div className="lu-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(50%_60%_at_50%_30%,black,transparent)]" />
        <p className="s-fade-up relative font-semibold text-violet-300">Pricing</p>
        <h1 className="s-fade-up relative mx-auto mt-3 max-w-3xl text-5xl font-extrabold tracking-[-0.03em] text-white sm:text-7xl" style={{ animationDelay: ".1s" }}>
          Simple pricing that <span className="lu-gradient-text">grows with you.</span>
        </h1>
        <p className="s-fade-up relative mx-auto mt-5 max-w-lg text-lg text-slate-400" style={{ animationDelay: ".2s" }}>
          Start free. Upgrade when your team is ready. Cancel anytime.
        </p>
        <div className="s-fade-up relative mx-auto mt-8 inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-sm font-semibold" style={{ animationDelay: ".25s" }}>
          <span className="rounded-full px-5 py-2 text-slate-400">Monthly</span>
          <span className="rounded-full bg-white px-5 py-2 text-[#05060A]">
            Yearly <span className="ml-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">−20%</span>
          </span>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <div
              key={t.name}
              className={`s-fade-up relative flex flex-col rounded-3xl p-8 ${
                t.popular
                  ? "lu-border shadow-[0_30px_100px_rgba(139,92,246,.35)] lg:-my-4 lg:py-12"
                  : "border border-white/10 bg-white/[.03]"
              }`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              {t.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-violet-500 to-cyan-400 px-4 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{t.text}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className={`text-5xl font-extrabold tracking-tight ${t.popular ? "lu-gradient-text" : "text-white"}`}>{t.price}</span>
                <span className="text-sm text-slate-500">{t.per}</span>
              </div>
              <a
                href="#"
                className={`mt-8 rounded-full py-3 text-center font-semibold ${
                  t.popular ? "bg-white text-[#05060A] shadow-[0_0_40px_rgba(139,92,246,.5)]" : "border border-white/15 text-white"
                }`}
              >
                {t.cta}
              </a>
              <ul className="mt-8 space-y-3 text-sm text-slate-300">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="grid size-5 place-items-center rounded-full bg-violet-500/20 text-violet-300"><Icon name="check" className="size-3" /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 data-reveal className="text-center text-4xl font-extrabold tracking-tight text-white">Compare plans</h2>
          <div data-reveal className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[.02]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[.03] text-slate-400">
                <tr>
                  <th className="p-5 font-semibold">Feature</th>
                  <th className="p-5 font-semibold">Starter</th>
                  <th className="p-5 font-semibold text-violet-300">Growth</th>
                  <th className="p-5 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r[0]} className="border-t border-white/5">
                    {r.map((c, i) => (
                      <td key={i} className={`p-5 ${i === 0 ? "font-medium text-white" : "text-slate-400"} ${i === 2 ? "bg-violet-500/[.06] text-violet-200" : ""}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 data-reveal className="text-center text-4xl font-extrabold tracking-tight text-white">Questions, answered.</h2>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {FAQ.map(([q, a], i) => (
              <details key={q} data-reveal open={i === 0} className="group py-6" style={{ transitionDelay: `${i * 0.06}s` }}>
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
                  {q}
                  <span className="grid size-8 place-items-center rounded-full border border-white/15 text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-slate-400">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div data-reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 px-8 py-20 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(139,92,246,.4),transparent)]" />
          <h2 className="relative text-5xl font-extrabold tracking-tight text-white">Give every team an analyst.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-slate-400">Connect your data in minutes. Your first insight is on us.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href="#" className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#05060A]">Start free trial</a>
            <a href="#" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white">Book a demo</a>
          </div>
        </div>
      </section>

      <Footer />
      <RevealOnScroll />
    </div>
  );
}
