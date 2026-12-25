// The chat server, DeployX and Rakshak follow the resume's wording. The others
// come from their repositories' READMEs. The chat server's 350,000-message load
// test is described on its live demo.

import type { NodeKind } from '../three/layout'

export interface DiagramNode {
  id: string
  label: string
  sublabel: string
  detail: string
  /** Position (node centre) in the landscape SVG layout, viewBox 640 wide. */
  wide: [number, number]
  /** Position in the portrait SVG layout used on narrow screens, viewBox 320 wide. */
  narrow: [number, number]
  /** Shape and position in the 3D architecture view. */
  kind3d: NodeKind
  pos3d: [number, number, number]
  tone?: 'accent' | 'warn'
}

export interface DiagramEdge {
  from: string
  to: string
  label?: string
  /** Dashed edges are asynchronous or failure paths. */
  kind?: 'flow' | 'async' | 'failure'
}

export interface Diagram {
  title: string
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  /** Cross-cutting concerns drawn as a band beneath the graph. */
  band?: string
}

export interface StoryStep {
  label: string
  text: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  /** featured: the main project; major: full section; supporting / more: smaller cards. */
  tier: 'featured' | 'major' | 'supporting' | 'more'
  status?: 'In Progress'
  /** Public source. Left out when the repository is private. */
  repo?: string
  /** Shown instead of the source link when there is no public repository. */
  privateNote?: string
  /** One number worth remembering, with what it means. */
  metric?: { value: string; label: string }
  /** Deployed demo, when there is one. */
  live?: string
  tech: string[]
  summary: string
  /** The resume bullets, shown under "Project details". */
  bullets: string[]
  /** What users can do. */
  capabilities?: string[]
  /** How it is built. */
  engineering?: string[]
  diagram?: Diagram
  /** Problem → approach → result, for the smaller project. */
  story?: StoryStep[]
}

