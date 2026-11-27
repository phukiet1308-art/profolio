import { motion } from 'motion/react';
import { Language, SKILL_GROUPS, SkillGroup, UI_COPY } from '../data/portfolioData';

interface SkillsSectionProps {
  lang: Language;
}

const ACCENT_HEADER_MAP: Record<SkillGroup['accent'], string> = {
  cobalt: 'bg-[#1D4ED8] text-white',
  yellow: 'bg-[#FACC15] text-[#111318]',
  crimson: 'bg-[#E11D48] text-white',
};

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-y-2 border-[#111318] dark:border-[#2E3444] bg-[#F1EFE8] dark:bg-[#12151D] bg-halftone-cobalt"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <p className="font-mono-tabular text-sm font-bold text-[#1D4ED8] dark:text-[#FACC15] mb-2">
            {UI_COPY.skillsSection.index} {UI_COPY.skillsSection.title[lang]}
          </p>
          <h2
            className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111318] dark:text-[#F4F3EE]"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.skillsSection.title[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-[65ch]">
            {UI_COPY.skillsSection.subtitle[lang]}
          </p>
        </div>

        {/* 3 Structured Pillars — Zero Percentage Bars, Zero Nested Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] overflow-hidden pop-shadow"
            >
              <div className={`px-6 py-5 border-b-2 border-[#111318] dark:border-[#3A4154] ${ACCENT_HEADER_MAP[group.accent]}`}>
                <div className="font-mono-tabular text-xs font-bold opacity-85 mb-1">
                  {group.index}
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                  {group.title[lang]}
                </h3>
                <p className="mt-1 text-xs sm:text-sm opacity-90">
                  {group.subtitle[lang]}
                </p>
              </div>

              <div className="flex-1 divide-y divide-[#111318]/12 dark:divide-[#F4F3EE]/12">
                {group.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="px-6 py-4">
                    <h4 className="font-display font-bold text-base text-[#111318] dark:text-[#F4F3EE]">
                      {item.name[lang]}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {item.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
