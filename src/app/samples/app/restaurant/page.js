import RevealOnScroll from "../../RevealOnScroll";
import { DietMark, Icon, Photo, RESTAURANTS, StatusBar } from "../ui";

const R = RESTAURANTS.bella;

// photo = file name in public/samples/dishly/
const RECOMMENDED = [
  { name: "Margherita DOP", price: "12.50", photo: "margherita", emoji: "🍕", from: "from-orange-200", to: "to-red-400", veg: true, count: 1 },
  { name: "Diavola", price: "14.00", photo: "diavola", emoji: "🌶️", from: "from-red-200", to: "to-rose-500", veg: false },
];

const MENU = [
  {
    section: "Pizza",
    items: [
      { name: "Quattro Formaggi", text: "Four cheeses, toasted walnuts and a drizzle of honey", price: "15.00", veg: true, best: true },
      { name: "Funghi & Truffle", text: "Wild mushrooms, truffle cream, fresh thyme", price: "16.50", veg: true },
      { name: "Pepperoni Classico", text: "Spicy pepperoni, mozzarella, San Marzano tomato", price: "14.50", veg: false },
      { name: "Verdure", text: "Grilled courgette, peppers, aubergine and basil pesto", price: "13.00", veg: true },
    ],
  },
  {
    section: "Sides & dessert",
    items: [
      { name: "Garlic Focaccia", text: "Rosemary, sea salt and roasted garlic butter", price: "5.50", veg: true, count: 1 },
      { name: "Tiramisu", text: "Mascarpone, espresso-soaked savoiardi, cocoa", price: "6.50", veg: true, best: true },
      { name: "Lemon Soda", text: "Sparkling, house-made with Amalfi lemons", price: "3.50", veg: true },
    ],
  },
];

function AddButton({ count }) {
  return count ? (
    <span className="flex items-center gap-3 rounded-xl bg-orange-600 px-3 py-1.5 text-sm font-bold text-white shadow-lg shadow-orange-600/30">
      − <span>{count}</span> +
    </span>
  ) : (
    <span className="rounded-xl border border-orange-200 bg-white px-5 py-1.5 text-sm font-extrabold text-orange-600 shadow-md">ADD</span>
  );
}

