import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, GraduationCap, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
            05 · Get In Touch
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-5xl">
            Have an idea? Let&apos;s build something together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            I&apos;m always open to exploring opportunities, collaborating on projects, participating
            in hackathons, and connecting with people who enjoy building meaningful technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-taupe/35 bg-espresso p-6 sm:p-7 text-cream shadow-card">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-taupe">
                Direct Channels
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-cream">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1 text-xs text-beige/85">{PROFILE.professionalTitle}</p>

              <div className="mt-6 space-y-3.5 border-t border-taupe/30 pt-5 text-sm">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-mocha/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mocha text-cream">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                      Phone
                    </span>
                    <span className="font-medium text-cream">{PROFILE.phone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFILE.personalEmail}`}
                  className="flex items-center gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-mocha/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mocha text-cream">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                      Personal Email
                    </span>
                    <span className="block truncate font-medium text-cream">
                      {PROFILE.personalEmail}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFILE.universityEmail}`}
                  className="flex items-center gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-mocha/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mocha text-cream">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                      University Email (CHARUSAT)
                    </span>
                    <span className="block truncate font-medium text-cream">
                      {PROFILE.universityEmail}
                    </span>
                  </div>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-taupe/30 pt-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-taupe/40 bg-mocha/60 px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-mocha"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-taupe/40 bg-mocha/60 px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-mocha"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
