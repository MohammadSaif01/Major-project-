import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const hotelData: any = {
  "GrandPlaza": {
    name: "HotelX Grand Plaza",
    count: 45,
    chart: [
      { time: '08:00', rooms: 12 }, { time: '10:00', rooms: 19 },
      { time: '12:00', rooms: 15 }, { time: '14:00', rooms: 25 },
      { time: '16:00', rooms: 32 }, { time: '18:00', rooms: 45 },
      { time: '20:00', rooms: 38 },
    ]
  },
  "SkyView": {
    name: "Sky View Resort",
    count: 28,
    chart: [
      { time: '08:00', rooms: 5 }, { time: '10:00', rooms: 8 },
      { time: '12:00', rooms: 12 }, { time: '14:00', rooms: 18 },
      { time: '16:00', rooms: 22 }, { time: '18:00', rooms: 28 },
      { time: '20:00', rooms: 25 },
    ]
  }
};

export default function AnalyticsDashboard() {
  const [activeHotel, setActiveHotel] = useState("GrandPlaza");
  const activeData = hotelData[activeHotel];

  return (
    <div className="w-full backdrop-blur-lg bg-white/5 border border-white/10 p-8 rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <select 
            className="bg-transparent text-2xl font-bold text-white cursor-pointer hover:text-purple-400 transition-colors border-none outline-none"
            value={activeHotel}
            onChange={(e) => setActiveHotel(e.target.value)}
          >
            <option value="GrandPlaza" className="bg-[#0f1422]">HotelX Grand Plaza</option>
            <option value="SkyView" className="bg-[#0f1422]">Sky View Resort</option>
          </select>
          <p className="text-xs text-gray-400 mt-1">Real-time Occupancy Status</p>
        </div>
        
        <div className="bg-white/5 border border-white/5 rounded-2xl px-4 py-2 text-right">
          <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">{activeData.count}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Booked Rooms</p>
        </div>
      </div>

      <div className="w-full h-[200px] flex justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activeData.chart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.05} stroke="#fff" />
            <XAxis dataKey="time" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f1422', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
            <Area type="monotone" dataKey="rooms" stroke="#a855f7" strokeWidth={2.5} fill="url(#chartGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}