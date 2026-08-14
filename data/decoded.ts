export type DecodedTopic = {
  slug: string;
  title: string;
  dek: string;
  number: string;
};

export const decodedTopics: DecodedTopic[] = [
  { slug: 'power', title: 'Power', dek: 'Who has it, who is borrowing it, and who only appears to.', number: '01' },
  { slug: 'politics', title: 'Politics', dek: 'The visible contest, and the invisible arrangements beneath it.', number: '02' },
  { slug: 'media', title: 'Media', dek: 'What gets covered, what gets buried, and why.', number: '03' },
  { slug: 'leadership', title: 'Leadership', dek: 'The distance between how leaders speak and how they decide.', number: '04' },
  { slug: 'public-relations', title: 'Public Relations', dek: 'The craft of managing what a story means, not just what happened.', number: '05' },
  { slug: 'society', title: 'Society', dek: 'How ordinary life absorbs, resists and rewrites official narratives.', number: '06' },
  { slug: 'digital-culture', title: 'Digital Culture', dek: 'Timelines as terrain — where reputations are built and unmade.', number: '07' },
  { slug: 'africa', title: 'Africa', dek: 'A continent narrated from outside far more than it narrates itself.', number: '08' }
];
