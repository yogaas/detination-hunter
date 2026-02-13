import React from 'react';
import { MOCK_PLACES } from '../constants';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Award } from 'lucide-react';

const RightSidebar: React.FC = () => {
  const navigate = useNavigate();
  const recommendations = MOCK_PLACES.slice(0, 3);

  return (
    <aside className="hidden lg:block w-80 h-[calc(100vh-4rem)] sticky top-16 px-4 py-6 overflow-y-auto no-scrollbar">
      
      {/* Promo Section */}
      <div className="bg-gradient-to-br from-secondary-500 to-orange-600 rounded-2xl p-5 mb-8 text-white shadow-lg shadow-orange-200">
        <h3 className="font-heading font-bold text-lg mb-2">Promo UMKM 🇮🇩</h3>
        <p className="text-sm text-orange-50 mb-4">Dapatkan diskon 20% untuk kuliner lokal di area Yogyakarta.</p>
        <button className="text-xs font-bold bg-white text-orange-600 px-3 py-2 rounded-lg hover:bg-orange-50 transition">
          Lihat Detail
        </button>
      </div>

      {/* Recommendations */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-slate-900 flex items-center">
            <TrendingUp size={18} className="mr-2 text-primary-600"/> Rekomendasi
          </h3>
          <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">Lihat Semua</button>
        </div>
        <div className="space-y-4">
          {recommendations.map((place) => (
            <div 
              key={place.id} 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => navigate(`/place/${place.id}`)}
            >
              <img src={place.images[0]} alt={place.name} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h4 className="text-sm font-semibold text-slate-800 group-hover:text-primary-600 line-clamp-1">{place.name}</h4>
                <p className="text-xs text-slate-500">{place.location.city}</p>
                <div className="flex items-center mt-1">
                   <span className="text-xs font-medium text-orange-500">★ {place.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Contributors */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-slate-900 flex items-center">
            <Award size={18} className="mr-2 text-yellow-500"/> Top Contributor
          </h3>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition">
               <div className="flex items-center space-x-3">
                 <img src={`https://picsum.photos/id/${50 + i}/100/100`} className="w-8 h-8 rounded-full border border-slate-200" alt="User" />
                 <div>
                   <p className="text-xs font-bold text-slate-800">User {i}</p>
                   <p className="text-[10px] text-slate-500">1.2k points</p>
                 </div>
               </div>
               <button className="text-xs text-primary-600 font-medium px-2 py-1 bg-primary-50 rounded-lg">Follow</button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;