import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, ProjectItem, UI_COPY } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const modalCopy = UI_COPY.projectsSection.modal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#171A23] text-[#111318] dark:text-[#F4F3EE] pop-shadow my-auto"
      >
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2]/95 dark:bg-[#171A23]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#475569] dark:text-[#A1A9B8] truncate">
            <span className="font-mono-tabular font-bold text-[#1D4ED8] dark:text-[#FACC15]">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.close[lang]}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] hover:bg-[#FACC15] hover:text-[#111318] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Showcase Media */}
        <div className="w-full aspect-[16/9] border-b-2 border-[#111318] dark:border-[#3A4154] bg-[#F1EFE8] dark:bg-[#0D0F14] overflow-hidden">
          <SafeImage
            src={project.image}
            alt={project.imageAlt[lang]}
            fallbackTitle={project.title[lang]}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Case Study Details */}
        <div className="p-5 sm:p-8 space-y-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#111318] dark:text-[#F4F3EE]"
              style={{ textWrap: 'balance' }}
            >
              {project.title[lang]}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
              {project.subtitle[lang]}
            </p>
            <p className="mt-3 text-xs sm:text-sm font-mono-tabular font-medium text-[#1D4ED8] dark:text-[#FACC15]">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Measurable Results Strip */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#A1A9B8] mb-3">
              {modalCopy.results[lang]}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.results.map((res, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#0D0F14]"
                >
                  <div className="font-display font-extrabold text-2xl sm:text-3xl font-mono-tabular text-[#1D4ED8] dark:text-[#FACC15]">
                    {res.metric}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {res.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Context, Role, Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-[#111318] dark:text-[#F4F3EE]">
                {modalCopy.context[lang]}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#333845] dark:text-[#D1D5DB]">
                {project.context[lang]}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-[#111318] dark:text-[#F4F3EE]">
                {modalCopy.role[lang]}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#333845] dark:text-[#D1D5DB]">
                {project.role[lang]}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#111318]/15 dark:border-[#F4F3EE]/15">
            <h3 className="font-display font-bold text-lg text-[#111318] dark:text-[#F4F3EE]">
              {modalCopy.solution[lang]}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#333845] dark:text-[#D1D5DB]">
              {project.solution[lang]}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-[#111318] dark:text-[#F4F3EE]">
              {modalCopy.highlights[lang]}
            </h3>
            <ul className="space-y-2 text-sm text-[#333845] dark:text-[#D1D5DB] list-disc pl-5">
              {project.highlights[lang].map((point, idx) => (
                <li key={idx} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Links */}
          <div className="pt-5 border-t-2 border-[#111318] dark:border-[#3A4154] flex flex-wrap items-center gap-4">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] border-2 border-[#111318] dark:border-[#60A5FA] rounded-xl pop-shadow-sm pop-shadow-hover whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{modalCopy.demo[lang]}</span>
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#111318] dark:text-[#F4F3EE] bg-white dark:bg-[#0D0F14] hover:bg-[#FACC15] hover:text-[#111318] dark:hover:bg-[#FACC15] dark:hover:text-[#111318] border-2 border-[#111318] dark:border-[#3A4154] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{modalCopy.github[lang]}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
