import { useState } from 'react';
import { 
  Key, Wifi, Coffee, Bell, ShieldCheck, LogOut, CreditCard, 
  MapPin, Clock, ChevronRight, Utensils, Sparkles, Car, 
  Receipt, PlusCircle, CheckCircle2, AlertTriangle, Loader2
} from 'lucide-react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

// 🚀 Razorpay SDK Loader
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => { resolve(true); };
    script.onerror = () => { resolve(false); };
    document.body.appendChild(script);
  });
};

export default function GuestPortal({ guestData, onLogout }: { guestData: any, onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<'home' | 'dining' | 'services' | 'billing'>('home');
  const [keyState, setKeyState] = useState<'idle' | 'scanning' | 'unlocked'>('idle');
  const [roomStatus, setRoomStatus] = useState<'none' | 'dnd' | 'makeup'>('none');
  const [toastMessage, setToastMessage] = useState('');
  
  // 💳 Payment & Email States
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [receiptEmail, setReceiptEmail] = useState('');

  const diningMenu = [
    { id: 1, name: 'Avocado Toast & Eggs', price: '₹650', category: 'Breakfast' },
    { id: 2, name: 'Club Sandwich', price: '₹850', category: 'All Day' },
    { id: 3, name: 'Artisan Cold Coffee', price: '₹350', category: 'Beverages' },
  ];

  const handleUnlockDoor = () => {
    if (keyState !== 'idle') return;
    setKeyState('scanning');
    setTimeout(() => {
      setKeyState('unlocked');
      setTimeout(() => setKeyState('idle'), 4000);
    }, 1500);
  };

  const sendLiveRequest = (itemName: string, type: string = 'Food') => {
    const roomNo = guestData?.currentRoom || 'Suite 405';
    const newOrder = {
      id: `REQ-${Math.floor(Math.random() * 1000)}`,
      room: roomNo,
      type: type,
      details: itemName,
      time: 'Just Now',
      status: 'Action Required'
    };

    socket.emit('guest_placed_order', newOrder);
    setToastMessage(`Requested: ${itemName}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // 💳 BULLETPROOF CHECKOUT FUNCTION
  const handleCheckout = async () => {
    if (!receiptEmail || !receiptEmail.includes('@')) {
      return alert("Please enter a valid email for your e-receipt!");
    }

    setPaymentStatus('processing');
    const billAmount = 13150; 

    // 1. Script Load Check
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      alert('Failed to load Payment Gateway. Check your internet connection.');
      setPaymentStatus('idle');
      return;
    }

    try {
      // 2. Fetch Order ID from Backend
      const res = await fetch('http://localhost:5000/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: billAmount })
      });
      const orderData = await res.json();

      if (!orderData.success) {
        alert("Payment initialization failed. Ensure backend has keys and is running.");
        setPaymentStatus('idle');
        return;
      }

      // 3. Ultra-Stable Razorpay Options (Removed buggy custom config)
      const options = {
        key: 'rzp_test_T3JStntxYVemd1', 
        amount: orderData.order.amount,
        currency: "INR",
        name: "HotelX Luxury Hub",
        description: "Stay Folio & Services Final Settlement",
        order_id: orderData.order.id,
        handler: async function (response: any) {
          console.log("Payment Success!", response.razorpay_payment_id);
          setPaymentStatus('success');
          
          fetch('http://localhost:5000/api/email/send-invoice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              guestEmail: receiptEmail, 
              guestName: 'Valued Guest', 
              roomNumber: guestData?.currentRoom || 'Suite 405', 
              totalAmount: `₹${billAmount}` 
            })
          }).catch(err => console.error("Email failed to send", err));

          sendLiveRequest('Guest Checked Out (Bill Paid Successfully)', 'Concierge');
          setTimeout(() => { onLogout(); }, 3000);
        },
        prefill: {
          name: "Valued Guest",
          email: receiptEmail,
          contact: "9999999999"
        },
        theme: {
          color: "#7c3aed"
        }
      };

      // Failsafe check for Razorpay object
      // @ts-ignore
      if (!window.Razorpay) {
         alert("Razorpay SDK did not initialize properly.");
         setPaymentStatus('idle');
         return;
      }

      // @ts-ignore
      const paymentObject = new window.Razorpay(options);
      
      paymentObject.on('payment.failed', function () {
        alert("Payment failed or cancelled!");
        setPaymentStatus('idle');
      });

      paymentObject.open();

    } catch (err) {
      console.error(err);
      setPaymentStatus('idle');
      alert("Something went wrong with the payment gateway!");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-md mx-auto w-full pb-20 relative">
      
      {/* Dynamic Floating Toast */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={18} /> {toastMessage}
        </div>
      )}

      {/* 🌟 PAYMENT MODAL WITH EMAIL INPUT */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f1422] border border-white/10 p-6 rounded-3xl w-full max-w-sm space-y-6 text-center shadow-2xl">
            {paymentStatus === 'idle' && (
              <>
                <CreditCard size={40} className="mx-auto text-amber-400 mb-2" />
                <h3 className="text-xl font-bold text-white">Express Checkout</h3>
                <p className="text-gray-400 text-sm">Total Due: <span className="text-white font-bold">₹13,150</span></p>
                
                <div className="text-left space-y-1 mt-4">
                  <label className="text-[10px] text-amber-400 font-bold uppercase">Send E-Receipt To:</label>
                  <input 
                    type="email" 
                    value={receiptEmail}
                    onChange={(e) => setReceiptEmail(e.target.value)}
                    placeholder="Enter your email address..." 
                    className="w-full px-3 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowPaymentModal(false)} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-colors">Cancel</button>
                  <button onClick={handleCheckout} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-sm hover:scale-105 transition-transform">Pay via Razorpay</button>
                </div>
              </>
            )}
            {paymentStatus === 'processing' && (
              <div className="py-8 space-y-4">
                <Loader2 size={40} className="mx-auto text-amber-400 animate-spin" />
                <p className="text-white font-bold">Awaiting Razorpay Checkout...</p>
                <p className="text-xs text-gray-500">Please do not refresh the page.</p>
              </div>
            )}
            {paymentStatus === 'success' && (
              <div className="py-8 space-y-4">
                <CheckCircle2 size={50} className="mx-auto text-emerald-400 animate-bounce" />
                <h3 className="text-xl font-bold text-emerald-400">Payment Successful!</h3>
                <p className="text-sm text-gray-400">Your e-receipt has been sent. Logging you out safely...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HEADER & NAV */}
      <div className="flex justify-between items-center bg-white/5 border border-white/10 p-4 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex justify-center items-center font-black text-[#090d16]">V</div>
          <div><h2 className="text-sm font-black text-white">Valued Guest</h2><p className="text-[10px] text-amber-400">Suite 405</p></div>
        </div>
        <button onClick={onLogout} className="p-2 bg-red-500/10 text-red-400 rounded-full"><LogOut size={14} /></button>
      </div>

      <div className="flex justify-between bg-black/60 border border-white/10 p-2 rounded-2xl sticky top-4 z-20">
        <button onClick={() => setActiveTab('home')} className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all ${activeTab === 'home' ? 'bg-purple-600 text-white' : 'text-gray-400'}`}><Key size={18} /></button>
        <button onClick={() => setActiveTab('dining')} className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all ${activeTab === 'dining' ? 'bg-emerald-600 text-white' : 'text-gray-400'}`}><Utensils size={18} /></button>
        <button onClick={() => setActiveTab('services')} className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all ${activeTab === 'services' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}><Bell size={18} /></button>
        <button onClick={() => setActiveTab('billing')} className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all ${activeTab === 'billing' ? 'bg-amber-600 text-white' : 'text-gray-400'}`}><Receipt size={18} /></button>
      </div>

      {/* TAB 1: HOME */}
      {activeTab === 'home' && (
        <div className="space-y-4 animate-fade-in">
          <button onClick={handleUnlockDoor} className={`w-full h-40 border rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-500 ${keyState === 'idle' ? 'bg-white/5 border-white/10' : keyState === 'scanning' ? 'bg-blue-500/20 border-blue-500/50' : 'bg-emerald-500/20 border-emerald-500/50'}`}>
            <div className={`p-5 rounded-full ${keyState === 'unlocked' ? 'bg-emerald-500/30 text-emerald-400 scale-125' : 'bg-purple-500/20 text-purple-400'}`}>{keyState === 'unlocked' ? <CheckCircle2 size={32} /> : <Key size={32} />}</div>
            <span className="text-sm font-black text-white">{keyState === 'idle' ? 'TAP TO UNLOCK' : keyState === 'scanning' ? 'CONNECTING...' : 'UNLOCKED'}</span>
          </button>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => { setRoomStatus('dnd'); sendLiveRequest('Activated Do Not Disturb', 'Concierge'); }} className={`p-4 rounded-2xl border flex flex-col gap-2 ${roomStatus === 'dnd' ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'bg-white/5 border-white/10 text-gray-400'}`}><ShieldCheck size={20} /><p className="text-xs font-bold text-left">DND</p></button>
            <button onClick={() => { setRoomStatus('makeup'); sendLiveRequest('Requested Room Makeup', 'Housekeeping'); }} className={`p-4 rounded-2xl border flex flex-col gap-2 ${roomStatus === 'makeup' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-white/5 border-white/10 text-gray-400'}`}><Sparkles size={20} /><p className="text-xs font-bold text-left">Clean Room</p></button>
          </div>
        </div>
      )}

      {/* TAB 2: DINING */}
      {activeTab === 'dining' && (
        <div className="space-y-3 animate-fade-in">
          {diningMenu.map((item) => (
            <div key={item.id} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex justify-between items-center">
              <div><span className="text-[8px] font-bold text-emerald-400 uppercase">{item.category}</span><h4 className="font-bold text-white text-sm">{item.name}</h4></div>
              <button onClick={() => sendLiveRequest(item.name, 'Food')} className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20 transition-colors"><PlusCircle size={20} /></button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: SERVICES */}
      {activeTab === 'services' && (
        <div className="space-y-4 animate-fade-in">
          <button onClick={() => sendLiveRequest('Extra Towels & Dental Kit', 'Housekeeping')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left"><div className="flex gap-3"><Bell className="text-blue-400" /><div><p className="text-sm font-bold text-white">Extra Amenities</p><p className="text-[10px] text-gray-400">Towels, Dental kits</p></div></div><ChevronRight size={16} /></button>
          <button onClick={() => sendLiveRequest('Spa Appointment Requested', 'Concierge')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left"><div className="flex gap-3"><Sparkles className="text-purple-400" /><div><p className="text-sm font-bold text-white">Book Spa</p><p className="text-[10px] text-gray-400">View menu & book</p></div></div><ChevronRight size={16} /></button>
          <button onClick={() => sendLiveRequest('Bring Car to Porch', 'Valet')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left"><div className="flex gap-3"><Car className="text-amber-400" /><div><p className="text-sm font-bold text-white">Request Valet</p><p className="text-[10px] text-gray-400">Bring my car</p></div></div><ChevronRight size={16} /></button>
        </div>
      )}

      {/* TAB 4: BILLING & CHECKOUT */}
      {activeTab === 'billing' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-amber-950/20 border border-amber-500/20 p-6 rounded-3xl text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase">Total Due</p>
            <h2 className="text-4xl font-black text-white my-2">₹13,150</h2>
            <button onClick={() => setShowPaymentModal(true)} className="w-full mt-4 py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:scale-[1.02] text-white text-sm font-bold rounded-2xl transition-transform">Pay & Checkout</button>
          </div>
        </div>
      )}

    </div>
  );
}