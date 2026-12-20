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
  smImage: string;
  mobileImage?: string;
  bgColor?: string;
  width: number;
  height: number;
  alt: string;
  secondaryImage?: string;
  categories: Exclude<BrandCategory, 'All'>[];
  description: string;
  highlights: string[];
}

export function buildResponsiveSrcset(imagePath: string, fullWidth = 900): string {
  const filename = imagePath.replace(/^img\//, '');
  return `img/sm/${filename} 640w, ${imagePath} ${fullWidth}w`;
}

export interface BrandMarqueeItem {
  label: string;
  queryBrand?: string;
}

export const BRAND_MARQUEE_LIST: BrandMarqueeItem[] = [
  { label: 'Skechers', queryBrand: 'Skechers' },
  { label: 'Crocs', queryBrand: 'Crocs' },
  { label: 'Pierre Cardin', queryBrand: 'Pierre Cardin' },
  { label: 'Lee Cooper', queryBrand: 'Lee Cooper' },
  { label: 'Red Tape', queryBrand: 'Red Tape' },
  { label: 'Abros', queryBrand: 'Abros' },
  { label: 'Buckaroo', queryBrand: 'Buckaroo' },
  { label: 'Bata', queryBrand: 'Bata' },
  { label: 'Bonkerz', queryBrand: 'Bonkerz' },
  { label: 'Nike' },
  { label: 'Adidas' },
  { label: 'ID', queryBrand: 'ID' },
  { label: 'ASICS' },
  { label: 'Birkenstock' },
  { label: 'Woodland' },
  { label: 'Happenstance', queryBrand: 'Perfect by Happenstance' },
  { label: 'Chupps', queryBrand: 'Chupps' },
  { label: 'NEOZ' }
];

export const BRANDS: BrandItem[] = [
  {
    name: 'Skechers',
    tagline: 'Comfort that performs',
    image: 'img/skechers.jpg',
    smImage: 'img/sm/skechers.jpg',
    mobileImage: 'img/mobile/skechers.jpg',
    bgColor: '#dff2fc',
    width: 900,
    height: 675,
    alt: 'Skechers performance walking and casual sneakers available at StepZone',
    categories: ['Sports', 'Casual', 'Women'],
    description:
      'Engineered for all-day cushioning and effortless movement, Skechers at StepZone spans performance walking shoes, running sneakers, and everyday slip-ins for men and women.',
    highlights: ['Memory Foam & Arch Fit', 'Men & Women Collections', '100% Authentic Stock']
  },
  {
    name: 'Crocs',
    tagline: 'A truly epic collection',
    image: 'img/crocs_card.jpg',
    smImage: 'img/sm/crocs_card.jpg',
    mobileImage: 'img/mobile/crocs.jpg',
    bgColor: '#ffffff',
    width: 900,
    height: 675,
    alt: 'Crocs clogs, sandals, and Jibbitz collection at StepZone footwear stores',
    secondaryImage: 'img/crocs2.jpg',
    categories: ['Casual', 'Sandals & Slides', 'Women'],
    description:
      'Iconic lightweight clogs, slides, and everyday sandals crafted with signature Croslite comfort. Easy to wear, water-friendly, and built for effortless daily style.',
    highlights: ['Classic Clogs & Slides', 'Water-Friendly Comfort', 'Seasonal Colourways']
  },
  {
    name: 'Pierre Cardin',
    tagline: 'Parisian formal elegance',
    image: 'img/pierrecardin.jpg',
    smImage: 'img/sm/pierrecardin.jpg',
    mobileImage: 'img/mobile/pierrecardin.jpg',
    bgColor: '#1a1a1a',
    width: 900,
    height: 675,
    alt: 'Pierre Cardin Paris luxury leather formal shoes and brogues at StepZone',
    categories: ['Formal', 'Casual'],
    description:
      'Iconic French luxury craftsmanship offering tailored leather oxfords, brogues, loafers, and dress shoes designed for executive style and refined formal occasions.',
    highlights: ['Parisian Leather Craftsmanship', 'Formal Oxfords, Brogues & Loafers', 'Cushioned Dress Footbeds']
  },
  {
    name: 'Lee Cooper',
    tagline: 'Authentic footwear collection',
    image: 'img/leecooper.jpg',
    smImage: 'img/sm/leecooper.jpg',
    mobileImage: 'img/mobile/leecooper.jpg',
    bgColor: '#ffffff',
    width: 900,
    height: 675,
    alt: 'Lee Cooper authentic sneakers and casual leather footwear at StepZone',
    categories: ['Casual', 'Formal'],
    description:
      'British heritage craftsmanship blending rugged casual sneakers, boots, and smart-casual leather pairs designed for everyday versatility and durability.',
    highlights: ['Smart-Casual & Leather', 'Durable Outsoles', 'Everyday Versatility']
  },
  {
    name: 'Red Tape',
    tagline: 'Step forward in style',
    image: 'img/redtape.jpg',
    smImage: 'img/sm/redtape.jpg',
    mobileImage: 'img/mobile/redtape.jpg',
    bgColor: '#ffffff',
    width: 900,
    height: 675,
    alt: 'Red Tape trendy sneakers, athleisure, and formal footwear at StepZone',
    categories: ['Sports', 'Casual', 'Formal'],
    description:
      'Contemporary sneakers, athleisure trainers, and sharp formal silhouettes designed for modern wardrobes—combining clean aesthetics with reliable comfort.',
    highlights: ['Athleisure & Sneakers', 'Sharp Formal Pairs', 'High-Value Craft']
  },
  {
    name: 'Abros',
    tagline: 'Level up your training',
    image: 'img/abros_card.jpg',
    smImage: 'img/sm/abros_card.jpg',
    mobileImage: 'img/mobile/abros.jpg',
    bgColor: '#e7e8e8',
    width: 900,
    height: 675,
    alt: 'Abros sports running and training shoes at StepZone',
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
    smImage: 'img/sm/buckaroo.jpg',
    width: 900,
    height: 675,
    alt: 'Buckaroo genuine leather casual and formal shoes at StepZone',
    categories: ['Formal', 'Casual'],
    description:
      'Refined genuine-leather formal shoes, loafers, and smart casuals crafted with cushioned footbeds for workdays, occasions, and elevated everyday dressing.',
    highlights: ['Genuine Leather Craft', 'Formal & Loafers', 'Cushioned Footbeds']
  },
  {
    name: 'ID',
    tagline: 'Crafted for everyday elegance',
    image: 'img/id.jpg',
    smImage: 'img/sm/id.jpg',
    width: 900,
    height: 675,
    alt: 'ID leather boots and classic formal shoes at StepZone',
    categories: ['Formal', 'Casual'],
    description:
      'Timeless leather oxfords, derbies, and relaxed weekend casuals featuring supple finishes and ergonomic soles tailored for long hours on your feet.',
    highlights: ['Classic Formalwear', 'Supple Leather Finishes', 'All-Day Wearability']
  },
  {
    name: 'Bata',
    tagline: 'Trusted comfort for every step',
    image: 'img/bata.jpg',
    smImage: 'img/sm/bata.jpg',
    width: 900,
    height: 675,
    alt: 'Bata women heels, sandals, and everyday footwear at StepZone',
    categories: ['Casual', 'Formal', 'Women'],
    description:
      'Timeless everyday footwear combining classic women’s heels, comfortable sandals, and reliable styles crafted for daily wear and special occasions.',
    highlights: ['Everyday Comfort', 'Women’s Heels & Sandals', 'Trusted Heritage Brand']
  },
  {
    name: 'Bonkerz',
    tagline: 'Ultra-lightweight fun & comfort',
    image: 'img/bata.jpg',
    smImage: 'img/sm/bata.jpg',
    width: 900,
    height: 675,
    alt: 'Bonkerz lightweight clogs and casual slides at StepZone',
    categories: ['Casual', 'Sandals & Slides', 'Women'],
    description:
      'Playful, ultra-lightweight clogs, sliders, and casual slip-ons engineered with soft EVA cushioning for effortless everyday comfort indoors and out.',
    highlights: ['Ultra-Lightweight EVA', 'Everyday Clogs & Slides', 'All-Day Cushioning']
  },
  {
    name: 'Perfect by Happenstance',
    tagline: 'Experience comfort',
    image: 'img/perfect.jpg',
    smImage: 'img/sm/perfect.jpg',
    width: 900,
    height: 675,
    alt: 'Perfect by Happenstance contoured comfort sandals for women at StepZone',
    categories: ['Women', 'Sandals & Slides', 'Casual'],
    description:
      'Thoughtfully designed women’s sandals, wedges, and everyday silhouettes pairing contoured arch support with contemporary minimalist styling.',
    highlights: ['Contoured Footbed', 'Women’s Everyday Styles', 'Modern Minimalist Look']
  },
  {
    name: 'Chupps',
    tagline: 'Comfort. Style. You.',
    image: 'img/chupps.jpg',
    smImage: 'img/sm/chupps.jpg',
    width: 900,
    height: 675,
    alt: 'Chupps lightweight anti-slip slides and sandals at StepZone',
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
  smImage: string;
  width: number;
  height: number;
  alt: string;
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
    smImage: 'img/sm/multi.jpg',
    width: 900,
    height: 675,
    alt: 'StepZone multi-brand sports, casual, and formal footwear collection',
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
    featuredBrands: ['Skechers', 'Crocs', 'Pierre Cardin', 'Lee Cooper', 'Red Tape', 'Abros', 'Buckaroo']
  },
  {
    id: 'womens',
    title: 'Women’s Collection & Handbags',
    subtitle: 'Sandals, heels and bags — all collections, one destination',
    image: 'img/bags.jpg',
    smImage: 'img/sm/bags.jpg',
    width: 900,
    height: 675,
    alt: 'StepZone women sandals, heels, and designer handbags collection',
    description:
      'Curated women’s footwear and coordinated handbags crafted to transition effortlessly from workday schedules to weekend outings and festive occasions.',
    items: [
      'Comfort Sandals, Flats & Wedges',
      'Active & Walking Sneakers',
      'Structured Totes & Shoulder Bags',
      'Crossbody & Evening Clutches'
    ],
    brandCategory: 'Women',
    featuredBrands: ['Skechers', 'Crocs', 'Perfect by Happenstance', 'Bata', 'Bonkerz', 'Chupps']
  },
  {
    id: 'travel',
    title: 'Travel Collection',
    subtitle: 'Luggage, trolley bags and backpacks',
    image: 'img/travel.jpg',
    smImage: 'img/sm/travel.jpg',
    width: 900,
    height: 675,
    alt: 'StepZone travel trolley luggage, cabin bags, and backpacks',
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
    smImage: 'img/sm/acc.jpg',
    width: 900,
    height: 675,
    alt: 'StepZone genuine leather belts, wallets, and gift accessories',
    tall: true,
    description:
      'Finish every look with genuine leather belts, RFID-safe wallets, cardholders, and curated gift sets crafted to complement our footwear collections.',
    items: [
      'Reversible & Formal Leather Belts',
      'Bi-Fold & Slim Leather Wallets',
      'Cardholders & Travel Organizers',
      'Boxed Gift Sets'
    ],
    featuredBrands: ['Pierre Cardin', 'Buckaroo', 'ID', 'Lee Cooper', 'Red Tape']
  }
];

export interface FeaturedCollectionCard {
  title: string;
  subtitle: string;
  image: string;
  smImage: string;
  width: number;
  height: number;
  alt: string;
  brand: string;
}

export const FEATURED_COLLECTION_CARDS: FeaturedCollectionCard[] = [
  {
    title: 'Chupps Slides',
    subtitle: 'Lightweight · Anti-slip · Water resistant',
    image: 'img/chupps.jpg',
    smImage: 'img/sm/chupps.jpg',
    width: 900,
    height: 675,
    alt: 'Chupps lightweight anti-slip slides at StepZone',
    brand: 'Chupps'
  },
  {
    title: 'Bata',
    subtitle: 'Trusted comfort · All-day style',
    image: 'img/bata.jpg',
    smImage: 'img/sm/bata.jpg',
    width: 900,
    height: 675,
    alt: 'Bata women heels and comfort footwear at StepZone',
    brand: 'Bata'
  },
  {
    title: 'Pierre Cardin Paris',
    subtitle: 'Parisian formal leather craftsmanship',
    image: 'img/pierrecardin.jpg',
    smImage: 'img/sm/pierrecardin.jpg',
    width: 900,
    height: 675,
    alt: 'Pierre Cardin Paris formal leather shoes at StepZone',
    brand: 'Pierre Cardin'
  }
];
