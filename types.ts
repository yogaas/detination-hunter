export enum Category {
  NATURE = 'Alam',
  BEACH = 'Pantai',
  CULINARY = 'Kuliner',
  CULTURE = 'Budaya',
  HISTORY = 'Sejarah',
  SHOPPING = 'Belanja'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  coverUrl?: string;
  bio?: string;
  role: 'user' | 'admin' | 'contributor';
  stats: {
    posts: number;
    reviews: number;
    followers: number;
    following: number;
  };
}

export interface Place {
  id: string;
  name: string;
  description: string;
  category: Category;
  location: {
    province: string;
    city: string;
    address: string;
    lat?: number;
    lng?: number;
  };
  rating: number;
  reviewCount: number;
  priceStart?: number;
  priceEnd?: number;
  images: string[];
  facilities: string[];
  isTrending?: boolean;
  author: User;
  createdAt: string;
}

export interface Review {
  id: string;
  placeId: string;
  user: User;
  rating: number;
  comment: string;
  date: string;
  likes: number;
  images?: string[];
}