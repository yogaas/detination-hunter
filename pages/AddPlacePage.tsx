import React from 'react';
import Button from '../components/Button';
import { Upload, X, MapPin } from 'lucide-react';

const AddPlacePage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-slate-900">Tambah Tempat Baru</h1>
        <p className="text-slate-500 mt-2">Bagikan hidden gem favoritmu kepada komunitas.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-8">
        
        {/* Photo Upload */}
        <section>
          <label className="block text-sm font-bold text-slate-700 mb-3">Foto Lokasi (Max 5)</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="col-span-2 aspect-video rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:border-primary-500 hover:text-primary-500 hover:bg-primary-50 transition-colors cursor-pointer">
                <Upload size={32} className="mb-2"/>
                <span className="text-sm font-medium">Upload Utama</span>
             </div>
             <div className="aspect-square rounded-xl bg-slate-50 flex items-center justify-center border border-slate-200">
                <span className="text-xs text-slate-400">+ Tambah</span>
             </div>
          </div>
        </section>

        {/* Basic Info */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="md:col-span-2">
             <label className="block text-sm font-bold text-slate-700 mb-2">Nama Tempat</label>
             <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Contoh: Pantai Kelingking" />
           </div>
           
           <div>
             <label className="block text-sm font-bold text-slate-700 mb-2">Kategori</label>
             <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
               <option>Wisata Alam</option>
               <option>Kuliner</option>
               <option>Pantai</option>
             </select>
           </div>

           <div>
             <label className="block text-sm font-bold text-slate-700 mb-2">Provinsi</label>
             <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
               <option>Bali</option>
               <option>Jawa Tengah</option>
               <option>Jawa Barat</option>
             </select>
           </div>
           
           <div className="md:col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-2">Deskripsi</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Ceritakan pengalamanmu dan apa yang menarik di sini..."></textarea>
           </div>
        </section>

        {/* Details */}
        <section className="border-t border-slate-100 pt-6">
           <h3 className="font-heading font-semibold text-lg mb-4">Detail Informasi</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Harga Tiket Masuk (Rp)</label>
                <input type="number" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="0 jika gratis" />
             </div>
             <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Google Maps Link</label>
                <div className="flex">
                   <div className="bg-slate-100 flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 text-slate-500">
                     <MapPin size={18}/>
                   </div>
                   <input type="text" className="w-full px-4 py-3 rounded-r-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="https://maps.google.com/..." />
                </div>
             </div>
           </div>
        </section>

        {/* Facilities */}
        <section className="border-t border-slate-100 pt-6">
           <label className="block text-sm font-bold text-slate-700 mb-4">Fasilitas Tersedia</label>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
             {['Toilet', 'Parkir', 'Mushola', 'Wifi', 'Spot Foto', 'Restoran', 'Penginapan', 'Guide'].map((fac) => (
                <label key={fac} className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500 border-gray-300" />
                  <span className="text-sm text-slate-600">{fac}</span>
                </label>
             ))}
           </div>
        </section>

        <div className="flex justify-end pt-6">
          <Button variant="ghost" className="mr-4">Batal</Button>
          <Button size="lg">Submit Tempat</Button>
        </div>

      </div>
    </div>
  );
};

export default AddPlacePage;