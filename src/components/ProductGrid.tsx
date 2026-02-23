"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Flame, MessageCircle, ArrowUpRight, LayoutGrid } from "lucide-react";
import Link from "next/link";

const products = [
  { id: 1, name: "iPhone 17 Pro Max", price: "Rp 2x.xxx.xxx", tag: "Most Wanted", img: "/iphone.png", color: "All Color" },
  { id: 2, name: "Samsung S24 Ultra", price: "Rp 2x.xxx.xxx", tag: "New Arrival", img: "/s24.png", color: "Elegant Gold" },
  { id: 3, name: "Xiaomi 14 Ultra", price: "Rp 1x.xxx.xxx", tag: "Best Camera", img: "/xiaomi.png", color: "Deep Black" },
  { id: 4, name: "AirPods Max", price: "Rp 8.xxx.xxx", tag: "Limited Edition", img: "/airpods.png", color: "Green Light" },
];

const ProductGrid = () => {
  const phoneNumber = "6281280925277";

  const handleWhatsApp = (productName: string) => {
    const message = `Halo Diva Phone, saya tertarik dengan produk premium: *${productName}*.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="products" className="py-24 md:py-32 px-6 bg-dark relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-premium-pink/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-premium-pink mb-4"
            >
              <Flame size={18} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">The 2026 Selection</span>
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black text-pearl tracking-tighter leading-none">
              Koleksi <span className="italic font-serif text-rose-gold">Terpilih.</span>
            </h2>
          </div>
          
          <Link href="/katalog">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="group flex items-center gap-3 text-pearl border-b-2 border-premium-pink pb-2 font-bold tracking-widest text-xs uppercase"
            >
              Lihat Semua Katalog <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </Link>
        </div>

        {/* Highlighted Grid (Hanya 4 Card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/[0.05] transition-all duration-500"
            >
              {/* Product Badge */}
              <div className="absolute top-6 left-6 px-3 py-1 bg-premium-pink/10 border border-premium-pink/20 rounded-full text-[8px] font-black uppercase tracking-widest text-premium-pink">
                {product.tag}
              </div>

              {/* Image Section */}
              <div className="h-64 flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 bg-premium-pink/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="h-full object-contain z-10 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Text Section */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-pearl group-hover:text-premium-pink transition-colors">{product.name}</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{product.color}</p>
                </div>
                
                <p className="text-xl font-black text-pearl">{product.price}</p>
                
                <button 
                  onClick={() => handleWhatsApp(product.name)}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase text-pearl hover:bg-pearl hover:text-dark transition-all"
                >
                  Amankan Stok Sekarang
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA MASSIF KE KATALOG */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden group"
        >
          {/* Background Image/Glow */}
          <div className="absolute inset-0 bg-linear-to-r from-premium-pink/20 to-rose-gold/10 z-0" />
          <div className="absolute inset-0 bg-dark/60 backdrop-blur-3xl z-0" />
          
          <div className="relative z-10 p-10 md:p-20 flex flex-col items-center text-center">
            <LayoutGrid size={48} className="text-premium-pink mb-8 group-hover:rotate-90 transition-transform duration-700" />
            <h3 className="text-3xl md:text-6xl font-black text-pearl max-w-3xl mb-8 tracking-tighter leading-[1.1]">
              Belum menemukan gadget yang <span className="italic font-serif text-premium-pink">Sempurna?</span>
            </h3>
            <p className="text-gray-400 text-lg mb-12 max-w-xl font-light leading-relaxed">
              Jelajahi lebih dari 50+ perangkat pilihan mulai dari seri terbaru hingga edisi terbatas di katalog lengkap kami.
            </p>
            
            <Link href="/katalog">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-6 bg-pearl text-dark font-black rounded-2xl shadow-[0_20px_50px_rgba(255,182,193,0.3)] hover:shadow-premium-pink/50 transition-all flex items-center gap-4 group/btn"
              >
                BUKA KATALOG LENGKAP <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProductGrid;