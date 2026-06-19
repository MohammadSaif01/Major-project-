import React from 'react';
import { LayoutDashboard, Home, Map, LifeBuoy, CheckSquare, Star, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
  onNavigate: (view: 'home' | 'dashboard') => void; // Prop link kiye
  currentView: 'home' | 'dashboard';
}

export default function Sidebar({ isOpen, closeSidebar, onNavigate, currentView }: SidebarProps) {
  return (
    <aside className={`fixed top-0 left-0 h-full w-64 z-50 transition-transform duration-300 transform 
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
      backdrop-blur-xl bg-black/40 border-r border-white/5 pt-24 px-4 text-white`}
    >
      <button onClick={closeSidebar} className="absolute top-6 right-4 lg:hidden p-2 hover:bg-white/10 rounded-xl">
        <X size={20} />
      </button>

      <div className="space-y-6">
        <div className="px-3 mb-4">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Main Console</p>
        </div>
        
        <nav className="space-y-1.5">
          {/* Homepage Button */}
          <button
            onClick={() => onNavigate('home')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
              ${currentView === 'home' 
                ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/10 border border-purple-500/30 text-white shadow-[0_0_15px_rgba(147,51,234,0.15)]' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
          >
            <Home size={18} className={currentView === 'home' ? 'text-purple-400' : 'text-gray-400'} />
            Main Homepage
          </button>

          {/* Dashboard Console Button */}
          <button
            onClick={() => onNavigate('dashboard')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
              ${currentView === 'dashboard' 
                ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/10 border border-purple-500/30 text-white shadow-[0_0_15px_rgba(147,51,234,0.15)]' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
          >
            <LayoutDashboard size={18} className={currentView === 'dashboard' ? 'text-purple-400' : 'text-gray-400'} />
            Dashboard
          </button>
        </nav>

        {/* Identity Block */}
        <div className="absolute bottom-6 left-4 right-4 p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center font-bold text-xs">M</div>
          <div>
            <p className="text-xs font-bold truncate">Mohammad Saif</p>
            <p className="text-[10px] text-gray-500 font-mono">System Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}