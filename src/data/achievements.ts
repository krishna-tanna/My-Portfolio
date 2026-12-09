export interface AchievementItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  metricBadge: string;
  points: string[];
  category: string;
}

export interface CertificationItem {
  title: string;
  provider: string;
  focus: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sfic-finale',
    number: '01',
    title: 'SFIC State-Level Grand Finale',
    subtitle: 'State-Level Innovation & Technical Showcase',
    metricBadge: 'Grand Finalist',
    category: 'State-Level Selection',
    points: [
      'Selected with my team for the SFIC State-Level Grand Finale.',
      'Presented practical problem-solving approaches and engineering architecture at the state-level stage.',
      'Recognized as a competitive state-level selection and collaborative team accomplishment.',
    ],
  },
  {
    id: 'frolic-web-frontier',
    number: '02',
    title: 'Frolic 2025 – Web Frontier',
    subtitle: 'Darshan University, Rajkot',
    metricBadge: '3rd Rank',
    category: 'Technical Competition',
    points: [
      'Secured 3rd Rank with my team in the Web Frontier event at Frolic 2025.',
      'Collaborated under time constraints to build and present a responsive web solution.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Java Course Series',
    provider: 'Coursera',
    focus: 'Object-oriented Java design, classes, inheritance, and structured application development.',
  },
  {
    title: 'Data Structures and Algorithms (DSA)',
    provider: 'Coursera',
    focus: 'Algorithmic problem solving, core data structures, and efficiency analysis.',
  },
  {
    title: 'Building Web Applications in PHP',
    provider: 'Coursera',
    focus: 'Server-side web workflows, form handling, database integration, and dynamic web apps.',
  },
];
