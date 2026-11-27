import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Language, PERSONAL_INFO, UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onOpenCv: () => void;
}

export function Navbar({ lang, onOpenCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#experience', label: UI_COPY.nav.experience[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#111318] dark:border-[#2E3444] bg-[#FAF8F2]/95 dark:bg-[#0D0F14]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111318] dark:text-[#F4F3EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#333845] dark:text-[#D1D5DB] hover:text-[#1D4ED8] dark:hover:text-[#FACC15] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#111318] bg-[#FACC15] hover:bg-[#FDE047] border-2 border-[#111318] dark:border-[#FACC15] rounded-lg pop-shadow-sm pop-shadow-hover cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.downloadCv[lang]}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] text-[#111318] dark:text-[#F4F3EE] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t-2 border-[#111318] dark:border-[#2E3444] bg-[#FAF8F2] dark:bg-[#0D0F14] px-4 py-4"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-base font-semibold text-[#111318] dark:text-[#F4F3EE] hover:bg-[#FACC15] hover:text-[#111318] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
