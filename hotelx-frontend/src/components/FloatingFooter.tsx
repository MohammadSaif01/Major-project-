import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, LifeBuoy, Map } from 'lucide-react';

interface FooterProps {
  onChatClick: () => void;
  onMapClick: () => void;
  onSupportClick: () => void; // Support prop add kiya
}

export default function FloatingFooter({ onChatClick, onMapClick, onSupportClick }: FooterProps) {
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {showFooter && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
        >
          <div className="flex items-center gap-3 p-2 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-obsidian/80 border border-slate-200/50 dark:border-slate-700/50 shadow-2xl">
            
            <button 
              onClick={onChatClick}
              className="group relative flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-royal-indigo to-electric-violet dark:from-cyber-cyan dark:to-electric-violet text-white shadow-lg hover:scale-105 transition-all duration-300"
            >
              <MessageSquare size={18} />
              <span className="font-semibold text-sm tracking-wide whitespace-nowrap">
                Let's plan your amazing journey ✨
              </span>
            </button>

            <div className="w-px h-8 bg-slate-300 dark:bg-slate-600/50"></div>

            <div className="flex items-center gap-1">
              <button 
                onClick={onMapClick}
                className="p-2.5 text-slate-500 hover:text-royal-indigo dark:text-slate-400 dark:hover:text-cyber-cyan transition-colors rounded-lg hover:bg-white/50 dark:hover:bg-white/5" 
                title="Property Map"
              >
                <Map size={20} />
              </button>
              
              {/* Support Button Click Handler */}
              <button 
                onClick={onSupportClick}
                className="p-2.5 text-slate-500 hover:text-royal-indigo dark:text-slate-400 dark:hover:text-cyber-cyan transition-colors rounded-lg hover:bg-white/50 dark:hover:bg-white/5" 
                title="Support"
              >
                <LifeBuoy size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}