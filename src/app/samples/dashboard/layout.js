import { Inter } from "next/font/google";
import "./pulse.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = { title: "Pulseboard · Sample design" };

export default function DashboardLayout({ children }) {
  return (
    <div className={`${inter.className} min-h-screen bg-[#070910] text-slate-200 [color-scheme:dark]`}>
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(60%_40%_at_70%_0%,rgba(139,92,246,.12),transparent),radial-gradient(40%_30%_at_10%_100%,rgba(16,185,129,.08),transparent)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
