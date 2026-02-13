import React from 'react';
import { useStore } from '../store';
import { MapPin, Calendar, Link as LinkIcon, Edit2 } from 'lucide-react';
import Button from '../components/Button';
import { MOCK_PLACES } from '../constants';
import PlaceCard from '../components/PlaceCard';

const ProfilePage: React.FC = () => {
  const { currentUser } = useStore();

  if (!currentUser) return <div>Loading...</div>;

  return (
    <div>
       {/* Cover & Header */}
       <div className="relative mb-20 md:mb-24">
         <div className="h-48 md:h-64 rounded-2xl overflow-hidden bg-slate-200">
            <img src={currentUser.coverUrl} className="w-full h-full object-cover" alt="Cover" />
         </div>
         <div className="absolute -bottom-16 left-6 md:left-10 flex items-end">
            <div className="p-1 bg-white rounded-full">
               <img src={currentUser.avatarUrl} className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white" alt="Avatar" />
            </div>
            <div className="mb-4 ml-4 hidden md:block">
               <h1 className="text-2xl font-bold text-white drop-shadow-md">{currentUser.name}</h1>
               <p className="text-white/90 font-medium drop-shadow-md">@dimasanggara</p>
            </div>
         </div>
         <div className="absolute bottom-4 right-6">
            <Button variant="secondary" size="sm" className="shadow-lg"><Edit2 size={16} className="mr-2"/> Edit Profile</Button>
         </div>
       </div>

       {/* Mobile Name */}
       <div className="md:hidden px-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-900">{currentUser.name}</h1>
          <p className="text-slate-500">@dimasanggara</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-0">
          {/* Sidebar Info */}
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-600 mb-4">{currentUser.bio}</p>
                <div className="space-y-3 text-sm text-slate-500">
                   <div className="flex items-center"><MapPin size={16} className="mr-2"/> Jakarta, Indonesia</div>
                   <div className="flex items-center"><Calendar size={16} className="mr-2"/> Joined March 2023</div>
                   <div className="flex items-center"><LinkIcon size={16} className="mr-2 text-primary-600"/> dimas-travels.com</div>
                </div>
                <div className="flex justify-between mt-6 pt-6 border-t border-slate-100 text-center">
                   <div>
                      <div className="font-bold text-slate-900 text-lg">{currentUser.stats.posts}</div>
                      <div className="text-xs text-slate-400">Posts</div>
                   </div>
                   <div>
                      <div className="font-bold text-slate-900 text-lg">{currentUser.stats.followers}</div>
                      <div className="text-xs text-slate-400">Followers</div>
                   </div>
                   <div>
                      <div className="font-bold text-slate-900 text-lg">{currentUser.stats.following}</div>
                      <div className="text-xs text-slate-400">Following</div>
                   </div>
                </div>
             </div>
          </div>

          {/* Main Content Tabs */}
          <div className="md:col-span-2">
             <div className="flex border-b border-slate-200 mb-6">
                <button className="px-6 py-3 text-primary-600 border-b-2 border-primary-600 font-medium">Postingan</button>
                <button className="px-6 py-3 text-slate-500 hover:text-slate-800 font-medium">Reviews</button>
                <button className="px-6 py-3 text-slate-500 hover:text-slate-800 font-medium">Bookmarks</button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_PLACES.slice(0, 2).map(place => (
                   <PlaceCard key={place.id} place={place} />
                ))}
             </div>
          </div>
       </div>
    </div>
  );
};

export default ProfilePage;