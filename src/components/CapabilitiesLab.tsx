import { ArrowUpRight } from 'lucide-react';
import { ABOUT_ITEMS, type CapabilityItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface CapabilitiesLabProps {
  onSelectCapability: (cap: CapabilityItem) => void;
}

export function CapabilitiesLab({ onSelectCapability }: CapabilitiesLabProps) {
  return (
    <section
      id="lab"
      className="border-b border-[rgba(255,255,255,0.08)] bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky overview column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B8C6]">
                <span className="font-mono-num text-xs text-[#FF4D00]">03</span>
                <span>About &amp; Current Status</span>
              </span>
              <h2 className="font-display mt-4 text-4xl leading-[0.95] font-extrabold tracking-[-0.03em] text-[#F2F2F5] sm:text-5xl">
                Status, Toolkit &amp; Milestones.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E4E4EA] sm:text-base">
                Balancing Class 12 CBSE Science (PCM + CS) and 2027 entrance exams with
                shipping real AI pipelines, Android software, and hardware experiments.
                Click any row for full details.
              </p>

              {/* Key milestones tile */}
              <div className="mt-8 grid grid-cols-2 border border-[rgba(255,255,255,0.08)] bg-[#0A0A0F]">
                <div className="border-r border-[rgba(255,255,255,0.08)] p-5">
                  <div className="text-xs font-medium text-[#B8B8C6]">Class 10 CBSE</div>
                  <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#F2F2F5]">
                    91.8%
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs font-medium text-[#B8B8C6]">AI Quest 2026</div>
                  <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#FF4D00]">
                    Rank #25
                  </div>
                </div>
              </div>

              {/* Optional desk/setup photo plate */}
              <div className="group relative mt-6 overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#0A0A0F]">
                <SafeImage
                  src="/images/about-setup.jpg"
                  alt="Harshit Sagar workspace and hardware setup"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right interactive rows */}
          <div className="lg:col-span-7">
            <div className="border-t border-[rgba(255,255,255,0.08)]">
              {ABOUT_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCapability(item)}
                  className="tactile-press group flex w-full cursor-pointer flex-col justify-between gap-4 border-b border-[rgba(255,255,255,0.08)] py-7 text-left transition-colors duration-200 hover:border-[#FF4D00]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] sm:flex-row sm:items-center sm:py-9"
                >
                  <div className="flex items-start gap-5 sm:items-center sm:gap-7">
                    <span className="font-mono-num pt-1 text-xs text-[#B8B8C6] transition-colors duration-200 group-hover:text-[#FF4D00] sm:pt-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F2F5] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1.5 sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#B8B8C6]">{item.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pl-9 sm:justify-end sm:pl-0">
                    <span className="border border-[rgba(255,255,255,0.1)] bg-[#0A0A0F] px-3 py-1.5 text-xs font-medium text-[#E4E4EA] transition-colors duration-200 group-hover:border-[rgba(255,255,255,0.2)]">
                      {item.badge}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(255,255,255,0.14)] text-[#F2F2F5] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-[#050507]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
