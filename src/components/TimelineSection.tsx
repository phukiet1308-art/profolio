import { motion } from 'motion/react';
import { Language, TIMELINE_ITEMS, UI_COPY } from '../data/portfolioData';

interface TimelineSectionProps {
  lang: Language;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 sm:mb-14">
          <p className="font-mono-tabular text-sm font-bold text-[#E11D48] dark:text-[#FB7185] mb-2">
            {UI_COPY.timelineSection.index} {UI_COPY.timelineSection.title[lang]}
          </p>
          <h2
            className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111318] dark:text-[#F4F3EE]"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.timelineSection.title[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-[65ch]">
            {UI_COPY.timelineSection.subtitle[lang]}
          </p>
        </div>

        {/* Clean Vertical Editorial Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[9px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#111318] dark:before:bg-[#3A4154]">
          {TIMELINE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Pop Art Square Node Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 sm:-left-10 top-6 w-5 h-5 sm:w-8 sm:h-8 rounded-md border-2 border-[#111318] dark:border-[#F4F3EE] flex items-center justify-center font-mono-tabular text-[10px] sm:text-xs font-bold ${
                  idx === 0
                    ? 'bg-[#FACC15] text-[#111318]'
                    : idx === 1
                    ? 'bg-[#1D4ED8] text-white'
                    : idx === 2
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-white dark:bg-[#171A23] text-[#111318] dark:text-[#F4F3EE]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="p-5 sm:p-7 rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] pop-shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D4ED8] dark:text-[#FACC15]">
                    <span>{item.type[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#475569] dark:text-[#CBD5E1]">{item.organization[lang]}</span>
                  </div>

                  <time className="font-mono-tabular text-xs sm:text-sm font-bold text-[#111318] dark:text-[#F4F3EE]">
                    {item.period[lang]}
                  </time>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-[#111318] dark:text-[#F4F3EE]">
                  {item.title[lang]}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] max-w-[70ch]">
                  {item.description[lang]}
                </p>

                <p className="mt-3 pt-3 border-t border-[#111318]/12 dark:border-[#F4F3EE]/12 text-xs sm:text-sm font-bold text-[#111318] dark:text-[#FACC15]">
                  {item.outcome[lang]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
