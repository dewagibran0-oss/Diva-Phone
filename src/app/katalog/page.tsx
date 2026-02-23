"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Star, 
  MessageCircle,
  Smartphone,
  Watch,
  Headphones,
  LayoutGrid,
  ArrowUpRight,
  Filter,
  Sparkles,
  ChevronRight
} from "lucide-react";

// Tipe Data
interface Product {
  id: number;
  name: string;
  price: string;
  cat: string;
  img: string;
  color: string;
  tag?: string;
}

const allProducts: Product[] = [
  { id: 1, name: "iPhone 17 Pro Max", price: "Rp 2x.xxx.xxx", cat: "iPhone", img: "/iphone.png", color: "All Color", tag: "Best Seller" },
  { id: 2, name: "Samsung S24 Ultra", price: "Rp 2x.xxx.xxx", cat: "Android", img: "/s24.png", color: "Elegant Gold", tag: "New Arrival" },
  { id: 3, name: "iPad Pro M4", price: "Rp 1x.xxx.xxx", cat: "Tablet", img: "/ipad-pro-m4.png", color: "Silver Pearl" },
  { id: 4, name: "MacBook Air M3", price: "Rp 1x.xxx.xxx", cat: "Laptop", img: "/macbook.png", color: "Starlight" },
  { id: 5, name: "Apple Watch Series 9", price: "Rp 7.xxx.xxx", cat: "Watch", img: "/watch.png", color: "Rose Gold" },
  { id: 6, name: "AirPods Max", price: "Rp 8.xxx.xxx", cat: "Audio", img: "/airpods.png", color: "Green Light" },
  { id: 7, name: "Xiaomi 14 Ultra", price: "Rp 1x.xxx.xxx", cat: "Flagship", img: "/xiaomi.png", color: "Deep Black" },
  { id: 8, name: "Google Pixel 8 Pro", price: "Rp 1x.xxx.xxx", cat: "Flagship", img: "/pixel.png", color: "Blue Clouds" },
  { id: 9, name: "iPhone 17 Air", price: "Rp 1x.xxx.xxx", cat: "iPhone", img: "/iphone-air.png", color: "Cool Silver", tag: "Best Seller" },
  { id: 10, name: "Galaxy Z Flip", price: "Rp 1x.xxx.xxx", cat: "Android", img: "/galaxy-z-flip.png", color: "Cool Silver",  tag: "Best Seller" },
  { id: 11, name: "Samsung Galaxy S25 Plus", price: "Rp 1x.xxx.xxx", cat: "Android", img: "/samsung.png", color: "Black Silver" },
  { id: 12, name: "OPPO Find N5", price: "Rp 1x.xxx.xxx", cat: "Android", img: "/oppo.png", color: "Black Silver" },
];

const categories = ["Semua", "iPhone", "Android", "Flagship", "Watch", "Audio", "Tablet"];

