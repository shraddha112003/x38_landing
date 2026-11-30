import RevealOnScroll from "../../RevealOnScroll";
import { Icon, StatusBar } from "../ui";

const ROUTE = "M70 330 C 70 270, 150 270, 160 220 S 120 140, 210 120 S 300 90, 320 50";

const STEPS = [
  { title: "Order placed", time: "7:02 PM", done: true },
  { title: "Restaurant is preparing", time: "7:05 PM", done: true },
  { title: "Rider picked up your order", time: "7:21 PM", done: true },
  { title: "On the way to you", time: "Now", current: true },
  { title: "Delivered", time: "~7:38 PM" },
];

function MapView() {
  return (
    <svg viewBox="0 0 390 400" className="h-[400px] w-full" aria-hidden="true">
      <rect width="390" height="400" fill="#F3EEE7" />
      {/* parks and blocks */}
      <rect x="230" y="190" width="140" height="110" rx="18" fill="#DDEBD2" />
      <circle cx="60" cy="90" r="50" fill="#DDEBD2" />
      <rect x="20" y="170" width="90" height="70" rx="10" fill="#EAE3D9" />
      <rect x="250" y="320" width="110" height="60" rx="10" fill="#EAE3D9" />
      <path d="M0 360 Q 120 340 200 380 T 390 360 V400 H0z" fill="#CFE3F0" />
      {/* roads */}
      <g stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M0 150 H390" />
        <path d="M140 0 V400" />
        <path d="M0 280 Q 200 250 390 300" />
        <path d="M300 0 L 220 400" />
      </g>
      <g stroke="#E6DED2" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M0 60 H390" />
        <path d="M60 0 V400" />
        <path d="M370 0 V400" />
      </g>
      {/* route */}
      <path d={ROUTE} stroke="#EA580C" strokeOpacity=".2" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d={ROUTE} stroke="#EA580C" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="10 8">
        <animate attributeName="stroke-dashoffset" from="0" to="-36" dur="1s" repeatCount="indefinite" />
      </path>
      {/* restaurant */}
      <g transform="translate(320 50)">
        <circle r="18" fill="#1C1917" />
        <text y="6" textAnchor="middle" fontSize="18">🍕</text>
      </g>
      {/* home */}
      <g transform="translate(70 330)">
        <circle r="26" fill="#EA580C" opacity=".2">
          <animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="16" fill="#EA580C" />
        <text y="6" textAnchor="middle" fontSize="16">🏠</text>
      </g>
      {/* rider */}
      <g>
        {/* travels along the route from the restaurant towards home */}
        <animateMotion dur="9s" repeatCount="indefinite" keyPoints="0.9;0.12" keyTimes="0;1" calcMode="linear" path={ROUTE} />
        <circle r="20" fill="#fff" stroke="#EA580C" strokeWidth="3" />
        <text y="7" textAnchor="middle" fontSize="20">🛵</text>
      </g>
    </svg>
  );
}

export default function AppTracking() {
  return (
    <div className="pb-16">
      <div className="relative">
        <MapView />
        <div className="absolute inset-x-0 top-0">
          <StatusBar />
          <div className="flex items-center justify-between px-5">
            <span className="grid size-11 place-items-center rounded-full bg-white shadow-md"><Icon name="back" /></span>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold shadow-md">Order #4821</span>
            <span className="size-11" />
          </div>
        </div>
      </div>

      <section className="relative -mt-8 rounded-t-[2rem] bg-[#FFF7F2] px-5 pt-3">
        <div className="mx-auto h-1.5 w-12 rounded-full bg-stone-300" />
        <div className="s-fade-up mt-5 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-stone-500">Arriving in</p>
            <p className="text-4xl font-bold tracking-tight">12 min</p>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-sm font-bold text-orange-700">
            <span className="relative flex size-2"><span className="s-ping absolute inline-flex size-full rounded-full bg-orange-500" /><span className="relative inline-flex size-2 rounded-full bg-orange-600" /></span>
            On the way
          </span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-200">
          <div className="h-full w-3/4 rounded-full bg-linear-to-r from-orange-400 to-orange-600" />
        </div>

        <div className="s-fade-up mt-6 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm" style={{ animationDelay: ".1s" }}>
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-sky-300 to-indigo-400 text-lg font-bold text-white">MR</span>
          <div className="flex-1">
            <p className="font-bold">Marco R.</p>
            <p className="flex items-center gap-1 text-sm text-stone-500">
              <Icon name="star" className="size-3.5 text-amber-400" fill /> 4.9 · Scooter · KA 05 MX 2231
            </p>
          </div>
          <span className="grid size-11 place-items-center rounded-full bg-stone-100"><Icon name="chat" /></span>
          <span className="grid size-11 place-items-center rounded-full bg-orange-600 text-white"><Icon name="phone" /></span>
        </div>

        <div data-reveal className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
          <h2 className="font-bold">Order status</h2>
          <ol className="mt-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
                {i < STEPS.length - 1 && (
                  <span className={`absolute left-[11px] top-6 h-full w-0.5 ${s.done ? "bg-orange-500" : "bg-stone-200"}`} />
                )}
                <span
                  className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full ${
                    s.done ? "bg-orange-500 text-white" : s.current ? "bg-white ring-4 ring-orange-500" : "bg-stone-200"
                  }`}
                >
                  {s.done && <Icon name="check" className="size-3.5" />}
                </span>
                <div className="flex flex-1 justify-between text-sm">
                  <span className={s.done || s.current ? "font-semibold" : "text-stone-400"}>{s.title}</span>
                  <span className="text-stone-400">{s.time}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
          <h2 className="font-bold">Bella Napoli</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>1 × Margherita DOP</span><span>$12.50</span></div>
            <div className="flex justify-between"><span>1 × Garlic Focaccia</span><span>$5.50</span></div>
            <div className="flex justify-between text-stone-500"><span>Delivery</span><span>Free</span></div>
            <div className="flex justify-between border-t border-dashed border-stone-200 pt-2 font-bold"><span>Total</span><span>$18.00</span></div>
          </div>
        </div>

        <div data-reveal className="mt-4 flex items-center gap-3 rounded-3xl bg-stone-900 p-5 text-white">
          <span className="text-3xl">🎁</span>
          <p className="text-sm"><b className="block">Rate your order, get $5 off</b><span className="text-white/60">Takes 10 seconds after delivery.</span></p>
        </div>
      </section>
      <RevealOnScroll />
    </div>
  );
}
