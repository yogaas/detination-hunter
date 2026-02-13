import React from 'react';
import { MOCK_PLACES } from '../constants';
import PlaceCard from '../components/PlaceCard';
import { SlidersHorizontal } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-8">
      
      {/* Top Bar for Mobile/Tablet context mainly, desktop uses Navbar search */}
      <div className="md:hidden">
        <h1 className="text-2xl font-heading font-bold text-slate-900 mb-1">Hi, Dimas! 👋</h1>
        <p className="text-slate-500 text-sm">Mau kemana hari ini?</p>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-2">
        <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-white rounded-full text-sm font-medium shadow-lg shadow-slate-200 flex-shrink-0">
          <SlidersHorizontal size={14} />
          <span>Filters</span>
        </button>
        {['Terdekat', 'Populer', 'Kuliner', 'Alam', 'Pantai', 'Hemat', 'Hotel'].map((filter, i) => (
          <button 
            key={i}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-medium whitespace-nowrap hover:border-primary-500 hover:text-primary-600 transition-colors flex-shrink-0"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Section: Trending */}
      <section>
        <h2 className="text-xl font-heading font-bold text-slate-900 mb-4">Sedang Trending 🔥</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {MOCK_PLACES.filter(p => p.isTrending).map(place => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      {/* Section: Feed */}
      <section>
        <h2 className="text-xl font-heading font-bold text-slate-900 mb-4">Jelajahi Terbaru</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {MOCK_PLACES.map(place => (
            <PlaceCard key={`feed-${place.id}`} place={place} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;