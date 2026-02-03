
import { DrinkVariant, Review, FAQ } from './types';

export const VARIANTS: DrinkVariant[] = [
  {
    id: '01',
    name: 'BIGSTAR',
    subtitle: 'PACKAGED DRINKING WATER',
    description: 'Purity redefined. Bliz BigStar is crystal clear water sourced from pristine natural springs, enriched with functional electrolytes for superior hydration.',
    themeColor: '#00D1FF',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
  },
  {
    id: '02',
    name: 'ANDY GRAPE',
    subtitle: 'FUNCTIONAL FRUIT SODA',
    description: 'A nostalgic burst of bold grape flavor. Made with real fruit juice and botanical extracts to give you a natural lift without the sugar crash.',
    themeColor: '#BB86FC',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://picsum.photos/seed/grape-{index}/1920/1080',
  },
  {
    id: '03',
    name: 'CHERRY COLA',
    subtitle: 'MODERN CLASSIC SODA',
    description: 'The cherry cola you love, reimagined for the modern world. Infused with prebiotic fiber and natural caffeine from green tea.',
    themeColor: '#FF0055',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://picsum.photos/seed/cherry-{index}/1920/1080',
  },
];

export const REVIEWS: Review[] = [
  { id: 'r1', author: 'Sarah J.', text: 'Finally a soda that doesn\'t make me feel guilty. BigStar is my daily go-to!', rating: 5 },
  { id: 'r2', author: 'Mike D.', text: 'The grape flavor is incredible. Tastes just like my childhood but better ingredients.', rating: 5 },
  { id: 'r3', author: 'Elena R.', text: 'Perfect carbonation level. The packaging looks premium and fits my aesthetic.', rating: 4 },
];

export const FAQS: FAQ[] = [
  { question: 'What makes Bliz different?', answer: 'We use real fruit juices, botanical extracts, and zero artificial sweeteners. Our drinks are functional, meaning they provide real benefits like hydration and energy.' },
  { question: 'Is it sugar-free?', answer: 'Yes, all our variants are either sugar-free or contain minimal natural sugars from fruit concentrates.' },
  { question: 'Where can I buy Bliz?', answer: 'Currently available on our website and in selected premium health stores across the country.' },
];
