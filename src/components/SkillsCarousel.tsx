import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, SkillCategoryId } from '../data/skills';
import { SkillCard } from './SkillCard';

function getShortestOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  if (total >= 5) {
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
  }
  return diff;
}

export function SkillsCarousel() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');
  const [activeIndex, setActiveIndex] = useState(2);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.categoryId === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 640);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // Reset to middle card when category changes so flanking left/right cards are visible
  const handleCategoryChange = (catId: SkillCategoryId) => {
    setSelectedCategory(catId);
    const list = catId === 'all' ? SKILLS : SKILLS.filter((s) => s.categoryId === catId);
    setActiveIndex(Math.min(Math.floor(list.length / 2), Math.max(0, list.length - 1)));
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredSkills.length) % filteredSkills.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredSkills.length);
  };

  useEffect(() => {
    if (!isAutoPlaying || shouldReduceMotion || filteredSkills.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % filteredSkills.length);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, shouldReduceMotion, filteredSkills.length, activeIndex]);

  const activeSkill = filteredSkills[activeIndex] ?? filteredSkills[0];

  return (
    <section id="skills" className="border-b border-taupe/25 bg-beige/45 py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              02 · Versatility &amp; Stack
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Technical Skills &amp; Craft
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-muted">
              Drag, click, or use arrow keys to explore the 3D cover-flow stack.
            </p>
            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-pressed={!isAutoPlaying}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-medium shadow-sm transition-colors ${
                  !isAutoPlaying
                    ? 'bg-mocha text-cream hover:bg-espresso'
                    : 'border border-mocha/40 bg-cream text-mocha hover:bg-mocha hover:text-cream'
                }`}
                aria-label={isAutoPlaying ? 'Pause skills auto-rotation' : 'Resume skills auto-rotation'}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>PAUSE</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>RESUME</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? 'border-mocha bg-mocha text-cream shadow-sm'
                    : 'border-taupe/35 bg-cream/85 text-muted hover:border-mocha/50 hover:text-espresso'
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-beige' : 'text-taupe'
                  }`}
                >
                  {category.code}
                </span>
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Cover-Flow Carousel Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="3D Cover-Flow Skills Carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            }
          }}
          onPointerDown={(e) => {
            pointerStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (pointerStartX.current === null) return;
            const delta = e.clientX - pointerStartX.current;
            pointerStartX.current = null;
            if (Math.abs(delta) > 36) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
          className="coverflow-stage relative mx-auto h-[355px] sm:h-[385px] w-full select-none touch-pan-y focus-visible:outline-none"
        >
          <div className="coverflow-track relative h-full w-full">
            {filteredSkills.map((skill, idx) => {
              const offset = getShortestOffset(idx, activeIndex, filteredSkills.length);
              if (Math.abs(offset) > 3) return null;
              return (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  offset={offset}
                  isActive={offset === 0}
                  isMobile={isMobile}
                  reducedMotion={shouldReduceMotion}
                  onSelect={() => {
                    setActiveIndex(idx);
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Carousel Navigation & Active Skill Readout */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-taupe/30 bg-cream/90 px-5 py-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous skill"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-taupe/40 bg-beige/70 text-espresso transition-colors hover:bg-mocha hover:text-cream"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next skill"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-taupe/40 bg-beige/70 text-espresso transition-colors hover:bg-mocha hover:text-cream"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="font-mono text-xs text-muted">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredSkills.length).padStart(2, '0')}
            </span>
          </div>

          {activeSkill && (
            <div className="text-center sm:text-right">
              <p className="font-serif text-base font-semibold text-espresso">
                {activeSkill.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {activeSkill.categoryLabel}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
