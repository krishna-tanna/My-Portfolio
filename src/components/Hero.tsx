import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TypingText } from './TypingText';

const FLOATING_TAGS = [
  'B.Tech CSE · CHARUSAT',
  'Full-Stack & Backend',
  'Java · Python · React',
  'AI & Security Explorer',
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-taupe/25 editorial-grain pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural line backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grid opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-80 w-80 rounded-full border border-taupe/25 bg-beige/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-taupe/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-taupe/40 bg-beige/70 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-mocha" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-mocha">
                {PROFILE.heroLabel}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
                {PROFILE.fullName}
              </h1>
              <p className="text-lg font-medium text-mocha sm:text-xl">
                {PROFILE.shortRole}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-base sm:text-lg text-muted">
                <span className="font-mono text-xs uppercase tracking-widest text-taupe">
                  Role //
                </span>
                <TypingText phrases={PROFILE.typingPhrases} />
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.heroIntro}
            </p>

            {/* Personal Motto Callout */}
            <blockquote className="relative max-w-xl rounded-xl border border-taupe/35 bg-beige/65 px-5 py-4 shadow-sm">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-mocha" />
                <div>
                  <p className="font-serif text-lg italic font-medium text-espresso sm:text-xl">
                    “{PROFILE.motto}.”
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {PROFILE.mottoSupport}
                  </p>
                </div>
              </div>
            </blockquote>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-lg bg-mocha px-5 py-3 text-sm font-medium text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espresso hover:shadow-md"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-2 rounded-lg border border-mocha/40 bg-cream px-5 py-3 text-sm font-medium text-mocha transition-all duration-200 hover:-translate-y-0.5 hover:border-mocha hover:bg-beige/70"
              >
                <Mail className="h-4 w-4" />
                <span>Get In Touch</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-taupe/40 bg-beige/55 px-4 py-3 text-sm font-medium text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-mocha/50 hover:bg-beige"
              >
                <Github className="h-4 w-4 text-mocha" />
                <span>View GitHub</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Typographic & Abstract Visual Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-2xl border border-taupe/40 bg-beige/75 p-6 sm:p-8 shadow-editorial">
              {/* Thin inner editorial frame */}
              <div className="flex items-center justify-between border-b border-taupe/30 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  Developer Dossier
                </span>
                <span className="rounded-full border border-taupe/40 bg-cream px-2.5 py-0.5 font-mono text-[11px] text-mocha">
                  CHARUSAT · D2D
                </span>
              </div>

              {/* Abstract Monogram & Geometric Orbit Visual */}
              <div className="relative my-7 flex items-center justify-center py-4">
                <motion.div
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
                  className="absolute h-48 w-48 rounded-full border border-dashed border-taupe/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-36 w-36 rounded-full border border-mocha/25"
                />
                <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-taupe/50 bg-espresso text-cream shadow-card">
                  <span className="font-serif text-4xl font-semibold tracking-wider">
                    {PROFILE.monogram}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-taupe">
                    Portfolio
                  </span>
                </div>
              </div>

              {/* Floating / Structured Discipline Chips */}
              <div className="grid grid-cols-2 gap-2.5">
                {FLOATING_TAGS.map((tag, idx) => (
                  <motion.div
                    key={tag}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: idx % 2 === 0 ? [0, -3, 0] : [0, 3, 0] }
                    }
                    transition={{
                      duration: 4.5 + idx * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="rounded-lg border border-taupe/30 bg-cream/90 px-3 py-2 font-mono text-[11px] text-mocha"
                  >
                    {tag}
                  </motion.div>
                ))}
              </div>

              {/* Status Footer Inside Card */}
              <div className="mt-6 border-t border-taupe/30 pt-4">
                <div className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-mocha" />
                  <p className="text-xs leading-relaxed text-muted">
                    {PROFILE.status}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
