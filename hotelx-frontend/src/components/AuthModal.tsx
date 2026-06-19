import { useState, useEffect } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: string, token: string, clearanceToken: string) => void; // Updated parameters to receive network strings
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('admin'); 

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  if (!isOpen) return null;

  // 📡 ACTUAL BACKEND API INTEGRATION HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      if (isLogin) {
        // Core Network Pipeline Fetch Hit
        const response = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, role })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Authentication rejected by node matrix.");
        }

        // Pass direct backend tokens to App container level storage keys
        onLoginSuccess(data.role, data.token, data.clearanceToken);
      } else {
        // Register simulation pipeline target
        alert("Registration request sent to Node infrastructure backend cluster!");
        setIsLogin(true);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to contact telemetry authentication gateway.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0f1422]/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(147,51,234,0.2)] p-8 overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"><X size={16} /></button>

        <div className="text-center mb-5">
          <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-md text-[10px] font-mono tracking-widest text-purple-400 font-bold uppercase">Authentication Gate</span>
          <h2 className="text-3xl font-black tracking-tight text-white mt-3">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2.5 p-3.5 mb-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-medium">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-2 p-1 bg-black/40 border border-white/5 rounded-xl mb-5">
          <button type="button" onClick={() => { setIsLogin(true); setErrorMsg(null); }} className={`py-2 text-xs font-bold rounded-lg transition-all ${isLogin ? 'bg-purple-600 text-white' : 'text-gray-400'}`}>Sign In Terminal</button>
          <button type="button" onClick={() => { setIsLogin(false); setErrorMsg(null); }} className={`py-2 text-xs font-bold rounded-lg transition-all ${!isLogin ? 'bg-purple-600 text-white' : 'text-gray-400'}`}>Register Core</button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {isLogin && (
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-purple-400 ml-1">Access Clearance Level</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-3.5 text-purple-400" size={16} />
                <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-purple-500 appearance-none cursor-pointer">
                  <option value="admin">System Administrator (Saif)</option>
                  <option value="manager">Hotel Operations Manager</option>
                  <option value="user">Verified Customer / Guest</option>
                </select>
              </div>
            </div>
          )}

          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-purple-400 ml-1">Full Name</label>
              <div className="relative"><User className="absolute left-4 top-3.5 text-gray-500" size={16} /><input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Mohammad Saif" className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all font-medium" /></div>
            </div>
          )}
          
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider font-bold text-purple-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-gray-500" size={16} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@hotelx.ai" className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all font-medium" required />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider font-bold text-purple-400 ml-1">Access Credential Token</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-500" size={16} />
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-11 pr-12 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all font-medium tracking-wide" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="w-full py-3.5 mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-purple-900/40 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50">
            {isLoading ? (<><Loader2 size={16} className="animate-spin" /><span>Authorizing Real System...</span></>) : (<span>Unlock Control Console</span>)}
            {!isLoading && <ArrowRight size={16} />}
          </button>
        </form>
      </div>
    </div>
  );
}