import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Building2, Layers, DoorOpen } from 'lucide-react';

const hotelData: any = {
  "Grand Plaza": {
    floors: {
      "Floor 1": ["101", "102", "103", "104"],
      "Floor 2": ["201", "202", "203", "204"]
    }
  },
  "Sky View": {
    floors: {
      "Floor 1": ["G01", "G02"],
      "Floor 2": ["L01", "L02"]
    }
  }
};

export default function PropertyMap() {
  const [level, setLevel] = useState('HOTEL'); // HOTEL, FLOOR, ROOM
  const [data, setData] = useState<{ hotel: string | null; floor: string | null }>({ hotel: null, floor: null });

  return (
    <div className="w-full h-96 overflow-hidden">
      {/* Breadcrumb Navigation */}
      <div className="flex gap-2 text-sm text-slate-400 mb-4 items-center">
        {level !== 'HOTEL' && (
          <button onClick={() => setLevel(level === 'ROOM' ? 'FLOOR' : 'HOTEL')} className="hover:text-white"><ChevronLeft size={16}/></button>
        )}
        <span>{data.hotel || 'Hotels'} {data.floor && ` > ${data.floor}`}</span>
      </div>

      <AnimatePresence mode="wait">
        {/* HOTEL VIEW */}
        {level === 'HOTEL' && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-2 gap-4">
            {Object.keys(hotelData).map(h => (
              <button key={h} onClick={() => { setData({hotel: h, floor: null}); setLevel('FLOOR'); }} className="p-8 bg-slate-800 rounded-2xl hover:bg-royal-indigo transition-all flex flex-col items-center">
                <Building2 className="mb-2" /> {h}
              </button>
            ))}
          </motion.div>
        )}

        {/* FLOOR VIEW */}
        {level === 'FLOOR' && data.hotel && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-2 gap-4">
            {Object.keys(hotelData[data.hotel].floors).map(f => (
              <button key={f} onClick={() => { setData({...data, floor: f}); setLevel('ROOM'); }} className="p-8 bg-slate-800 rounded-2xl hover:bg-electric-violet transition-all flex flex-col items-center">
                <Layers className="mb-2" /> {f}
              </button>
            ))}
          </motion.div>
        )}

        {/* ROOM VIEW */}
        {level === 'ROOM' && data.hotel && data.floor && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-4 gap-3">
            {hotelData[data.hotel].floors[data.floor].map((r: string) => (
              <div key={r} className="p-4 bg-emerald-900/30 border border-emerald-500/30 rounded-xl text-center">
                <DoorOpen className="mx-auto mb-1" size={16} /> Room {r}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}