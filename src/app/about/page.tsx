"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { 
  ShieldCheck, 
  Target, 
  Award, 
  Users, 
  Sparkles, 
  Gem, 
  Crown, 
  CheckCircle2,
  ArrowUpRight,
  History,
  Fingerprint
} from "lucide-react";
import Link from "next/link";

const AboutPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const stats = [
    { label: "Pelanggan Puas", value: "50k+", icon: <Users size={20} /> },
    { label: "Tahun Pengalaman", value: "12+", icon: <Award size={20} /> },
    { label: "Toko Eksklusif", value: "1", icon: <Target size={20} /> },
    { label: "Produk Terkurasi", value: "500+", icon: <Gem size={20} /> },
  ];

  const milestones = [
    { year: "2012", title: "The Beginning", desc: "Berdiri sebagai butik gadget kecil di jantung Jakarta dengan misi menghadirkan kurasi device terbaik." },
    { year: "2016", title: "Premium Shift", desc: "Transformasi total menjadi destinasi Authorized Reseller eksklusif untuk brand mewah global." },
    { year: "2020", title: "Digital Era", desc: "Pelopor layanan Online Concierge & Priority Delivery 2 jam sampai untuk wilayah Jabodetabek." },
    { year: "2026", title: "Global Vision", desc: "Membuka pintu ke pasar internasional dengan standar pelayanan VVIP yang telah teruji." },
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div ref={containerRef} className="bg-[#050505] text-[#F5F5F5] selection:bg-[#FFB6C1]/30 overflow-x-hidden">
      
      {/* --- HERO SECTION: CINEMATIC ENTRANCE --- */}
      <section className="relative h-[110vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
           {/* Dynamic Background Gradients */}
          <motion.div 
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.3], [1, 1.5]),
              opacity: useTransform(scrollYProgress, [0, 0.3], [0.4, 0])
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#FFB6C1_0%,_transparent_50%)] opacity-20 blur-[120px]" 
          />
        </div>

        <div className="text-center relative z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.6em" }}
            className="flex items-center justify-center gap-4 text-[#FFB6C1]"
          >
            <Sparkles size={18} className="animate-pulse" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.6em] ml-2">Legacy of Excellence</span>
          </motion.div>
          
          <motion.h1 
            style={{ 
              y: useTransform(scrollYProgress, [0, 0.5], [0, 100]),
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0])
            }}
            className="text-6xl md:text-[14rem] font-black tracking-[ -0.05em] leading-[0.8] mb-10"
          >
            BEYOND <br />
            <span className="italic font-serif text-[#E2BFB3] font-light">DIGITAL.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-gray-400 text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed px-4"
          >
            Kami tidak hanya menjual teknologi; kami merawat simbol prestise dan gaya hidup masa depan Anda.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30"
        >
          <span className="text-[8px] uppercase tracking-[0.4em] font-bold">Discover More</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#FFB6C1] to-transparent" />
        </motion.div>
      </section>

      {/* --- VISION SECTION: INTERACTIVE GLASS CARD --- */}
      <section className="py-24 md:py-44 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="group relative aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=1964&auto=format&fit=crop" 
                alt="Luxury Lifestyle"
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s] grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Floating Glass Box */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-4 md:-right-12 bg-white/[0.03] backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] border border-white/10 max-w-[280px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <Fingerprint className="text-[#FFB6C1] mb-6" size={40} />
              <p className="text-[#F5F5F5] font-black text-xl mb-3 uppercase tracking-tight">Authentic Only.</p>
              <p className="text-gray-500 text-xs leading-relaxed font-medium">Setiap perangkat Diva Phone memiliki identitas unik dan jaminan keaslian seumur hidup.</p>
            </motion.div>
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-[#FFB6C1] font-black text-[10px] tracking-[0.5em] uppercase px-4 py-2 bg-white/5 rounded-full inline-block">Our Manifesto</span>
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9]">
                KEMEWAHAN <br /> ADALAH <span className="text-[#E2BFB3] italic font-serif font-light">STANDAR.</span>
              </h2>
              <p className="text-gray-400 text-xl font-light leading-relaxed">
                Di Diva Phone, kami percaya bahwa membeli sebuah gadget adalah momen perayaan. Kami menghadirkan kurasi tanpa kompromi untuk memastikan Anda hanya mendapatkan yang terbaik dari yang terbaik.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {['Originalitas Mutlak 100%', 'Garansi Prioritas DivaCare', 'Concierge Service 24/7'].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center gap-5 p-5 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-[#FFB6C1]/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFB6C1]/10 flex items-center justify-center text-[#FFB6C1] group-hover:bg-[#FFB6C1] group-hover:text-black transition-all">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-[#F5F5F5] font-bold tracking-wide uppercase text-xs">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION: MINIMALIST GRID --- */}
      <section className="py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="text-center group p-8 rounded-[2rem] hover:bg-white/[0.02] transition-all"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 text-gray-500 mb-6 group-hover:text-[#FFB6C1] transition-all">
                  {stat.icon}
                </div>
                <h3 className="text-5xl md:text-7xl font-black text-[#F5F5F5] mb-2 tracking-tighter group-hover:text-[#FFB6C1] transition-colors">
                  {stat.value}
                </h3>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TIMELINE SECTION: ELEGANT HISTORY --- */}
      <section className="py-44 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <div className="flex flex-col items-center mb-32 space-y-4">
            <History size={40} className="text-[#E2BFB3] opacity-20" />
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-center">THE JOURNEY</h2>
            <div className="h-1 w-20 bg-[#FFB6C1] rounded-full" />
          </div>

          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 top-[350px] bottom-0 w-[1px] bg-gradient-to-b from-[#FFB6C1] via-white/20 to-transparent" />

          <div className="space-y-24">
            {milestones.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-5/12" />
                
                {/* Center Dot */}
                <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#050505] border-2 border-[#FFB6C1] rounded-full z-10 shadow-[0_0_15px_rgba(255,182,193,0.5)]" />
                
                <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="text-7xl md:text-9xl font-black text-white/[0.03] block mb-[-40px] md:mb-[-60px]">{item.year}</span>
                  <div className="space-y-4 relative z-10">
                    <h4 className="text-2xl md:text-3xl font-black text-[#FFB6C1] uppercase italic">{item.title}</h4>
                    <p className="text-gray-500 font-light text-base md:text-lg leading-relaxed max-w-md ml-auto mr-auto md:ml-0 md:mr-0">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BENTO GRID: CORE VALUES --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-2 bg-[#0A0A0A] p-12 md:p-20 rounded-[4rem] border border-white/5 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB6C1]/5 blur-[80px] rounded-full group-hover:bg-[#FFB6C1]/10 transition-all" />
            <ShieldCheck size={56} className="text-[#FFB6C1] mb-20 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">SECURITY <br /> ARCHITECTURE.</h3>
              <p className="text-gray-500 text-lg leading-relaxed max-w-lg">Sistem verifikasi IMEI ganda dan perlindungan data pribadi tingkat enkripsi untuk kenyamanan transaksi Anda.</p>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#E2BFB3] p-12 md:p-16 rounded-[4rem] text-black flex flex-col justify-between group"
          >
            <Crown size={56} className="mb-20 group-hover:scale-110 transition-transform duration-500" />
            <div>
              <h3 className="text-4xl font-black mb-6 leading-none uppercase tracking-tighter">ROYAL <br /> SERVICE.</h3>
              <p className="text-black/70 font-bold text-sm leading-relaxed">Privasi penuh dan asisten pribadi untuk mendampingi setiap langkah pembelian Anda.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- FINAL CTA: LUXURY FINISH --- */}
      <section className="py-60 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_#FFB6C1_0%,_transparent_70%)] opacity-[0.03]" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h2 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-none mb-16">
            READY FOR <br /> <span className="italic font-serif text-[#E2BFB3]">PRESTIGE?</span>
          </h2>
          
          <Link href="/katalog">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-16 py-8 bg-[#F5F5F5] text-black font-black rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(255,182,193,0.2)] transition-all"
            >
              <span className="relative z-10 flex items-center gap-4 uppercase tracking-[0.2em] text-xs">
                Mulai Eksplorasi Koleksi <ArrowUpRight size={20} />
              </span>
              <div className="absolute inset-0 bg-[#FFB6C1] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
            </motion.button>
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default AboutPage;