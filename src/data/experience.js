import championPhoto from '../assets/images/exp-aideathon-champion.jpg';
import pitchingPhoto from '../assets/images/exp-aideathon-pitching.jpg';
import sentryPhoto1 from '../assets/images/exp-sentry-1.jpg';
import sentryPhoto2 from '../assets/images/exp-sentry-2.jpg';
import personalPhoto1 from '../assets/images/exp-personal-1.jpg';
import personalPhoto2 from '../assets/images/exp-personal-2.jpg';

export const EXPERIENCE_ITEMS = [
  {
    id: 'aideathon-sync',
    period: 'Nov - Dec 2026',
    category: 'Hackathon',
    awards: ['Grand Champion', 'Best AI Innovation Award'],
    title: 'Tech Connect: SYNC - AIdeathon',
    role: 'Lead Full-Stack & AI Engineer',
    organization: 'Team Paty (LearnShift) • Batangas State University',
    description:
      'Won Grand Champion and the Best AI Innovation Award by engineering LearnShift, an offline-first mobile and web platform that detects passive doomscrolling on budget smartphones and turns upward swipes into 45-second adaptive, bilingual micro-lessons across Students, Guardians, and Teachers.',
    highlights: ['React Native & Kotlin', 'Supabase PG17 RLS', 'Gemini AI Tutor', '3,000-Item Bank'],
    photoSlots: [
      {
        id: 'slot-1',
        label: 'Grand Champion Awarding',
        src: championPhoto,
        objectPosition: 'center 68%',
      },
      {
        id: 'slot-2',
        label: 'Live Pitch & Demo',
        src: pitchingPhoto,
        objectPosition: 'center 35%',
      },
    ],
  },
  {
    id: 'campus-ai-sentry',
    period: 'Sep - Dec 2026',
    category: 'Systems Engineering',
    badge: 'Lead Backend & Security',
    title: 'SENTRY Campus Access & AI Platform',
    role: 'Backend, Database & Contract Lead',
    organization: 'Batangas State University - TNEU Alangilan',
    description:
      'Designed the frozen v1.1.0 API contract, 31-revision PostgreSQL 17 schema, append-only audit triggers, and mock client kits enabling parallel AI vision, guard-console, and mobile teams, verified by 7,596+ automated passing tests.',
    highlights: ['Python & FastAPI', 'PostgreSQL 17', 'WebSockets', '7,596+ Passing Tests'],
    photoSlots: [
      {
        id: 'slot-1',
        label: 'Engineering Team',
        src: sentryPhoto1,
        objectPosition: 'center 52%',
      },
      {
        id: 'slot-2',
        label: 'Backend & System Build',
        src: sentryPhoto2,
        objectPosition: 'center 50%',
      },
    ],
  },
  {
    id: 'personal-dev',
    period: '2026 - Present',
    category: 'Personal R&D',
    badge: 'Personal Work',
    title: 'Independent Software & AI Developer',
    role: 'Full-Stack, Mobile & AI/ML Engineer',
    organization: 'codebypat • Batangas, Philippines',
    description:
      'Designing and shipping end-to-end personal software systems, custom neural network experiments, real-time computer vision prototypes, cross-platform Flutter apps, and full-stack web platforms from scratch.',
    highlights: ['Neural Nets & Computer Vision', 'Flutter & React', 'End-to-End Builds'],
    photoSlots: [
      {
        id: 'slot-1',
        label: 'Neural Network Training',
        src: personalPhoto1,
        objectPosition: 'center 48%',
      },
      {
        id: 'slot-2',
        label: 'Real-Time Vision Prototype',
        src: personalPhoto2,
        objectPosition: 'center 52%',
      },
    ],
  },
];
