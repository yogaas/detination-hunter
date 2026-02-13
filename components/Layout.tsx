import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';
import BottomNav from './BottomNav';
import { useStore } from '../store';

const Layout: React.FC = () => {
  const { isAuthenticated } = useStore();
  const location = useLocation();
  
  // Check if we are on a place detail page
  const isPlaceDetailPage = location.pathname.startsWith('/place/');
  const showRightSidebar = isAuthenticated && !isPlaceDetailPage;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto md:px-6 lg:px-8 flex items-start">
        {/* Left Sidebar (Only if logged in) */}
        {isAuthenticated && <Sidebar />}

        {/* Main Content Area */}
        {/* If RightSidebar is hidden, we allow main content to take full remaining width centrally */}
        <main className={`flex-1 min-w-0 ${isAuthenticated ? 'px-4 py-6 md:px-6' : ''} ${!showRightSidebar ? 'max-w-5xl mx-auto' : ''}`}>
           <Outlet />
        </main>

        {/* Right Sidebar (Only if logged in AND not on detail page) */}
        {showRightSidebar && <RightSidebar />}
      </div>

      {isAuthenticated && <BottomNav />}

      {/* Footer for non-authenticated layout */}
      {!isAuthenticated && (
        <footer className="bg-white border-t border-slate-100 py-12 mt-12">
           <div className="container mx-auto px-4 text-center">
              <p className="text-slate-500 text-sm">© 2024 NusantaraGo. Made with ❤️ for Indonesia.</p>
           </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;