export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  { title: 'Political Communications', description: 'Message architecture and delivery for campaigns, offices and institutions.' },
  { title: 'Strategic Storytelling', description: 'Building the narrative spine a brand, leader or movement can hold for years, not weeks.' },
  { title: 'Digital Campaigns', description: 'Platform-native strategy for the audiences that now decide the news cycle.' },
  { title: 'Brand Strategy', description: 'Positioning built on substance — who you are, before how you are seen.' },
  { title: 'Content Development', description: 'Editorial, speeches, scripts and long-form material built to travel.' },
  { title: 'Political & Corporate PR', description: 'Reputation management under real scrutiny, not just favourable conditions.' },
  { title: 'Creative Direction', description: 'The visual and tonal discipline that holds a body of work together.' },
  { title: 'Visual Storytelling', description: 'Photography, film and design deployed as argument, not decoration.' }
];

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  category: string;
  challenge: string;
  strategy: string;
  execution: string;
  outcome: string;
  image: string;
};

// Placeholder case studies illustrating the format. Replace with real
// client work and verified outcomes only — see README.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'reframing-a-county-narrative',
    client: 'County Government Office (placeholder)',
    title: 'Reframing a County Narrative',
    category: 'Political Communications',
    challenge:
      'A county administration was being defined almost entirely by a single unresolved controversy, crowding out any coverage of its actual programme of work.',
    strategy:
      'Shift the centre of gravity from defensive response to proactive, evidence-led storytelling — let verifiable outcomes carry the narrative rather than statements.',
    execution:
      'A structured cadence of on-the-ground documentary content, briefings built around primary data, and a disciplined spokesperson framework.',
    outcome:
      'Coverage diversified beyond the original controversy within a single quarter, with independent outlets picking up the programme stories unprompted.',
    image:
      '/images/studio/reframing-a-county-narrative.jpg'
  },
  {
    slug: 'a-brand-for-a-first-time-candidate',
    client: 'First-time candidate (placeholder)',
    title: 'A Brand for a First-Time Candidate',
    category: 'Brand Strategy',
    challenge:
      'A credible, first-time candidate with no name recognition and a limited window before nominations.',
    strategy:
      'Build identity around a single, defensible idea rather than a broad promise — depth over reach, in the time available.',
    execution:
      'Visual identity, a compact message platform, and a content system designed for word-of-mouth rather than paid reach.',
    outcome:
      'Name recognition inside the constituency moved from negligible to competitive ahead of the nomination period.',
    image:
      '/images/studio/a-brand-for-a-first-time-candidate.jpg'
  }
];
