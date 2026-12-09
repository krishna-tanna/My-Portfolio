export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  badgeText?: string;
  overview: string;
  problemStatement: string;
  contribution: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  outcome: string;
  artifacts?: string[];
  preservedDetails?: string[];
  functionsImplemented?: string[];
  visualType: 'seva' | 'scholarship' | 'spotify' | 'snmp' | 'studenthub';
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seva-ai-bridge',
    number: '01',
    title: 'Seva: AI Notice Bridge',
    shortTitle: 'Seva: AI Notice Bridge',
    category: 'AI / NLP / Hackathon Project',
    badgeText: 'Hackathon Finalist',
    overview:
      'An AI-powered school communication platform (also developed as SETU – A Bridge Between Parents and Teachers) designed to bridge communication gaps between schools, teachers, and parents across 23 languages—combining AI notice simplification, Text-to-Speech (TTS), and Speech-to-Text (STT) for greater accessibility across language preferences and digital literacy levels.',
    problemStatement:
      'Parents often struggle to understand complex school notices due to language barriers, formal administrative terminology, or limited digital literacy—risking missed deadlines or fees.',
    contribution:
      'Owned the AI Notice Simplification pipeline, converting complicated school circulars into simple, parent-friendly messages while strictly safeguarding critical factual details alongside 23-language, TTS, and STT accessibility capabilities.',
    preservedDetails: ['Dates', 'Times', 'Fees', 'Locations', 'Important names and details'],
    functionsImplemented: ['simplify_notice()', 'check_preserved_details()', 'process_notice()'],
    technologies: [
      'Python',
      'NLP',
      'LLM Integration Experiments',
      'Text Processing',
      'Regular Expressions',
      'Rule-Based Simplification',
      'Validation',
      'Multilingual (23 Languages)',
      'Text-to-Speech (TTS)',
      'Speech-to-Text (STT)',
    ],
    features: [
      'Multilingual communication supporting 23 languages to bridge gaps between schools, teachers, and parents',
      'Text-to-Speech (TTS) converting written school notices into spoken audio so parents can listen and understand the information',
      'Speech-to-Text (STT) converting spoken communication into text for more accessible parent-school interaction',
      'AI-powered notice simplification turning complicated school announcements into simple, understandable, parent-friendly language',
      'Deterministic fact-preservation verification and hybrid rule-based + LLM regex guardrails for dates, times, fees, locations, and names',
    ],
    challenges: [
      'Preventing generative rewrites from dropping or altering exact dates, times, or fee amounts',
      'Balancing readability and multilingual accessibility across varying parent digital literacy levels with automated post-simplification checks',
    ],
    outcome:
      'The team successfully passed the first round and reached the final round of the hackathon, making school communication clearer and more accessible for parents.',
    visualType: 'seva',
  },
  {
    id: 'government-scholarship-system',
    number: '02',
    title: 'Government Scholarship System for SC/ST Students',
    shortTitle: 'Government Scholarship System for SC/ST Students',
    category: 'Smart India Hackathon (SIH) Concept · Web & Mobile',
    badgeText: 'SIH Concept',
    overview:
      'A centralized, multilingual website and mobile application designed to help SC/ST students discover, understand, apply for, and track government scholarship opportunities—making scholarship information accessible and simplifying the application process for students and their parents.',
    problemStatement:
      'Students and parents often miss educational financial assistance due to fragmented scholarship listings, complex government instructions, unclear eligibility rules, language barriers, and missed deadlines.',
    contribution:
      'Designed the Smart India Hackathon (SIH) problem-solving concept covering scholarship discovery, eligibility checks, step-by-step application guidance, deadline management, application tracking, parent access, multilingual support, and a personalized student dashboard.',
    technologies: [
      'Website & Mobile Application Concept',
      'Multilingual Accessibility Design',
      'Eligibility & Deadline Workflow Design',
      'Student & Parent Dashboard UX',
    ],
    features: [
      'Scholarship Discovery & Student Dashboard: Proposed centralized catalog with category filtering, search, saved/bookmarked scholarships, application progress, and notifications',
      'Eligibility Checker & Application Assistance: Proposed breakdown of educational, category, and income requirements alongside step-by-step instructions, required documents, and common form mistake guidance',
      'Deadline Management & Application Tracking: Proposed opening/closing dates, upcoming deadline reminders, and application status tracking for pending actions and updates',
      'Parent Access & Multilingual Support: Proposed multi-language presentation simplifying government instructions so both students and parents can understand eligibility and deadlines',
    ],
    challenges: [
      'Translating dense, scheme-specific government eligibility rules and instructions into clear, multilingual guidance',
      'Designing an accessible web and mobile workflow usable by first-time student applicants and their parents',
    ],
    outcome:
      'Smart India Hackathon (SIH) social-impact concept focused on improving awareness of government scholarship schemes, reducing confusion during applications, and helping deserving SC/ST students access educational financial assistance.',
    visualType: 'scholarship',
  },
  {
    id: 'spotify-clone',
    number: '03',
    title: 'Spotify Clone',
    shortTitle: 'Spotify Clone',
    category: 'Java / Machine Learning · Music Recommendation',
    badgeText: 'Java & ML Project',
    overview:
      'A Java and Machine Learning-based music recommendation application inspired by Spotify. It focuses on mood-based song recommendations and personalized music discovery, creating a listening experience that connects music suggestions with the user’s mood and preferences.',
    problemStatement:
      'Standard playlists often remain static regardless of how a listener feels, making personalized music discovery harder without mood-aware suggestions.',
    contribution:
      'Developed the Java application and incorporated machine learning recommendation logic to connect the user’s mood and listening activity with relevant song suggestions and playback.',
    technologies: ['Java', 'Machine Learning'],
    features: [
      'Mood-Based Music Recommendations: Recommends songs according to the user’s current mood',
      'Personalized Listening Experience: Connects user mood and listening preferences with relevant song suggestions',
      'Music Playback: Provides a basic music-listening experience inspired by common music streaming platforms',
      'Java & Machine Learning Integration: Uses machine learning recommendation logic in Java to improve personalized music discovery',
    ],
    challenges: [
      'Connecting mood inputs and listening preferences cleanly to relevant song suggestions',
      'Structuring playback and recommendation logic reliably in a basic Java application',
    ],
    outcome:
      'Demonstrated foundational Java development paired with machine learning recommendation logic for personalized, mood-based music discovery.',
    visualType: 'spotify',
  },
  {
    id: 'snmp-network-monitoring',
    number: '04',
    title: 'SNMP Network Monitoring',
    shortTitle: 'SNMP Network Monitor',
    category: 'Networking / Python / Monitoring',
    badgeText: 'Systems Practical',
    overview:
      'A practical network monitoring assessment combining a configured local SNMP agent inside a virtualized Ubuntu Linux environment with a Python-based polling and visualization system.',
    problemStatement:
      'Measuring interface-level network traffic accurately requires direct SNMP counter polling, controlled traffic comparison, and clear rate visualization rather than guesswork.',
    contribution:
      'Configured the local SNMP agent on Ubuntu Linux, built Python polling scripts to capture interface counters, compared before-and-after traffic baselines, and generated traffic & rate plots.',
    artifacts: ['snmp_monitor.py', 'collect_traffic.py', 'plot_traffic.png', 'plot_rates.png'],
    technologies: ['Python', 'SNMP', 'Net-SNMP', 'Ubuntu Linux', 'VirtualBox', 'Matplotlib'],
    features: [
      'Local Net-SNMP agent configuration and MIB counter querying',
      'Scheduled SNMP polling and interface byte/packet counter collection',
      'Before-and-after network traffic comparison across test intervals',
      'Automated Matplotlib plots for cumulative traffic and throughput rates',
    ],
    challenges: [
      'Configuring Net-SNMP community permissions and polling targets reliably across VirtualBox',
      'Computing accurate delta rates from cumulative SNMP interface counters',
    ],
    outcome:
      'Demonstrated hands-on networking, Linux administration, SNMP instrumentation, and empirical traffic visualization.',
    visualType: 'snmp',
  },
  {
    id: 'student-hub-portal',
    number: '05',
    title: 'Student Hub Portal',
    shortTitle: 'Student Hub Portal',
    category: 'Full-Stack Web Development',
    badgeText: 'Integrated Web App',
    overview:
      'An integrated student portal developed to centralize institutional information and student-related services. It combines dynamic website functionality, database management, authentication, role-based access control, and interactive features into one platform.',
    problemStatement:
      'Academic portals need structured public information alongside authenticated student and administrative workflows, clear role boundaries, and traceable activity records.',
    contribution:
      'Built and integrated the multi-page PHP and MySQL portal connecting the HTML, CSS, and JavaScript frontend with structured database operations, JSON API endpoints, CRUD workflows, dynamic role-based navigation, and audit logging.',
    technologies: [
      'PHP',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'XAMPP',
      'JSON API',
      'Role-Based Access Control',
      'Audit Logs',
    ],
    features: [
      'Integrated Website & Student Dashboard: Includes Home, About Us, Achievements, Admissions, Contact Us, Dashboard, Events, FAQ, and Login with centralized navigation',
      'Authentication & Role-Based Access Control: Session-based login functionality, role-based permissions, and dynamic menu generation based on user roles',
      'Database Management: Structured MySQL database schema supporting CRUD operations and organized data retrieval',
      'Dynamic Functionality & Security: JavaScript-based interactive functionality, JSON API integration, and audit log functionality',
    ],
    challenges: [
      'Coordinating frontend JavaScript interactions cleanly with server-side PHP sessions and MySQL queries',
      'Designing consistent role-based permissions, dynamic navigation, and audit trails across portal modules',
    ],
    outcome:
      'Delivered an integrated full-stack student portal unifying institutional information, MySQL database operations, authentication, and role-based access control.',
    visualType: 'studenthub',
  },
];
