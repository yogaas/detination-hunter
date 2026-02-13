import React from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_PLACES, MOCK_REVIEWS } from '../constants';
import { Star, MapPin, Share2, Bookmark, Clock, Phone, Globe, ChevronLeft, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const PlaceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const place = MOCK_PLACES.find(p => p.id === id) || MOCK_PLACES[0]; // Fallback to first

  return (
    <div className="pb-20 md:pb-8 animate-fade-in">
      {/* Mobile Back Button */}
      <div className="md:hidden absolute top-4 left-4 z-20">
         <button onClick={() => navigate(-1)} className="p-2 bg-white/50 backdrop-blur rounded-full shadow-sm hover:bg-white transition">
           <ChevronLeft size={24} />
         </button>
      </div>

      {/* Gallery Carousel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-72 md:h-[450px] rounded-2xl overflow-hidden mb-8 shadow-sm">
        <div className="md:col-span-2 h-full relative group cursor-pointer">
           <img src={place.images[0]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Main" />
           <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <img src={place.images[1] || place.images[0]} className="w-full h-full object-cover hover:brightness-110 transition" alt="Sub 1" />
           <img src={place.images[2] || place.images[0]} className="w-full h-full object-cover hover:brightness-110 transition" alt="Sub 2" />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
           <img src={place.images[0]} className="w-full h-full object-cover hover:brightness-110 transition" alt="Sub 3" />
           <div className="relative h-full cursor-pointer group">
             <img src={place.images[1] || place.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="Sub 4" />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-semibold backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all">
               + Lihat Semua Foto
             </div>
           </div>
        </div>
      </div>

      {/* Main Content Layout - Switch to lg:grid for better tablet view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Info */}
          <div className="border-b border-slate-100 pb-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-2">{place.name}</h1>
                <div className="flex items-center text-slate-600 text-sm md:text-base">
                  <MapPin size={18} className="mr-1 text-slate-400"/>
                  {place.location.address}, {place.location.city}, {place.location.province}
                </div>
              </div>
              
              <div className="flex space-x-3 self-start">
                <button className="flex items-center px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition font-medium text-sm text-slate-700">
                  <Share2 size={18} className="mr-2"/> Share
                </button>
                <button className="flex items-center px-4 py-2 rounded-xl border border-slate-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition font-medium text-sm text-slate-700">
                  <Bookmark size={18} className="mr-2"/> Save
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold border border-primary-100 uppercase tracking-wide">
                {place.category}
              </span>
              <div className="flex items-center">
                <Star fill="#eab308" stroke="#eab308" size={18} className="mr-1"/>
                <span className="font-bold text-slate-900 mr-1">{place.rating}</span>
                <span className="text-slate-500 underline decoration-slate-300 decoration-dotted cursor-pointer">({place.reviewCount} ulasan)</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="text-slate-600 font-medium">Top Rated Destination</div>
            </div>
          </div>

          {/* Description */}
          <div>
             <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">Tentang Tempat Ini</h3>
             <p className="text-slate-600 leading-loose text-lg font-light">
              {place.description}
             </p>
          </div>

          {/* Facilities */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="font-heading font-bold text-xl mb-4 text-slate-900">Fasilitas Tersedia</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {place.facilities.map((fac, i) => (
                <div key={i} className="flex items-center text-slate-700">
                  <CheckCircle2 size={18} className="text-primary-600 mr-3 flex-shrink-0" />
                  <span className="text-sm font-medium">{fac}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="pt-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-heading font-bold text-2xl text-slate-900">Ulasan Pengunjung</h3>
              <Button size="sm" variant="outline">Tulis Review</Button>
            </div>
            <div className="space-y-8">
              {MOCK_REVIEWS.map((review) => (
                <div key={review.id} className="flex gap-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition">
                  <img src={review.user.avatarUrl} className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100" alt={review.user.name}/>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                          <h4 className="font-bold text-slate-900">{review.user.name}</h4>
                          <span className="text-xs text-slate-400">{review.date}</span>
                       </div>
                       <div className="flex bg-yellow-50 px-2 py-1 rounded-lg">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "#eab308" : "none"} stroke={i < review.rating ? "#eab308" : "#cbd5e1"} />
                          ))}
                       </div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="ghost">Lihat Semua {place.reviewCount} Ulasan</Button>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Info Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
             
             {/* Main Booking/Info Card */}
             <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <div className="mb-6">
                   <p className="text-sm font-medium text-slate-500 mb-1">Harga Tiket Masuk</p>
                   <div className="flex items-baseline">
                     <span className="text-3xl font-heading font-bold text-slate-900">
                       {place.priceStart === 0 ? 'Gratis' : `Rp ${place.priceStart?.toLocaleString('id-ID')}`}
                     </span>
                     {place.priceStart !== 0 && <span className="text-sm text-slate-400 ml-1">/ orang</span>}
                   </div>
                </div>

                <div className="space-y-4 mb-6">
                   <div className="flex p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <Clock className="w-5 h-5 text-slate-400 mr-3 mt-0.5" />
                      <div>
                         <p className="text-sm font-bold text-slate-900">Buka Hari Ini</p>
                         <p className="text-xs text-emerald-600 font-medium">08:00 - 17:00 WIB</p>
                      </div>
                   </div>
                </div>

                <Button fullWidth size="lg" className="mb-3 font-bold shadow-lg shadow-primary-500/20">
                  Navigasi ke Lokasi
                </Button>
                <p className="text-center text-xs text-slate-400">Tidak dikenakan biaya reservasi</p>
             </div>

             {/* Map Card */}
             <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                 <div className="h-48 w-full bg-slate-200 rounded-xl relative overflow-hidden group">
                     {/* Static Map Image Placeholder */}
                     <img 
                       src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Bali_location_map.svg/1200px-Bali_location_map.svg.png" 
                       className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition duration-500" 
                       alt="Map Location" 
                     />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-md flex items-center text-sm font-bold text-slate-700 group-hover:scale-105 transition">
                           <MapPin size={16} className="text-red-500 mr-2" fill="currentColor"/>
                           Lihat di Peta
                        </div>
                     </div>
                 </div>
                 <div className="p-4">
                    <h4 className="font-bold text-slate-900 mb-2">Lokasi</h4>
                    <p className="text-sm text-slate-500 leading-relaxed mb-3">
                       {place.location.address}
                    </p>
                    <div className="space-y-2">
                       <a href="#" className="flex items-center text-sm text-primary-600 font-medium hover:underline">
                          <Globe size={14} className="mr-2"/> Website Resmi
                       </a>
                       <div className="flex items-center text-sm text-slate-600">
                          <Phone size={14} className="mr-2"/> +62 812 3456 7890
                       </div>
                    </div>
                 </div>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetailPage;