import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, Bookmark, PlusCircle, Bell, User, LogOut, Settings } from 'lucide-react';
import { useStore } from '../store';

const Sidebar: React.FC = () => {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Bookmark, label: 'Bookmark', path: '/bookmarks' },
    { icon: PlusCircle, label: 'Add Place', path: '/add' },
    { icon: Bell, label: 'Notification', path: '/notifications' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  if (!currentUser) return null;

  return (
    <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-4rem)] sticky top-16 px-4 py-6 border-r border-slate-100 bg-white">
      {/* User Mini Profile */}
      <div className="flex items-center p-3 mb-6 bg-slate-50 rounded-xl border border-slate-100">
        <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover" />
        <div className="ml-3 overflow-hidden">
          <p className="text-sm font-semibold text-slate-900 truncate">{currentUser.name}</p>
          <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-100 space-y-1">
        <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors">
          <Settings className="w-5 h-5 mr-3" />
          Settings
        </button>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;