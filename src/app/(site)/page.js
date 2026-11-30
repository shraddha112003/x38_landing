import ParticleField from "@/components/ParticleField";
import ScrollChrome from "@/components/ScrollChrome";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ServiceScene from "@/components/sections/ServiceScene";
import Showcase from "@/components/sections/Showcase";
import Growth from "@/components/sections/Growth";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import { SERVICE_CHAPTERS } from "@/lib/content";

// Section order must match SCENES in lib/content.js (the particle shapes follow it).
export default function Home() {
  const [intelligence, products, platforms, scale] = SERVICE_CHAPTERS;
  return (
    <>
      <ParticleField />
      <div className="grain" aria-hidden="true" />
      <ScrollChrome />
      <main>
        <Hero />
        <About />
        <ServiceScene {...intelligence} />
        <ServiceScene {...products} />
        <ServiceScene {...platforms} />
        <Showcase />
        <ServiceScene {...scale} />
        <Growth />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
