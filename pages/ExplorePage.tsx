import React from 'react';
import { MOCK_PLACES } from '../constants';
import PlaceCard from '../components/PlaceCard';

const ExplorePage: React.FC = () => {
  // Simulating more data for grid
  const places = [...MOCK_PLACES, ...MOCK_PLACES, ...MOCK_PLACES];

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-heading font-bold text-slate-900">Jelajahi Nusantara</h1>
        <p className="text-slate-500 mt-2">Temukan inspirasi dari ribuan kontributor</p>
      </div>
      
      {/* Masonry-ish Layout using columns */}
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {places.map((place, index) => (
          <div key={`${place.id}-${index}`} className="break-inside-avoid">
             <PlaceCard place={place} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;