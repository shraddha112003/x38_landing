import "./samples.css";
import ViewOnly from "./ViewOnly";

// Sample designs shown in the landing page's showcase player (inside an iframe).
// They are view-only demos, so keep them out of search results.
// Each page renders <RevealOnScroll /> itself for the scroll fade-in animations.
export const metadata = {
  title: "Sample design · X38 AI Labs",
  robots: { index: false, follow: false },
};

export const viewport = {
  colorScheme: "light",
};

export default function SamplesLayout({ children }) {
  return (
    <>
      {children}
      <ViewOnly />
    </>
  );
}
