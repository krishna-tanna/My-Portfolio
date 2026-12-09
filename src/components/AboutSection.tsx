import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap, Languages } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-taupe/25 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              01 · Identity &amp; Background
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Curiosity Across the Stack
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            From web frameworks and backend Java services to networking labs, AI notice simplification,
            and security analytics—every domain deepens how I design software.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Philosophy + Philosophy Quote */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="flex flex-col justify-between rounded-2xl border border-taupe/35 bg-beige/65 p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-taupe/40 bg-cream px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mocha">
                <Compass className="h-3.5 w-3.5" />
                <span>Personal Motto</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold italic text-espresso sm:text-3xl">
                “{PROFILE.motto}.”
              </h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                To me, being a generalist is a deliberate engineering strength: stepping across
                frontend interfaces, backend APIs, databases, networking monitors, and AI pipelines
                builds the adaptability needed to turn unfamiliar ideas into working systems.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-taupe/30 pt-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Areas of Interest
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROFILE.areasOfInterest.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-taupe/35 bg-cream px-2.5 py-1 text-xs font-medium text-mocha"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted">
                <Languages className="h-4 w-4 text-mocha" />
                <span className="font-medium text-espresso">Languages:</span>
                <span>{PROFILE.languages.join(' · ')}</span>
              </div>
            </div>
          </motion.div>

          {/* Education + Internship Column */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-7">
            {/* Education Cards */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="rounded-2xl border border-taupe/35 bg-cream p-6 sm:p-7 shadow-card"
            >
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-beige text-mocha">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-espresso">Education</h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Academic Foundation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-taupe/25 bg-beige/45 p-4"
                  >
                    <span className="inline-block rounded bg-mocha/10 px-2 py-0.5 font-mono text-[11px] font-medium text-mocha">
                      {edu.period}
                    </span>
                    <h4 className="mt-2.5 font-serif text-base font-semibold text-espresso">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-mocha">{edu.institution}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Internship Experience Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="rounded-2xl border border-taupe/35 bg-espresso p-6 sm:p-7 text-cream shadow-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-mocha text-cream">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-cream">
                      {PROFILE.internship.company}
                    </h3>
                    <p className="text-sm text-beige/90">{PROFILE.internship.role}</p>
                  </div>
                </div>
                <span className="rounded-full border border-taupe/45 bg-mocha/60 px-3 py-1 font-mono text-xs text-cream">
                  {PROFILE.internship.duration}
                </span>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-beige/90">
                {PROFILE.internship.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-taupe" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
