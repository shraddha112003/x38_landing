import RevealOnScroll from "../RevealOnScroll";
import { Icon, Photo, RESTAURANTS as R, StatusBar, TabBar } from "./ui";

const CATEGORIES = [
  ["🍕", "Pizza"],
  ["🍔", "Burgers"],
  ["🍣", "Sushi"],
  ["🥗", "Healthy"],
  ["🍜", "Noodles"],
  ["🌮", "Tacos"],
  ["🍛", "Curry"],
  ["🍰", "Desserts"],
];

const SLIDES = [
  { kicker: "Welcome offer", title: "50% off your\nfirst order", cta: "Use code HELLO50", emoji: "🍟", bg: "from-orange-500 to-rose-500" },
  { kicker: "This weekend", title: "Free delivery\non everything", cta: "No minimum order", emoji: "🛵", bg: "from-violet-600 to-fuchsia-500" },
  { kicker: "Sushi Tuesday", title: "2 rolls for\nthe price of 1", cta: "At Tokyo Roll", emoji: "🍣", bg: "from-emerald-500 to-teal-500" },
];

const POPULAR = [R.bella, R.tokyo];
const ALL = [R.smash, R.green, R.curry];

export default function AppHome() {
  return (
    <div className="pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#FFF7F2]">
        <StatusBar />
        <div className="flex items-center justify-between px-5 pb-3">
          <div>
            <p className="text-xs font-medium text-stone-500">Deliver to</p>
            <p className="flex items-center gap-1 font-bold">
              <Icon name="pin" className="size-4 text-orange-600" /> Home · 21 Park Lane ▾
            </p>
          </div>
          <span className="relative grid size-11 place-items-center rounded-full bg-white shadow-sm">
            <Icon name="bell" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-orange-500 ring-2 ring-white" />
          </span>
        </div>
        <div className="px-5 pb-3">
          <div className="flex gap-3">
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-stone-400 shadow-sm ring-1 ring-stone-100">
              <Icon name="search" /> Search “biryani”
            </div>
            <span className="grid size-[52px] place-items-center rounded-2xl bg-stone-900 text-white">
              <Icon name="filter" />
            </span>
          </div>
        </div>
      </div>

      {/* Greeting */}
      <section className="px-5 pt-2">
        <h1 className="s-fade-up text-[28px] font-bold leading-tight tracking-tight">
          Hungry, Sam? 👋
          <br />
          <span className="text-stone-400">Let&apos;s find something good.</span>
        </h1>
      </section>

      {/* Offers carousel */}
      <section className="s-fade-up mt-5 px-5" style={{ animationDelay: ".1s" }}>
        <div className="overflow-hidden rounded-3xl">
          <div className="dl-slides flex">
            {SLIDES.map((s) => (
              <div key={s.title} className={`relative h-44 w-1/3 shrink-0 overflow-hidden bg-linear-to-br ${s.bg} p-6 text-white`}>
                <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/20 blur-2xl" />
                <span className="s-float absolute bottom-3 right-4 text-7xl drop-shadow-xl">{s.emoji}</span>
                <p className="relative text-[11px] font-bold uppercase tracking-widest text-white/80">{s.kicker}</p>
                <p className="relative mt-2 whitespace-pre-line text-[26px] font-bold leading-tight">{s.title}</p>
                <span className="relative mt-3 inline-block rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-stone-900">{s.cta}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          {SLIDES.map((s) => <span key={s.title} className="dl-dot h-1.5 rounded-full bg-orange-500" />)}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-6">
        <div className="flex gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
          {CATEGORIES.map(([e, label], i) => (
            <div key={label} className="s-fade-up flex shrink-0 flex-col items-center gap-2" style={{ animationDelay: `${0.15 + i * 0.05}s` }}>
              <span className={`grid size-16 place-items-center rounded-full text-3xl ${i === 0 ? "bg-orange-500 shadow-lg shadow-orange-500/30" : "bg-white shadow-sm"}`}>{e}</span>
              <span className={`text-xs font-semibold ${i === 0 ? "text-orange-600" : "text-stone-500"}`}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular carousel */}
      <section className="mt-8">
        <div className="flex items-end justify-between px-5">
          <div>
            <h2 className="flex items-center gap-1.5 text-xl font-bold"><Icon name="fire" className="size-5 text-orange-500" fill /> Popular near you</h2>
            <p className="text-sm text-stone-500">Most ordered this week</p>
          </div>
          <a href="#" className="text-sm font-semibold text-orange-600">See all</a>
        </div>
        <div className="mt-4 flex gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {POPULAR.map((r, i) => (
            <article key={r.name} data-reveal style={{ transitionDelay: `${i * 0.08}s` }} className="w-64 shrink-0 overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="relative">
                <Photo name={r.photo} alt={r.name} emoji={r.emoji} from={r.from} to={r.to} className="dl-zoom dl-shimmer h-40" size="text-6xl" sizes="260px" preload={i === 0} />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
                <span className="dl-heart absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-rose-500 shadow">
                  <Icon name="heart" className="size-4" fill />
                </span>
                {r.offer && (
                  <span className="absolute bottom-3 left-3 flex items-center gap-1 text-sm font-extrabold text-white drop-shadow">
                    <Icon name="tag" className="size-4" /> {r.offer}
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">{r.name}</h3>
                  <span className="flex items-center gap-1 rounded-lg bg-emerald-600 px-1.5 py-0.5 text-xs font-bold text-white">
                    {r.rating} <Icon name="star" className="size-3" fill />
                  </span>
                </div>
                <p className="mt-1 text-sm text-stone-500">{r.tag}</p>
                <p className="mt-2 flex items-center gap-3 text-xs font-semibold text-stone-600">
                  <span className="flex items-center gap-1"><Icon name="clock" className="size-3.5" />{r.time} min</span>
                  <span>·</span>
                  <span>{r.fee === "Free" ? "Free delivery" : `${r.fee} delivery`}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Big cards list */}
      <section className="mt-8 px-5">
        <h2 className="text-xl font-bold">All restaurants</h2>
        <p className="text-sm text-stone-500">142 places delivering to you</p>
        <div className="mt-4 space-y-5">
          {ALL.map((r) => (
            <article key={r.name} data-reveal className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="relative">
                <Photo name={r.photo} alt={r.name} emoji={r.emoji} from={r.from} to={r.to} className="dl-zoom dl-shimmer h-48" size="text-7xl" sizes="400px" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent" />
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-stone-700 shadow">
                  <Icon name="heart" className="size-4" />
                </span>
                {r.offer && (
                  <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-extrabold text-orange-600">
                    <Icon name="tag" className="size-3.5" /> {r.offer}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2 py-1 text-xs font-bold text-white">{r.time} min</span>
              </div>
              <div className="flex items-start justify-between p-4">
                <div>
                  <h3 className="text-lg font-bold">{r.name}</h3>
                  <p className="text-sm text-stone-500">{r.tag}</p>
                  <p className="mt-1 text-xs font-semibold text-stone-500">{r.dist} · {r.fee === "Free" ? "Free delivery" : `${r.fee} delivery`}</p>
                </div>
                <span className="text-right">
                  <span className="flex items-center gap-1 rounded-lg bg-emerald-600 px-1.5 py-0.5 text-xs font-bold text-white">
                    {r.rating} <Icon name="star" className="size-3" fill />
                  </span>
                  <span className="mt-1 block text-[11px] text-stone-400">{r.reviews}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TabBar active="home" />
      <RevealOnScroll />
    </div>
  );
}
