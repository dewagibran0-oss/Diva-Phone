"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  Wallet, 
  Banknote, 
  ShieldCheck, 
  ArrowUpRight,
  Zap,
  CheckCircle2,
  HandCoins,
  RefreshCcw,
  BadgeCheck
} from "lucide-react";

const partners = [
  { name: "ShopeePayLater", type: "Digital Limit", color: "#EE4D2D" },
  { name: "Kredivo", type: "Instant Credit", color: "#FFB300" },
  { name: "Indodana", type: "Financing", color: "#00A859" },
  { name: "BRI Ceria", type: "Bank Paylater", color: "#00529C" },
  { name: "GoPayLater", type: "E-Wallet", color: "#00AED6" },
  { name: "TikTok Paylater", type: "Social Finance", color: "#000000" },
  { name: "AlloBank", type: "Digital Bank", color: "#6200EE" },
  { name: "Yup", type: "Credit Cardless", color: "#FFD600" },
];

const FinancingSolutions = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FFB6C1]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E2BFB3]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10"
          >
            <Zap size={14} className="text-[#FFB6C1]" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Financial Freedom</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight"
          >
            Solusi Dana & <span className="italic font-serif text-[#E2BFB3]">Genggaman.</span>
          </motion.h2>
          <p className="max-w-2xl text-gray-500 text-lg font-light leading-relaxed">
            Maksimalkan limit belanja Anda. Kami membantu proses konversi limit menjadi unit device hingga solusi likuiditas secara aman, transparan, dan instan.
          </p>
        </div>

        {/* BENTO GRID MAIN FEATURES */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
          
          {/* Main Service: Cairkan Limit / Shopping */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-8 relative group overflow-hidden p-10 md:p-14 rounded-[3.5rem] bg-[#0A0A0A] border border-white/5 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#FFB6C1]/10 flex items-center justify-center text-[#FFB6C1] mb-8 group-hover:scale-110 transition-transform duration-500">
                <HandCoins size={32} />
              </div>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight leading-none">
                CONVERT LIMIT TO <br /> <span className="text-[#FFB6C1]">LIFESTYLE.</span>
              </h3>
              <p className="text-gray-400 text-lg max-w-md font-light leading-relaxed">
                Punya limit nganggur? Gunakan untuk belanja unit terbaru atau manfaatkan program belanja cerdas kami dengan pencairan yang diawasi sistem profesional.
              </p>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-4 relative z-10">
              {['Pencairan Instan', 'Rate Terendah', 'Legal & Aman'].map((tag, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-gray-300">
                  <CheckCircle2 size={12} className="text-[#FFB6C1]" /> {tag}
                </div>
              ))}
            </div>

            {/* Background Icon Decoration */}
            <Banknote size={300} className="absolute -bottom-20 -right-20 text-white/[0.02] -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </motion.div>

          {/* Service 2: Trade-In Cash */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-4 p-10 rounded-[3.5rem] bg-gradient-to-br from-[#FFB6C1] to-[#E2BFB3] flex flex-col justify-between group"
          >
            <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center text-black mb-8 group-hover:rotate-12 transition-transform">
              <RefreshCcw size={32} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-black mb-4 tracking-tighter leading-none uppercase">Buyback <br /> Guarantee.</h3>
              <p className="text-black/70 text-sm font-bold leading-relaxed mb-6">Tukarkan HP lama Anda langsung jadi uang tunai dengan nilai tertinggi di pasar.</p>
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-black border-b-2 border-black/20 pb-1">
                Check Valuation <ArrowUpRight size={14} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* PARTNERS LOGO STRIP */}
        <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="flex-shrink-0">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#FFB6C1]">Official Integrated</h4>
            </div>
            <div className="h-[1px] w-full bg-white/5 hidden md:block" />
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-4">
            {partners.map((p, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="group flex flex-col items-center gap-3 p-4 rounded-2xl transition-all"
              >
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white opacity-40 group-hover:opacity-100 transition-all shadow-xl"
                  style={{ backgroundColor: p.color }}
                >
                  <Wallet size={18} />
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-black text-white/80 uppercase tracking-tighter leading-none mb-1">{p.name}</p>
                  <p className="text-[7px] font-bold text-gray-600 uppercase tracking-widest leading-none">{p.type}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TRUST BADGE FOOTER */}
        <div className="mt-12 flex flex-wrap justify-center gap-10 opacity-30">
          <div className="flex items-center gap-2">
            <BadgeCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">OJK Supervised Partners</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Secure 256-bit Encryption</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FinancingSolutions;