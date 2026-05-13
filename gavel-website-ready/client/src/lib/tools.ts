import {
  Mic,
  Globe2,
  Network,
  Eye,
  ScrollText,
  Flame,
  ClipboardList,
  BookOpen,
  Gavel,
  Megaphone,
  Trophy,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type ToolMeta = {
  slug: string;
  path: string;
  name: string;
  tagline: string;
  description: string;
  Icon: LucideIcon;
  status: 'live' | 'soon';
  category: 'speak' | 'research' | 'strategy' | 'crisis' | 'meta';
};

export const TOOLS: ToolMeta[] = [
  {
    slug: 'speech',
    path: '/app/speech',
    name: 'Speech Analyzer',
    tagline: 'Score before you speak.',
    description:
      'Six-axis chair-grade analysis of any speech. Strongest moments, weak points, and the three coaching notes that change your delivery.',
    Icon: Mic,
    status: 'live',
    category: 'speak',
  },
  {
    slug: 'intel',
    path: '/app/intel',
    name: 'Country / Role Intelligence',
    tagline: 'Brief, then debate.',
    description:
      'A research-grade orientation: stance, allies, opponents, red lines, treaties to study, and the things you should never say.',
    Icon: Globe2,
    status: 'live',
    category: 'research',
  },
  {
    slug: 'bloc',
    path: '/app/bloc',
    name: 'Bloc Strategy Builder',
    tagline: 'Walk in with a map.',
    description:
      'Likely blocs, swing countries, the first five delegates to approach, opening lines, and how to be visible without dominating.',
    Icon: Network,
    status: 'live',
    category: 'strategy',
  },
  {
    slug: 'chair',
    path: '/app/chair',
    name: 'Chair Vision Simulator',
    tagline: 'See yourself the way the dais does.',
    description:
      'A perception model of how the chair likely scores you on visibility, substance, diplomacy, and leadership — and the three moves that change your trajectory.',
    Icon: Eye,
    status: 'live',
    category: 'strategy',
  },
  {
    slug: 'resolution',
    path: '/app/resolution',
    name: 'Resolution Coach',
    tagline: 'Defend before you draft.',
    description:
      'Clause-level critique on formatting, feasibility, sovereignty, funding, and realism. Fragment-level fixes — not a rewrite.',
    Icon: ScrollText,
    status: 'live',
    category: 'speak',
  },
  {
    slug: 'crisis',
    path: '/app/crisis',
    name: 'Crisis Directive Coach',
    tagline: 'Pace, power, plausibility.',
    description:
      'Reads your directive the way a competent crisis staff would. Power-limit warnings, pacing, political consequences, failure modes.',
    Icon: Flame,
    status: 'live',
    category: 'crisis',
  },
  {
    slug: 'research',
    path: '/app/research',
    name: 'Research Organizer',
    tagline: 'Turn a topic into a plan.',
    description:
      'Checklists, key terms, statistics to find (with source types), speeches to prepare, ally/opponent maps, honest research gaps.',
    Icon: BookOpen,
    status: 'live',
    category: 'research',
  },
  {
    slug: 'debrief',
    path: '/app/debrief',
    name: 'Conference Debrief',
    tagline: 'Make the next one count.',
    description:
      'Pattern analysis on what helped and hurt your award trajectory, plus a measurable training plan for the next conference.',
    Icon: ClipboardList,
    status: 'live',
    category: 'meta',
  },
  {
    slug: 'context',
    path: '/app/context',
    name: 'Global Politics Context Engine',
    tagline: 'Background you can actually use.',
    description:
      'Conflict background, power dynamics, economic interests, international law issues, and the questions delegates should be asking.',
    Icon: Globe2,
    status: 'live',
    category: 'research',
  },
  {
    slug: 'motion',
    path: '/app/motion',
    name: 'Motion & Procedure Advisor',
    tagline: 'Time the gavel.',
    description: 'Which motion, why now, what risks, how to phrase it — and when not to motion at all.',
    Icon: Gavel,
    status: 'live',
    category: 'strategy',
  },
  {
    slug: 'poi',
    path: '/app/poi',
    name: 'POI / Crossfire Trainer',
    tagline: 'Survive the hard questions.',
    description: 'Tough questions a chair or opponent would actually ask, with answer coaching and traps to avoid.',
    Icon: Megaphone,
    status: 'live',
    category: 'speak',
  },
  {
    slug: 'awards',
    path: '/app/awards',
    name: 'Award Pathway Tracker',
    tagline: 'A trajectory, not a guess.',
    description: 'Where you actually stand on award competitiveness, what to prioritize next, and what to stop doing.',
    Icon: Trophy,
    status: 'live',
    category: 'meta',
  },
  {
    slug: 'team',
    path: '/app/team',
    name: 'Delegation Mode',
    tagline: 'For captains and coaches.',
    description: 'Shared prep folders, team analytics, drills, captain feedback. Designed for clubs and traveling delegations.',
    Icon: Users,
    status: 'soon',
    category: 'meta',
  },
];

export function liveTools() {
  return TOOLS.filter((t) => t.status === 'live');
}
