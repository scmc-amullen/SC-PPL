import { Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-[#FCFBF7]/90 backdrop-blur-md border-b border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#0F1D36] font-display font-semibold text-lg tracking-tight whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317] rounded-md"
        >
          <svg
            width="24"
            height="24"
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

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4B5565] hover:text-[#0F1D36] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E8A317]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenRegister('register')}
            className="px-5 py-2.5 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#0F1D36] hover:bg-[#F3EFE6] rounded-full cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAE5D9] bg-[#FCFBF7] px-5 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#0F1D36] hover:bg-[#F3EFE6] rounded-xl"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
