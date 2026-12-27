import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { CapabilityItem } from '../data/portfolio';

interface CapabilityDrawerProps {
  capability: CapabilityItem | null;
  onClose: () => void;
}

export function CapabilityDrawer({ capability, onClose }: CapabilityDrawerProps) {
  const [profileMode, setProfileMode] = useState<'modeA' | 'modeB'>('modeA');

  useEffect(() => {
    setProfileMode('modeA');
  }, [capability?.id]);

  useEffect(() => {
    if (!capability) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [capability, onClose]);

  if (!capability) return null;

  const activeView = capability.views[profileMode];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-[#050507]/75 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Slide-over panel using iOS-like drawer curve */}
      <div
        className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[rgba(255,255,255,0.12)] bg-[#0A0A0F] p-6 sm:p-10"
        style={{
          animation: 'drawerSlideIn 380ms cubic-bezier(0.32, 0.72, 0, 1) forwards',
        }}
      >
        <style>{`
          @keyframes drawerSlideIn {
            from {
              opacity: 0.4;
              transform: translateX(36px) scale(0.985);
            }
            to {
              opacity: 1;
              transform: translateX(0) scale(1);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            @keyframes drawerSlideIn {
              from { opacity: 1; transform: none; }
              to { opacity: 1; transform: none; }
            }
          }
        `}</style>

        <div>
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-5">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8B8C6]">
              <span className="font-mono-num text-[#FF4D00]">{capability.num}</span>
              <span>Details</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="tactile-press flex h-9 w-9 cursor-pointer items-center justify-center border border-[rgba(255,255,255,0.14)] text-[#F2F2F5] hover:border-[#FF4D00] hover:text-[#FF4D00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <h3
            id="drawer-title"
            className="font-display mt-8 text-3xl font-extrabold tracking-[-0.03em] text-[#F2F2F5] sm:text-4xl"
          >
            {capability.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#E4E4EA] sm:text-base">
            {capability.description}
          </p>

          {/* Interactive View Switcher */}
          <div className="mt-8 border border-[rgba(255,255,255,0.08)] bg-[#050507] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#B8B8C6]">Snapshot</span>
              <div className="flex border border-[rgba(255,255,255,0.12)]">
                <button
                  type="button"
                  onClick={() => setProfileMode('modeA')}
                  className={`tactile-press cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    profileMode === 'modeA'
                      ? 'bg-[#FF4D00] text-[#050507]'
                      : 'bg-[#0A0A0F] text-[#B8B8C6] hover:text-[#F2F2F5]'
                  }`}
                >
                  {capability.views.modeA.tab}
                </button>
                <button
                  type="button"
                  onClick={() => setProfileMode('modeB')}
                  className={`tactile-press cursor-pointer px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    profileMode === 'modeB'
                      ? 'bg-[#FF4D00] text-[#050507]'
                      : 'bg-[#0A0A0F] text-[#B8B8C6] hover:text-[#F2F2F5]'
                  }`}
                >
                  {capability.views.modeB.tab}
                </button>
              </div>
            </div>

            <div className="mt-5 text-sm font-semibold text-[#F2F2F5]">
              {activeView.heading}
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[rgba(255,255,255,0.08)] pt-4">
              <div>
                <dt className="text-xs font-medium text-[#B8B8C6]">
                  {activeView.primaryLabel}
                </dt>
                <dd className="mt-1 text-xl font-bold tracking-tight text-[#F2F2F5]">
                  {activeView.primaryValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#B8B8C6]">
                  {activeView.secondaryLabel}
                </dt>
                <dd className="mt-1 text-xl font-bold tracking-tight text-[#FF4D00]">
                  {activeView.secondaryValue}
                </dd>
              </div>
            </dl>
          </div>

          {/* Highlights */}
          <div className="mt-8">
            <div className="text-xs font-medium text-[#B8B8C6]">Key Highlights</div>
            <ul className="mt-3 space-y-2.5">
              {capability.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#E4E4EA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF4D00]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Tags */}
        <div className="mt-10 border-t border-[rgba(255,255,255,0.08)] pt-5">
          <div className="mb-3 text-xs font-medium text-[#B8B8C6]">Focus &amp; Tools</div>
          <div className="flex flex-wrap gap-2">
            {capability.stack.map((item) => (
              <span
                key={item}
                className="border border-[rgba(255,255,255,0.12)] bg-[#050507] px-3 py-1 text-xs font-medium text-[#E4E4EA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