export default function AppRestaurant() {
  return (
    <div className="pb-40">
      {/* Compact app bar that fades in once the big header has scrolled away */}
      <div className="dl-appbar fixed inset-x-0 top-0 z-40 mx-auto max-w-[430px] flex-col bg-white shadow-sm">
        <StatusBar />
        <div className="flex items-center gap-3 px-5 pb-3">
          <Icon name="back" />
          <span className="font-bold">{R.name}</span>
          <span className="ml-auto flex items-center gap-1 text-sm font-bold text-emerald-700"><Icon name="star" className="size-4" fill />{R.rating}</span>
        </div>
      </div>

      {/* Hero photo (zooms and darkens as you scroll) */}
      <div className="relative h-80 overflow-hidden">
        <div className="dl-parallax absolute inset-0 origin-top">
          <Photo name={R.photo} alt={R.name} emoji={R.emoji} from={R.from} to={R.to} className="dl-shimmer size-full" size="text-[9rem]" sizes="430px" preload />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/30" />
        <div className="absolute inset-x-0 top-0">
          <StatusBar dark />
          <div className="flex justify-between px-5">
            <span className="grid size-11 place-items-center rounded-full bg-white/95 shadow"><Icon name="back" /></span>
            <span className="flex gap-2">
              <span className="grid size-11 place-items-center rounded-full bg-white/95 shadow"><Icon name="search" /></span>
              <span className="grid size-11 place-items-center rounded-full bg-white/95 text-rose-500 shadow"><Icon name="heart" fill /></span>
            </span>
          </div>
        </div>
      </div>

      {/* Info card */}
      <section className="relative -mt-12 px-5">
        <div className="s-fade-up rounded-3xl bg-white p-5 shadow-xl shadow-stone-900/5">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{R.name}</h1>
              <p className="mt-1 text-sm text-stone-500">{R.tag} · $$</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-stone-500"><Icon name="pin" className="size-3.5" />Via Roma, 12 · {R.dist}</p>
            </div>
            <span className="rounded-xl bg-emerald-600 px-2.5 py-1.5 text-center text-white">
              <span className="flex items-center gap-1 text-sm font-bold">{R.rating}<Icon name="star" className="size-3.5" fill /></span>
              <span className="block text-[10px] text-white/80">{R.reviews} ratings</span>
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 divide-x divide-stone-100 rounded-2xl bg-stone-50 py-3 text-center text-xs">
            <div><b className="block text-sm">{R.time}</b><span className="text-stone-500">minutes</span></div>
            <div><b className="block text-sm">Free</b><span className="text-stone-500">delivery</span></div>
            <div><b className="block text-sm">$$</b><span className="text-stone-500">for two</span></div>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="mt-5 flex gap-3 overflow-x-auto px-5 [scrollbar-width:none]">
        {[
          ["20% OFF up to $5", "Use FIRSTBITE", "from-orange-500 to-rose-500"],
          ["Free Tiramisu", "On orders above $30", "from-violet-600 to-fuchsia-500"],
        ].map(([t, s, bg], i) => (
          <div key={t} className={`s-fade-up flex shrink-0 items-center gap-3 rounded-2xl bg-linear-to-r ${bg} px-4 py-3 text-white`} style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
            <span className="grid size-9 place-items-center rounded-full bg-white/20"><Icon name="tag" className="size-4" /></span>
            <span><b className="block text-sm">{t}</b><span className="text-xs text-white/80">{s}</span></span>
          </div>
        ))}
      </section>

      {/* Sticky menu tabs */}
      <div className="dl-tabs sticky top-0 z-20 mt-5 bg-[#FFF7F2] px-5 py-3">
        <div className="flex gap-2 overflow-x-auto text-sm font-semibold [scrollbar-width:none]">
          {["Recommended", ...MENU.map((m) => m.section)].map((s, i) => (
            <span key={s} className={`shrink-0 rounded-full px-4 py-2 ${i === 0 ? "bg-stone-900 text-white" : "bg-white text-stone-600 shadow-sm"}`}>{s}</span>
          ))}
        </div>
      </div>

      {/* Recommended: big photo cards */}
      <section className="mt-2 px-5">
        <h2 className="flex items-center gap-1.5 text-lg font-bold"><Icon name="fire" className="size-5 text-orange-500" fill /> Recommended</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {RECOMMENDED.map((d, i) => (
            <article key={d.name} data-reveal style={{ transitionDelay: `${i * 0.08}s` }} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <Photo name={d.photo} alt={d.name} emoji={d.emoji} from={d.from} to={d.to} className="dl-zoom dl-shimmer aspect-square" size="text-6xl" sizes="200px" />
              <div className="p-3">
                <DietMark veg={d.veg} />
                <h3 className="mt-1 font-bold leading-tight">{d.name}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold">${d.price}</span>
                  <AddButton count={d.count} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Menu rows */}
      {MENU.map((m) => (
        <section key={m.section} className="mt-7 px-5">
          <h2 className="text-lg font-bold">{m.section} <span className="font-medium text-stone-400">({m.items.length})</span></h2>
          <div className="mt-2 divide-y divide-dashed divide-stone-200">
            {m.items.map((it) => (
              <article key={it.name} data-reveal className="flex items-center gap-4 py-5">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <DietMark veg={it.veg} />
                    {it.best && <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-orange-700">Bestseller</span>}
                  </div>
                  <h3 className="mt-1.5 font-bold">{it.name}</h3>
                  <p className="mt-0.5 font-semibold">${it.price}</p>
                  <p className="mt-1.5 text-sm leading-snug text-stone-500">{it.text}</p>
                </div>
                <div className="shrink-0">
                  <AddButton count={it.count} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* Cart bar */}
      <div className="dl-slide-up fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[430px] px-5 pb-8 pt-3">
        <a href="#" className="flex items-center justify-between rounded-2xl bg-orange-600 px-5 py-4 font-bold text-white shadow-xl shadow-orange-600/30">
          <span className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg bg-white/20 text-sm">2</span>
            <span>
              View cart
              <span className="block text-xs font-medium text-white/80">Margherita DOP, Garlic Focaccia</span>
            </span>
          </span>
          <span>$18.00 →</span>
        </a>
      </div>
      <RevealOnScroll />
    </div>
  );
}
