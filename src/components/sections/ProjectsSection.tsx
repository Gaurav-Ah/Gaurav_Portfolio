import { useState, useCallback, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { PROJECTS, ROLE_MATCH_FILTERS } from '../../data/projects';
import { SPRING_UI } from '../../lib/motion';
import ScrollScaleCard from '../ui/ScrollScaleCard';

const ProjectCard = memo(function ProjectCard({
  project,
  highlighted,
}: {
  project: (typeof PROJECTS)[number];
  highlighted: boolean;
}) {
  const [viewMode, setViewMode] = useState<'story' | 'tech'>('story');

  return (
    <article
      className={`group relative rounded-2xl bg-[rgba(18,18,21,0.86)] backdrop-blur-md border transition-colors duration-300 overflow-hidden shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)] ${
        highlighted ? 'border-[#FF4D12]/50' : 'border-white/[0.08] hover:border-[#FF4D12]/40'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] rim-orange z-20"
      />

      {project.previewImage && (
        <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#08080A]">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            width={1200}
            height={675}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent opacity-60"
          />
        </div>
      )}

      <div className="border-b border-white/[0.08] px-5 py-3 flex items-center justify-between gap-2 bg-white/[0.02]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-xs text-[#FF4D12] font-semibold">{project.num}</span>
          <span className="text-xs font-mono text-[#9A9A9E] truncate">{project.role}</span>
        </div>

        <div className="inline-flex rounded-full border border-white/10 bg-[#08080A] p-0.5 text-[10px] font-mono flex-shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('story')}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              viewMode === 'story'
                ? 'bg-[#FF4D12] text-[#08080A] font-semibold'
                : 'text-[#9A9A9E] hover:text-[#F5F5F4]'
            }`}
          >
            Simple Story
          </button>
          <button
            type="button"
            onClick={() => setViewMode('tech')}
            className={`px-2.5 py-0.5 rounded-full transition-colors ${
              viewMode === 'tech'
                ? 'bg-[#FF4D12] text-[#08080A] font-semibold'
                : 'text-[#9A9A9E] hover:text-[#F5F5F4]'
            }`}
          >
            Tech Stack
          </button>
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-display text-xl font-bold text-[#F5F5F4] mb-1">{project.title}</h3>
          <p className="font-mono text-xs text-[#FF4D12] mb-4">{project.subtitle}</p>

          <AnimatePresence mode="wait">
            {viewMode === 'story' ? (
              <motion.div
                key="story"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-2.5 text-sm leading-relaxed"
              >
                <p className="text-[#9A9A9E]">
                  <span className="text-[#F5F5F4] font-semibold">Problem: </span>
                  {project.simpleStory.problem}
                </p>
                <p className="text-[#F5F5F4]/90">
                  <span className="text-[#FF4D12] font-semibold">Outcome: </span>
                  {project.simpleStory.outcome}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 text-sm leading-relaxed"
              >
                <p className="text-[#9A9A9E]">{project.description}</p>
                <div className="rounded-xl border border-white/10 bg-[#08080A] px-3 py-2 font-mono text-xs text-[#F5F5F4]">
                  {project.stackLine}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-md border border-[#FF4D12]/25 bg-[#FF4D12]/10 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F4]"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2.5 flex-wrap">
          {project.links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              whileTap={{ scale: 0.96 }}
              className={
                link.variant === 'accent'
                  ? 'inline-flex items-center gap-1.5 rounded-xl bg-[#FF4D12] hover:bg-[#FF5A1A] px-4 py-2 text-xs font-bold text-[#08080A] transition-colors'
                  : 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5F4] hover:border-[#FF4D12]/50 transition-colors'
              }
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </article>
  );
});

export default function ProjectsSection({
  selectedRole = 'all',
  onSelectRole,
}: {
  selectedRole?: string;
  onSelectRole?: (role: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [otherOpen, setOtherOpen] = useState(false);

  const { displayList, otherProjects } = useMemo(() => {
    const filtered =
      selectedRole === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.roles.includes(selectedRole));
    const featured = filtered.filter((p) => p.featured);
    const others = filtered.filter((p) => !p.featured);
    return {
      displayList: featured.length > 0 ? featured : filtered,
      otherProjects: others,
    };
  }, [selectedRole]);

  const handleEnterCenter = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const paddedCurrent = String(
    Math.min(activeIndex + 1, Math.max(displayList.length, 1))
  ).padStart(2, '0');
  const paddedTotal = String(displayList.length).padStart(2, '0');

  return (
    <section id="projects" className="py-20 lg:py-28 max-w-7xl mx-auto px-6 md:px-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-[calc(50vh-160px)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D12] mb-2">
            02 // PROJECTS
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F5F5F4] tracking-tight mb-3">
            <span className="text-[#FF4D12] font-mono font-normal">#</span>projects
          </h2>
          <p className="text-sm text-[#9A9A9E] leading-relaxed mb-6 max-w-md">
            Production data pipelines, agentic AI workflows, and backend systems built to solve real-world problems.
          </p>

          {onSelectRole && (
            <div
              className="flex flex-wrap gap-1.5 mb-6"
              role="tablist"
              aria-label="Filter projects by role"
            >
              {ROLE_MATCH_FILTERS.map((role) => {
                const isActive = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      onSelectRole(role.id);
                      setActiveIndex(0);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                      isActive ? 'text-[#08080A] font-semibold' : 'text-[#9A9A9E] hover:text-[#F5F5F4]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-sticky-filter"
                        transition={SPRING_UI}
                        className="absolute inset-0 rounded-full bg-[#FF4D12]"
                      />
                    )}
                    <span className="relative z-10">{role.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-[#F5F5F4]">
              {paddedCurrent} <span className="text-[#9A9A9E]">/ {paddedTotal}</span>
            </span>
            <div className="h-[1px] w-24 bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#FF4D12] origin-left transition-transform duration-300"
                style={{
                  transform: `scaleX(${
                    displayList.length > 0 ? (activeIndex + 1) / displayList.length : 0
                  })`,
                }}
              />
            </div>
          </div>

          <a
            href="#coding-hub"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#F5F5F4] hover:text-[#FF4D12] transition-colors group"
          >
            <span>Explore Live Coding Hub</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-20 lg:gap-24 py-4 lg:py-12">
          {displayList.map((project, index) => (
            <ScrollScaleCard
              key={project.id}
              index={index}
              onEnterCenter={handleEnterCenter}
            >
              <ProjectCard project={project} highlighted={selectedRole !== 'all'} />
            </ScrollScaleCard>
          ))}

          {otherProjects.length > 0 && (
            <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,18,21,0.86)] backdrop-blur-md overflow-hidden">
              <button
                type="button"
                onClick={() => setOtherOpen((o) => !o)}
                aria-expanded={otherOpen}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF4D12] block">
                    ARCHIVE
                  </span>
                  <span className="font-display text-sm font-bold text-[#F5F5F4]">
                    Other Works ({otherProjects.length})
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#F5F5F4]">
                  {otherOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {otherOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.26 }}
                    className="overflow-hidden border-t border-white/[0.08]"
                  >
                    <div className="p-5 space-y-4">
                      {otherProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          highlighted={selectedRole !== 'all'}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
