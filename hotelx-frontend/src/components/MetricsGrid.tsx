import React from 'react';
import { Star, CheckCircle2, TrendingUp } from 'lucide-react';

export function MetricsGrid() {
  const stats = [
    {
      title: "Completed Operations",
      value: "148 / 160",
      subtext: "92.5% Shift Efficiency",
      icon: <CheckCircle2 className="text-emerald-400" size={22} />,
      gradient: "from-emerald-500/10 to-transparent",
      borderColor: "border-emerald-500/20"
    },
    {
      title: "Guest Satisfaction Rating",
      value: "4.87 / 5.0",
      subtext: "Based on 324 dynamic reviews",
      icon: <Star className="text-amber-400 fill-amber-400/20" size={22} />,
      gradient: "from-amber-500/10 to-transparent",
      borderColor: "border-amber-500/20"
    },
    {
      title: "AI Response Automation Ratio",
      value: "94.2%",
      subtext: "-12m Avg. Check-in Overhead",
      icon: <TrendingUp className="text-purple-400" size={22} />,
      gradient: "from-purple-500/10 to-transparent",
      borderColor: "border-purple-500/20"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className={`relative overflow-hidden backdrop-blur-md bg-black/20 border ${stat.borderColor} p-6 rounded-3xl shadow-xl bg-gradient-to-b ${stat.gradient} transition-transform duration-300 hover:-translate-y-1`}
        >
          <div className="flex justify-between items-start mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{stat.title}</p>
            <div className="p-2 bg-white/5 rounded-xl border border-white/5">
              {stat.icon}
            </div>
          </div>
          <div>
            <h4 className="text-3xl font-black text-white tracking-tight">{stat.value}</h4>
            <p className="text-xs text-gray-400/80 mt-1.5 font-medium">{stat.subtext}</p>
          </div>
        </div>
      ))}
    </div>
  );
}