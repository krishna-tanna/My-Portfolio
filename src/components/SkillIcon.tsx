import {
  siC,
  siCanva,
  siCplusplus,
  siCss3,
  siFigma,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siSupabase,
  siTailwindcss,
} from 'simple-icons';
import {
  Binary,
  Bot,
  Code2,
  Cpu,
  GitBranch,
  Kanban,
  Layers,
  LayoutGrid,
  Lightbulb,
  MonitorSmartphone,
  PenTool,
  Sparkles,
  Users,
} from 'lucide-react';

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

interface SimpleIconShape {
  title: string;
  path: string;
}

const SIMPLE_ICON_MAP: Record<string, SimpleIconShape> = {
  cplusplus: siCplusplus,
  python: siPython,
  c: siC,
  javascript: siJavascript,
  html5: siHtml5,
  css3: siCss3,
  tailwindcss: siTailwindcss,
  nodedotjs: siNodedotjs,
  react: siReact,
  php: siPhp,
  supabase: siSupabase,
  postgresql: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  springboot: siSpringboot,
  github: siGithub,
  canva: siCanva,
  figma: siFigma,
};

export function SkillIcon({ iconKey, className = 'h-7 w-7' }: SkillIconProps) {
  const si = SIMPLE_ICON_MAP[iconKey];
  if (si) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d={si.path} />
      </svg>
    );
  }

  // Dedicated crisp vector marks for icons outside Simple Icons' brand subset or conceptual skills
  switch (iconKey) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M5 12h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4Z" />
          <path d="M16 13h2.2a2.3 2.3 0 0 1 0 4.6H16" />
          <path d="M8 7c0-1.5 1.5-2 1.5-3.5" />
          <path d="M12 7c0-1.5 1.5-2 1.5-3.5" />
          <path d="M4 21h14" />
        </svg>
      );
    case 'vscode':
      return <Code2 aria-hidden="true" className={className} />;
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'antigravity':
      return <Sparkles aria-hidden="true" className={className} />;
    case 'ai-dev':
    case 'ai-tools':
      return <Bot aria-hidden="true" className={className} />;
    case 'pair-programming':
      return <GitBranch aria-hidden="true" className={className} />;
    case 'ui-ux':
      return <PenTool aria-hidden="true" className={className} />;
    case 'responsive':
      return <MonitorSmartphone aria-hidden="true" className={className} />;
    case 'problem-solving':
      return <Lightbulb aria-hidden="true" className={className} />;
    case 'dsa':
      return <Binary aria-hidden="true" className={className} />;
    case 'oop':
      return <Layers aria-hidden="true" className={className} />;
    case 'team':
      return <Users aria-hidden="true" className={className} />;
    case 'pm':
      return <Kanban aria-hidden="true" className={className} />;
    default:
      return <Cpu aria-hidden="true" className={className} />;
  }
}

export function CategoryIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return <LayoutGrid aria-hidden="true" className={className} />;
}
