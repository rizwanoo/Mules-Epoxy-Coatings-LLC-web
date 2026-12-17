export type PageRoute = '/' | '/residential' | '/commercial' | '/our-work';

export const BRAND = {
  legalName: 'Mules Epoxy Coatings LLC',
  shortName: 'Mules Epoxy Coatings',
  handle: '@mulesepoxy',
  instagramUrl: 'https://www.instagram.com/mulesepoxy/',
  phoneDisplay: '832-858-0083',
  phoneHref: 'tel:+18328580083',
  locationLabel: 'Porter, TX · Houston & Surrounding Texas Areas',
  hashtag: '#houstonsbestepoxy',
  slogan: 'Mule Tough · Epoxy Strong',
  tagline: 'Strong · Durable · Beautiful · For Life',
  officialBio:
    'Epoxy Concrete Coatings — Residential & Commercial. Reach out to the Best Company in Texas.',
  offerHighlight: 'Free On-Site Estimates · Veteran & Senior Discount Available',
  logoPrimary:
    '/assets/images/mules-epoxy/Original%20Mule%20Mascot%20Logo/mules-logo-green-silver.png',
  mascotEmblem:
    '/assets/images/mules-epoxy/Original%20Mule%20Mascot%20Logo/mules-mascot-vector.png',
  favicon:
    '/assets/images/mules-epoxy/Original%20Brand%20Identity/mules-favicon-square.png',
} as const;

export const PAGE_META: Record<
  PageRoute,
  { title: string; description: string }
> = {
  '/': {
    title: 'Mules Epoxy Coatings LLC | Luxury Epoxy Flooring Texas',
    description:
      'Premium residential and commercial epoxy concrete coatings in Porter, Houston, and Texas. Flake, metallic, and expansion joint systems. Call 832-858-0083 for a free on-site estimate.',
  },
  '/residential': {
    title: 'Residential Epoxy Flooring & Garage Coatings | Mules Epoxy Coatings LLC',
    description:
      'Transform your Texas garage, patio, porch, or driveway with Mules Epoxy Coatings LLC. Full-broadcast flake and custom metallic epoxy systems. Free on-site estimates: 832-858-0083.',
  },
  '/commercial': {
    title: 'Commercial Epoxy Flooring & Expansion Joints | Mules Epoxy Coatings LLC',
    description:
      'Commercial epoxy concrete coatings, metal shop bays, and expansion joint systems serving Houston, Porter, and Texas businesses. Free on-site estimates: 832-858-0083.',
  },
  '/our-work': {
    title: 'Our Work, About & Free Estimate | Mules Epoxy Coatings LLC',
    description:
      'Explore authentic Mules Epoxy Coatings installations across Porter and Houston, TX. View verified project transformations and request your free on-site estimate: 832-858-0083.',
  },
};

export interface VerifiedInstagramPost {
  id: string;
  url: string;
  image: string;
  title: string;
  caption: string;
  category: string;
}

export const INSTAGRAM_POSTS: VerifiedInstagramPost[] = [
  {
    id: 'DfQjZfUKySy',
    url: 'https://www.instagram.com/p/DfQjZfUKySy/',
    image:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_DfQjZfUKySy_main.jpg',
    title: 'Real Customers · Real Results',
    caption:
      'Verified customer feedback paired with finished Texas two-car flake garage installations and wrapped Mules service fleet.',
    category: 'Verified Instagram Post · Residential Garage',
  },
  {
    id: 'De_wpJFj4po',
    url: 'https://www.instagram.com/p/De_wpJFj4po/',
    image:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_De_wpJFj4po_main.jpg',
    title: 'Mules Fleet Across Texas',
    caption:
      'Our black, white, and neon-lime wrapped truck and trailer rig operating across Houston and Porter job sites.',
    category: 'Verified Instagram Post · Service Fleet',
  },
  {
    id: 'Dd6yzfWqqdb',
    url: 'https://www.instagram.com/p/Dd6yzfWqqdb/',
    image:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_Dd6yzfWqqdb_main.jpg',
    title: 'Catch The Mules Across Houston',
    caption:
      'Featuring the Mules mascot identity alongside Flake Epoxy, Metallic Epoxy, and Expansion Joint capabilities across Houston & surrounding areas.',
    category: 'Verified Instagram Post · Houston Coverage',
  },
  {
    id: 'Ddwu2ZlDc8-',
    url: 'https://www.instagram.com/p/Ddwu2ZlDc8-/',
    image:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_Ddwu2ZlDc8-_main.jpg',
    title: 'On-Site Equipment Rig',
    caption:
      'Open on-site trailer rig stocked for Flake Epoxy, Metallic Epoxy, Expansion Joints, Free On-Site Estimates, and Veteran Discounts.',
    category: 'Verified Instagram Post · On-Site Rig',
  },
];

