// Personal details, taken verbatim from the resume (public/resume.pdf).

export interface ExternalLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email'
  label: string
  /** What a screen reader hears, e.g. "GitHub profile (devtejasx)". */
  description: string
  href: string
  handle: string
}

export const profile = {
  name: 'Tejas Nagmote',
  role: 'C++ Systems & Backend Engineer',
  location: 'Bangalore, India',
  email: 'tejasnagmote520@gmail.com',
  spokenLanguages: ['English', 'Hindi', 'Marathi'],
  /** Hero one-liner, in Tejas's own words. */
  headline:
    'I build reliable backend systems, distributed services, and contribute to real-world C++ open-source projects.',
  /** Roles Tejas is looking for, shown in the hero and About. */
  seeking: ['SDE', 'Backend', 'Systems', 'C++', 'Distributed systems'],
  /** Resume summary, split into paragraphs for the About section. */
  summary: [
    'Computer Science undergraduate focused on C++ systems and backend engineering: backend developer intern at 7XLabs, with 60 merged pull requests across 10 external open-source projects.',
    'Experienced in debugging concurrency, memory-safety, and correctness bugs in widely used C++ codebases, and in building distributed backends with REST/WebSocket APIs, PostgreSQL, Redis, Docker, and CI/CD.',
    'Tests every project hard and publishes what it shows, including when the first idea turns out to be wrong.',
  ],
  focusAreas: [
    'Systems engineering',
    'Backend engineering',
    'Open-source contribution',
    'Distributed systems',
    'Concurrency',
    'Memory safety',
  ],
  resumePath: 'resume.pdf',
  resumeFileName: 'Tejas_Nagmote_Resume.pdf',
} as const

export const links: ExternalLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    description: 'GitHub profile',
    href: 'https://github.com/devtejasx',
    handle: 'github.com/devtejasx',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    description: 'LinkedIn profile',
    href: 'https://www.linkedin.com/in/tejas-nagmote-33592823a/',
    handle: 'linkedin.com/in/tejas-nagmote-33592823a',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    description: 'LeetCode profile',
    href: 'https://leetcode.com/u/Tejas_Nagmote/',
    handle: 'leetcode.com/u/Tejas_Nagmote',
  },
  {
    id: 'email',
    label: 'Email',
    description: 'Send an email',
    href: `mailto:${profile.email}`,
    handle: profile.email,
  },
]

export function getLink(id: ExternalLink['id']): ExternalLink {
  const link = links.find((l) => l.id === id)
  if (!link) throw new Error(`Unknown link: ${id}`)
  return link
}

export interface Stat {
  value: number
  /** Shown right after the number, e.g. "K". */
  suffix?: string
  label: string
  context: string
}

/** The Impact section. The first four match pullRequests.ts; the tests check them. */
export const stats: Stat[] = [
  { value: 60, label: 'Merged PRs', context: 'Reviewed and merged by external maintainers' },
  { value: 10, label: 'Open-source projects', context: 'Run by other organizations' },
  {
    value: 30,
    label: 'PRs in C and C++',
    context: 'Data races, use-after-free, undefined behaviour',
  },
  { value: 25, label: 'PRs at Grafana', context: 'TypeScript and Go, across three repositories' },
  {
    value: 350,
    suffix: 'K',
    label: 'Chat messages, none lost',
    context: 'My C++ server with 200 connected users, load-tested on one laptop',
  },
]

/** The 15-second summary for recruiters, shown in About. */
export const atAGlance: { key: string; value: string }[] = [
  { key: 'role', value: 'C++ Systems & Backend Engineer' },
  { key: 'builds', value: 'Backend and distributed systems' },
  { key: 'experience', value: 'Backend developer intern at 7XLabs (since Aug 2026)' },
  { key: 'differentiator', value: '60 merged PRs across 10 external open-source projects' },
  { key: 'featured', value: 'Real-Time C++ Chat Server' },
  { key: 'building', value: 'DeployX, a self-service deployment platform' },
  {
    key: 'depth',
    value:
      'C++, concurrency, memory safety, distributed systems, PostgreSQL, Redis, Docker, AWS, Python, TypeScript',
  },
]
