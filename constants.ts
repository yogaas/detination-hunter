import { Place, Category, Review } from './types';

export const MOCK_PLACES: Place[] = [
  {
    id: 'p1',
    name: 'Nusa Penida',
    description: 'Pulau yang indah dengan tebing dramatis dan pantai berpasir putih. Surga tersembunyi di dekat Bali yang menawarkan pemandangan Kelingking Beach yang ikonik.',
    category: Category.BEACH,
    location: {
      province: 'Bali',
      city: 'Klungkung',
      address: 'Nusa Penida, Bali',
    },
    rating: 4.8,
    reviewCount: 3240,
    priceStart: 0,
    images: [
      'https://picsum.photos/id/1039/800/600',
      'https://picsum.photos/id/1038/800/600',
      'https://picsum.photos/id/1041/800/600',
    ],
    facilities: ['Parking', 'Toilet', 'Photo Spot', 'Guide'],
    isTrending: true,
    author: {
      id: 'u2',
      name: 'Sarah Wijaya',
      email: 'sarah@test.com',
      avatarUrl: 'https://picsum.photos/id/65/100/100',
      role: 'user',
      stats: { posts: 10, reviews: 20, followers: 100, following: 50 }
    },
    createdAt: '2023-10-10'
  },
  {
    id: 'p2',
    name: 'Warung Nasi Liwet Solo',
    description: 'Nasi liwet otentik dengan resep turun temurun sejak 1980. Rasa gurih santan yang pas dengan suwiran ayam kampung.',
    category: Category.CULINARY,
    location: {
      province: 'Jawa Tengah',
      city: 'Surakarta',
      address: 'Jl. Slamet Riyadi No. 12',
    },
    rating: 4.7,
    reviewCount: 890,
    priceStart: 15000,
    priceEnd: 35000,
    images: [
      'https://picsum.photos/id/431/800/600',
      'https://picsum.photos/id/225/800/600',
    ],
    facilities: ['Dine-in', 'Takeaway', 'Parking'],
    isTrending: true,
    author: {
        id: 'u3',
        name: 'Budi Santoso',
        email: 'budi@test.com',
        avatarUrl: 'https://picsum.photos/id/68/100/100',
        role: 'user',
        stats: { posts: 5, reviews: 50, followers: 20, following: 10 }
    },
    createdAt: '2023-11-05'
  },
  {
    id: 'p3',
    name: 'Gunung Bromo',
    description: 'Gunung berapi aktif yang menawarkan pemandangan matahari terbit yang spektakuler. Wajib dikunjungi bagi pecinta alam.',
    category: Category.NATURE,
    location: {
      province: 'Jawa Timur',
      city: 'Probolinggo',
      address: 'Taman Nasional Bromo Tengger Semeru',
    },
    rating: 4.9,
    reviewCount: 5600,
    priceStart: 50000,
    images: [
      'https://picsum.photos/id/1018/800/600',
      'https://picsum.photos/id/1015/800/600',
    ],
    facilities: ['Jeep Rental', 'Horse Riding', 'Toilet', 'Homestay'],
    isTrending: true,
    author: {
        id: 'u4',
        name: 'Andi Pratama',
        email: 'andi@test.com',
        avatarUrl: 'https://picsum.photos/id/75/100/100',
        role: 'user',
        stats: { posts: 15, reviews: 30, followers: 150, following: 70 }
    },
    createdAt: '2023-12-01'
  },
    {
    id: 'p4',
    name: 'Candi Borobudur',
    description: 'Candi Buddha terbesar di dunia. Situs warisan dunia UNESCO yang megah.',
    category: Category.HISTORY,
    location: {
      province: 'Jawa Tengah',
      city: 'Magelang',
      address: 'Jl. Badrawati, Kw. Candi Borobudur',
    },
    rating: 4.8,
    reviewCount: 12400,
    priceStart: 50000,
    images: [
      'https://picsum.photos/id/214/800/600',
      'https://picsum.photos/id/215/800/600',
    ],
    facilities: ['Guide', 'Museum', 'Toilet', 'Parking'],
    isTrending: false,
    author: {
        id: 'u4',
        name: 'Andi Pratama',
        email: 'andi@test.com',
        avatarUrl: 'https://picsum.photos/id/75/100/100',
        role: 'user',
        stats: { posts: 15, reviews: 30, followers: 150, following: 70 }
    },
    createdAt: '2023-09-15'
  },
   {
    id: 'p5',
    name: 'Sate Maranggi Purwakarta',
    description: 'Sate sapi yang dimarinasi dengan rempah khas, dibakar hingga empuk.',
    category: Category.CULINARY,
    location: {
      province: 'Jawa Barat',
      city: 'Purwakarta',
      address: 'Jl. Raya Cibungur',
    },
    rating: 4.6,
    reviewCount: 450,
    priceStart: 30000,
    priceEnd: 60000,
    images: [
      'https://picsum.photos/id/488/800/600',
    ],
    facilities: ['Dine-in', 'Parking', 'Mushola'],
    isTrending: false,
    author: {
        id: 'u3',
        name: 'Budi Santoso',
        email: 'budi@test.com',
        avatarUrl: 'https://picsum.photos/id/68/100/100',
        role: 'user',
        stats: { posts: 5, reviews: 50, followers: 20, following: 10 }
    },
    createdAt: '2023-10-20'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    placeId: 'p1',
    user: {
      id: 'u99',
      name: 'Rina Nose',
      email: 'rina@test.com',
      avatarUrl: 'https://picsum.photos/id/237/100/100',
      role: 'user',
      stats: { posts: 2, reviews: 10, followers: 5, following: 5 }
    },
    rating: 5,
    comment: 'Pemandangannya luar biasa! Worth every penny walaupun jalan ke bawah agak terjal.',
    date: '2 Hari yang lalu',
    likes: 12
  },
  {
    id: 'r2',
    placeId: 'p1',
    user: {
      id: 'u98',
      name: 'Joko Anwar',
      email: 'joko@test.com',
      avatarUrl: 'https://picsum.photos/id/238/100/100',
      role: 'user',
      stats: { posts: 12, reviews: 40, followers: 200, following: 50 }
    },
    rating: 4,
    comment: 'Sangat ramai saat weekend, tapi tetap indah.',
    date: '1 Minggu yang lalu',
    likes: 4
  }
];