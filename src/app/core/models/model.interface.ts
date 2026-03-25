export interface Model {
  id: number;
  name: string;
  city: string;
  age: number;
  height: number;
  bust: number;
  waist: number;
  hips: number;
  eyeColor: string;
  hairColor: string;
  languages: string[];
  photos: string[];
  videoUrl?: string;
  isVip: boolean;
  isApproved: boolean;
  type: 'classic' | 'commercial' | 'fitness' | 'plus-size' | 'petite';
  experience: string;
  slug: string;
  about?: string;
  shoe?: number;
}

export interface Specialist {
  id: number;
  name: string;
  city: string;
  role: 'photographer' | 'makeup' | 'stylist';
  portfolio: string[];
  instagram?: string;
  rating: number;
  reviewCount: number;
  slug: string;
  about?: string;
}

export interface ModelFilter {
  city?: string;
  heightMin?: number;
  heightMax?: number;
  type?: string;
  search?: string;
}

export interface User {
  id: number;
  email: string;
  role: 'model' | 'specialist' | 'admin';
  modelId?: number;
  name: string;
}
