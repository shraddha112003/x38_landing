import { Archivo } from "next/font/google";

// Variable font with the width axis, so headings can use font-stretch (wide Archivo).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata = {
  title: "X38 AI Labs",
  description:
    "X38 AI Labs — an AI-first engineering lab building AI systems, apps and software.",
};

// Root layout is shared by the landing page and the /samples sites.
// Each one imports its own stylesheet in its own layout, so their styles never mix.
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
