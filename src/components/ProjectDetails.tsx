import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code, ExternalLink, FolderGit2, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailsProps {
  project: ProjectItem;
  onUserInteractStart: () => void;
  onUserInteractEnd: () => void;
}

export function ProjectDetails({
  project,
  onUserInteractStart,
  onUserInteractEnd,
}: ProjectDetailsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      onMouseEnter={onUserInteractStart}
      onMouseLeave={onUserInteractEnd}
      onFocus={onUserInteractStart}
      onBlur={onUserInteractEnd}
      className="rounded-2xl border border-taupe/40 bg-cream p-6 sm:p-8 shadow-editorial"
    >
      <AnimatePresence mode="wait">
        <motion.article
          key={project.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {/* Top Title & Metadata */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-taupe/25 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-espresso px-2.5 py-1 font-mono text-xs font-medium text-cream">
                  Project {project.number}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.category}
                </span>
                {project.badgeText && (
                  <span className="rounded-full border border-taupe/40 bg-beige px-2.5 py-0.5 font-mono text-[11px] font-medium text-mocha">
                    {project.badgeText}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                {project.title}
              </h3>
            </div>

            {/* Authentic Repository / Demo Policy */}
            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-mocha px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-espresso"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-taupe/40 bg-beige/70 px-3.5 py-2 font-mono text-xs text-muted">
                  <FolderGit2 className="h-3.5 w-3.5 text-mocha" />
                  <span>Repository coming soon</span>
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-mocha/40 bg-cream px-3.5 py-2 text-xs font-medium text-mocha transition-colors hover:bg-beige"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Overview */}
          <p className="text-sm sm:text-base leading-relaxed text-espresso/90">
            {project.overview}
          </p>

          {/* Architectural System Visual */}
          <ProjectVisual visualType={project.visualType} />

          {/* Problem & Contribution */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-taupe/25 bg-beige/45 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
                Problem Statement
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-taupe/25 bg-beige/45 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
                My Contribution
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                {project.contribution}
              </p>
            </div>
          </div>

          {/* Optional Project-Specific Technical Details (SEVA functions / preserved fields / SNMP artifacts) */}
          {(project.functionsImplemented || project.preservedDetails || project.artifacts) && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.functionsImplemented && (
                <div className="rounded-xl border border-taupe/30 bg-cream p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
                    <Code className="h-3.5 w-3.5" />
                    <span>Implemented Functions</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.functionsImplemented.map((fn) => (
                      <code
                        key={fn}
                        className="rounded border border-taupe/35 bg-beige/65 px-2.5 py-1 font-mono text-xs text-espresso"
                      >
                        {fn}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              {project.preservedDetails && (
                <div className="rounded-xl border border-taupe/30 bg-cream p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Preserved Critical Details</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.preservedDetails.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-taupe/35 bg-beige/65 px-2.5 py-0.5 text-xs text-mocha"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.artifacts && (
                <div className="rounded-xl border border-taupe/30 bg-cream p-4 md:col-span-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Implementation Files &amp; Generated Artifacts</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.artifacts.map((artifact) => (
                      <code
                        key={artifact}
                        className="rounded border border-taupe/35 bg-beige/65 px-2.5 py-1 font-mono text-xs text-espresso"
                      >
                        {artifact}
                      </code>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Features & Challenges */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-espresso">
                <CheckCircle2 className="h-4 w-4 text-mocha" />
                <span>Key Features</span>
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mocha" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-espresso">
                <Wrench className="h-4 w-4 text-mocha" />
                <span>Technical Challenges</span>
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-taupe" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies Used */}
          <div className="border-t border-taupe/25 pt-5">
            <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              Technologies &amp; Concepts
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-taupe/35 bg-beige/70 px-2.5 py-1 font-mono text-xs text-espresso"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="rounded-xl border border-mocha/30 bg-beige/60 px-4 py-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-mocha">
              Outcome
            </p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-espresso">
              {project.outcome}
            </p>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
