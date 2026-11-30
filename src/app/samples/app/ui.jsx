// Shared pieces for the Dishly food delivery app sample (server components only).

import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const PATHS = {
  tag: "M3 12V4h8l10 10-8 8zM7.5 8.5h.01",
  fire: "M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z",
  bolt: "M13 3L4 14h7l-1 7 9-11h-7z",
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  bag: "M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4",
  back: "M15 5l-7 7 7 7",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  share: "M4 12v7h16v-7M12 3v12M7 8l5-5 5 5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1-4.4-4.3 6.1-.9z",
  plus: "M12 5v14M5 12h14",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  chat: "M4 5h16v11H9l-5 4z",
  check: "M5 12l4 4 10-10",
  filter: "M4 6h16M7 12h10M10 18h4",
  bike: "M5.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14.5L9 8h5l4.5 6.5M9 8l3 6.5h-6.5M14 8l-1-3h-2",
};

export function Icon({ name, className = "size-5", fill = false }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Phone status bar (time, signal, battery). */
export function StatusBar({ dark = false }) {
  return (
    <div className={`flex h-11 items-center justify-between px-7 text-[13px] font-semibold ${dark ? "text-white" : "text-stone-900"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" className="h-3 w-[18px]" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-3 w-[26px]" aria-hidden="true">
          <rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" />
          <rect x="2" y="2" width="17" height="8" rx="1.8" fill="currentColor" />
          <rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".5" />
        </svg>
      </span>
    </div>
  );
}

export function TabBar({ active = "home" }) {
  const tabs = [
    ["home", "Home"],
    ["search", "Search"],
    ["bag", "Orders"],
    ["user", "Profile"],
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[430px] border-t border-stone-200/70 bg-white px-6 pb-6 pt-3">
      <div className="flex justify-between">
        {tabs.map(([icon, label]) => (
          <a key={icon} href="#" className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${icon === active ? "text-orange-600" : "text-stone-400"}`}>
            <Icon name={icon} className="size-6" />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/** A food "photo": warm gradient tile with a big emoji. */
export function FoodTile({ emoji, from, to, className = "", size = "text-5xl" }) {
  return (
    <div className={`grid place-items-center bg-linear-to-br ${from} ${to} ${className}`}>
      <span className={`${size} drop-shadow-lg`}>{emoji}</span>
    </div>
  );
}

/* ---------- Photos ----------
 * Drop images into public/samples/dishly/ named like the `name` prop (e.g. margherita.png).
 * If a photo exists it is shown (auto-optimised by next/image); otherwise the emoji tile is used.
 */
const PHOTO_DIR = path.join(process.cwd(), "public", "samples", "dishly");
const EXTS = ["webp", "jpg", "jpeg", "png"];

function photoSrc(name) {
  if (!name) return null;
  for (const ext of EXTS) {
    if (fs.existsSync(path.join(PHOTO_DIR, `${name}.${ext}`))) return `/samples/dishly/${name}.${ext}`;
  }
  return null;
}

export function Photo({ name, alt = "", emoji, from, to, className = "", size = "text-5xl", sizes = "240px", preload = false, imgClassName = "" }) {
  const src = photoSrc(name);
  if (!src) return <FoodTile emoji={emoji} from={from} to={to} className={className} size={size} />;
  return (
    <div className={`relative overflow-hidden bg-stone-200 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${imgClassName}`} />
    </div>
  );
}

/** Veg / non-veg marker used on menus. */
export function DietMark({ veg }) {
  return (
    <span className={`inline-grid size-4 place-items-center rounded-[4px] border-2 ${veg ? "border-emerald-600" : "border-rose-600"}`} aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      <span className={`size-1.5 rounded-full ${veg ? "bg-emerald-600" : "bg-rose-600"}`} />
    </span>
  );
}

/**
 * Restaurants shown in the app. `photo` = file name in public/samples/dishly/.
 * The whole sample uses 7 photos: these 5 restaurants + margherita + diavola (restaurant page).
 */
export const RESTAURANTS = {
  bella: { name: "Bella Napoli", tag: "Wood-fired pizza · Italian", photo: "bella-napoli", emoji: "🍕", from: "from-orange-300", to: "to-rose-400", rating: "4.8", reviews: "2.1k", time: "25–35", fee: "Free", dist: "1.4 km", offer: "20% OFF up to $5" },
  tokyo: { name: "Tokyo Roll", tag: "Sushi · Japanese", photo: "tokyo-roll", emoji: "🍣", from: "from-rose-200", to: "to-pink-400", rating: "4.7", reviews: "1.4k", time: "30–40", fee: "$1.99", dist: "2.1 km", offer: "Free miso soup" },
  smash: { name: "Smash Bros.", tag: "Burgers · Fries · Shakes", photo: "smash-bros", emoji: "🍔", from: "from-amber-300", to: "to-orange-500", rating: "4.6", reviews: "3.2k", time: "15–25", fee: "Free", dist: "0.9 km", offer: "Buy 1 get 1" },
  green: { name: "Green Bowl Co.", tag: "Salads · Bowls · Vegan", photo: "green-bowl", emoji: "🥗", from: "from-lime-200", to: "to-emerald-400", rating: "4.9", reviews: "980", time: "20–30", fee: "Free", dist: "0.8 km", offer: "20% OFF" },
  curry: { name: "Curry Leaf", tag: "Indian · Biryani · Curries", photo: "curry-leaf", emoji: "🍛", from: "from-orange-200", to: "to-amber-500", rating: "4.6", reviews: "2.6k", time: "35–45", fee: "$1.49", dist: "2.4 km", offer: "15% OFF" },
};
