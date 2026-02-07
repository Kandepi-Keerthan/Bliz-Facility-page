
import { DrinkVariant, Review, FAQ } from './types';

export const VARIANTS: DrinkVariant[] = [
  {
    id: '01',
    name: '1L BOTTLE',
    subtitle: 'PACKAGED DRINKING WATER',
    description: 'Our signature 1L bottle. Purity redefined, sourced from pristine farm ground water and triple-purified for absolute clarity.',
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
    name: '2L BOTTLE',
    subtitle: 'FAMILY SIZE HYDRATION',
    description: 'Perfect for the dinner table or long journeys. The same pure Bliz quality in a larger, value-packed 2L format.',
    themeColor: '#00A3FF',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
    price: '₹35',
    caseInfo: {
      bottlesPerCase: 9,
      pricePerCase: '₹300',
      availability: 'In Stock'
    }
  },
  {
    id: '03',
    name: '500ML BOTTLE',
    subtitle: 'ON-THE-GO PURITY',
    description: 'Convenient and compact. Stay hydrated during your commute or workout with our perfectly sized 500ml bottle.',
    themeColor: '#70E1FF',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
    price: '₹10',
    caseInfo: {
      bottlesPerCase: 24,
      pricePerCase: '₹220',
      availability: 'In Stock'
    }
  },
  {
    id: '04',
    name: '300ML BOTTLE',
    subtitle: 'MINI HYDRATION',
    description: 'Ideal for events, conferences, and quick refreshments. Our smallest bottle packs the same punch of pure hydration.',
    themeColor: '#AEEFFF',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
    price: '₹8',
    caseInfo: {
      bottlesPerCase: 30,
      pricePerCase: '₹220',
      availability: 'In Stock'
    }
  },
  {
    id: '05',
    name: '20L CONTAINER',
    subtitle: 'BULK WATER JAR',
    description: 'The ultimate solution for homes and offices. Pure farm ground water delivered in high-grade 20L reusable jars.',
    themeColor: '#0066CC',
    mode: 'dark',
    frameCount: 192,
    sequenceUrlPattern: 'https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/ezgif-frame-{index}.jpg',
    price: '₹70',
    caseInfo: {
      bottlesPerCase: 1,
      pricePerCase: '₹70',
      availability: 'In Stock'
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
