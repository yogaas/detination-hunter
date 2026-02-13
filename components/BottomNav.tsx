import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, PlusCircle, Bell, User } from 'lucide-react';
import { useStore } from '../store';

const BottomNav: React.FC = () => {
  const { currentUser } = useStore();

  if (!currentUser) return null;

  const navItems = [
    { icon: Home, path: '/home', label: 'Home' },
    { icon: Compass, path: '/explore', label: 'Explore' },
    { icon: PlusCircle, path: '/add', label: 'Add', isPrimary: true },
    { icon: Bell, path: '/notifications', label: 'Notif' },
    { icon: User, path: '/profile', label: 'Profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2 pb-safe z-50 flex justify-between items-center h-16 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center space-y-1 ${
              item.isPrimary 
                ? 'text-primary-600 -mt-6' 
                : isActive 
                  ? 'text-primary-600' 
                  : 'text-slate-400'
            }`
          }
        >
          {item.isPrimary ? (
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary-200">
              <item.icon size={24} />
            </div>
          ) : (
            <>
              <item.icon size={22} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;