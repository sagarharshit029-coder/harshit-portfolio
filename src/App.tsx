import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CapabilitiesLab } from './components/CapabilitiesLab';
import { CapabilityDrawer } from './components/CapabilityDrawer';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { NavBar } from './components/NavBar';
import { PinnedShowcase } from './components/PinnedShowcase';
import type { CapabilityItem } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedCapability, setSelectedCapability] = useState<CapabilityItem | null>(
    null
  );

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [reducedMotion]);

  const handleNavigate = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F2F2F5]">
      <NavBar onNavigate={handleNavigate} />

      <main>
        <HeroSection
          reducedMotion={reducedMotion}
          onExplore={() => handleNavigate('archive')}
        />
        <PinnedShowcase reducedMotion={reducedMotion} />
        <CapabilitiesLab onSelectCapability={setSelectedCapability} />
      </main>

      <ContactFooter reducedMotion={reducedMotion} />

      <CapabilityDrawer
        capability={selectedCapability}
        onClose={() => setSelectedCapability(null)}
      />
    </div>
  );
}

export default App;
