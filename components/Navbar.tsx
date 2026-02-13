import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, LogIn, Menu, X } from 'lucide-react';
import Button from './Button';
import { useStore } from '../store';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { isAuthenticated } = useStore();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-2">
              <Compass className="text-white w-5 h-5" />
            </div>
            <span className="font-heading font-bold text-xl text-slate-900 tracking-tight">
              Nusantara<span className="text-primary-600">Go</span>
            </span>
          </div>

          {/* Desktop Menu */}
          {!isAuthenticated && (
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/explore" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Explore</Link>
              <Link to="/trending" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Trending</Link>
              <div className="flex items-center space-x-4 ml-4">
                <Link to="/login" className="text-slate-900 font-medium hover:text-primary-600">Masuk</Link>
                <Link to="/login">
                   <Button size="sm">Daftar</Button>
                </Link>
              </div>
            </div>
          )}

           {isAuthenticated && (
             <div className="hidden md:flex flex-1 max-w-lg mx-8">
               <div className="relative w-full">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Search className="h-4 w-4 text-slate-400" />
                 </div>
                 <input
                   type="text"
                   className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm transition-all"
                   placeholder="Cari destinasi impian..."
                 />
               </div>
             </div>
           )}

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
             {!isAuthenticated && (
                <Link to="/login" className="mr-4">
                    <Button size="sm" variant="ghost"><LogIn size={20}/></Button>
                </Link>
             )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && !isAuthenticated && (
        <div className="md:hidden bg-white border-t border-slate-100 py-2">
          <div className="px-4 space-y-3">
             <Link to="/explore" className="block py-2 text-slate-600 font-medium">Explore</Link>
             <Link to="/trending" className="block py-2 text-slate-600 font-medium">Trending</Link>
             <div className="pt-2 border-t border-slate-100">
               <Link to="/login" className="block w-full">
                  <Button fullWidth>Daftar Sekarang</Button>
               </Link>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;