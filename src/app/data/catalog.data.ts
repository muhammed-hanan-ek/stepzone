export type BrandCategory =
  | 'All'
  | 'Sports'
  | 'Casual'
  | 'Formal'
  | 'Sandals & Slides'
  | 'Women';

export const BRAND_CATEGORIES: BrandCategory[] = [
  'All',
  'Sports',
  'Casual',
  'Formal',
  'Sandals & Slides',
  'Women'
];

export interface BrandItem {
  name: string;
  tagline: string;
  image: string;
  secondaryImage?: string;
  categories: Exclude<BrandCategory, 'All'>[];
  description: string;
  highlights: string[];
}

export const BRANDS: BrandItem[] = [
  {
    name: 'Skechers',
    tagline: 'Comfort that performs',
    image: 'img/skechers.jpg',
    categories: ['Sports', 'Casual', 'Women'],
    description:
      'Engineered for all-day cushioning and effortless movement, Skechers at StepZone spans performance walking shoes, running sneakers, and everyday slip-ins for men and women.',
    highlights: ['Memory Foam & Arch Fit', 'Men & Women Collections', '100% Authentic Stock']
  },
  {
    name: 'Crocs',
    tagline: 'A truly epic collection',
    image: 'img/crocs.jpg',
    secondaryImage: 'img/crocs2.jpg',
    categories: ['Casual', 'Sandals & Slides', 'Women'],
    description:
      'Iconic lightweight clogs, slides, and everyday sandals crafted with signature Croslite comfort. Easy to wear, water-friendly, and built for effortless daily style.',
    highlights: ['Classic Clogs & Slides', 'Water-Friendly Comfort', 'Seasonal Colourways']
  },
  {
    name: 'Lee Cooper',
    tagline: 'Authentic footwear collection',
    image: 'img/leecooper.jpg',
    categories: ['Casual', 'Formal'],
    description:
      'British heritage craftsmanship blending rugged casual sneakers, boots, and smart-casual leather pairs designed for everyday versatility and durability.',
    highlights: ['Smart-Casual & Leather', 'Durable Outsoles', 'Everyday Versatility']
  },
  {
    name: 'Red Tape',
    tagline: 'Step forward in style',
    image: 'img/redtape.jpg',
    categories: ['Sports', 'Casual', 'Formal'],
    description:
      'Contemporary sneakers, athleisure trainers, and sharp formal silhouettes designed for modern wardrobes—combining clean aesthetics with reliable comfort.',
    highlights: ['Athleisure & Sneakers', 'Sharp Formal Pairs', 'High-Value Craft']
  },
  {
    name: 'Abros',
    tagline: 'Level up your training',
    image: 'img/abros.jpg',
    secondaryImage: 'img/abros2.jpg',
    categories: ['Sports', 'Casual'],
    description:
      'Performance-driven sports and running footwear built with responsive midsoles, breathable mesh uppers, and high-grip outsoles for training and active lifestyles.',
    highlights: ['Running & Training', 'Breathable Mesh Uppers', 'High-Traction Soles']
  },
  {
    name: 'Buckaroo',
    tagline: 'Laced in comfort, bespoke style',
    image: 'img/buckaroo.jpg',
    categories: ['Formal', 'Casual'],
    description:
      'Refined genuine-leather formal shoes, loafers, and smart casuals crafted with cushioned footbeds for workdays, occasions, and elevated everyday dressing.',
    highlights: ['Genuine Leather Craft', 'Formal & Loafers', 'Cushioned Footbeds']
  },
  {
    name: 'ID',
    tagline: 'Crafted for everyday elegance',
    image: 'img/id.jpg',
    categories: ['Formal', 'Casual'],
    description:
      'Timeless leather oxfords, derbies, and relaxed weekend casuals featuring supple finishes and ergonomic soles tailored for long hours on your feet.',
    highlights: ['Classic Formalwear', 'Supple Leather Finishes', 'All-Day Wearability']
  },
  {
    name: 'Bata Bonkerz',
    tagline: 'Comfort that moves you',
    image: 'img/bata.jpg',
    categories: ['Casual', 'Sandals & Slides', 'Women'],
    description:
      'Playful, ultra-lightweight sliders, clogs, and casual slip-ons engineered with soft EVA cushioning for effortless everyday comfort indoors and out.',
    highlights: ['Ultra-Lightweight EVA', 'Everyday Sliders & Clogs', 'All-Day Cushioning']
  },
  {
    name: 'Perfect by Happenstance',
    tagline: 'Experience comfort',
    image: 'img/perfect.jpg',
    categories: ['Women', 'Sandals & Slides', 'Casual'],
    description:
      'Thoughtfully designed women’s sandals, wedges, and everyday silhouettes pairing contoured arch support with contemporary minimalist styling.',
    highlights: ['Contoured Footbed', 'Women’s Everyday Styles', 'Modern Minimalist Look']
  },
  {
    name: 'Chupps',
    tagline: 'Comfort. Style. You.',
    image: 'img/chupps.jpg',
    categories: ['Sandals & Slides', 'Casual', 'Women'],
    description:
      'Lightweight, anti-slip, and water-resistant slides and flip-flops built with eco-conscious comfort for beach days, travel, and laid-back city wear.',
    highlights: ['Lightweight & Anti-Slip', 'Water Resistant', 'Travel & Casual Ready']
  }
];

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tall?: boolean;
  description: string;
  items: string[];
  brandCategory?: BrandCategory;
  featuredBrands: string[];
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'footwear',
    title: 'Footwear',
    subtitle: 'Sports, casual and formal for him & her',
    image: 'img/multi.jpg',
    tall: true,
    description:
      'Explore our full multi-brand footwear floor featuring performance running shoes, everyday sneakers, polished formal leatherwear, and comfortable open-toe sandals.',
    items: [
      'Performance Sports & Running Shoes',
      'Everyday Lifestyle Sneakers',
      'Formal Leather Oxfords & Loafers',
      'Clogs, Sandals & Comfort Slides'
    ],
    brandCategory: 'All',
    featuredBrands: ['Skechers', 'Crocs', 'Lee Cooper', 'Red Tape', 'Abros', 'Buckaroo']
  },
  {
    id: 'womens',
    title: 'Women’s Collection & Handbags',
    subtitle: 'Sandals, heels and bags — all collections, one destination',
    image: 'img/bags.jpg',
    description:
      'Curated women’s footwear and coordinated handbags crafted to transition effortlessly from workday schedules to weekend outings and festive occasions.',
    items: [
      'Comfort Sandals, Flats & Wedges',
      'Active & Walking Sneakers',
      'Structured Totes & Shoulder Bags',
      'Crossbody & Evening Clutches'
    ],
    brandCategory: 'Women',
    featuredBrands: ['Skechers', 'Crocs', 'Perfect by Happenstance', 'Bata Bonkerz', 'Chupps']
  },
  {
    id: 'travel',
    title: 'Travel Collection',
    subtitle: 'Luggage, trolley bags and backpacks',
    image: 'img/travel.jpg',
    description:
      'Durable hard-shell trolley luggage, cabin bags, and ergonomic backpacks built for smooth airport transit, business trips, and weekend escapes.',
    items: [
      'Hard-Shell Spinner Trolley Suitcases',
      'Cabin & Weekend Duffel Bags',
      'Padded Laptop & Commuter Backpacks',
      'Lightweight Daypacks'
    ],
    featuredBrands: ['Lee Cooper', 'Red Tape']
  },
  {
    id: 'accessories',
    title: 'Premium Accessories',
    subtitle: 'Genuine leather belts & wallets — perfect for gifting',
    image: 'img/acc.jpg',
    tall: true,
    description:
      'Finish every look with genuine leather belts, RFID-safe wallets, cardholders, and curated gift sets crafted to complement our footwear collections.',
    items: [
      'Reversible & Formal Leather Belts',
      'Bi-Fold & Slim Leather Wallets',
      'Cardholders & Travel Organizers',
      'Boxed Gift Sets'
    ],
    featuredBrands: ['Buckaroo', 'ID', 'Lee Cooper', 'Red Tape']
  }
];

export interface FeaturedCollectionCard {
  title: string;
  subtitle: string;
  image: string;
  brand: string;
}

export const FEATURED_COLLECTION_CARDS: FeaturedCollectionCard[] = [
  {
    title: 'Chupps Slides',
    subtitle: 'Lightweight · Anti-slip · Water resistant',
    image: 'img/chupps.jpg',
    brand: 'Chupps'
  },
  {
    title: 'Bata Bonkerz',
    subtitle: 'Ultra lightweight · All-day comfort',
    image: 'img/bata.jpg',
    brand: 'Bata Bonkerz'
  },
  {
    title: 'Skechers Women',
    subtitle: 'Comfort that performs',
    image: 'img/skechers.jpg',
    brand: 'Skechers'
  }
];
