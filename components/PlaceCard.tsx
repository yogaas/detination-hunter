import React from 'react';
import { Place } from '../types';
import { MapPin, Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PlaceCardProps {
  place: Place;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  const navigate = useNavigate();

  return (
    <div 
      className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden border border-slate-100"
      onClick={() => navigate(`/place/${place.id}`)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={place.images[0]} 
          alt={place.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <button 
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white text-slate-600 hover:text-red-500 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              // Handle bookmark logic
            }}
          >
            <Heart size={18} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-xs font-semibold text-primary-700">
            {place.category}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-semibold text-slate-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {place.name}
          </h3>
          <div className="flex items-center space-x-1 text-secondary-500 font-medium text-sm">
            <Star size={14} fill="currentColor" />
            <span>{place.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-slate-500 text-sm mb-3">
          <MapPin size={14} className="mr-1 flex-shrink-0" />
          <span className="truncate">{place.location.city}, {place.location.province}</span>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
          <span>{place.reviewCount} Reviews</span>
          {place.priceStart !== undefined && (
             <span className="font-medium text-slate-700">
               {place.priceStart === 0 ? 'Gratis' : `Rp ${place.priceStart.toLocaleString('id-ID')}`}
             </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;