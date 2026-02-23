"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, LayoutGrid } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20 bg-dark">
      
      {/* Background Cinematic Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-150 h-150 bg-premium-pink/15 rounded-full blur-[140px] z-0 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-rose-gold/10 rounded-full blur-[100px] z-0" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* KONTEN TEKS */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge Atas */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-premium-pink/10 border border-premium-pink/20 mb-8 backdrop-blur-md">
            <Sparkles size={14} className="text-premium-pink" />
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-premium-pink">
              Exquisite Collection 2026
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-8xl font-black leading-[0.9] mb-8 text-pearl tracking-tighter">
            Elegansi dalam <br />
            <span className="bg-linear-to-r from-premium-pink via-white to-rose-gold bg-clip-text text-transparent italic font-serif py-2">
              Genggaman.
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed font-light">
            Temukan harmoni antara teknologi mutakhir dan estetika mewah. Koleksi pilihan bagi Anda yang menghargai kesempurnaan detail.
          </p>

          <div className="flex flex-wrap gap-5">
            {/* Button Utama - Scroll ke Section Produk */}
            <Link href="/eksplorasi">
              <motion.button 
                whileHover={{ scale: 1.05, }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-pearl text-dark font-black rounded-2xl flex items-center gap-3 transition-all group cursor-pointer"
              >
                Mulai Eksplorasi <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>

            {/* Button Katalog - Menuju Halaman Baru */}
            <Link href="/katalog">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white/5 border border-white/10 backdrop-blur-lg text-pearl font-bold rounded-2xl flex items-center gap-3 transition-all group cursor-pointer"
              >
                <LayoutGrid size={20} className="group-hover:rotate-90 transition-transform duration-500 text-premium-pink" />
                Katalog
              </motion.button>
            </Link>
          </div>

          {/* Mini Trust Info */}
          <div className="mt-12 flex items-center gap-6 text-gray-500 border-t border-white/5 pt-8 pb-8">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-premium-pink" />
              <span className="text-xs">Garansi Internasional</span>
            </div>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <div className="text-xs">Cicilan 0% Hingga 24 Bulan</div>
          </div>
        </motion.div>

        {/* VISUAL DEVICE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-premium-pink/20 blur-[120px] rounded-full scale-125" />
          
          <motion.img 
            src="/hero-phone.png" 
            alt="Diva Phone Luxury"
            className="w-full max-w-120 object-contain drop-shadow-[0_50px_80px_rgba(255,182,193,0.3)] z-10"
            animate={{ 
              y: [0, -25, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />

          <div className="absolute -top-10 -right-10 w-24 h-24 border border-premium-pink/20 rounded-full animate-ping opacity-20" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;