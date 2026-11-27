import { ArrowDownRight, Globe, Mail, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, PERSONAL_INFO, UI_COPY } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function HeroSection({ lang, onToggleLang, theme, onToggleTheme }: HeroSectionProps) {
  const marqueeItems = UI_COPY.marquee[lang];

  return (
    <section id="about" className="relative pt-6 pb-0 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Hero Toolbar: Language & Theme Preferences (placed cleanly outside <header>) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#111318]/15 dark:border-[#F4F3EE]/15">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#475569] dark:text-[#A1A9B8]">
            <span>{PERSONAL_INFO.location[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_INFO.university[lang]}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Segmented Control */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-1 rounded-lg border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23]"
            >
              <Globe className="w-3.5 h-3.5 mx-1.5 text-[#475569] dark:text-[#A1A9B8]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onToggleLang('vi')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'vi'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#333845] dark:text-[#CBD5E1] hover:text-[#111318] dark:hover:text-white'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#333845] dark:text-[#CBD5E1] hover:text-[#111318] dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] text-[#111318] dark:text-[#F4F3EE] hover:bg-[#FACC15] hover:text-[#111318] dark:hover:bg-[#FACC15] dark:hover:text-[#111318] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Sáng' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Tối' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Split-Screen Pop Art Maximalist Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typographic Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10 rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] bg-halftone-light pop-shadow"
          >
            <div>
              <p className="text-xs sm:text-sm font-bold tracking-wider text-[#1D4ED8] dark:text-[#FACC15] mb-4">
                {UI_COPY.hero.eyebrow[lang]}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#111318] dark:text-[#F4F3EE] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)', textWrap: 'balance' }}
              >
                {UI_COPY.hero.headlinePrefix[lang]}{' '}
                <span className="inline-block bg-[#FACC15] text-[#111318] px-2.5 py-0.5 rounded-lg border-2 border-[#111318] mt-1">
                  {UI_COPY.hero.headlineAccent[lang]}
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#333845] dark:text-[#D1D5DB] max-w-[60ch]">
                {UI_COPY.hero.description[lang]}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#111318]/15 dark:border-[#F4F3EE]/15 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] border-2 border-[#111318] dark:border-[#60A5FA] rounded-xl pop-shadow-sm pop-shadow-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-[#111318] dark:text-[#F4F3EE] bg-[#FAF8F2] dark:bg-[#0D0F14] hover:bg-[#FACC15] hover:text-[#111318] dark:hover:bg-[#FACC15] dark:hover:text-[#111318] border-2 border-[#111318] dark:border-[#3A4154] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Pop Art Portrait Container */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#E11D48] overflow-hidden pop-shadow"
          >
            <div className="relative flex-1 min-h-[340px] lg:min-h-0 overflow-hidden bg-[#FACC15]">
              <SafeImage
                src={PERSONAL_INFO.heroPortrait}
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.roles[lang]}`}
                fallbackTitle={PERSONAL_INFO.name}
                className="w-full h-full lg:h-full object-cover object-top"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#111318] text-[#FAF8F2] flex items-center justify-between gap-4 border-t-2 border-[#111318]">
              <span className="font-display font-bold text-sm tracking-tight">
                {UI_COPY.hero.portraitCaption[lang]}
              </span>
              <span className="font-mono-tabular text-xs font-semibold text-[#FACC15]">
                FTU · K65
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-2 border-[#111318] dark:border-[#3A4154] rounded-2xl bg-white dark:bg-[#171A23] overflow-hidden">
          {UI_COPY.hero.metrics.map((metric, idx) => (
            <div
              key={metric.value + idx}
              className={`p-5 sm:p-6 ${
                idx < 3 ? 'border-b lg:border-b-0 lg:border-r border-[#111318]/15 dark:border-[#F4F3EE]/15' : ''
              } ${idx % 2 === 0 ? 'border-r lg:border-r border-[#111318]/15 dark:border-[#F4F3EE]/15' : ''}`}
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D4ED8] dark:text-[#FACC15] font-mono-tabular tracking-tight">
                {metric.value}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#475569] dark:text-[#CBD5E1] leading-snug">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pop Art Editorial Marquee Divider */}
      <div className="mt-14 border-y-2 border-[#111318] dark:border-[#3A4154] bg-[#FACC15] text-[#111318] py-3 overflow-hidden select-none">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 font-display font-extrabold text-sm sm:text-base tracking-tight uppercase">
              {marqueeItems.map((item, i) => (
                <span key={`${dup}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#E11D48]">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
