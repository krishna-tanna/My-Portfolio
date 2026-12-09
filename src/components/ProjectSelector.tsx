import { Activity, Globe, GraduationCap, Music, Sparkles } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectSelectorProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

function getProjectIcon(visualType: ProjectItem['visualType']) {
  switch (visualType) {
    case 'seva':
      return Sparkles;
    case 'scholarship':
      return GraduationCap;
    case 'spotify':
      return Music;
    case 'snmp':
      return Activity;
    case 'studenthub':
      return Globe;
  }
}

export function ProjectSelector({ projects, activeIndex, onSelect }: ProjectSelectorProps) {
  return (
    <div className="space-y-2.5" role="listbox" aria-label="Select a project">
      {projects.map((project, index) => {
        const isSelected = index === activeIndex;
        const Icon = getProjectIcon(project.visualType);

        return (
          <button
            key={project.id}
            type="button"
            role="option"
            aria-selected={isSelected}
            onClick={() => onSelect(index)}
            className={`group relative w-full rounded-xl border p-4 text-left transition-all duration-250 ${
              isSelected
                ? 'border-mocha bg-espresso text-cream shadow-card'
                : 'border-taupe/35 bg-cream/90 text-espresso hover:border-mocha/50 hover:bg-beige/70'
            }`}
          >
            {/* Active Left Accent Bar */}
            {isSelected && (
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-taupe"
              />
            )}

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isSelected
                      ? 'border-taupe/40 bg-mocha text-cream'
                      : 'border-taupe/30 bg-beige text-mocha group-hover:bg-mocha group-hover:text-cream'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isSelected ? 'text-taupe' : 'text-muted'
                      }`}
                    >
                      {project.number}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isSelected ? 'text-beige/80' : 'text-muted'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>
                  <h3
                    className={`mt-1 font-serif text-base font-semibold leading-snug ${
                      isSelected ? 'text-cream' : 'text-espresso'
                    }`}
                  >
                    {project.shortTitle}
                  </h3>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`mt-1 text-xs transition-transform duration-200 ${
                  isSelected
                    ? 'translate-x-0.5 text-beige'
                    : 'text-taupe group-hover:translate-x-0.5 group-hover:text-mocha'
                }`}
              >
                →
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
