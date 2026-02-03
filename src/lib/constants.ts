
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
    price: '$2.99',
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
    price: '$3.49',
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
    price: '$3.49',
  },
];

export const REVIEWS: Review[] = [
  { 
    id: 'r1', 
    author: 'Sarah J.', 
    text: 'The purity of BigStar is unmatched. It\'s the only water that feels truly refreshing after my morning run.', 
    rating: 5 
  },
  { 
    id: 'r2', 
    author: 'Mike D.', 
    text: 'Crisp, clean, and perfectly balanced. You can really taste the difference in the glacial source.', 
    rating: 5 
  },
  { 
    id: 'r3', 
    author: 'Elena R.', 
    text: 'The absolute clarity of the water and the premium feel of the packaging makes this my favorite hydration choice.', 
    rating: 5 
  },
];

export const FAQS: FAQ[] = [
  { 
    question: 'What is the source of BigStar water?', 
    answer: 'BigStar is sourced from protected deep glacial aquifers, ensuring it is naturally pure and free from surface-level contaminants from the very start.' 
  },
  { 
    question: 'How is the water purified?', 
    answer: 'We employ a rigorous 7-step filtration process, including micron filtration, activated carbon, and UV treatment, to guarantee clinical purity while preserving vital ionic balance.' 
  },
  { 
    question: 'What is the pH level of Bliz BigStar?', 
    answer: 'Our water is meticulously pH balanced to a neutral 7.2-7.4 range, providing a crisp, refreshing taste that is optimal for cellular hydration.' 
  },
  { 
    question: 'Is the packaging eco-friendly?', 
    answer: 'Yes, our signature bottles are crafted from 100% recyclable materials. We are committed to a sustainable cycle that protects the very sources we harvest from.' 
  },
];
