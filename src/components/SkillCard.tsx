import { SkillItem } from '../data/skills';
import { SkillIcon } from './SkillIcon';

interface SkillCardProps {
  skill: SkillItem;
  offset: number;
  isActive: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

export function SkillCard({
  skill,
  offset,
  isActive,
  isMobile,
  reducedMotion,
  onSelect,
}: SkillCardProps) {
  const absOffset = Math.abs(offset);
  const translateX = offset * (isMobile ? 115 : 190);
  const translateZ = isActive ? 88 : -absOffset * 115;
  const rotateY = isActive ? 0 : Math.max(-44, Math.min(44, -offset * 24));
  const scale = isActive ? 1.05 : Math.max(0.72, 1 - absOffset * 0.13);
  const opacity = isActive ? 1 : Math.max(0.26, 1 - absOffset * 0.28);
  const zIndex = 40 - absOffset * 8;

  const transformValue = reducedMotion
    ? `translate(-50%, -50%) translateX(${translateX}px) scale(${scale})`
    : `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      aria-label={`${skill.name} — ${skill.categoryLabel}`}
      style={{
        transform: transformValue,
        opacity,
        zIndex,
      }}
      className={`coverflow-card group absolute left-1/2 top-1/2 flex h-[285px] w-[238px] sm:h-[310px] sm:w-[272px] flex-col justify-between rounded-2xl border p-5 sm:p-6 text-left transition-[transform,opacity,box-shadow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none ${
        isActive
          ? 'border-mocha bg-espresso text-cream shadow-coverflow hover:scale-[1.02]'
          : 'border-taupe/45 bg-cream/95 text-espresso shadow-card hover:border-mocha/60 hover:bg-beige/90'
      }`}
    >
      {/* Top Category Tag & Index */}
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-block rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
            isActive
              ? 'border border-taupe/40 bg-mocha text-cream'
              : 'border border-taupe/35 bg-beige text-mocha'
          }`}
        >
          {skill.categoryLabel}
        </span>
        <span
          className={`h-2 w-2 rounded-full transition-transform duration-300 ${
            isActive ? 'scale-110 bg-beige' : 'bg-taupe/60 group-hover:bg-mocha'
          }`}
        />
      </div>

      {/* Central Brand / Skill Vector Mark */}
      <div className="my-auto flex flex-col items-start gap-4 py-3">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
            isActive
              ? 'border-taupe/40 bg-mocha/80 text-cream'
              : 'border-taupe/35 bg-beige/80 text-mocha'
          }`}
        >
          <SkillIcon iconKey={skill.iconKey} className="h-8 w-8" />
        </div>

        <div>
          <h3
            className={`font-serif text-xl sm:text-2xl font-semibold leading-snug ${
              isActive ? 'text-cream' : 'text-espresso'
            }`}
          >
            {skill.name}
          </h3>
          <p
            className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 ${
              isActive ? 'text-beige/90' : 'text-muted'
            }`}
          >
            {skill.description}
          </p>
        </div>
      </div>

      {/* Subtle Bottom Rule */}
      <div
        className={`flex items-center justify-between border-t pt-3 font-mono text-[10px] uppercase tracking-widest ${
          isActive ? 'border-taupe/30 text-taupe' : 'border-taupe/25 text-muted'
        }`}
      >
        <span>{isActive ? 'Active Focus' : 'Click to Focus'}</span>
        <span>→</span>
      </div>
    </button>
  );
}
