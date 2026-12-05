/**
 * Mock Experience & Hackathons entries.
 * Replace text details and pass imported images in `photoSlots: [{ id: 'slot-1', label: '...', src: myImg }]`
 * whenever you upload your event pictures!
 */
export const EXPERIENCE_ITEMS = [
  {
    id: 'aideathon-sync',
    period: '2026',
    category: 'Hackathon',
    awards: ['Grand Champion', 'Best AI Innovation Award'],
    title: 'AIdeathon: Tech Connect SYNC',
    role: 'Lead Full-Stack & AI Engineer',
    organization: 'Team LearnShift • Philippines',
    description:
      'Won Grand Champion and the Best AI Innovation Award by engineering LearnShift, an offline-first mobile and web platform that detects passive doomscrolling on budget smartphones and turns upward swipes into 45-second adaptive, bilingual micro-lessons across Students, Guardians, and Teachers.',
    highlights: ['React Native & Kotlin', 'Supabase PG17 RLS', 'Gemini AI Tutor', '3,000-Item Bank'],
    photoSlots: [
      { id: 'slot-1', label: 'Grand Champion Awarding Photo', src: null },
      { id: 'slot-2', label: 'Pitch / Team LearnShift Photo', src: null },
    ],
  },
  {
    id: 'campus-ai-sentry',
    period: '2026',
    category: 'Systems Engineering',
    badge: 'Lead Backend & Security',
    title: 'SENTRY Campus Access & AI Platform',
    role: 'Backend, Database & Contract Lead',
    organization: 'Batangas State University - TNEU Alangilan',
    description:
      'Designed the frozen v1.1.0 API contract, 31-revision PostgreSQL 17 schema, append-only audit triggers, and mock client kits enabling parallel AI vision, guard-console, and mobile teams, verified by 7,596+ automated passing tests.',
    highlights: ['Python & FastAPI', 'PostgreSQL 17', 'WebSockets', '7,596+ Passing Tests'],
    photoSlots: [
      { id: 'slot-1', label: 'System Demo / Console Photo', src: null },
      { id: 'slot-2', label: 'Engineering Team Photo', src: null },
    ],
  },
  {
    id: 'freelance-dev',
    period: '2024 - Present',
    category: 'Freelance',
    badge: 'Client Work',
    title: 'Independent Software & AI Developer (Mock)',
    role: 'Full-Stack, Mobile & UI/UX Engineer',
    organization: 'codebypat • Remote',
    description:
      'Partnering with founders, student teams, and small businesses to design in Figma and ship custom web platforms, cross-platform Flutter apps, and AI-assisted workflows from concept to deployment.',
    highlights: ['End-to-End Delivery', 'Flutter & Next.js', 'UI/UX to Production'],
    photoSlots: [
      { id: 'slot-1', label: 'Client / Build Highlight 01', src: null },
      { id: 'slot-2', label: 'Client / Build Highlight 02', src: null },
    ],
  },
];
