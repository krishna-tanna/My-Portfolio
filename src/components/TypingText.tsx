import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypingTextProps {
  phrases: readonly string[];
  className?: string;
}

export function TypingText({ phrases, className = '' }: TypingTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length === 0) {
      setDisplayed(phrases[0] ?? '');
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeoutId: number;

    if (!isDeleting && displayed === currentPhrase) {
      // Pause comfortably after completing a phrase
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayed === '') {
      // Move cleanly to the next phrase
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 280);
    } else {
      const stepDelay = isDeleting ? 42 : 76;
      timeoutId = window.setTimeout(() => {
        setDisplayed((prev) =>
          isDeleting
            ? currentPhrase.slice(0, Math.max(0, prev.length - 1))
            : currentPhrase.slice(0, prev.length + 1),
        );
      }, stepDelay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, phraseIndex, phrases, shouldReduceMotion]);

  return (
    <span className={`inline-flex items-center flex-wrap gap-1 ${className}`}>
      <span className="font-mono text-mocha font-medium tracking-tight min-h-[1.5em]">
        {displayed}
      </span>
      <span
        aria-hidden="true"
        className={`inline-block w-[2px] h-[1.15em] bg-mocha align-middle ${
          shouldReduceMotion ? 'opacity-70' : 'animate-pulse'
        }`}
      />
    </span>
  );
}
