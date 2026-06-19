import React, { useState, useEffect } from 'react';

// Props ko pichle code jaisa hi rakha hai taaki App.tsx mein error na aaye
interface NavbarProps {
  toggleSidebar: () => void;
  toggleTheme: () => void;
  isDark: boolean;
  onLoginClick: () => void;
  isLoggedIn?: boolean;
}

export default function Navbar({ toggleSidebar, toggleTheme, isDark, onLoginClick, isLoggedIn }: NavbarProps) {
  const [time, setTime] = useState('');

  // Live Digital Clock Logic for Cloud OS feel
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    // Kaanch (glass) effect aur responsive borders ke saath modern layout
    <nav className="fixed top-0 w-full z-40 p-4 px-6 flex justify-between items-center text-white backdrop-blur-md bg-black/20 border-b border-white/5">
      
      {/* LEFT SIDE: Menu Button + Logo */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-2xl"
          title="Open Menu"
        >
          ☰
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold shadow-[0_0_15px_rgba(147,51,234,0.5)]">
            HX
          </div>
          <span className="text-xl font-bold tracking-wide">
            HotelX <span className="text-blue-400">AI</span>
          </span>
        </div>
      </div>

      {/* RIGHT SIDE: Live Status Indicators & New Console Look */}
      <div className="flex items-center gap-6">
        
        {/* 1. Live Server Digital Time Display */}
        <div className="hidden sm:flex flex-col text-right font-mono text-xs text-gray-400 border-r border-white/10 pr-4">
          <span className="font-bold text-white tracking-wider">{time}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">System Live</span>
        </div>

        {/* 2. System Integrity & Security Status */}
        <div className="flex items-center gap-3 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="hidden md:inline">Server Online</span>
          </div>
          <div className="w-px h-3 bg-white/10"></div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
            <span>🛡️</span>
            <span className="hidden md:inline">AI Secured</span>
          </div>
        </div>
        
        {/* Refined Console Profile/Login Button */}
        <button 
          onClick={onLoginClick} 
          className={`w-10 h-10 border rounded-full flex items-center justify-center transition-all text-xl shadow-lg
          ${isLoggedIn 
            ? 'bg-red-950/40 border-red-500/40 hover:bg-red-600 text-red-400 hover:text-white' 
            : 'bg-gray-800/80 border-white/20 hover:bg-purple-600 hover:border-purple-400'
          }`}
          title={isLoggedIn ? "Kill Admin Session" : "Console Login / Profile"}
      >
          {isLoggedIn ? '🛑' : '👤'}
        </button>
      </div>
    </nav>
  );
}