import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, PERSONAL_INFO, PROJECTS, SKILL_GROUPS, TIMELINE_ITEMS, UI_COPY } from '../data/portfolioData';
import { triggerCvFileDownload } from '../utils/downloadCv';

interface CvModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function CvModal({ isOpen, lang, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isVi = lang === 'vi';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] text-[#111318] dark:text-[#F4F3EE] pop-shadow my-auto"
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#12151D]">
          <h2 id="cv-modal-title" className="font-display font-bold text-base sm:text-lg">
            {UI_COPY.cvModal.title[lang]}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => triggerCvFileDownload(lang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#FACC15] text-[#111318] border-2 border-[#111318] hover:bg-[#FDE047] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.cvModal.downloadHtmlBtn[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#1D4ED8] text-white border-2 border-[#111318] hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.cvModal.printBtn[lang]}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isVi ? 'Đóng' : 'Close'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#0D0F14] hover:bg-[#FACC15] hover:text-[#111318] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="p-6 sm:p-9 space-y-6">
          <div className="border-b-2 border-[#111318] dark:border-[#3A4154] pb-5">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
              {PERSONAL_INFO.name}
            </h3>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#1D4ED8] dark:text-[#FACC15]">
              {PERSONAL_INFO.roles[lang]}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
              {PERSONAL_INFO.email} · {PERSONAL_INFO.location[lang]} · “{PERSONAL_INFO.tagline[lang]}”
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#E11D48] dark:text-[#FB7185] mb-3">
              {isVi ? 'Kinh nghiệm & Học vấn' : 'Experience & Education'}
            </h4>
            <div className="space-y-4">
              {TIMELINE_ITEMS.map((item) => (
                <div key={item.id} className="text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-bold">
                    <span>
                      {item.title[lang]} — {item.organization[lang]}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#475569] dark:text-[#A1A9B8]">
                      {item.period[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#E11D48] dark:text-[#FB7185] mb-3">
              {isVi ? 'Dự án nổi bật' : 'Selected Projects'}
            </h4>
            <div className="space-y-3">
              {PROJECTS.slice(0, 4).map((p) => (
                <div key={p.id} className="text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-bold">
                    <span>{p.title[lang]}</span>
                    <span className="font-mono-tabular text-xs text-[#475569] dark:text-[#A1A9B8]">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {p.subtitle[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#E11D48] dark:text-[#FB7185] mb-3">
              {isVi ? 'Kỹ năng & Công cụ' : 'Skills & Toolkit'}
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <strong className="font-bold">{g.title[lang]}: </strong>
                  <span className="text-[#475569] dark:text-[#CBD5E1]">
                    {g.items.map((item) => item.name[lang]).join(' · ')}
                  </span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
