import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<'idle' | 'checking' | 'missing'>('idle');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const handleResumeDownload = async () => {
    setResumeStatus('checking');
    try {
      const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      if (!response.ok || contentType.includes('text/html')) {
        setResumeStatus('missing');
        return;
      }

      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = 'Tanna_Krishna_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setResumeStatus('idle');
    } catch {
      setResumeStatus('missing');
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-taupe/30 shadow-sm'
            : 'bg-cream/85 backdrop-blur-sm border-b border-taupe/15'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* TK Monogram Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-none"
            aria-label="Tanna Krishna — Back to Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-taupe/40 bg-espresso font-serif text-lg font-semibold tracking-wider text-cream transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:bg-mocha">
              {PROFILE.monogram}
            </span>
            <div className="hidden sm:block leading-tight">
              <span className="block font-serif text-base font-semibold text-espresso">
                {PROFILE.fullName}
              </span>
              <span className="block font-mono text-[11px] uppercase tracking-widest text-muted">
                CSE · CHARUSAT
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-espresso' : 'text-muted hover:text-mocha'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-mocha"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Top-Right Resume PDF Download Button + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleResumeDownload}
              disabled={resumeStatus === 'checking'}
              className="group inline-flex items-center gap-2 rounded-lg bg-mocha px-3.5 py-2 text-xs sm:text-sm font-medium text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espresso hover:shadow-md active:translate-y-0 disabled:opacity-70"
              aria-label="Download Resume PDF"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>{resumeStatus === 'checking' ? 'Checking...' : 'Resume PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-taupe/35 bg-beige/60 text-espresso transition-colors hover:bg-beige lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-taupe/25 bg-cream lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-beige text-espresso'
                          : 'text-muted hover:bg-beige/50 hover:text-espresso'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-mocha" />}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Honest Missing Resume PDF Notice */}
      <AnimatePresence>
        {resumeStatus === 'missing' && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed right-4 top-20 z-50 max-w-sm rounded-xl border border-taupe/50 bg-espresso p-4 text-cream shadow-editorial"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-beige" />
              <div className="space-y-1.5 text-xs leading-relaxed">
                <p className="font-semibold text-cream">Resume PDF Not Supplied Yet</p>
                <p className="text-beige/90">
                  Place the actual PDF file at{' '}
                  <code className="rounded bg-mocha px-1.5 py-0.5 font-mono text-[11px] text-cream">
                    public/resume.pdf
                  </code>{' '}
                  so this button downloads it directly.
                </p>
                <button
                  type="button"
                  onClick={() => setResumeStatus('idle')}
                  className="mt-1 inline-flex items-center text-[11px] font-mono uppercase tracking-wider text-taupe underline hover:text-cream"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
