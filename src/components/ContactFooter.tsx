import { useRef, useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';

interface ContactFooterProps {
  reducedMotion: boolean;
}

const CONTACT_EMAIL = 'sagarharshit029@gmail.com';

export function ContactFooter({ reducedMotion }: ContactFooterProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.14, y: dy * 0.14 });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    setTransitioning(true);
    window.setTimeout(() => {
      setCopied(true);
      setTransitioning(false);
    }, 90);

    window.setTimeout(() => {
      setTransitioning(true);
      window.setTimeout(() => {
        setCopied(false);
        setTransitioning(false);
      }, 90);
    }, 2200);
  };

  return (
    <footer
      id="contact"
      className="bg-[#050507] pt-24 pb-12 sm:pt-32"
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[rgba(255,255,255,0.08)] pb-16 sm:pb-24">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B8C6]">
            <span className="font-mono-num text-xs text-[#FF4D00]">04</span>
            <span>Get in Touch</span>
          </span>

          <div className="mt-6 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <h2 className="font-display text-[clamp(3rem,9vw,8.2rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-[#F2F2F5]">
              LET&apos;S
              <br />
              BUILD<span className="text-[#FF4D00]">.</span>
            </h2>

            <div className="flex flex-col items-start gap-4 sm:items-end">
              <button
                ref={buttonRef}
                type="button"
                onClick={handleCopyEmail}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                  transition:
                    offset.x === 0 && offset.y === 0
                      ? 'transform 280ms cubic-bezier(0.23, 1, 0.32, 1), border-color 180ms ease'
                      : 'transform 80ms linear, border-color 180ms ease',
                }}
                className="tactile-press group inline-flex cursor-pointer items-center gap-4 border border-[rgba(255,255,255,0.18)] bg-[#0A0A0F] px-6 py-4 text-left hover:border-[#FF4D00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
              >
                <span
                  data-transitioning={transitioning}
                  className="blur-crossfade inline-flex items-center gap-3 text-sm font-medium text-[#F2F2F5]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#FF4D00]" aria-hidden="true" />
                      <span className="text-[#FF4D00]">Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 text-[#B8B8C6] transition-colors group-hover:text-[#FF4D00]"
                        aria-hidden="true"
                      />
                      <span>{CONTACT_EMAIL}</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B8B8C6] transition-colors hover:text-[#F2F2F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
              >
                <span>Open email client</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom ledger */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-sm text-[#B8B8C6] sm:flex-row sm:items-center">
          <div>© 2026 Harshit Sagar</div>
          <div className="flex items-center gap-6">
            <span>Dehradun, Uttarakhand, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
