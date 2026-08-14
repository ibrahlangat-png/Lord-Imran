export type VaultItem = {
  title: string;
  category: 'Photography' | 'Essays' | 'Music' | 'Visual Experiments' | 'Archives' | 'Personal Notes';
  year: string;
  image: string;
};

export const vaultItems: VaultItem[] = [
  { title: 'Highland Light', category: 'Photography', year: '2026', image: '/images/vault/highland-light.jpg' },
  { title: 'On Watching Power Perform', category: 'Essays', year: '2026', image: '/images/vault/on-watching-power-perform.jpg' },
  { title: 'Fieldnotes, Unreleased', category: 'Personal Notes', year: '2025', image: '/images/vault/fieldnotes-unreleased.jpg' },
  { title: 'Studio Sessions Vol. 1', category: 'Music', year: '2025', image: '/images/vault/studio-sessions-vol-1.jpg' },
  { title: 'Typographic Studies', category: 'Visual Experiments', year: '2025', image: '/images/vault/typographic-studies.jpg' },
  { title: 'Campaign Archive, Q2', category: 'Archives', year: '2026', image: '/images/vault/campaign-archive-q2.jpg' }
];
