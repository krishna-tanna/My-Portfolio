import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectDetails } from './ProjectDetails';
import { ProjectSelector } from './ProjectSelector';

const ROTATION_INTERVAL_MS = 12000;

export function ProjectsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [timerCycle, setTimerCycle] = useState(0);

  const isAutoActive = !shouldReduceMotion && !isPausedByUser && !isInteracting;

  useEffect(() => {
    if (!isAutoActive) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
      setTimerCycle((c) => c + 1);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoActive, timerCycle]);

  const handleManualSelect = (index: number) => {
    setActiveIndex(index);
    // Reset timer cleanly after manual selection
    setTimerCycle((c) => c + 1);
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section id="projects" className="border-b border-taupe/25 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Auto-Rotation Controls */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              03 · Selected Engineering Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Projects &amp; Architectural Concepts
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-muted">
              {shouldReduceMotion
                ? 'Reduced motion active · manual selection'
                : isPausedByUser
                  ? 'Rotation paused'
                  : isInteracting
                    ? 'Paused while reading'
                    : 'Auto-advancing every 12s'}
            </span>

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setIsPausedByUser((prev) => !prev)}
                aria-pressed={isPausedByUser}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-medium shadow-sm transition-colors ${
                  isPausedByUser
                    ? 'bg-mocha text-cream hover:bg-espresso'
                    : 'border border-mocha/40 bg-beige text-mocha hover:bg-mocha hover:text-cream'
                }`}
              >
                {isPausedByUser ? (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>RESUME</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>PAUSE</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

        {/* Subtle Auto-Rotation Progress Line */}
        {!shouldReduceMotion && (
          <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-beige">
            {isAutoActive ? (
              <motion.div
                key={`${activeIndex}-${timerCycle}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: ROTATION_INTERVAL_MS / 1000, ease: 'linear' }}
                className="h-full bg-mocha"
              />
            ) : (
              <div className="h-full w-1/4 bg-taupe/60" />
            )}
          </div>
        )}

        {/* Split Layout: Left Compact Selector + Right Project Details */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <ProjectSelector
              projects={PROJECTS}
              activeIndex={activeIndex}
              onSelect={handleManualSelect}
            />
          </div>

          <div className="lg:col-span-8">
            <ProjectDetails
              project={activeProject}
              onUserInteractStart={() => setIsInteracting(true)}
              onUserInteractEnd={() => setIsInteracting(false)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
