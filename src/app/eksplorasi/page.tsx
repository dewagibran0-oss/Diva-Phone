"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Smartphone, 
  Cpu, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight,
  Globe,
  Zap
} from "lucide-react";
import Link from "next/link";

const categories = [
  {
    title: "Flagship Series",
    desc: "Performa tanpa batas dengan teknologi tercanggih masa kini.",
    icon: <Cpu size={40} />,
    image: "/iphone.png", // Ganti dengan path gambar aslimu
    accent: "bg-premium-pink/20",
    text: "text-premium-pink"
  },
  {
    title: "Eco-System",
    desc: "Konektivitas sempurna antar perangkat favorit Anda.",
    icon: <Globe size={40} />,
    image: "/ipad-pro-m4.png",
    accent: "bg-rose-gold/20",
    text: "text-rose-gold"
  },
  {
    title: "Limited Edition",
    desc: "Koleksi warna dan desain langka yang hanya ada di Diva Phone.",
    icon: <Sparkles size={40} />,
    image: "/watch.png",
    accent: "bg-pearl/10",
    text: "text-pearl"
  }
];

const ExplorePage = () => {
  return (
    <div className="min-h-screen bg-dark text-pearl overflow-hidden">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-premium-pink/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-gold/5 blur-[150px] rounded-full" />
      </div>

      {/* Header Nav */}
      <nav className="fixed top-0 w-full z-50 p-8 flex justify-between items-center bg-linear-to-b from-dark to-transparent">
        <Link href="/" className="flex items-center gap-2 group text-gray-400 hover:text-pearl transition-all">
          <ArrowLeft className="group-hover:-translate-x-2 transition-transform" />
          <span className="text-xs font-black uppercase tracking-[0.3em]">Kembali</span>
        </Link>
        <div className="text-sm font-black tracking-widest text-premium-pink opacity-50">
          EXPLORE EXPERIENCE
        </div>
      </nav>

      <main className="relative z-10 pt-32 px-6 md:px-20 pb-20">
        
        {/* Hero Section Eksplorasi */}
        <div className="max-w-4xl mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-premium-pink mb-6"
          >
            <Zap size={18} fill="currentColor" />
            <span className="text-xs font-bold uppercase tracking-[0.4em]">Next Gen Technology</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8"
          >
            DEFINISI <br />
            <span className="italic font-serif text-rose-gold">MEWAH.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl"
          >
            Kami melampaui sekadar menjual perangkat. Kami mengurasi masa depan di mana estetika bertemu dengan kekuatan teknologi absolut.
          </motion.p>
        </div>

        {/* Categories Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1, duration: 0.8 }}
              whileHover={{ y: -20 }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden group border border-white/5"
            >
              {/* Card Background & Image */}
              <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-white/[0.05] transition-all duration-700" />
              <div className={`absolute inset-0 opacity-20 ${cat.accent} blur-3xl group-hover:opacity-40 transition-opacity`} />
              
              <img 
                src={cat.image} 
                className="absolute inset-0 w-full h-full object-contain p-12 translate-y-12 group-hover:translate-y-0 group-hover:scale-110 transition-all duration-700"
                alt={cat.title}
              />

              {/* Card Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-between bg-linear-to-t from-dark via-dark/20 to-transparent">
                <div className={`${cat.text} group-hover:scale-110 transition-transform duration-500 origin-left`}>
                  {cat.icon}
                </div>
                
                <div>
                  <h2 className="text-3xl font-black mb-3 tracking-tighter">{cat.title}</h2>
                  <p className="text-gray-400 text-sm font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {cat.desc}
                  </p>
                  <Link href="/katalog">
                    <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-premium-pink group/btn">
                      Explore Now <ChevronRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 rounded-[4rem] bg-white/[0.02] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12"
        >
          <div className="flex items-center gap-6">
            <div className="p-5 bg-premium-pink/10 rounded-3xl text-premium-pink">
              <ShieldCheck size={40} />
            </div>
            <div>
              <h4 className="text-2xl font-bold">Autentikasi Digital</h4>
              <p className="text-gray-500 text-sm">Setiap unit memiliki sertifikat originalitas Diva Phone.</p>
            </div>
          </div>
          <Link href="/katalog">
            <button className="px-12 py-6 bg-pearl text-dark font-black rounded-2xl hover:bg-premium-pink transition-all shadow-2xl">
              LIHAT SEMUA KOLEKSI
            </button>
          </Link>
        </motion.div>

      </main>

      {/* Decorative Text */}
      <div className="fixed bottom-[-5%] left-[-5%] text-[20vw] font-black text-white/[0.02] select-none leading-none pointer-events-none uppercase">
        Future
      </div>
    </div>
  );
};

export default ExplorePage;