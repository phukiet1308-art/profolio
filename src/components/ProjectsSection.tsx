import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, ProjectCategory, ProjectItem, PROJECTS, UI_COPY } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const ACCENT_FRAME_MAP: Record<ProjectItem['accentColor'], string> = {
  cobalt: 'group-hover:border-[#1D4ED8] dark:group-hover:border-[#60A5FA]',
  yellow: 'group-hover:border-[#CA8A04] dark:group-hover:border-[#FACC15]',
  crimson: 'group-hover:border-[#E11D48] dark:group-hover:border-[#FB7185]',
};

const ACCENT_TEXT_MAP: Record<ProjectItem['accentColor'], string> = {
  cobalt: 'text-[#1D4ED8] dark:text-[#60A5FA]',
  yellow: 'text-[#B45309] dark:text-[#FACC15]',
  crimson: 'text-[#E11D48] dark:text-[#FB7185]',
};

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tabular text-sm font-bold text-[#E11D48] dark:text-[#FB7185] mb-2">
              {UI_COPY.projectsSection.index} {UI_COPY.projectsSection.title[lang]}
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111318] dark:text-[#F4F3EE]"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.projectsSection.title[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-[62ch]">
              {UI_COPY.projectsSection.subtitle[lang]}
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc dự án theo danh mục' : 'Filter projects by category'}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] self-start lg:self-auto"
          >
            {UI_COPY.projectsSection.filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-[#111318] text-[#FACC15] dark:bg-[#FACC15] dark:text-[#111318]'
                      : 'text-[#333845] dark:text-[#CBD5E1] hover:bg-[#FAF8F2] dark:hover:bg-[#232836]'
                  }`}
                >
                  {filter.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-3 Column Pop Art Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, index) => {
            const isFeatured = activeFilter === 'all' && project.featuredSpan;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] overflow-hidden pop-shadow pop-shadow-hover ${
                  isFeatured ? 'md:col-span-2' : ''
                } ${ACCENT_FRAME_MAP[project.accentColor]}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex flex-col flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                >
                  {/* Visual Showcase Frame (4:3 or wider on featured) */}
                  <div
                    className={`relative w-full overflow-hidden border-b-2 border-[#111318] dark:border-[#3A4154] bg-[#F1EFE8] dark:bg-[#0D0F14] ${
                      isFeatured ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt[lang]}
                      fallbackTitle={project.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Body — Zero-Pill Unboxed Metadata */}
                  <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#A1A9B8] mb-2.5">
                        <span className={`font-mono-tabular font-bold ${ACCENT_TEXT_MAP[project.accentColor]}`}>
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{project.year}</span>
                      </div>

                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318] dark:text-[#F4F3EE] leading-snug group-hover:text-[#1D4ED8] dark:group-hover:text-[#FACC15] transition-colors">
                        {project.title[lang]}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] line-clamp-3">
                        {project.subtitle[lang]}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#111318]/12 dark:border-[#F4F3EE]/12 flex items-center justify-between gap-4">
                      <p className="text-xs font-medium text-[#475569] dark:text-[#A1A9B8] truncate">
                        {project.stack.slice(0, 3).join(' · ')}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#111318] dark:text-[#FACC15] whitespace-nowrap shrink-0">
                        <span>{UI_COPY.projectsSection.inspectButton[lang]}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
