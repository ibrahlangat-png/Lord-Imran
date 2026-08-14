export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  heroImage: string;
  featured?: boolean;
  body: string[];
  pullQuote?: string;
};

// Placeholder editorial content. Replace with real reporting and
// commentary — see README for where this file lives and how to edit it.
export const articles: Article[] = [
  {
    slug: 'the-architecture-of-power',
    title: 'The Architecture of Power',
    dek: "Kenya's politics is changing. But what exactly is changing?",
    category: 'Politics',
    author: 'Lord Imran',
    date: '2026-07-14',
    readingTime: '9 min',
    heroImage:
      '/images/journal/the-architecture-of-power.jpg',
    featured: true,
    pullQuote:
      'Power rarely announces itself. It arrives dressed as consensus, and leaves through a door nobody remembers opening.',
    body: [
      'Every generation believes its politics is unprecedented. Kenya in this decade is no exception — the coalitions are new, the language is new, the platforms are new. But the underlying architecture, the way authority is built, defended and eventually surrendered, is older than any of us.',
      'What has changed is the speed of the telling. A cabinet reshuffle used to take a news cycle to metabolise. Now it is contested, memed, reframed and half-forgotten within an afternoon. The story moves faster than the fact it describes.',
      'This is not a piece about who is winning. It is a piece about the scaffolding underneath the winning — the rooms, the relationships, the quiet arrangements that never make the headline but decide what the headline is allowed to say.'
    ]
  },
  {
    slug: 'the-second-audience',
    title: 'The Second Audience',
    dek: 'Every political speech has two audiences. Only one of them is in the room.',
    category: 'Media',
    author: 'Lord Imran',
    date: '2026-06-30',
    readingTime: '6 min',
    heroImage:
      '/images/journal/the-second-audience.jpg',
    body: [
      'Watch a podium speech closely and you will notice the speaker rarely looks at the crowd for long. The real audience is elsewhere — a newsroom, a rival\'s WhatsApp group, an editor deciding which twelve seconds become the clip.',
      'Political communication has always been written for the second audience first. What has changed is how visible that audience now is, and how quickly it talks back.'
    ]
  },
  {
    slug: 'what-the-rift-remembers',
    title: 'What the Rift Remembers',
    dek: 'A short essay on land, memory and the stories a valley keeps.',
    category: 'Culture',
    author: 'Lord Imran',
    date: '2026-06-12',
    readingTime: '7 min',
    heroImage:
      '/images/journal/what-the-rift-remembers.jpg',
    body: [
      'There is a particular quality of light in the Rift Valley in the late afternoon, when the escarpment throws its shadow across the tea and the day starts to fold itself away. It is the kind of light that makes you understand why people fight over land here.',
      'This is the first in a series of dispatches accompanying THE RIFT — a longer documentary project on the people, politics and culture of the region.'
    ]
  },
  {
    slug: 'the-grammar-of-apology',
    title: 'The Grammar of Apology',
    dek: 'How public figures say sorry without saying it.',
    category: 'Leadership',
    author: 'Lord Imran',
    date: '2026-05-22',
    readingTime: '5 min',
    heroImage:
      '/images/journal/the-grammar-of-apology.jpg',
    body: [
      'The conditional apology has become its own dialect: "if anyone was offended", "mistakes were made". It is a grammar built to protect the speaker while performing the shape of contrition.',
      'Reading it closely tells you more about an institution than any strategy memo ever could.'
    ]
  },
  {
    slug: 'notes-on-narok',
    title: 'Notes on Narok',
    dek: 'Fieldnotes from a week spent listening more than asking.',
    category: 'Africa',
    author: 'Lord Imran',
    date: '2026-05-02',
    readingTime: '8 min',
    heroImage:
      '/images/journal/notes-on-narok.jpg',
    body: [
      'You learn more in a market on a Tuesday morning than in most scheduled interviews. Nobody is performing for you. They are simply living, and if you are quiet enough, they let you watch.'
    ]
  },
  {
    slug: 'commentary-the-quiet-election',
    title: 'The Quiet Election',
    dek: 'Not every contest is decided at the ballot. Some are decided long before.',
    category: 'Opinion',
    author: 'Lord Imran',
    date: '2026-04-18',
    readingTime: '6 min',
    heroImage:
      '/images/journal/commentary-the-quiet-election.jpg',
    body: [
      'By the time the campaign posters go up, the real decisions are usually already made — in nomination rooms, in party lists, in the quiet arithmetic of who is owed what.'
    ]
  }
];

export const journalCategories = [
  'Politics',
  'Kenya',
  'Africa',
  'Culture',
  'Society',
  'Leadership',
  'Opinion',
  'Media',
  'Investigations',
  'Commentary'
];
