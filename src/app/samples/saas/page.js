import LumoraHome from "./LumoraHome";

// The whole page is one client component so its scroll animations (GSAP) start only
// after the page has hydrated.
export default function SaasHome() {
  return <LumoraHome />;
}
