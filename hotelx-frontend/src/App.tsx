import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import FloatingFooter from './components/FloatingFooter';
import CinematicLandscape3D from './components/CinematicLandscape3D';
import AuthModal from './components/AuthModal'; 
import AIChatModal from './components/AIChatModal'; 
import SupportModal from './components/SupportModal'; 
import AnalyticsDashboard from './components/AnalyticsDashboard'; 
import PropertyMap from './components/PropertyMap'; 
import { MetricsGrid } from './components/MetricsGrid';

// 🚀 NAYE MODULAR COMPONENTS IMPORT KIYE HAIN
import GuestPortal from './components/GuestPortal';
import ManagerDesk from './components/ManagerDesk';
import AdminConsole from './components/AdminConsole';

import { 
  ArrowRight, Terminal, Star, MapPin, BedDouble, Layers, ArrowUpRight
} from 'lucide-react';

const homepageHotels = [
  { name: "HotelX Grand Plaza", location: "Hazratganj, Lucknow", rating: "4.9", rooms: "120 Rooms", floors: "12 Floors", price: "₹8,500/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
  { name: "Sky View Resort", location: "Gomti Nagar, Lucknow", rating: "4.8", rooms: "85 Suites", floors: "4 Floors", price: "₹12,000/night", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" },
  { name: "The Elite Imperial", location: "Connaught Place, Delhi", rating: "4.7", rooms: "200 Rooms", floors: "18 Floors", price: "₹9,800/night", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
  { name: "Ocean Breeze Cabanas", location: "Candolim, Goa", rating: "4.9", rooms: "60 Chalets", floors: "2 Floors", price: "₹15,500/night", image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" },
  { name: "Ananda Vedic Retreat", location: "Rishikesh, UK", rating: "4.6", rooms: "50 Cottages", floors: "3 Floors", price: "₹11,000/night", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80" },
  { name: "Royal Heritage Palace", location: "Udaipur, Rajasthan", rating: "5.0", rooms: "75 Suites", floors: "4 Floors", price: "₹22,000/night", image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=600&q=80" }
];

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAuthOpen, setIsAuthOpen] = useState(false); 
  const [isChatOpen, setIsChatOpen] = useState(false); 
  const [isSupportOpen, setIsSupportOpen] = useState(false); 
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<string | null>(null);

  // 📡 NEW LIVE STATES: Real database metrics and arrays container hooks
  const [liveServerMetrics, setLiveServerMetrics] = useState<any>(null);
  const [guestStayDetails, setGuestStayDetails] = useState<any>(null);
  const [liveStreamLogs, setLiveStreamLogs] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) setScrollProgress(window.scrollY / totalHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🔐 UPDATED: Handles authentication variables incoming from Fetch server calls
  const handleLoginSuccess = (userRole: string, token: string, clearanceToken: string) => {
    setIsLoggedIn(true);
    setActiveRole(userRole);
    setAdminToken(clearanceToken);
    
    // Save generated Web Token directly inside client browser container storage
    localStorage.setItem('hotelx_jwt', token);
    setIsAuthOpen(false);
    setCurrentView('dashboard');
  };

  // 📡 NEW: Sync hook executing real-time data downloads upon login toggle
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchSecureTelemetryData = async () => {
      const jwtToken = localStorage.getItem('hotelx_jwt');
      if (!jwtToken) return;

      try {
        if (activeRole === 'admin' || activeRole === 'manager') {
          const res = await fetch('http://localhost:5000/api/dashboard/telemetry-stream', {
            headers: { 'Authorization': `Bearer ${jwtToken}` }
          });
          const data = await res.json();
          if (data.success) {
            setLiveServerMetrics(data.metrics);
            setLiveStreamLogs(data.liveLogs || []);
          }
        } else if (activeRole === 'user') {
          const res = await fetch('http://localhost:5000/api/dashboard/guest-stay', {
            headers: { 'Authorization': `Bearer ${jwtToken}` }
          });
          const data = await res.json();
          if (data.success) {
            setGuestStayDetails(data.stayDetails);
          }
        }
      } catch (err) {
        console.error("Telemetry channel synchronization failed completely.", err);
      }
    };

    fetchSecureTelemetryData();
  }, [isLoggedIn, activeRole]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAdminToken(null);
    setActiveRole(null);
    setLiveServerMetrics(null);
    setGuestStayDetails(null);
    setLiveStreamLogs([]);
    localStorage.removeItem('hotelx_jwt'); // Securely logs out session state
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen font-sans text-white transition-all duration-700 relative bg-[#090d16]">
      {currentView === 'home' && (
        <div className="fixed inset-0 z-0 pointer-events-none animate-fade-in">
          <CinematicLandscape3D progress={scrollProgress} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#090d16]/95"></div>
        </div>
      )}

      <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} toggleTheme={() => setIsDarkMode(!isDarkMode)} isDark={isDarkMode} onLoginClick={isLoggedIn ? handleLogout : () => setIsAuthOpen(true)} isLoggedIn={isLoggedIn} />
      <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} onNavigate={(view) => { setCurrentView(view); setIsSidebarOpen(false); }} currentView={currentView} />

      <main className={`relative z-10 pt-28 px-6 pb-40 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        <div className="max-w-5xl mx-auto">
          
          {/* ==============================================
              1. MAIN HOMEPAGE VIEW
             ============================================== */}
          {currentView === 'home' && (
            <div className="space-y-28 py-12 animate-fade-in">
              {/* Hero Call-To-Action */}
              <div className="backdrop-blur-md bg-black/30 border border-white/10 p-12 rounded-3xl shadow-2xl text-center space-y-6 mt-12">
                <span className="px-4 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-full text-xs font-mono tracking-widest text-purple-400 font-bold uppercase">Next-Gen Hospitality OS</span>
                <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight max-w-3xl mx-auto">Beyond Hospitality. <br />Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Machine Intelligence</span></h1>
                <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">HotelX AI manages reservations, curates multi-property operations, predicts pricing matrices, and monitors infrastructure in absolute real-time.</p>
                <div className="pt-4">
                  <button onClick={() => setCurrentView('dashboard')} className="group mx-auto flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold shadow-xl shadow-purple-900/40 hover:scale-105 transition-all duration-300">
                    <span>Launch Systems Dashboard</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* 6 Hotels Grid */}
              <div className="space-y-6">
                <div><h2 className="text-2xl font-black tracking-tight text-white">Our Flagship Properties</h2><p className="text-xs text-gray-400">Hover over any node to view real-time diagnostics.</p></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {homepageHotels.map((hotel, index) => (
                    <div key={index} onClick={() => setCurrentView('dashboard')} className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 border border-white/10 hover:border-purple-500/40 hover:scale-[1.01]">
                      <img src={hotel.image} alt={hotel.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:opacity-0 transition-opacity duration-500"></div>
                      <div className="absolute bottom-5 left-5 right-5 text-white group-hover:opacity-0 transition-opacity duration-500"><div className="flex justify-between items-end"><div><h3 className="font-bold text-base truncate max-w-[180px]">{hotel.name}</h3><p className="text-[11px] text-gray-300 flex items-center gap-1 mt-1"><MapPin size={12} /> {hotel.location}</p></div><span className="px-2 py-1 bg-black/60 rounded-lg text-[10px] font-mono font-bold text-purple-400 border border-white/5">{hotel.price}</span></div></div>
                      <div className="absolute inset-0 backdrop-blur-md bg-purple-950/80 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center"><h4 className="font-black text-white text-sm tracking-tight">{hotel.name}</h4><div className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-lg"><Star size={10} className="fill-amber-400" /> {hotel.rating}</div></div>
                          <div className="grid grid-cols-2 gap-2 pt-2"><div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl"><BedDouble size={12} className="text-purple-400" /><span className="text-[10px] text-gray-300">{hotel.rooms}</span></div><div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl"><Layers size={12} className="text-purple-400" /><span className="text-[10px] text-gray-300">{hotel.floors}</span></div></div>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-white/10"><span className="text-[10px] text-purple-300 uppercase tracking-widest font-bold">Open Management</span><div className="w-7 h-7 rounded-full bg-white text-purple-950 flex items-center justify-center shadow-lg"><ArrowUpRight size={14} /></div></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Telemetry Graph */}
              <div className="space-y-6"><div><h2 className="text-2xl font-black tracking-tight text-white">Live Telemetry Preview</h2><p className="text-xs text-gray-400">Interact with metrics directly from the landing dock.</p></div><AnalyticsDashboard /></div>

              {/* AI Core Terminal logs */}
              <div className="space-y-6">
                <div><h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2"><Terminal size={22} className="text-purple-400" /> AI Neural Core Streams</h2></div>
                <div className="w-full backdrop-blur-md bg-black/40 border border-white/10 rounded-3xl p-6 font-mono text-xs space-y-3.5 text-gray-300 max-h-40 overflow-y-auto">
                  <div className="flex gap-4 text-purple-400"><span className="text-gray-600">[16:24:02]</span><span>[NODE-REDEPLOY]</span><span className="text-white">Optimizing room allocation matrices across cluster...</span></div>
                  <div className="flex gap-4 text-blue-400"><span className="text-gray-600">[16:25:10]</span><span>[YIELD-ENGINE]</span><span className="text-white">Dynamic pricing multiplier updated based on local indices.</span></div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================
              2. MODULAR DASHBOARD CONSOLE VIEW
             ============================================== */}
          {currentView === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              {isLoggedIn ? (
                <>
                  {/* 🧩 DYNAMIC ROLE-BASED COMPONENTS */}
                  {activeRole === 'user' && <GuestPortal guestData={guestStayDetails} onLogout={handleLogout} />}
                  {activeRole === 'manager' && <ManagerDesk metrics={liveServerMetrics} onLogout={handleLogout} />}
                  {activeRole === 'admin' && <AdminConsole metrics={liveServerMetrics} logs={liveStreamLogs} onLogout={handleLogout} />}

                  {/* Master graph grids rendered underneath if role isn't customer */}
                  {activeRole !== 'user' && (
                    <div className="pt-8 border-t border-white/10 space-y-8">
                      <MetricsGrid />
                      <AnalyticsDashboard />
                    </div>
                  )}
                </>
              ) : (
                <div className="backdrop-blur-md bg-white/5 border border-white/10 p-10 rounded-3xl shadow-2xl text-center">
                  <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-md text-[10px] font-mono tracking-widest text-purple-400 font-bold uppercase">Restricted Area</span>
                  <h1 className="text-3xl font-black tracking-tight mt-4">Systems <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Command Console</span></h1>
                  <p className="text-sm text-gray-400 mt-2">Operational clearance required. Please log in to access your customized dashboard.</p>
                  <button onClick={() => setIsAuthOpen(true)} className="mt-6 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-purple-900/40">
                    Authenticate Identity
                  </button>
                </div>
              )}
            </div>
          )}
          
        </div>
      </main>

      <MapModalsHandler isOpen={isMapOpen} onClose={() => setIsMapOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLoginSuccess={handleLoginSuccess} />
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
      <AIChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <FloatingFooter onChatClick={() => setIsChatOpen(true)} onMapClick={() => setIsMapOpen(true)} onSupportClick={() => setIsSupportOpen(true)} />
    </div>
  );
}

function MapModalsHandler({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/60">
      <div className="bg-[#0f1422] border border-white/10 p-6 rounded-3xl shadow-2xl max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold tracking-tight">Property Hierarchy Map</h2>
          <button onClick={onClose} className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">✕</button>
        </div>
        <PropertyMap />
      </div>
    </div>
  );
}

export default App;