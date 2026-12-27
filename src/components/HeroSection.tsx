import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { HERO_STATS } from '../data/portfolio';
import { HeroScene } from './HeroScene';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  reducedMotion: boolean;
  onExplore: () => void;
}

export function HeroSection({ reducedMotion, onExplore }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-reveal]',
        {
          clipPath: 'inset(0 0 100% 0)',
          y: 28,
          opacity: 0,
        },
        {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power4.out',
          clearProps: 'clipPath,transform',
        }
      );

      gsap.fromTo(
        '[data-hero-meta]',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.25,
          ease: 'power3.out',
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      setParallax({ x: nx * -10, y: ny * -8 });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-[rgba(255,255,255,0.08)] pt-14"
    >
      {/* Keep optimized Three.js centerpiece untouched */}
      <HeroScene reducedMotion={reducedMotion} />

      {/* Subtle portrait plate blended behind/alongside centerpiece */}
      <div
        className="pointer-events-none absolute top-20 right-[4%] z-[2] hidden h-[70vh] max-h-[620px] w-[36vw] max-w-[440px] overflow-hidden border border-[rgba(255,255,255,0.08)] lg:block"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: 'transform 220ms cubic-bezier(0.23, 1, 0.32, 1)',
          maskImage:
            'radial-gradient(ellipse 88% 85% at 50% 45%, rgba(0,0,0,0.92) 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 85% at 50% 45%, rgba(0,0,0,0.92) 40%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <SafeImage
          src="/images/hero-portrait.jpg"
          alt="Harshit Sagar"
          className="h-full w-full object-cover object-top opacity-75 grayscale-[18%] contrast-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/30" />
      </div>

      {/* Subtle radial vignette for crisp type contrast */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_70%_45%,transparent_18%,rgba(5,5,7,0.8)_76%)]"
        aria-hidden="true"
      />

      {/* Top location/role line */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-8 sm:px-8 lg:px-12">
        <span
          data-hero-meta
          className="inline-flex items-center gap-2.5 text-sm font-medium text-[#B8B8C6]"
        >
          <span className="font-mono-num text-xs text-[#FF4D00]">01</span>
          <span>Builder, AI Developer &amp; Hardware Tinkerer</span>
        </span>
        <span
          data-hero-meta
          className="hidden items-center gap-2 text-sm font-medium text-[#B8B8C6] sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 bg-[#FF4D00]" aria-hidden="true" />
          Dehradun, India
        </span>
      </div>

      {/* Main kinetic headline & intro */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(3.1rem,8.8vw,7.4rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-[#F2F2F5]">
            <span data-hero-reveal className="block">
              HARSHIT
            </span>
            <span data-hero-reveal className="block">
              SAGAR<span className="text-[#FF4D00]">.</span>
            </span>
          </h1>

          <p
            data-hero-meta
            className="mt-7 max-w-2xl text-base leading-relaxed font-normal text-[#E4E4EA] sm:text-lg"
          >
            18-year-old builder from Dehradun crafting automated AI video pipelines,
            Android apps, and electrostatic hardware sensors—while preparing for Class
            12 Boards &amp; CS/AI undergrad.
          </p>

          <div data-hero-meta className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="tactile-press group inline-flex cursor-pointer items-center gap-3 border border-[rgba(255,255,255,0.18)] bg-[#0A0A0F]/90 px-6 py-3.5 text-sm font-semibold text-[#F2F2F5] hover:border-[#FF4D00] hover:bg-[#101018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
            >
              <span>View Projects</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#FF4D00] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Clean sans-serif Stats Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-[rgba(255,255,255,0.08)] px-5 py-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.value}
              data-hero-meta
              className="flex flex-col gap-1 sm:border-l sm:border-[rgba(255,255,255,0.08)] sm:pl-6 first:sm:border-l-0 first:sm:pl-0"
            >
              <div className="text-xl font-semibold tracking-tight text-[#F2F2F5] sm:text-2xl">
                {stat.value}
              </div>
              <div className="text-sm text-[#B8B8C6]">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
