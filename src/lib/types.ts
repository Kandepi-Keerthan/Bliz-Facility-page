
export interface DrinkVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string;
  mode: 'light' | 'dark';
  frameCount: number;
  sequenceUrlPattern: string; // e.g., "https://.../frame_{index}.jpg"
  price: string;
  caseInfo: {
    bottlesPerCase: number;
    pricePerCase: string;
    availability: 'In Stock' | 'Limited' | 'Out of Stock';
  };
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}
