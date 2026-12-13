// ============================================================
// SINGLE SOURCE OF TRUTH for all site content.
// The client edits THIS file, never the components.
// Anything unknown stays null — components render a
// "to be confirmed" placeholder instead of inventing facts.
// ============================================================

export const SITE = {
  name: 'Gardenia Parfumerie',
  tagline: 'Walk in. Find the scent that is yours.',
  eyebrow: 'You smell good',

  // TODO(client): confirm these. null = show "to be confirmed"
  address: null,
  hours: null,
  whatsapp: null, // digits only with country code, e.g. '212600000000'
  instagram: 'gardenia.parfumerie_', // unconfirmed — taken from a video filename

  nav: [
    { label: 'Collection', href: '#collection' },
    { label: 'The boutique', href: '#boutique' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    // TODO: add gardenia_hero.webm / .mp4 + poster to public/videos/
    videoWebm: '/videos/gardenia_hero.webm',
    videoMp4: '/videos/gardenia_hero.mp4',
    poster: '/videos/gardenia_hero_poster.jpg',
  },
};

export const COLLECTION = {
  kicker: 'The collection',
  title: 'Find where your scent begins.',
  lede: 'Browse by category, then come in and try them in person.',
  // TODO(client): replace stand-in photos with real category shots.
  // Photos: portrait ~4:5, placed in public/images/
  categories: [
    { id: 'him', title: 'For Him', note: 'Fragrances chosen for him.',
      img: '/images/collection-him.jpg', alt: 'Shelves of fragrance bottles lit in amber at Gardenia Parfumerie' },
    { id: 'her', title: 'For Her', note: 'Fragments chosen for her.',
      img: '/images/collection-her.jpg', alt: 'Glass counter of perfume bottles' },
    { id: 'more', title: 'Discover More', note: 'The full wall of scents, in store.',
      img: '/images/collection-more.jpg', alt: 'Counter display of fragrance bottles' },
  ],
};

export const BOUTIQUE = {
  kicker: 'The boutique',
  title: 'Step inside Gardenia.',
  lede: 'Amber-lit shelves, a glass counter of bottles and fresh flowers at the door. Take your time and let the shelves lead you.',
  storefront: { src: '/images/boutique-storefront.jpg', alt: 'The Gardenia Parfumerie storefront with its gold sign and glass entrance' },
  gallery: [
    { src: '/images/boutique-1.jpg', alt: 'Back wall of the boutique with the Gardenia sign and lit shelves' },
    { src: '/images/boutique-2.jpg', alt: 'Backlit mirror and a green plant inside the boutique' },
    { src: '/images/boutique-3.jpg', alt: 'Fresh flowers on the glass counter' },
  ],
};

export const INTRO = {
  eyebrow: 'Gardenia Parfumerie',
  title: 'A fragrance is more than a scent. It’s a signature.',
  body: 'Discover a world of fragrances at Gardenia Parfumerie. Explore distinctive scents, find something that speaks to your personality, and make every impression memorable.',
};