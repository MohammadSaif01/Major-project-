import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center space-y-8"
      >
        {/* Title */}
        <h2 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Beyond <span className="text-royal-indigo dark:text-cyber-cyan">Hospitality</span>
        </h2>
        
        {/* Story */}
        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
          HotelX AI was born to bridge the gap between human comfort and machine intelligence. 
          We don't just manage bookings; we curate experiences, predict needs, and ensure 
          that your stay is nothing short of perfection.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
          {[
            { title: "Smart Scheduling", desc: "AI-driven room allocation that maximizes comfort and efficiency." },
            { title: "Predictive Care", desc: "We anticipate guest needs before they even ask for a service." },
            { title: "Global Standard", desc: "Connecting modern amenities with a personal touch, anywhere." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 * i, duration: 0.5 }}
              className="p-6 rounded-3xl bg-white/5 dark:bg-slate-800/20 border border-white/10 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold mb-3 text-royal-indigo dark:text-cyber-cyan">{item.title}</h3>
              <p className="text-slate-500 dark:text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}