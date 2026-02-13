import { create } from 'zustand';
import { User } from './types';

interface AppState {
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
}

// Mock User Data
const MOCK_USER: User = {
  id: 'u1',
  name: 'Dimas Anggara',
  email: 'dimas@example.com',
  avatarUrl: 'https://picsum.photos/id/64/200/200',
  coverUrl: 'https://picsum.photos/id/193/1200/400',
  bio: 'Travel enthusiast & Food lover. Exploring Indonesia one island at a time.',
  role: 'contributor',
  stats: {
    posts: 24,
    reviews: 156,
    followers: 1205,
    following: 340
  }
};

export const useStore = create<AppState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  login: (user: User) => set({ isAuthenticated: true, currentUser: user }),
  logout: () => set({ isAuthenticated: false, currentUser: null }),
}));

export const mockLogin = () => {
  useStore.getState().login(MOCK_USER);
};