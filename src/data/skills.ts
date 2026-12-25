// The resume's "Technical Skills" (Downloads/Tejas_Nagmote_SDE_Resume.pdf,
// 2026-11-22), plus AI, frontend and other skills
// used in the public repositories. Each skill can list where it is demonstrated on this site
// ("evidence"); the test suite checks that every evidence entry names a real
// project, open-source repository or the internship.

export interface SkillCategory {
  id: string
  title: string
  /** Short mono-font tag shown on the card. */
  tag: string
  skills: string[]
}

/** In grid order: the first two cards are wide, the last spans the row. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'systems',
    title: 'Systems & OS',
    tag: 'sys',
    skills: [
      'Linux',
      'Multithreading',
      'Synchronization',
      'Thread Safety',
      'Memory management (RAII)',
      'Data races',
      'Use-after-free',
      'Undefined behavior',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    tag: 'api',
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Firebase',
      'REST APIs',
      'API Design',
      'JWT Authentication',
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    tag: 'ai',
    skills: [
      'LLM agents',
      'Local models (Ollama)',
      'Model evaluation',
      'scikit-learn',
      'Text classification',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    tag: 'ui',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Three.js', 'Vite'],
  },
  {
    id: 'languages',
    title: 'Languages',
    tag: 'lang',
    skills: ['C++17/20', 'Python', 'SQL', 'TypeScript', 'JavaScript (ES6+)', 'Go'],
  },
  {
    id: 'networking',
    title: 'Networking',
    tag: 'net',
    skills: [
      'TCP/IP',
      'POSIX sockets',
      'HTTP',
      'WebSockets',
      'Client–server design',
      'Nginx load balancing',
      'Redis Pub/Sub',
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded',
    tag: 'mcu',
    skills: ['MicroPython (C) on ESP32', 'Board definitions', 'Flash & bootloader layout'],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    tag: 'cs',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'Operating Systems',
      'Computer Networks',
      'DBMS',
      'System Design',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    tag: 'ops',
    skills: [
      'GCC',
      'Clang',
      'clang-tidy',
      'CMake',
      'GoogleTest',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Jenkins',
      'Docker',
      'Kubernetes',
      'k6 load testing',
      'AWS EC2',
      'AWS RDS',
      'Prometheus',
      'Observability',
      'Distributed Tracing',
      'Postman',
    ],
  },
]

const CHAT = 'Real-Time Chat Server'
const DEPLOYX = 'DeployX'
const API_SUITE = 'REST API Testing Suite'
const CODECOMPASS = 'CodeCompass'
const SOCKET = 'Load-Balanced C++ Socket Server'
const RAKSHAK = 'Rakshak — AI Voice Safety Call'
const BIKES = 'PES Bike Parking'
const CI_PREDICTOR = 'CI Failure Predictor'
const HINDSIGHT = 'Hindsight'
const HALCYON = 'Halcyon Call Agent'
const JOB_HUNTER = 'Job Hunter'
const SIGNAL_STACK = 'Signal Stack'
const THIS_SITE = 'This website'
export const INTERNSHIP = '7XLabs internship'

/**
 * Where each skill shows up in the work on this page, from the project,
 * open-source and experience descriptions. Skills with no entry are on the
 * resume but not tied to a specific piece of work shown here.
 */
export const skillEvidence: Record<string, string[]> = {
  // Systems & OS
  Linux: [CHAT, SOCKET],
  Multithreading: ['ng-log'],
  Synchronization: ['ng-log', 'google/benchmark'],
  'Thread Safety': ['ng-log', 'google/benchmark'],
  'Memory management (RAII)': [CHAT],
  'Data races': ['ng-log'],
  'Use-after-free': ['google/benchmark'],
  'Undefined behavior': ['google/benchmark', 'ng-log'],
  // Backend & Databases
  'Node.js': [DEPLOYX, API_SUITE, INTERNSHIP],
  'Express.js': [DEPLOYX, API_SUITE],
  FastAPI: [CI_PREDICTOR, JOB_HUNTER, SIGNAL_STACK],
  Firebase: [INTERNSHIP],
  'REST APIs': [CHAT, DEPLOYX, API_SUITE, RAKSHAK],
  'API Design': [CHAT],
  'JWT Authentication': [CHAT, API_SUITE],
  PostgreSQL: [CHAT, DEPLOYX, API_SUITE, HALCYON, JOB_HUNTER],
  Redis: [CHAT, DEPLOYX],
  // AI & Machine Learning
  'LLM agents': [HALCYON, RAKSHAK, SIGNAL_STACK],
  'Local models (Ollama)': [HALCYON, HINDSIGHT],
  'Model evaluation': [HINDSIGHT, CI_PREDICTOR],
  'scikit-learn': [CI_PREDICTOR, SIGNAL_STACK],
  'Text classification': [CI_PREDICTOR, HALCYON],
  // Frontend
  React: [API_SUITE, DEPLOYX, 'grafana-pathfinder-app', THIS_SITE],
  'Next.js': [CODECOMPASS, INTERNSHIP],
  'Tailwind CSS': [API_SUITE],
  'Three.js': [THIS_SITE],
  Vite: [API_SUITE, THIS_SITE],
  // Languages
  'C++17/20': [CHAT, 'ng-log', 'google/benchmark', 'D2MOO'],
  Python: [CI_PREDICTOR, HINDSIGHT, HALCYON, BIKES, 'Kornia', 'PySTAC'],
  SQL: [CHAT, DEPLOYX],
  TypeScript: [API_SUITE, CODECOMPASS, 'grafana-pathfinder-app', INTERNSHIP],
  'JavaScript (ES6+)': [DEPLOYX],
  Go: ['grafana/tanka', 'grafana-pathfinder-app'],
  // Networking
  HTTP: [CHAT],
  'POSIX sockets': [SOCKET],
  WebSockets: [CHAT],
  'Client–server design': [CHAT],
  'Nginx load balancing': [CHAT, SOCKET],
  'Redis Pub/Sub': [CHAT],
  // Embedded
  'MicroPython (C) on ESP32': ['MicroPython'],
  'Board definitions': ['MicroPython'],
  'Flash & bootloader layout': ['MicroPython'],
  // Tools & DevOps
  'clang-tidy': [CHAT, 'D2MOO'],
  CMake: [CHAT, 'ng-log'],
  GoogleTest: [CHAT],
  Docker: [CHAT, DEPLOYX, API_SUITE, SOCKET, CI_PREDICTOR],
  Kubernetes: [CHAT, 'grafana/tanka'],
  'k6 load testing': [CHAT],
  'GitHub Actions': [CHAT, DEPLOYX, API_SUITE, CI_PREDICTOR],
  Prometheus: [CHAT],
  Observability: [CHAT],
  'Distributed Tracing': [CHAT],
  Jenkins: [SOCKET],
  Postman: [API_SUITE],
  Git: ['60 merged open-source PRs'],
  GitHub: ['60 merged open-source PRs'],
}
