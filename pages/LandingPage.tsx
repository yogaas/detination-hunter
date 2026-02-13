import React from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import PlaceCard from '../components/PlaceCard';
import { MOCK_PLACES } from '../constants';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1516690561799-46d8f74f9dab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Indonesia Landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-900/60"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium mb-6 animate-fade-in-up">
            👋 Selamat Datang di NusantaraGo
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-md">
            Temukan Surga Tersembunyi <br/> di <span className="text-emerald-400">Indonesia</span>
          </h1>
          <p className="text-lg text-slate-200 mb-8 max-w-2xl mx-auto">
            Jelajahi keindahan alam, kekayaan budaya, dan kuliner lezat nusantara bersama komunitas traveler terbesar.
          </p>

          <div className="bg-white p-2 rounded-full shadow-2xl max-w-3xl mx-auto flex items-center transform transition-all hover:scale-105">
            <div className="flex-1 px-6 border-r border-slate-200 hidden md:block">
               <label className="block text-xs font-bold text-slate-500 text-left uppercase tracking-wider">Lokasi</label>
               <input type="text" placeholder="Mau kemana?" className="w-full text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none" />
            </div>
            <div className="flex-1 px-6 border-r border-slate-200">
               <label className="block text-xs font-bold text-slate-500 text-left uppercase tracking-wider hidden md:block">Kategori</label>
               <select className="w-full text-sm font-medium text-slate-900 bg-transparent focus:outline-none">
                 <option>Semua Kategori</option>
                 <option>Wisata Alam</option>
                 <option>Kuliner</option>
               </select>
            </div>
            <div className="p-1">
               <Button 
                  size="lg" 
                  className="rounded-full !px-8 shadow-lg shadow-primary-500/30"
                  onClick={() => navigate('/login')} // Redirect to login for demo flow
               >
                 <Search className="w-5 h-5 mr-2" />
                 Cari
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Kategori Populer</h2>
            <p className="text-slate-500">Temukan inspirasi perjalanan sesuai minatmu</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {['Alam', 'Pantai', 'Kuliner', 'Sejarah', 'Budaya', 'Belanja'].map((cat, idx) => (
              <div key={idx} className="group p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/10 transition-all cursor-pointer text-center">
                 <div className="w-12 h-12 mx-auto bg-white rounded-full flex items-center justify-center text-primary-600 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <MapPin size={24}/> 
                 </div>
                 <h3 className="font-semibold text-slate-800 group-hover:text-primary-700">{cat}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
             <div>
               <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2">Destinasi Trending 🔥</h2>
               <p className="text-slate-500">Tempat yang sedang hangat dibicarakan minggu ini</p>
             </div>
             <Button variant="ghost" onClick={() => navigate('/explore')}>Lihat Semua <ArrowRight size={16} className="ml-2"/></Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PLACES.slice(0, 4).map(place => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer is handled in layout but typically complex landing pages have their own big footer. Keeping it simple as requested. */}
    </div>
  );
};

export default LandingPage;