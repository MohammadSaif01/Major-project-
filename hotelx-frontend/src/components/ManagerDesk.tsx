import { useState, useEffect } from 'react';
import { 
  Users, AlertTriangle, CheckCircle, BedDouble, LogOut, 
  Sparkles, Utensils, Wrench, Bell, Clock, CalendarDays, 
  ClipboardList, CheckSquare
} from 'lucide-react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function ManagerDesk({ metrics, onLogout }: { metrics: any, onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<'frontdesk' | 'housekeeping' | 'roomservice' | 'maintenance'>('roomservice');
  
  // 🚀 INTERACTIVE STATE FOR ROOMS
  const [roomsData, setRoomsData] = useState([
    { id: '101', status: 'vacant', type: 'Deluxe', guest: '' },
    { id: '102', status: 'dirty', type: 'Suite', guest: '' },
    { id: 'Suite 405', status: 'occupied', type: 'Suite', guest: 'Valued Guest' },
    { id: '205', status: 'maintenance', type: 'Standard', guest: '' },
  ]);

  const [activeOrders, setActiveOrders] = useState<any[]>([
    { id: 'ORD-000', room: '102', type: 'Concierge', details: 'System Boot Test', time: '1 min ago', status: 'Action Required' }
  ]);
  const [newAlert, setNewAlert] = useState('');

  // 📡 Socket Listener
  useEffect(() => {
    socket.on('manager_receive_order', (newOrder) => {
      setActiveOrders((prev) => [newOrder, ...prev]);
      setNewAlert(`🚨 New Request: Room ${newOrder.room} asked for ${newOrder.type}`);
      setTimeout(() => setNewAlert(''), 5000);
    });
    return () => { socket.off('manager_receive_order'); };
  }, []);

  // 🛠️ ACTION: Resolve/Delete Order
  const handleResolveOrder = (orderId: string) => {
    setActiveOrders((prev) => prev.filter(order => order.id !== orderId));
  };

  // 🛠️ ACTION: Change Room Status
  const changeRoomStatus = (roomId: string, newStatus: string) => {
    setRoomsData((prev) => prev.map(room => room.id === roomId ? { ...room, status: newStatus } : room));
  };

  return (
    <div className="space-y-6 animate-fade-in w-full relative">
      
      {/* Dynamic Pop-up Alert */}
      {newAlert && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-8 py-4 rounded-2xl shadow-[0_0_40px_rgba(220,38,38,0.5)] font-black text-sm flex items-center gap-3 animate-bounce">
          <AlertTriangle size={24} className="animate-pulse" /> {newAlert}
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center bg-blue-950/20 border border-blue-500/30 p-6 rounded-3xl relative overflow-hidden">
        <div><h2 className="text-3xl font-black text-white mt-2">Operations Desk</h2></div>
        
        <div className="flex bg-black/40 border border-white/10 rounded-xl p-1 z-10">
          <button onClick={() => setActiveTab('frontdesk')} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${activeTab === 'frontdesk' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}><BedDouble size={14} /> Front Desk</button>
          <button onClick={() => setActiveTab('roomservice')} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${activeTab === 'roomservice' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <Utensils size={14} /> Requests
            {activeOrders.length > 0 && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse ml-1"></span>}
          </button>
        </div>
        <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-xl text-xs font-bold"><LogOut size={14} /> Logout</button>
      </div>

      {/* TAB 1: FRONT DESK (Interactive Kanban) */}
      {activeTab === 'frontdesk' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in">
          {roomsData.map((room) => (
            <div key={room.id} className={`p-4 rounded-2xl border flex flex-col justify-between h-36 relative group transition-all ${
              room.status === 'vacant' ? 'bg-emerald-500/10 border-emerald-500/30' :
              room.status === 'occupied' ? 'bg-blue-500/10 border-blue-500/30' :
              room.status === 'dirty' ? 'bg-amber-500/10 border-amber-500/30' :
              'bg-red-500/10 border-red-500/30'
            }`}>
              <div className="flex justify-between items-start"><span className="text-lg font-black text-white">{room.id}</span><BedDouble size={18} className="text-gray-400" /></div>
              <div><p className="text-[10px] text-gray-400 uppercase">{room.type}</p><p className="text-xs font-bold text-white">{room.status === 'occupied' ? room.guest : room.status}</p></div>
              
              {/* 🛠️ ASLI INTERACTIVE BUTTONS */}
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-2 p-2">
                {room.status === 'vacant' && <button onClick={() => changeRoomStatus(room.id, 'occupied')} className="w-full py-2 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:scale-105 transition-transform">Check-In Guest</button>}
                {room.status === 'occupied' && <button onClick={() => changeRoomStatus(room.id, 'dirty')} className="w-full py-2 bg-amber-600 text-white text-[10px] font-bold rounded-lg hover:scale-105 transition-transform">Check-Out (Mark Dirty)</button>}
                {room.status === 'dirty' && <button onClick={() => changeRoomStatus(room.id, 'vacant')} className="w-full py-2 bg-emerald-600 text-white text-[10px] font-bold rounded-lg hover:scale-105 transition-transform">Mark Cleaned</button>}
                {room.status === 'maintenance' && <button onClick={() => changeRoomStatus(room.id, 'vacant')} className="w-full py-2 bg-emerald-600 text-white text-[10px] font-bold rounded-lg hover:scale-105 transition-transform">Fix Resolved</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: IN-ROOM DINING & REQUESTS (Interactive List) */}
      {activeTab === 'roomservice' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeOrders.map((order) => (
              <div key={order.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full ${order.type === 'Food' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                <div className="flex justify-between items-start mb-3">
                  <div><span className="px-2 py-0.5 bg-white/10 rounded text-[9px] font-mono font-bold uppercase text-gray-300">{order.type}</span><h4 className="text-xl font-black text-white mt-1">{order.room}</h4></div>
                </div>
                <p className="text-sm text-gray-300 font-medium mb-4">{order.details}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-3">
                  <span className="text-[10px] text-gray-400">{order.time}</span>
                  {/* 🛠️ ASLI DISMISS BUTTON */}
                  <button onClick={() => handleResolveOrder(order.id)} className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 text-xs font-bold transition-colors hover:text-white">
                    Mark Done
                  </button>
                </div>
              </div>
            ))}
          </div>
          {activeOrders.length === 0 && <p className="text-center text-gray-500 mt-10">All clear! No pending requests.</p>}
        </div>
      )}
    </div>
  );
}