export const projects: Project[] = [
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Server',
    tagline: 'C++20 messaging backend, distributed across replicas',
    tier: 'featured',
    repo: 'https://github.com/devtejasx/realtime-chat-server',
    live: 'https://realtime-chat-cpp.vercel.app',
    tech: [
      'C++20',
      'CMake',
      'Crow',
      'WebSockets',
      'PostgreSQL',
      'Redis',
      'Docker',
      'GitHub Actions',
    ],
    summary:
      'A C++20 messaging backend in which REST controllers and WebSocket handlers share one service layer, giving every message one code path, with real-time delivery distributed across replicas through Redis Pub/Sub.',
    bullets: [
      'Architected a C++20 messaging backend in which REST controllers and WebSocket handlers share one service layer, giving every message one code path; supports direct/group chat, presence, typing indicators, read receipts, reactions, and PostgreSQL full-text search.',
      'Distributed real-time delivery across replicas with Redis Pub/Sub fan-out, tagging events with an origin node ID to suppress loops; persisted messages to PostgreSQL before broadcasting.',
      'Secured the API with bcrypt hashing, rotating JWT access/refresh tokens, database-authoritative RBAC, and rate limiting.',
      'Hardened reliability with circuit breakers and exponential-backoff retries; added Prometheus metrics and W3C distributed tracing; validated with 436 GoogleTest tests in GitHub Actions CI.',
      'Load-tested on one laptop: 350,000 messages from 200 connected users with none lost, duplicated or out of order; half were delivered within 110 ms and 99% within 402 ms.',
    ],
    capabilities: [
      'Direct chat',
      'Group chat',
      'Presence',
      'Typing indicators',
      'Read receipts',
      'Reactions',
      'PostgreSQL full-text search',
    ],
    engineering: [
      'Redis Pub/Sub fan-out across replicas',
      'Origin node ID to suppress loops',
      'Persist to PostgreSQL before broadcasting',
      'bcrypt password hashing',
      'Rotating JWT access/refresh tokens',
      'Database-authoritative RBAC',
      'Rate limiting',
      'Circuit breakers',
      'Exponential-backoff retries',
      'Prometheus metrics',
      'W3C distributed tracing',
      '436 GoogleTest tests in CI',
    ],
    diagram: {
      title: 'Real-Time Chat Server architecture',
      band: 'bcrypt · JWT · RBAC · rate limiting · circuit breakers · backoff · Prometheus · W3C tracing',
      nodes: [
        {
          id: 'clients',
          label: 'Clients',
          sublabel: 'direct · group',
          detail:
            'Clients use direct and group chat, presence, typing indicators, read receipts and reactions.',
          wide: [72, 70],
          narrow: [160, 36],
          kind3d: 'client',
          pos3d: [-3.3, 0.7, 0],
        },
        {
          id: 'gateway',
          label: 'REST / WebSocket',
          sublabel: 'Crow · C++20',
          detail:
            'Crow REST controllers and WebSocket handlers: the two ways clients reach the backend.',
          wide: [226, 70],
          narrow: [160, 122],
          kind3d: 'api',
          pos3d: [-1.6, -0.1, 0.4],
        },
        {
          id: 'service',
          label: 'C++ service layer',
          sublabel: 'one code path',
          detail:
            'REST controllers and WebSocket handlers share this one service layer, so every message takes the same code path.',
          wide: [396, 70],
          narrow: [160, 208],
          kind3d: 'service',
          pos3d: [0.1, 0.6, 0],
          tone: 'accent',
        },
        {
          id: 'postgres',
          label: 'PostgreSQL',
          sublabel: 'persist · search',
          detail:
            'Messages are persisted to PostgreSQL before they are broadcast, and PostgreSQL full-text search powers message search. Passwords are stored as bcrypt hashes.',
          wide: [570, 70],
          narrow: [82, 300],
          kind3d: 'postgres',
          pos3d: [2.0, 1.6, -0.4],
        },
        {
          id: 'redis',
          label: 'Redis Pub/Sub',
          sublabel: 'fan-out',
          detail:
            'Redis Pub/Sub fans each event out across replicas, tagged with an origin node ID so that events do not loop back.',
          wide: [396, 196],
          narrow: [238, 300],
          kind3d: 'redis',
          pos3d: [1.5, -1.1, 0.3],
        },
        {
          id: 'replicas',
          label: 'Other replicas',
          sublabel: 'real-time delivery',
          detail:
            'Other backend replicas receive the fanned-out events, which is how real-time delivery is distributed across replicas.',
          wide: [570, 196],
          narrow: [238, 392],
          kind3d: 'replica',
          pos3d: [3.4, -0.4, -0.3],
        },
      ],
      edges: [
        { from: 'clients', to: 'gateway' },
        { from: 'gateway', to: 'service' },
        { from: 'service', to: 'postgres', label: '1 · persist' },
        { from: 'service', to: 'redis', label: '2 · publish' },
        { from: 'redis', to: 'replicas', label: 'fan-out', kind: 'async' },
      ],
    },
  },
  {
    id: 'deployx',
    title: 'DeployX',
    tagline: 'Self-Service Deployment Platform',
    tier: 'major',
    status: 'In Progress',
    repo: 'https://github.com/devtejasx/DeployX',
    tech: ['React', 'Node.js/Express', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GitHub Actions'],
    summary:
      'A self-service platform that connects GitHub repositories to automated Docker-based builds and deployments.',
    bullets: [
      'Building a self-service platform that connects GitHub repositories to automated Docker-based builds and deployments.',
      'Designing a Redis-backed job queue for concurrent builds, with retries, failure handling, and deployment state tracking.',
      'Implementing health checks with automatic rollback to the last stable version, plus REST APIs and a dashboard for deployment history, real-time logs, and application status.',
    ],
    engineering: [
      'Redis-backed job queue',
      'Concurrent builds',
      'Retry handling',
      'Failure handling',
      'Deployment state tracking',
      'Health checks',
      'Automatic rollback',
      'REST APIs',
      'Deployment history',
      'Real-time logs',
      'Application status',
    ],
  },
  {
    id: 'ci-failure-predictor',
    title: 'CI Failure Predictor',
    tagline: 'Rerun the job, or is the code really broken?',
    tier: 'supporting',
    metric: {
      value: '0.80 AUC',
      label: 'on 755 later incidents it had never seen. Keyword rules reach 0.61.',
    },
    repo: 'https://github.com/devtejasx/ci-failure-predictor',
    tech: ['Python', 'scikit-learn', 'FastAPI', 'SQLite', 'Docker', 'GitHub Actions'],
    summary:
      'A failed CI job may pass on a rerun, or the code may really be broken. This tool collects real failures from GitHub Actions, learns from what happened next, and answers through an API and a GitHub Action.',
    bullets: [],
    story: [
      {
        label: 'Free labels',
        text: 'GitHub’s history shows what happened after each failure, so thousands of examples need no labelling by hand.',
      },
      {
        label: 'No leaks',
        text: 'Data is split by time with a one-day gap, and jobs broken by the same outage count as one incident. Random splits would put near-identical logs on both sides.',
      },
      {
        label: 'Tough baseline',
        text: 'One baseline never reads the log. It reaches 0.63, which shows the model learned what failures look like and not only which jobs are flaky.',
      },
      {
        label: 'Costly mistakes',
        text: 'Calling a real bug “just rerun it” is the expensive error, so the tool may answer “unsure”, and does for about half of failures.',
      },
    ],
  },
  {
    id: 'hindsight',
    title: 'Hindsight',
    tagline: 'Would an AI reviewer have caught the bugs you already shipped?',
    tier: 'supporting',
    metric: {
      value: '14 vs 11',
      label:
        'of 37 bugs flagged, before and after each bug was fixed. The reviewer was barely reacting to the bug.',
    },
    repo: 'https://github.com/devtejasx/hindsight-review',
    tech: ['Python', 'Git', 'LLM evaluation', 'Ollama', 'Statistics'],
    summary:
      'Replays bugs that real repositories shipped to an AI code reviewer, then replays the same change with the bug already fixed. A reviewer that flags both was not seeing the bug.',
    bullets: [],
    story: [
      {
        label: 'Question',
        text: 'A reviewer that comments a lot will sometimes hit the right line by luck. Location alone can’t tell skill from noise.',
      },
      {
        label: 'Fixed twin',
        text: 'Each buggy commit gets a twin with its later fix grafted in by git merge-tree. The gap between the two is the real signal.',
      },
      {
        label: 'Result',
        text: 'Tested on click, fsspec and two Grafana projects. No reviewer reacted to the bugs measurably more than to the fixed code.',
      },
      {
        label: 'Own mistake',
        text: 'Ignoring whitespace while grafting broke the indentation of some twins. A plain linter used as a baseline exposed it.',
      },
    ],
  },
  {
    id: 'halcyon',
    title: 'Halcyon Call Agent',
    tagline: 'A voice agent whose hard rules live in code, not in the prompt',
    tier: 'supporting',
    metric: {
      value: '94',
      label: 'tests for the rules it must never break, run without any AI model',
    },
    repo: 'https://github.com/devtejasx/halcyon-fde-case',
    live: 'https://halcyon-call-demo.vercel.app',
    tech: ['Python', 'LLM agents', 'Ollama', 'PostgreSQL', 'pytest'],
    summary:
      'A loan-reminder agent you can talk to in English, Hindi or Hinglish. It began as a hiring case study, and the online demo shows what gets saved at the lender after each call.',
    bullets: [],
    story: [
      {
        label: 'Rules in code',
        text: 'Payments, dates and calling hours are checked by code. After 7 pm the model is never even called.',
      },
      {
        label: 'One word',
        text: '“Kal” can mean tomorrow or yesterday. If the model saves a promise for the wrong day, the code rejects it.',
      },
      {
        label: 'Privacy',
        text: 'If a family member answers the phone, the agent says nothing about the loan.',
      },
      {
        label: 'Online for free',
        text: 'A free host can’t run a 7B model, so a small text classifier takes its place there. It got 45 of 50 test sentences right.',
      },
    ],
  },
  {
    id: 'rakshak',
    title: 'Rakshak — AI Voice Safety Call',
    tagline: 'Talkdesk AI Hackday, Nov 2026 · team of 3',
    metric: { value: '27', label: 'live tool calls in our first real phone call' },
    tier: 'supporting',
    privateNote: 'Hackathon team repository is private',
    tech: ['Talkdesk AI Agents', 'MCP', 'Studio flows', 'Node.js', 'REST webhooks', 'Render'],
    summary:
      'Holds a risky bank transfer and phones the customer before a “digital arrest” scam takes the money. My part: telephony and voice-agent integration, and the bank app.',
    bullets: [
      'Wired the LLM voice agent into live calls: bought the caller number, built the outbound SafetyCall flow (25 s ring; answered → AI agent, busy/no answer → exit) and published the agent orchestration that calls the backend’s tools over MCP.',
      'Built the FamilyAlert IVR campaign: calls the customer’s trusted contact, plays a TTS prompt, and writes the keypress back to the backend (POST /api/family/confirm) through a Studio Execute Action, which releases or blocks the held transfer.',
      'Ran the first live call on real phones (27 MCP requests). An honest customer’s case ended “blocked”; I traced it through the tool-call timeline to an escalation tool that blocked money on any verdict and filed the fix (shipped the same day).',
      'Rebuilt the customer bank app (+415/−128 lines): payee search, confirm sheet, live hold/release status.',
    ],
    story: [
      {
        label: 'SafetyCall',
        text: 'Bought the caller number and built the outbound flow: a 25 s ring, then the AI agent if answered, or exit on busy/no answer. Published the agent orchestration that calls the backend’s tools over MCP.',
      },
      {
        label: 'FamilyAlert',
        text: 'An IVR campaign calls the customer’s trusted contact, plays a TTS prompt, and writes the keypress back to POST /api/family/confirm through a Studio Execute Action, which releases or blocks the held transfer.',
      },
      {
        label: 'First live call',
        text: 'Ran it on real phones (27 MCP requests). An honest customer’s case ended “blocked”; the tool-call timeline led to an escalation tool that blocked money on any verdict. Filed the fix, shipped the same day.',
      },
      {
        label: 'Bank app',
        text: 'Rebuilt the customer bank app (+415/−128 lines): payee search, confirm sheet, live hold/release status.',
      },
    ],
  },
  {
    id: 'api-testing',
    title: 'REST API Testing Suite',
    tagline: 'Add your API’s address and see whether it works',
    metric: { value: '91', label: 'checks run on every push, with no manual testing' },
    tier: 'supporting',
    repo: 'https://github.com/devtejasx/rest-api-testing-suite',
    live: 'https://rest-api-testing-suite.vercel.app',
    tech: [
      'React',
      'TypeScript',
      'Node.js/Express',
      'PostgreSQL',
      'Docker',
      'GitHub Actions',
      'Postman',
    ],
    summary:
      'A website that checks whether an API works. Users sign up, enter an address or upload a Postman file, and see what passed, what failed and why.',
    bullets: [
      'Built a full-stack dashboard that runs real Postman/Newman tests and saves every result: 36 requests and 91 checks, run on every push in GitHub Actions.',
      'Let any user check their own API by address or Postman file, with saved keys encrypted and each user limited to their own APIs.',
      'Blocked requests to private networks at connection time, including through redirects and DNS, so the public server cannot be used to reach internal systems.',
    ],
    story: [
      {
        label: 'Your own API',
        text: 'Enter an address or upload a Postman file. The result says what failed and why, such as a wrong status code or a missing key.',
      },
      {
        label: 'Real test runs',
        text: 'The dashboard starts real Postman/Newman runs and saves every result: 36 requests and 91 checks.',
      },
      {
        label: 'Safety',
        text: 'Uploaded scripts are never run, saved keys are encrypted, and private network addresses are refused, even through redirects and DNS.',
      },
      {
        label: 'Reproducible',
        text: 'The service and a seeded PostgreSQL database run in Docker, and the suite runs on every push in GitHub Actions.',
      },
    ],
  },
  {
    id: 'bike-parking',
    title: 'PES Bike Parking',
    tagline: 'Parking spots by leaving time, so early leavers don’t get blocked',
    metric: {
      value: '0.75 → 0.12',
      label: 'bikes moved per rider in a simulation of 300 bikes',
    },
    tier: 'supporting',
    repo: 'https://github.com/devtejasx/pes-bike-parking',
    live: 'https://pes-bike-parking.vercel.app',
    tech: ['Python', 'HTML/CSS', 'Vercel'],
    summary:
      'A tool for the parking guard at PES University. It asks when a rider leaves and shows the exact spot to park at, so a bike is rarely placed in front of one that leaves earlier.',
    bullets: [
      'Spoke to the guard and asked 20 riders from 6 departments about their trip: 14 of the 20 had to move a bike to get out.',
      'Wrote a simulation comparing five ways of parking. It showed that my first rule was no better than no order, so I replaced it.',
      'Built the guard’s phone-friendly screen, a printable gate sign for the 8 AM rush, and an online version with made-up bikes, in Python with no extra packages.',
    ],
    story: [
      {
        label: 'Problem',
        text: 'Bikes park in any order, so early leavers get stuck. Of 20 riders I asked, 14 had to move a bike to get out.',
      },
      {
        label: 'First try',
        text: 'My first rule put early leavers nearest the exit. A simulation showed it was no better than no order, so I replaced it.',
      },
      {
        label: 'New rule',
        text: 'Late leavers go to the back of a line and early leavers in front. In the simulation with 300 bikes, riders move 0.12 bikes on average instead of 0.75.',
      },
      {
        label: 'For the guard',
        text: 'A phone-friendly screen that shows the spot, and a printed gate sign for the 8 AM rush, when one guard cannot ask everyone.',
      },
    ],
  },
  {
    id: 'socket-server',
    title: 'Load-Balanced C++ Socket Server',
    tagline: 'Raw POSIX sockets behind an Nginx round-robin load balancer',
    tier: 'more',
    repo: 'https://github.com/devtejasx/cc-lab_6',
    tech: ['C++', 'POSIX sockets', 'Linux', 'Docker', 'Nginx', 'Jenkins'],
    summary:
      'An HTTP/1.1 server written on raw POSIX TCP sockets with no framework, run as two identical containers behind an Nginx load balancer and deployed by a Jenkins pipeline.',
    bullets: [
      'Wrote an HTTP/1.1 server on raw POSIX TCP sockets (socket, bind, listen, accept, recv/send) with no framework; it drains each request before replying, so clients never see a connection reset.',
      'Load-balanced two identical backend containers behind an Nginx upstream round-robin reverse proxy on a shared Docker network; each reply names its container (gethostname()), so request distribution is observable from the client.',
      'Automated deployment with an idempotent 3-stage Jenkins declarative pipeline: build image, run both backends, start and reload Nginx; built a custom Jenkins agent image that drives Docker through the host socket.',
    ],
    story: [
      {
        label: 'Server',
        text: 'A C++ HTTP/1.1 server on raw POSIX sockets (socket, bind, listen, accept, recv/send). It reads the whole request before replying, so clients never see a connection reset.',
      },
      {
        label: 'Load balancing',
        text: 'Two identical backend containers sit behind an Nginx upstream round-robin proxy on a shared Docker network.',
      },
      {
        label: 'Observable',
        text: 'Each reply names the container that served it (gethostname()), so the round-robin is visible from the client.',
      },
      {
        label: 'Deployment',
        text: 'An idempotent 3-stage Jenkins pipeline builds the image, runs both backends, and starts and reloads Nginx, from a custom agent image that drives Docker through the host socket.',
      },
    ],
  },
  {
    id: 'job-hunter',
    title: 'Job Hunter',
    tagline: 'Which software jobs am I eligible for?',
    tier: 'more',
    repo: 'https://github.com/devtejasx/fresher-job-hunter',
    live: 'https://fresher-job-hunter.vercel.app',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Pydantic'],
    summary:
      'Compares your profile with what about 280 companies in India ask for and shows where you can apply. A failed request to a job board is never treated as “no jobs”.',
    bullets: [],
  },
  {
    id: 'signal-stack',
    title: 'Signal Stack',
    tagline: 'Company research that ends in a cited weekly brief',
    tier: 'more',
    repo: 'https://github.com/devtejasx/signal-stack',
    live: 'https://signal-stack-kohl.vercel.app',
    tech: ['Python', 'FastAPI', 'scikit-learn', 'LLM agents'],
    summary:
      'Researches a company, interviews its founder and monitors sources on a schedule. Every statement in the brief must cite a stored source, and statements without one are dropped.',
    bullets: [],
  },
  {
    id: 'codecompass',
    title: 'CodeCompass',
    tagline: 'Guided learning platform for beginners in tech',
    tier: 'more',
    repo: 'https://github.com/devtejasx/CodeCompass',
    live: 'https://code-compass-dusky.vercel.app',
    tech: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma', 'Auth.js', 'Docker'],
    summary:
      'Helps beginners choose a tech career and shows what to learn next. Its coding practice runs every submission in a throwaway, network-less container, so the app never executes learner code itself.',
    bullets: [],
  },
]

export const projectById = (id: string) => {
  const project = projects.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}
