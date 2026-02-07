
import { DrinkVariant, Review, FAQ } from './types';

export const VARIANTS: DrinkVariant[] = [
  {
    id: '01',
    name: 'BIGSTAR',
    subtitle: 'PACKAGED DRINKING WATER',
    description: 'Purity redefined. Bliz BigStar is crystal clear water sourced from pristine natural springs, enriched with functional electrolytes.',
    themeColor: '#00D1FF',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
    price: '₹20',
    caseInfo: {
      bottlesPerCase: 12,
      pricePerCase: '₹220',
      availability: 'In Stock'
    }
  },
  {
    id: '02',
    name: 'ANDY GRAPE',
    subtitle: 'FUNCTIONAL FRUIT SODA',
    description: 'A nostalgic burst of bold grape flavor. Made with real fruit juice and botanical extracts to give you a natural lift.',
    themeColor: '#BB86FC',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://picsum.photos/seed/grape-{index}/1920/1080',
    price: '₹35',
    caseInfo: {
      bottlesPerCase: 24,
      pricePerCase: '₹750',
      availability: 'In Stock'
    }
  },
  {
    id: '03',
    name: 'CHERRY COLA',
    subtitle: 'MODERN CLASSIC SODA',
    description: 'The cherry cola you love, reimagined for the modern world. Infused with prebiotic fiber and natural caffeine.',
    themeColor: '#FF0055',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://picsum.photos/seed/cherry-{index}/1920/1080',
    price: '₹35',
    caseInfo: {
      bottlesPerCase: 24,
      pricePerCase: '₹750',
      availability: 'Limited'
    }
  },
];

export const REVIEWS: Review[] = [
  { 
    id: 'r1', 
    author: 'Arun Kumar', 
    text: 'The purity of BigStar is unmatched. It\'s the only water that feels truly refreshing after a long day in the Chennai heat.', 
    rating: 5 
  },
  { 
    id: 'r2', 
    author: 'Deepika M.', 
    text: 'As someone from Somangalam, seeing such a high-quality facility in our area is great. The water is crisp and perfectly balanced.', 
    rating: 5 
  },
  { 
    id: 'r3', 
    author: 'Karthik Raja', 
    text: 'We\'ve tried many brands across Tamil Nadu, but Bliz BigStar is the most consistent in quality. My family trusts it completely for daily hydration.', 
    rating: 5 
  },
];

export const FAQS: FAQ[] = [
  { 
    question: 'What is the source of BigStar water?', 
    answer: 'BigStar is sourced directly from our own property\'s pristine ground water. We maintain full control over the extraction and filtration process to ensure the highest quality and consistency from the moment it leaves the ground.' 
  },
  { 
    question: 'Are you compliant with government regulations?', 
    answer: 'Absolutely. We hold all necessary NOCs (No Objection Certificates) and licenses from the government. Our facility operates under strict regulatory supervision to ensure safety and purity in every drop.' 
  },
  { 
    question: 'What is the TDS level of Bliz BigStar?', 
    answer: 'Our water is processed to maintain a perfect TDS (Total Dissolved Solids) level. This balanced mineral content ensures a crisp, refreshing taste while providing optimal hydration for your body.' 
  },
  { 
    question: 'Is your packaging sustainable?', 
    answer: 'Yes, we are committed to being eco-friendly. Our signature bottles are made using 100% recyclable plastic only, helping us reduce environmental impact while delivering premium hydration.' 
  },
];