// Unique photo allocations per page — zero image reuse across different pages
export const ASSETS = {
  home: {
    heroConceptual: '/src/assets/images/hero_luxury_garage_epoxy_1797501094474.jpg',
    brandIntroPatioReal:
      '/assets/images/mules-epoxy/Residential%20Epoxy/mules-epoxy-05.png',
    residentialGarageReal:
      '/assets/images/mules-epoxy/Concrete%20Coatings/mules-epoxy-01.png',
    commercialBayReal:
      '/assets/images/mules-epoxy/Concrete%20Coatings/mules-solutions-02.png',
    beforeBareConcreteConceptual:
      '/src/assets/images/before_bare_concrete_1797501096788.jpg',
    afterFlakeGarageConceptual:
      '/src/assets/images/residential_flake_showcase_1797501097553.jpg',
    cleanCutDetailReal:
      '/assets/images/mules-epoxy/Installation%20Process/mules-prep-clean.jpg',
  },
  residential: {
    heroGarageReal:
      '/assets/images/mules-epoxy/Garage%20Flooring/mules-epoxy-04.png',
    metallicConceptual:
      '/src/assets/images/metallic_floor_closeup_1797501096032.jpg',
    metallicReal:
      '/assets/images/mules-epoxy/Floor%20Transformations/mules-metallic-arcade.jpg',
    patioReal:
      '/assets/images/mules-epoxy/Installation%20Process/mules-prep-cut.jpg',
    stonePorchReal:
      '/assets/images/mules-epoxy/Residential%20Epoxy/mules-solutions-05.png',
    sideboardReal:
      '/assets/images/mules-epoxy/Concrete%20Coatings/mules-concrete-1.jpg',
    stemwallReal:
      '/assets/images/mules-epoxy/Residential%20Epoxy/mules-residential-1.jpg',
    twoCarBayReal:
      '/assets/images/mules-epoxy/Garage%20Flooring/mules-solutions-04.png',
    apronGarageReal:
      '/assets/images/mules-epoxy/Concrete%20Coatings/mules-solutions-01.png',
  },
  commercial: {
    heroShowroomConceptual:
      '/src/assets/images/commercial_showroom_epoxy_1797501095857.jpg',
    commercialBayReal:
      '/assets/images/mules-epoxy/Commercial%20Epoxy/mules-epoxy-03.png',
    slabPrepReal:
      '/assets/images/mules-epoxy/Concrete%20Coatings/mules-epoxy-02.png',
    expansionJointReal:
      '/assets/images/mules-epoxy/Commercial%20Epoxy/mules-commercial-fb.jpg',
    trailerRigReal:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_Ddwu2ZlDc8-_main.jpg',
    fleetOnSiteReal:
      '/assets/images/mules-epoxy/Floor%20Transformations/ig_De_wpJFj4po_main.jpg',
  },
  ourWork: {
    heroGarageReal:
      '/assets/images/mules-epoxy/Commercial%20Epoxy/mules-solutions-03.png',
    brandShowcaseGraphic:
      '/assets/images/mules-epoxy/Garage%20Flooring/mules-garage-showcase.jpg',
    edgeComparisonReal:
      '/assets/images/mules-epoxy/Residential%20Epoxy/mules-residential-2.jpg',
  },
} as const;
