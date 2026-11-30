import { DM_Sans } from "next/font/google";
import "./dishly.css";

const dmSans = DM_Sans({ subsets: ["latin"], display: "swap" });

export const metadata = { title: "Dishly · Sample design" };

// Mobile app design: shown inside a phone frame (390 × 844) in the showcase player.
export default function AppLayout({ children }) {
  return (
    <div className={`${dmSans.className} min-h-screen bg-[#FFF7F2] text-stone-900`}>
      <div className="relative mx-auto min-h-screen max-w-[430px] bg-[#FFF7F2]">{children}</div>
    </div>
  );
}
