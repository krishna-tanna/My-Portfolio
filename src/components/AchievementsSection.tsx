import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpenCheck } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/achievements';

export function AchievementsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="achievements" className="border-b border-taupe/25 bg-beige/45 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              04 · Milestones &amp; Recognition
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Achievements &amp; Credentials
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Academic consistency, state-level technical competitions, and continuous coursework across
            core computer science disciplines.
          </p>
        </motion.div>

        {/* Editorial Achievement Cards Grid — Balanced Two-Column Layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
              className="group flex flex-col justify-between rounded-2xl border border-taupe/35 bg-cream p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-mocha/55"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-taupe">
                    {item.number} · {item.category}
                  </span>
                  <Award className="h-4 w-4 text-mocha transition-transform duration-300 group-hover:scale-110" />
                </div>

                <div className="mt-3 inline-block rounded-full border border-mocha/30 bg-beige px-3 py-1 font-mono text-xs font-semibold text-mocha">
                  {item.metricBadge}
                </div>

                <h3 className="mt-3.5 font-serif text-xl font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-muted">{item.subtitle}</p>

                <ul className="mt-4 space-y-2 border-t border-taupe/20 pt-4 text-xs sm:text-sm leading-relaxed text-muted">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mocha" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Certifications & Courses Subsection */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-taupe/35 bg-cream p-6 sm:p-8 shadow-card"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-taupe/25 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-beige text-mocha">
                <BookOpenCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-espresso">
                  Certifications &amp; Courses
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Verified Coursework · Coursera
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-taupe/30 bg-beige/55 p-4 transition-colors hover:bg-beige"
              >
                <span className="inline-block rounded bg-espresso px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cream">
                  {cert.provider}
                </span>
                <h4 className="mt-2.5 font-serif text-lg font-semibold text-espresso">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{cert.focus}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
