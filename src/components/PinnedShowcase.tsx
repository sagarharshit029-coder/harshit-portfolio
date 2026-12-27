import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface PinnedShowcaseProps {
  reducedMotion: boolean;
}

function ProjectPlate({ project }: { project: ProjectItem }) {
  return (
    <article className="group grid w-full grid-cols-1 overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#0A0A0F]/95 backdrop-blur-sm lg:grid-cols-12">
      {/* Left column: Index + Title + Summary + Architecture */}
      <div className="flex flex-col justify-between border-b border-[rgba(255,255,255,0.08)] p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B8C6]">
              <span className="font-mono-num text-xs text-[#FF4D00]">{project.num}</span>
              <span>{project.category}</span>
            </span>
            <span className="text-xs font-medium text-[#B8B8C6]">{project.year}</span>
          </div>

          <h3 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[#F2F2F5] sm:text-5xl">
            {project.title}
          </h3>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E4E4EA] sm:text-base">
            {project.summary}
          </p>
        </div>

        <div className="mt-7 border-t border-[rgba(255,255,255,0.08)] pt-4">
          <div className="text-xs font-medium text-[#B8B8C6]">Built with</div>
          <div className="mt-1 text-sm font-medium text-[#F2F2F5]">
            {project.architecture}
          </div>
        </div>
      </div>

      {/* Right column: Optional Photo Plate + Metrics + Stack */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#050507]/70 p-6 sm:p-10 lg:col-span-5">
        {/* Graceful background photo plate (hidden cleanly if image missing) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <SafeImage
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover opacity-35 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-[#050507]/50" />
        </div>

        <div className="relative z-10">
          <div className="text-xs font-medium text-[#B8B8C6]">Key Snapshot</div>

          <dl className="mt-5 grid grid-cols-2 gap-6 border-y border-[rgba(255,255,255,0.1)] py-5">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs font-medium text-[#B8B8C6]">{metric.label}</dt>
                <dd className="mt-1.5 text-xl font-bold tracking-tight text-[#F2F2F5] sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10 mt-7">
          <div className="mb-3 text-xs font-medium text-[#B8B8C6]">Tools &amp; Stack</div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[rgba(255,255,255,0.12)] bg-[#0A0A0F]/90 px-3 py-1.5 text-xs font-medium text-[#E4E4EA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function PinnedShowcase({ reducedMotion }: PinnedShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (cards.length === 0) return;

      cards.forEach((card, i) => {
        gsap.set(card, {
          z: i === 0 ? 0 : -520,
          scale: i === 0 ? 1 : 0.86,
          opacity: i === 0 ? 1 : 0,
          pointerEvents: i === 0 ? 'auto' : 'none',
        });
      });

      let lastIndex = 0;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${cards.length * 90}%`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const clampedVel = Math.max(-1200, Math.min(1200, self.getVelocity()));
            const tiltX = (clampedVel / 1200) * -2.4;
            gsap.to(stage, {
              rotateX: tiltX,
              duration: 0.28,
              ease: 'power2.out',
              overwrite: 'auto',
            });

            const nextIndex = Math.min(
              cards.length - 1,
              Math.floor(self.progress * cards.length)
            );
            if (nextIndex !== lastIndex) {
              lastIndex = nextIndex;
              setActiveIndex(nextIndex);
            }
          },
        },
      });

      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          const nextCard = cards[i + 1];
          tl.to(
            card,
            {
              z: 220,
              scale: 1.06,
              opacity: 0,
              pointerEvents: 'none',
              duration: 1,
              ease: 'power2.inOut',
            },
            i
          ).fromTo(
            nextCard,
            {
              z: -520,
              scale: 0.86,
              opacity: 0,
              pointerEvents: 'none',
            },
            {
              z: 0,
              scale: 1,
              opacity: 1,
              pointerEvents: 'auto',
              duration: 1,
              ease: 'power2.inOut',
            },
            i
          );
        }
      });

      return () => {
        gsap.set(stage, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="archive"
        className="border-b border-[rgba(255,255,255,0.08)] bg-[#050507] py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex items-end justify-between border-b border-[rgba(255,255,255,0.08)] pb-6">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B8C6]">
                <span className="font-mono-num text-xs text-[#FF4D00]">02</span>
                <span>Selected Projects</span>
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                Featured Builds
              </h2>
            </div>
            <span className="font-mono-num text-xs text-[#B8B8C6]">04</span>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project) => (
              <ProjectPlate key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-[rgba(255,255,255,0.08)] bg-[#050507] pt-20 pb-10"
    >
      {/* Header strip */}
      <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 sm:px-8 lg:px-12">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B8C6]">
            <span className="font-mono-num text-xs text-[#FF4D00]">02</span>
            <span>Selected Projects</span>
          </span>
          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F2F2F5] sm:text-4xl">
            Featured Builds
          </h2>
        </div>

        <div className="font-mono-num flex items-center gap-2 text-xs text-[#B8B8C6]">
          <span className="text-[#F2F2F5]">0{activeIndex + 1}</span>
          <span>/</span>
          <span>0{PROJECTS.length}</span>
        </div>
      </div>

      {/* 3D Z-Depth Stage */}
      <div
        className="relative mx-auto my-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-5 py-6 sm:px-8 lg:px-12"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={stageRef}
          className="relative h-[490px] w-full max-w-5xl sm:h-[440px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <ProjectPlate project={project} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom progress rail */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-4 gap-3 border-t border-[rgba(255,255,255,0.08)] pt-4">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="flex flex-col gap-2">
              <div className="h-[2px] w-full bg-[rgba(255,255,255,0.08)]">
                <div
                  className="h-full origin-left bg-[#FF4D00] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{
                    transform: idx <= activeIndex ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </div>
              <span
                className={`hidden truncate text-xs font-medium sm:block ${
                  idx === activeIndex ? 'text-[#F2F2F5]' : 'text-[#B8B8C6]'
                }`}
              >
                {project.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
