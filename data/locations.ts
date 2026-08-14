export type LocationStory = {
  slug: string;
  name: string;
  county: string;
  dek: string;
  image: string;
  coordinates: string;
};

// Placeholder documentary entries for THE RIFT. Replace copy and
// imagery as real fieldwork is completed — see README.
export const locations: LocationStory[] = [
  {
    slug: 'kericho',
    name: 'Kericho',
    county: 'Rift Valley',
    dek: 'Tea, altitude and the economics of a county built on a single crop.',
    image:
      '/images/rift/kericho.jpg',
    coordinates: '0.3667° S, 35.2833° E'
  },
  {
    slug: 'bomet',
    name: 'Bomet',
    county: 'Rift Valley',
    dek: 'A new generation renegotiates its relationship with land and party politics.',
    image:
      '/images/rift/bomet.jpg',
    coordinates: '0.7833° S, 35.3333° E'
  },
  {
    slug: 'narok',
    name: 'Narok',
    county: 'Rift Valley',
    dek: 'Where conservation, tourism and pastoralist life negotiate the same ground.',
    image:
      '/images/rift/narok.jpg',
    coordinates: '1.0833° S, 35.8667° E'
  },
  {
    slug: 'nandi',
    name: 'Nandi',
    county: 'Rift Valley',
    dek: 'The hills that produce champions, and the quieter stories underneath.',
    image:
      '/images/rift/nandi.jpg',
    coordinates: '0.1833° N, 35.1167° E'
  },
  {
    slug: 'nakuru',
    name: 'Nakuru',
    county: 'Rift Valley',
    dek: "A city becoming a capital in everything but name.",
    image:
      '/images/rift/nakuru.jpg',
    coordinates: '0.3031° S, 36.0800° E'
  },
  {
    slug: 'uasin-gishu',
    name: 'Uasin Gishu',
    county: 'Rift Valley',
    dek: 'The breadbasket, and the politics of who gets to farm it.',
    image:
      '/images/rift/uasin-gishu.jpg',
    coordinates: '0.5167° N, 35.2833° E'
  },
  {
    slug: 'baringo',
    name: 'Baringo',
    county: 'Rift Valley',
    dek: 'Drought, water and the long memory of a lake that keeps rising.',
    image:
      '/images/rift/baringo.jpg',
    coordinates: '0.6667° N, 36.0833° E'
  }
];
