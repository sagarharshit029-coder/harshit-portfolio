interface NavBarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'archive', label: 'Projects', num: '01' },
  { id: 'lab', label: 'About', num: '02' },
  { id: 'contact', label: 'Contact', num: '03' },
];

export function NavBar({ onNavigate }: NavBarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b border-[rgba(255,255,255,0.08)] bg-[#050507]/80 backdrop-blur-md"
      role="banner"
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="tactile-press inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F2F2F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
        >
          <span className="h-2 w-2 bg-[#FF4D00]" aria-hidden="true" />
          <span>Harshit Sagar</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="tactile-press group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#B8B8C6] transition-colors duration-200 hover:text-[#F2F2F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00]"
            >
              <span className="font-mono-num hidden text-[11px] text-[#FF4D00]/90 sm:inline">
                {item.num}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