export default function KatalogPage() {
  const [activeTab, setActiveTab] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => 
      (activeTab === "Semua" || p.cat === activeTab) &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const handleWhatsApp = (name: string) => {
    const msg = encodeURIComponent(`Halo Diva Phone, saya tertarik dengan: *${name}*. Apakah stok masih tersedia?`);
    window.open(`https://wa.me/6281280925277?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-pearl selection:bg-premium-pink/30">
      
      {/* --- BACKGROUND ORNAMENT --- */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-premium-pink/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-rose-gold/5 blur-[100px] rounded-full" />
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-32 md:pt-48 pb-20 relative z-10">
        
        {/* --- HERO HEADER --- */}
        <section className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
          >
            <div className="space-y-6 max-w-3xl">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                <Sparkles size={14} className="text-premium-pink" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Curated Collection 2026</span>
              </div>
              <h1 className="text-6xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter">
                THE <span className="italic font-serif text-rose-gold underline decoration-1 underline-offset-[12px]">BOUTIQUE.</span>
              </h1>
              <p className="text-gray-500 text-lg md:text-xl font-light max-w-xl leading-relaxed">
                Menghadirkan kurasi teknologi terbaik dunia dalam genggaman Anda. Estetika berpadu dengan performa tanpa batas.
              </p>
            </div>

            {/* Product Counter Stats */}
            <div className="hidden lg:block text-right">
              <div className="text-5xl font-black text-white/10 mb-2">{allProducts.length}</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-premium-pink">Total Masterpieces</div>
            </div>
          </motion.div>
        </section>

        {/* --- SEARCH & FILTER SYSTEM --- */}
        <section className="sticky top-28 z-[50] mb-20">
          <div className="p-2 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-2">
              {/* Search input */}
              <div className="relative flex-1 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-premium-pink transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Cari seri produk Diva Phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-[2rem] py-5 pl-16 pr-6 focus:outline-none focus:bg-white/[0.05] transition-all text-pearl placeholder:text-gray-600 font-medium"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-2 py-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`whitespace-nowrap px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${
                      activeTab === cat 
                      ? "bg-premium-pink text-dark shadow-xl" 
                      : "text-gray-500 hover:text-pearl hover:bg-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- PRODUCT GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="group relative"
              >
                {/* Product Card */}
                <div className="relative bg-white/[0.02] border border-white/5 rounded-[3.5rem] p-8 overflow-hidden hover:bg-white/[0.04] hover:border-premium-pink/30 transition-all duration-700 h-full flex flex-col">
                  
                  {/* Subtle Shimmer Background */}
                  <div className="absolute inset-0 bg-linear-to-tr from-premium-pink/0 via-premium-pink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                  {/* Badges */}
                  <div className="flex justify-between items-start relative z-10 mb-10">
                    <div className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-500">{product.cat}</div>
                    {product.tag && (
                      <span className="px-3 py-1 bg-premium-pink/10 border border-premium-pink/20 rounded-full text-[8px] font-black uppercase text-premium-pink animate-pulse">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Image Container with Parallax Effect */}
                  <div className="relative aspect-square w-full mb-10 flex items-center justify-center">
                    <div className="absolute inset-0 bg-premium-pink/5 blur-3xl rounded-full scale-50 group-hover:scale-110 transition-transform duration-1000" />
                    <motion.img 
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      src={product.img} 
                      alt={product.name} 
                      className="w-full h-full object-contain z-10 transition-transform duration-700 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                    />
                  </div>

                  {/* Info Section */}
                  <div className="relative z-10 space-y-6 mt-auto">
                    <div>
                      <h3 className="text-2xl font-bold text-pearl tracking-tighter mb-1 group-hover:text-premium-pink transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[10px] text-gray-600 uppercase tracking-widest font-black">{product.color}</p>
                    </div>
                    
                    <div className="flex items-center justify-between py-4 border-y border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Exclusive Price</span>
                        <span className="text-xl font-black text-rose-gold">{product.price}</span>
                      </div>
                      <div className="flex gap-0.5">
                        <Star size={12} fill="#FFB6C1" className="text-premium-pink" />
                        <Star size={12} fill="#FFB6C1" className="text-premium-pink" />
                        <Star size={12} fill="#FFB6C1" className="text-premium-pink" />
                      </div>
                    </div>

                    <button 
                      onClick={() => handleWhatsApp(product.name)}
                      className="w-full py-5 bg-pearl text-dark font-black rounded-[2rem] flex items-center justify-center gap-3 hover:bg-premium-pink transition-all duration-500 group/btn"
                    >
                      <MessageCircle size={18} />
                      <span className="text-[11px] uppercase tracking-[0.2em]">Inquiry Order</span>
                      <ArrowUpRight size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* --- EMPTY STATE --- */}
        {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-40 rounded-[4rem] border-2 border-dashed border-white/5"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-700">
              <Filter size={32} />
            </div>
            <h3 className="text-2xl font-bold text-pearl mb-2 tracking-tight">Koleksi tidak ditemukan</h3>
            <p className="text-gray-500 font-light italic">Silakan coba kata kunci atau kategori yang berbeda.</p>
          </motion.div>
        )}

      </main>
    </div>
  );
}