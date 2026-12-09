import { useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-taupe/30 bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Monogram & Tagline */}
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-taupe/45 bg-mocha font-serif text-lg font-semibold tracking-wider text-cream">
              {PROFILE.monogram}
            </span>
            <div>
              <p className="font-serif text-lg font-semibold text-cream">{PROFILE.fullName}</p>
              <p className="text-xs sm:text-sm text-beige/85">{PROFILE.footerTagline}</p>
            </div>
          </div>

          {/* Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tanna Krishna on GitHub"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-taupe/35 bg-mocha/50 px-3.5 text-xs font-medium text-cream transition-colors hover:bg-mocha"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tanna Krishna on LinkedIn"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-taupe/35 bg-mocha/50 px-3.5 text-xs font-medium text-cream transition-colors hover:bg-mocha"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.personalEmail}`}
              aria-label="Email Tanna Krishna"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-taupe/35 bg-mocha/50 px-3.5 text-xs font-medium text-cream transition-colors hover:bg-mocha"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cream px-3.5 text-xs font-medium text-espresso transition-colors hover:bg-beige"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-taupe/25 pt-5 text-xs text-taupe sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">“{PROFILE.motto}.”</p>
        </div>
      </div>
    </footer>
  );
}
