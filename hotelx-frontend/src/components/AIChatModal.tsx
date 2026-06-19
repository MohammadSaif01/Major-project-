import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Bot, Sparkles } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChatModal({ isOpen, onClose }: ChatModalProps) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your HotelX AI Guide. How can I help you plan your stay today?' }
  ]);

  const preBuildQueries = [
    { label: "Plan a luxury weekend", prompt: "Plan a luxury weekend trip for 2 people." },
    { label: "Check room availability", prompt: "Show me available rooms for next week." },
    { label: "Explore nearby attractions", prompt: "What are some must-visit places near the hotel?" }
  ];

  const getAIResponse = (userText: string) => {
    const text = userText.toLowerCase();
    if (text.includes('luxury')) return "For a luxury weekend, I recommend our Presidential Suite with a private balcony, breakfast in bed, and a spa session. Shall I proceed with booking?";
    if (text.includes('available') || text.includes('room')) return "We have 3 Deluxe rooms and 1 Executive Suite available for next week. Prices start at $250/night.";
    if (text.includes('attraction') || text.includes('place')) return "The city museum, the riverside park, and the historic old town are all within 5km of our property.";
    return "That sounds interesting! Could you provide more details so I can tailor the plan for you?";
  };

  // 👇 WORD-BY-WORD TYPING LOGIC
  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');
    setIsTyping(true);

    const fullResponse = getAIResponse(text);
    const words = fullResponse.split(" ");
    
    // Pehle ek khali AI message add karo
    setMessages(prev => [...prev, { sender: 'ai', text: "" }]);
    setIsTyping(false);

    let currentText = "";
    for (let i = 0; i < words.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 100)); // Har word ke liye 100ms ka delay
      currentText += (i === 0 ? "" : " ") + words[i];
      
      // Har step par message update karo
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1].text = currentText;
        return newMessages;
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-lg h-[600px] flex flex-col bg-[#0f172a]/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-5 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white font-bold">
            <Bot className="text-royal-indigo" /> HotelX AI Guide
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20}/></button>
        </div>

        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${m.sender === 'user' ? 'bg-royal-indigo text-white' : 'bg-white/10 text-gray-200'}`}>
                {m.text}
              </div>
            </div>
          ))}
          
          {messages.length === 1 && (
            <div className="grid grid-cols-1 gap-2 mt-4">
              {preBuildQueries.map((q, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(q.prompt)}
                  className="flex items-center gap-2 p-3 text-sm text-gray-300 bg-white/5 border border-white/10 rounded-xl hover:bg-royal-indigo/20 hover:border-royal-indigo transition-all"
                >
                  <Sparkles size={14} className="text-royal-indigo" />
                  {q.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-white/10 flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Type your journey details..."
            className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-royal-indigo"
          />
          <button onClick={() => handleSend(input)} className="p-3 bg-royal-indigo text-white rounded-xl hover:bg-electric-violet transition-colors">
            <Send size={20} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}