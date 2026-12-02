import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenRegister: (mode?: 'browse' | 'register' | 'guide') => void;
}

export function Navbar({ onOpenRegister }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Pathways', href: '#pathways' },
    { label: 'Classes', href: '#classes' },
    { label: 'How to Register', href: '#how-to-register' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FCFBF7]/95 backdrop-blur-md border-b border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="#"
          className="flex items-center gap-3 text-[#0F1D36] font-display font-semibold text-xl tracking-tight whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317] rounded-md py-1"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="14" cy="14" r="13" fill="#0D224C" />
            <path
              d="M9.5 19.5L14 7.5L18.5 19.5M11.2 15.5H16.8"
              stroke="#E8A317"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Schoolcraft PPL</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-[#2A3444] hover:text-[#0F1D36] transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[#E8A317]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenRegister('register')}
            className="px-6 py-3 min-h-[46px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-base font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[46px] text-sm font-semibold text-[#0F1D36] bg-[#F2EFE8] hover:bg-[#E8E2D5] rounded-full cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <>
                <X className="w-5 h-5" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EAE5D9] bg-[#FCFBF7] px-5 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-base font-medium text-[#0F1D36] hover:bg-[#F3EFE6] rounded-xl"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:7344624426"
            className="flex items-center gap-2 px-4 py-3 text-base font-semibold text-[#0F1D36] bg-[#F7DC94]/70 rounded-xl tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call to Register: 734-462-4426</span>
          </a>
        </div>
      )}
    </header>
  );
}
