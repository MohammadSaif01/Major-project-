import { useState, useEffect } from 'react';
import { 
  LineChart, Server, TrendingUp, Users, LogOut, Terminal, 
  Settings, Shield, UserPlus, Sliders, Activity, Trash2, Edit,
  Globe2, CheckCircle2, AlertTriangle, RefreshCw, CreditCard, 
  Receipt, Wallet, Award, UserCheck, Sparkles, Building2,
  Package, Megaphone, AlertCircle, Send, Box
} from 'lucide-react';

export default function AdminConsole({ metrics, logs, onLogout }: { metrics: any, logs: any[], onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'staff' | 'pricing' | 'channels' | 'financials' | 'crm' | 'logistics' | 'marketing'>('overview');
  const [surgeMultiplier, setSurgeMultiplier] = useState(1.2);
  const [isSyncing, setIsSyncing] = useState(false);

  // 🤖 AI MARKETING STATES
  const [aiPrompt, setAiPrompt] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // 👥 REAL STAFF DATABASE STATES
  const [staffList, setStaffList] = useState<any[]>([]);
  const [isFetchingStaff, setIsFetchingStaff] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');

  // ==============================================
  // 👥 STAFF CRUD FUNCTIONS (Connected to MongoDB)
  // ==============================================
  const fetchStaff = async () => {
    setIsFetchingStaff(true);
    try {
      const res = await fetch('http://localhost:5000/api/staff/all');
      const data = await res.json();
      if (data.success) {
        setStaffList(data.staff);
      }
    } catch (err) {
      console.log("Database connection failed for Staff.");
    } finally {
      setIsFetchingStaff(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleAddStaff = async () => {
    if (!newStaffName) return alert("Enter a name first!");
    try {
      const res = await fetch('http://localhost:5000/api/staff/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newStaffName, role: 'Property Manager', location: 'HotelX Main Hub' })
      });
      if (res.ok) {
        setNewStaffName('');
        fetchStaff(); // Refresh the list
      } else {
        alert("Failed to add staff to database.");
      }
    } catch (err) {
      alert("Network error: Could not reach MongoDB.");
    }
  };

  const handleDeleteStaff = async (id: string) => {
    if (!window.confirm("Are you sure you want to revoke this manager's access?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/staff/remove/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchStaff(); // Refresh the list
      }
    } catch (err) {
      alert("Failed to revoke access.");
    }
  };

  // ==============================================
  // 🤖 AI MARKETING FUNCTION
  // ==============================================
  const handleGenerateAI = async () => {
    if (!aiPrompt) return alert("Please enter a campaign topic first!");
    
    setIsGenerating(true);
    setGeneratedEmail('');
    
    try {
      const res = await fetch('http://localhost:5000/api/ai/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await res.json();
      
      if (data.success) {
        setGeneratedEmail(data.text);
      } else {
        setGeneratedEmail(`Error: ${data.message || 'Connection to AI Core failed.'}`);
      }
    } catch (error) {
      setGeneratedEmail("Network Error. Ensure Backend is running on port 5000.");
    } finally {
      setIsGenerating(false);
    }
  };

  const triggerGlobalSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Admin Header with Multi-Tabs */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center bg-purple-950/30 border border-purple-500/30 p-6 rounded-3xl relative overflow-hidden gap-4">
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="shrink-0">
          <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded uppercase tracking-wider flex items-center gap-2 w-max">
            <Shield size={12} /> Root Access Level 0
          </span>
          <h2 className="text-3xl font-black text-white mt-2">Master Console</h2>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto bg-black/40 border border-white/10 rounded-xl p-1 z-10 w-full xl:w-auto pb-2 md:pb-1 custom-scrollbar">
          <button onClick={() => setActiveTab('overview')} className={`shrink-0 px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${activeTab === 'overview' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}><Activity size={14} /> Overview</button>
          <button onClick={() => setActiveTab('staff')} className={`shrink-0 px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${activeTab === 'staff' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}><Users size={14} /> Staff Access</button>
          <button onClick={() => setActiveTab('marketing')} className={`shrink-0 px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${activeTab === 'marketing' ? 'bg-pink-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}><Megaphone size={14} /> Marketing AI</button>
        </div>

        <button onClick={onLogout} className="shrink-0 flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold z-10 hover:bg-red-500/20 transition-all">
          <LogOut size={14} /> Kill Session
        </button>
      </div>

      {/* TAB 1: SYSTEM OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl"><TrendingUp size={20} className="text-emerald-400 mb-2" /><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Gross Revenue</p><p className="text-xl font-black text-white mt-1">₹1,28,500</p></div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl"><LineChart size={20} className="text-blue-400 mb-2" /><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Occupancy</p><p className="text-xl font-black text-white mt-1">76%</p></div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl"><Building2 size={20} className="text-amber-400 mb-2" /><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Properties</p><p className="text-xl font-black text-white mt-1">6 Hubs</p></div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl"><Server size={20} className="text-purple-400 mb-2" /><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">API Sync Rate</p><p className="text-xl font-black text-white mt-1">8.2 ms</p></div>
          </div>
        </div>
      )}

      {/* TAB 2: STAFF (LIVE DATABASE CRUD) */}
      {activeTab === 'staff' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-2">
            <div>
              <h3 className="text-lg font-bold text-white">Manager Clearances</h3>
              <p className="text-xs text-gray-400">Live MongoDB Staff Database Sync Active</p>
            </div>
            
            {/* Real Add Staff Form */}
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={newStaffName}
                onChange={(e) => setNewStaffName(e.target.value)}
                placeholder="Manager Name..." 
                className="px-3 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500/50"
              />
              <button onClick={handleAddStaff} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-xl text-xs font-bold transition-colors shadow-lg shadow-purple-900/40">
                <UserPlus size={14} /> Add Node
              </button>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="text-xs uppercase bg-black/40 text-gray-400 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">Manager Name</th>
                  <th className="px-6 py-4">Assigned Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isFetchingStaff ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500 animate-pulse">Syncing with MongoDB Cluster...</td>
                  </tr>
                ) : staffList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No managers found in database. Create a new node.</td>
                  </tr>
                ) : (
                  staffList.map((staff) => (
                    <tr key={staff._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4 font-bold text-white flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                        {staff.name}
                      </td>
                      <td className="px-6 py-4 font-mono text-[11px] text-purple-300">{staff.role}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${staff.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'}`}>
                          {staff.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2">
                        <button className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors" title="Edit Role">
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDeleteStaff(staff._id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors" title="Revoke Access">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 8: AI MARKETING & CAMPAIGNS (LIVE AI) */}
      {activeTab === 'marketing' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Input Box Area */}
            <div className="bg-gradient-to-br from-pink-900/20 to-purple-900/20 border border-pink-500/20 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="p-3 bg-pink-500/20 rounded-xl"><Sparkles size={20} className="text-pink-400" /></div>
                <div><h3 className="text-lg font-bold text-white">AI Campaign Generator</h3><p className="text-xs text-gray-400">Powered by Google Gemini 1.5</p></div>
              </div>
              
              <textarea 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Type here... e.g., 'Write an email to Gold members offering a 20% discount on spa services for this weekend.'" 
                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-gray-300 focus:outline-none focus:border-pink-500/50 resize-none h-32"
              ></textarea>
              
              <button 
                onClick={handleGenerateAI}
                disabled={isGenerating}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-bold transition-all ${isGenerating ? 'bg-pink-600/50 cursor-wait' : 'bg-pink-600 hover:bg-pink-700 shadow-lg shadow-pink-900/40'}`}
              >
                {isGenerating ? <><RefreshCw size={16} className="animate-spin" /> Neural Engine Thinking...</> : <><Sparkles size={16} /> Generate Marketing Copy</>}
              </button>
            </div>

            {/* Output Box Area */}
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col relative h-[350px]">
              <div className="p-4 border-b border-white/10 bg-black/40 shrink-0">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Terminal size={16} className="text-pink-400"/> AI Output Console
                </h3>
              </div>
              
              <div className="flex-1 p-5 overflow-y-auto custom-scrollbar">
                {generatedEmail ? (
                  <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">
                    {generatedEmail}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-3 opacity-50">
                    <Send size={32} />
                    <p className="text-xs">Your AI generated campaign will appear here.</p>
                  </div>
                )}
              </div>
              
              {generatedEmail && (
                <div className="p-4 border-t border-white/10 bg-black/40 shrink-0">
                  <button className="w-full py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-bold rounded-lg transition-colors border border-emerald-500/30">
                    Approve & Blast via SendGrid
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}