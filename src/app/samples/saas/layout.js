import { Plus_Jakarta_Sans } from "next/font/google";
import "./lumora.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata = { title: "Lumora AI · Sample design" };

export default function SaasLayout({ children }) {
  return (
    <div className={`${jakarta.className} lumora min-h-screen bg-[#05060A] text-slate-100 [color-scheme:dark]`}>
      {children}
    </div>
  );
}
