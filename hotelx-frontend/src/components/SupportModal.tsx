import { useState } from 'react';
import { Upload, X } from 'lucide-react';

export default function SupportModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/70">
      {/* Container background dark solid (#0f1422) set kiya hai */}
      <div className="bg-[#0f1422] border border-white/10 p-8 rounded-3xl shadow-2xl max-w-lg w-full text-white animate-fade-in">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-white">Support Ticket</h2>
            <p className="text-xs text-gray-400 mt-1">Submit your operational complaints or issues</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X size={20}/>
          </button>
        </div>

        {/* Form Container */}
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Ticket Submitted Successfully!"); onClose(); }}>
          
          {/* Email - Input text explicitly black/dark background pe white text kiya */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-1.5">Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-500 transition-colors text-sm font-medium" 
              required 
            />
          </div>
          
          {/* Subject */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-1.5">Subject</label>
            <input 
              type="text" 
              placeholder="e.g., Room Service Telemetry Issue" 
              className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-500 transition-colors text-sm font-medium" 
              required 
            />
          </div>
          
          {/* Complaint Body */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-1.5">Detailed Description</label>
            <textarea 
              placeholder="Describe your issue in granular details..." 
              className="w-full h-32 p-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-500 resize-none transition-colors text-sm font-medium" 
              required 
            />
          </div>
          
          {/* File Upload Section */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-1.5">Attachments</label>
            <div className="border-2 border-dashed border-white/10 rounded-xl p-4 text-center cursor-pointer hover:border-purple-500/50 bg-white/[0.02] hover:bg-white/5 transition-all group">
              <Upload className="mx-auto mb-2 text-gray-500 group-hover:text-purple-400 transition-colors" size={20} />
              <span className="text-xs text-gray-400 font-medium block">Upload Screenshot or Photo</span>
              <input type="file" className="hidden" />
            </div>
          </div>

          {/* Submit Action */}
          <button 
            type="submit" 
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-purple-900/20 text-sm tracking-wide"
          >
            Submit System Ticket
          </button>
        </form>
      </div>
    </div>
  );
}