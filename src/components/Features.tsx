"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Truck, 
  Headphones, 
  Smartphone, 
  ArrowUpRight,
  Sparkles,
  Zap,
  CheckCircle2
} from "lucide-react";

const features = [
  { 
    icon: <ShieldCheck size={32} />, 
    title: "Garansi Resmi", 
    desc: "Perlindungan penuh 100% original. Ketenangan pikiran dalam setiap genggaman.",
    accent: "#FFB6C1" // Premium Pink
  },
  { 
    icon: <Truck size={32} />, 
    title: "Free Delivery", 
    desc: "Layanan pengantaran eksklusif tanpa biaya tambahan untuk seluruh wilayah Jakarta.",
    accent: "#E2BFB3" // Rose Gold
  },
  { 
    icon: <Smartphone size={32} />, 
    title: "Tukar Tambah", 
    desc: "Sistem penilaian transparan dengan nilai buyback tertinggi untuk upgrade gadget Anda.",
    accent: "#FFB6C1"
  },
  { 
    icon: <Headphones size={32} />, 
    title: "VVIP Support", 
    desc: "Asisten pribadi standby 24/7 untuk memastikan pengalaman digital yang sempurna.",
    accent: "#E2BFB3"
  },
];

const Features = () => {
  return (
    <section className="py-24 md:py-40 px-6 relative overflow-hidden bg-[#050505]">
      
      {/* --- AMBIENT BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#FFB6C1]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-[#E2BFB3]/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md"
            >
              <Zap size={14} className="text-[#FFB6C1]" fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#FFB6C1]">
                Superior Standard
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] text-[#F5F5F5]"
            >
              LAYANAN <br />
              <span className="italic font-serif text-[#E2BFB3] font-light">TANPA BATAS.</span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 text-lg md:text-xl max-w-sm font-light leading-relaxed border-l border-white/10 pl-8"
          >
            Menghadirkan standar baru dalam pelayanan gadget mewah yang belum pernah Anda temukan sebelumnya.
          </motion.p>
        </div>

        {/* --- FEATURES GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative h-full"
            >
              {/* Card Container */}
              <div className="relative h-full p-10 rounded-[3rem] bg-[#0A0A0A] border border-white/5 transition-all duration-500 group-hover:border-white/20 flex flex-col overflow-hidden shadow-2xl">
                
                {/* 1. Subtle Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

                {/* 2. Icon Area */}
                <div className="mb-12 relative">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-700 group-hover:rotate-[360deg] relative z-10 shadow-inner"
                    style={{ backgroundColor: 'rgba(255,255,255,0.02)', color: item.accent }}
                  >
                    {item.icon}
                  </div>
                  {/* Glow behind icon */}
                  <div 
                    className="absolute inset-0 blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                    style={{ backgroundColor: item.accent }}
                  />
                </div>

                {/* 3. Text Content */}
                <div className="flex-1 space-y-4 relative z-10">
                  <h3 className="text-2xl font-bold tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-gray-500 group-hover:text-gray-300 transition-colors">
                    {item.desc}
                  </p>
                </div>

                {/* 4. Bottom Detail */}
                <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} style={{ color: item.accent }} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 group-hover:text-gray-400 transition-colors">
                      Verified
                    </span>
                  </div>
                  <div 
                    className="p-3 rounded-full transition-all duration-500 group-hover:bg-white/10"
                    style={{ color: item.accent }}
                  >
                    <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>

                {/* 5. Hover Gradient Overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top right, ${item.accent}, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- BOTTOM DECORATION --- */}
        <div className="mt-24 flex justify-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-8 opacity-20"
          >
            <div className="h-[1px] w-20 md:w-40 bg-gradient-to-r from-transparent to-white" />
            <Sparkles className="text-white" size={20} />
            <div className="h-[1px] w-20 md:w-40 bg-gradient-to-l from-transparent to-white" />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Features;