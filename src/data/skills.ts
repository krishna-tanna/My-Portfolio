export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'web'
  | 'database'
  | 'tools'
  | 'design'
  | 'core';

export interface SkillCategory {
  id: SkillCategoryId;
  code: string;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  categoryId: Exclude<SkillCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  iconKey: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: 'all', code: 'ALL', label: 'All Disciplines' },
  { id: 'languages', code: 'A', label: 'Programming Languages' },
  { id: 'web', code: 'B', label: 'Web Development' },
  { id: 'database', code: 'C', label: 'Database & Backend' },
  { id: 'tools', code: 'D', label: 'Tools & Platforms' },
  { id: 'design', code: 'E', label: 'UI/UX & Design' },
  { id: 'core', code: 'F', label: 'Core Skills' },
];

export const SKILLS: SkillItem[] = [
  // A. Programming Languages
  {
    id: 'cpp',
    name: 'C++',
    categoryId: 'languages',
    categoryLabel: 'Programming Languages',
    description: 'Memory-aware problem solving, STL containers, and algorithmic implementations.',
    iconKey: 'cplusplus',
  },
  {
    id: 'java',
    name: 'Java',
    categoryId: 'languages',
    categoryLabel: 'Programming Languages',
    description: 'Object-oriented systems, structured banking models, and Spring Boot services.',
    iconKey: 'java',
  },
  {
    id: 'python',
    name: 'Python',
    categoryId: 'languages',
    categoryLabel: 'Programming Languages',
    description: 'AI text processing, SNMP network polling, matplotlib charts, and automation scripts.',
    iconKey: 'python',
  },
  {
    id: 'c',
    name: 'C',
    categoryId: 'languages',
    categoryLabel: 'Programming Languages',
    description: 'Low-level fundamentals, pointers, memory scheduling concepts, and structured logic.',
    iconKey: 'c',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    categoryId: 'languages',
    categoryLabel: 'Programming Languages',
    description: 'Interactive client interfaces, asynchronous Fetch API flows, and modern ES syntax.',
    iconKey: 'javascript',
  },

  // B. Web Development
  {
    id: 'html',
    name: 'HTML',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Semantic document architecture, accessible landmarks, and structured web markup.',
    iconKey: 'html5',
  },
  {
    id: 'css3',
    name: 'CSS3',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Responsive grid/flex layouts, 3D transforms, custom properties, and refined motion.',
    iconKey: 'css3',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Consistent design-token systems and rapid responsive component styling.',
    iconKey: 'tailwindcss',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Server-side JavaScript runtime, tooling workflows, and REST service exploration.',
    iconKey: 'nodedotjs',
  },
  {
    id: 'react',
    name: 'React',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Modular component architecture, stateful UI interactions, and single-page apps.',
    iconKey: 'react',
  },
  {
    id: 'php',
    name: 'PHP',
    categoryId: 'web',
    categoryLabel: 'Web Development',
    description: 'Server-rendered portals, JSON API endpoints, RBAC checks, and audit logging.',
    iconKey: 'php',
  },

  // C. Database and Backend
  {
    id: 'supabase',
    name: 'Supabase',
    categoryId: 'database',
    categoryLabel: 'Database & Backend',
    description: 'Managed Postgres workflows, auth concepts, and modern serverless backend integration.',
    iconKey: 'supabase',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    categoryId: 'database',
    categoryLabel: 'Database & Backend',
    description: 'Relational data modeling, schema integrity, and structured SQL querying.',
    iconKey: 'postgresql',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    categoryId: 'database',
    categoryLabel: 'Database & Backend',
    description: 'Transactional tables, portal authentication storage, and relational database ops.',
    iconKey: 'mysql',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    categoryId: 'database',
    categoryLabel: 'Database & Backend',
    description: 'Document-oriented collections and flexible schema prototyping for web apps.',
    iconKey: 'mongodb',
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    categoryId: 'database',
    categoryLabel: 'Database & Backend',
    description: 'Java 21 backend architecture, CRUD endpoints, and H2 database persistence.',
    iconKey: 'springboot',
  },

  // D. Tools and Platforms
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Primary code editor configured for TypeScript, Python, web debugging, and Git.',
    iconKey: 'vscode',
  },
  {
    id: 'github',
    name: 'GitHub',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Version control, branch workflows, code collaboration, and open project hosting.',
    iconKey: 'github',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Professional networking, sharing milestones, and connecting with tech peers.',
    iconKey: 'linkedin',
  },
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Agentic development workflows for rapid prototyping, architecture, and iteration.',
    iconKey: 'antigravity',
  },
  {
    id: 'ai-dev',
    name: 'AI-Assisted Development',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Thoughtful use of AI tooling for exploration, debugging, and accelerated learning.',
    iconKey: 'ai-dev',
  },
  {
    id: 'pair-programming',
    name: 'Pair Programming',
    categoryId: 'tools',
    categoryLabel: 'Tools & Platforms',
    description: 'Collaborative problem decomposition, live code review, and shared technical ownership.',
    iconKey: 'pair-programming',
  },

  // E. UI/UX and Design
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    categoryId: 'design',
    categoryLabel: 'UI/UX & Design',
    description: 'Visual hierarchy, editorial spacing, user flows, and clear interactive feedback.',
    iconKey: 'ui-ux',
  },
  {
    id: 'canva',
    name: 'Canva',
    categoryId: 'design',
    categoryLabel: 'UI/UX & Design',
    description: 'Hackathon pitch decks, visual storytelling, and clean presentation layouts.',
    iconKey: 'canva',
  },
  {
    id: 'figma',
    name: 'Figma',
    categoryId: 'design',
    categoryLabel: 'UI/UX & Design',
    description: 'Wireframing, component spacing systems, and interface prototyping before build.',
    iconKey: 'figma',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    categoryId: 'design',
    categoryLabel: 'UI/UX & Design',
    description: 'Fluid mobile-first layouts that adapt gracefully across phones, tablets, and desktops.',
    iconKey: 'responsive',
  },
  {
    id: 'ai-design-tools',
    name: 'AI Development Tools',
    categoryId: 'design',
    categoryLabel: 'UI/UX & Design',
    description: 'Integrating modern AI utilities to iterate on interfaces, copy, and product concepts.',
    iconKey: 'ai-tools',
  },

  // F. Core Skills
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    categoryId: 'core',
    categoryLabel: 'Core Skills',
    description: 'Breaking ambiguous requirements down into structured, testable engineering steps.',
    iconKey: 'problem-solving',
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    categoryId: 'core',
    categoryLabel: 'Core Skills',
    description: 'Foundational trees, graphs, sorting, complexity analysis, and algorithmic thinking.',
    iconKey: 'dsa',
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    categoryId: 'core',
    categoryLabel: 'Core Skills',
    description: 'Encapsulation, inheritance, polymorphism, abstraction, and clean interface contracts.',
    iconKey: 'oop',
  },
  {
    id: 'team-collaboration',
    name: 'Team Collaboration',
    categoryId: 'core',
    categoryLabel: 'Core Skills',
    description: 'Hackathon coordination, clear technical communication, and cross-module integration.',
    iconKey: 'team',
  },
  {
    id: 'project-management',
    name: 'Project Management',
    categoryId: 'core',
    categoryLabel: 'Core Skills',
    description: 'Scoping milestones, prioritizing core deliverables, and shipping within deadlines.',
    iconKey: 'pm',
  },
];
