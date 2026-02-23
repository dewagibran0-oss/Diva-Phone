"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  Crown, 
  Truck, 
  PhoneCall, 
  ArrowRight,
  CheckCircle2,
  Headset,
  History
} from "lucide-react";

// Helper untuk link WhatsApp otomatis
const waLink = (message: string) => {
  const phone = "6281280925277";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

const services = [
  {
    title: "Klaim Garansi Unit",
    desc: "Perangkat bermasalah? Kami bantu proses klaim garansi resmi Anda sampai tuntas.",
    icon: <ShieldCheck size={28} />,
    wa: "Halo Diva Phone, saya ingin melakukan klaim garansi untuk unit yang saya beli."
  },
  {
    title: "Instant Replacement",
    desc: "Khusus pembelian < 7 hari. Tukar unit baru jika ditemukan cacat pabrik.",
    icon: <History size={28} />,
    wa: "Halo Diva Phone, saya baru membeli unit kurang dari 7 hari dan ingin konsultasi ganti unit baru."
  },
  {
    title: "Layanan Jemput Unit",
    desc: "Malas keluar rumah? Biar kurir eksklusif kami yang jemput HP Anda untuk servis.",
    icon: <Truck size={28} />,
    wa: "Halo Diva Phone, saya ingin menggunakan layanan penjemputan unit untuk servis."
  }
];

export default function WarrantyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-pearl overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-premium-pink/5 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
            <Sparkles size={14} className="text-premium-pink" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Aftersales Excellence</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8">
            CARE WITHOUT <br />
            <span className="italic font-serif text-rose-gold italic">COMPROMISE.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg font-light leading-relaxed">
            Layanan purna jual Diva Phone dirancang untuk memberikan ketenangan pikiran. Cukup satu klik, tim ahli kami siap membantu Anda.
          </p>
        </motion.div>
      </section>

      {/* --- SERVICE ACTION CARDS --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((item, idx) => (
            <motion.a
              key={idx}
              href={waLink(item.wa)}
              target="_blank"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-premium-pink/30 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-premium-pink/10 rounded-2xl flex items-center justify-center text-premium-pink mb-8 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                {item.title} <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed mb-6">
                {item.desc}
              </p>
              <div className="text-[10px] font-black uppercase tracking-widest text-premium-pink">
                Klik untuk Konsultasi
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* --- VIP CONCIERGE BANNER --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-linear-to-br from-white/[0.05] to-transparent border border-white/10 rounded-[4rem] p-8 md:p-20 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 text-rose-gold mb-6 font-black uppercase tracking-[0.4em] text-xs">
                <Crown size={20} /> Diva VIP Member
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                NIKMATI LAYANAN <br /> <span className="text-premium-pink underline underline-offset-8 decoration-1">PRIORITAS.</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {[
                  "Tanpa Antre di Store",
                  "Peminjaman Unit Cadangan",
                  "Cek Fungsi 21 Titik Gratis",
                  "Prioritas Chat 24 Jam"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                    <CheckCircle2 size={18} className="text-premium-pink" /> {text}
                  </div>
                ))}
              </div>
              <a 
                href={waLink("Halo Diva Phone, saya member VIP ingin menanyakan perihal layanan prioritas saya.")}
                className="inline-block px-10 py-5 bg-pearl text-dark font-black rounded-2xl hover:bg-premium-pink transition-all uppercase tracking-widest text-xs"
              >
                Akses VIP Concierge
              </a>
            </div>
            <div className="w-full lg:w-1/3 aspect-square bg-white/[0.02] border border-white/5 rounded-[3rem] flex flex-col items-center justify-center text-center p-10 group">
                <Headset size={60} className="text-gray-700 group-hover:text-premium-pink transition-colors mb-6" />
                <h4 className="font-bold text-lg mb-2">Technical Support</h4>
                <p className="text-gray-500 text-xs font-light">Langsung bicara dengan teknisi ahli kami lewat voice note atau video call WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ MINI --- */}
      <section className="max-w-3xl mx-auto px-6 mb-32">
        <h2 className="text-2xl font-bold text-center mb-12 uppercase tracking-widest">Informasi Cepat</h2>
        <div className="space-y-4">
          {[
            { q: "Apakah layar pecah dicover garansi?", a: "Garansi resmi tidak mencover kerusakan fisik, namun member Diva mendapatkan diskon servis 50%." },
            { q: "Berapa lama proses pengecekan unit?", a: "Pengecekan awal (diagnosa) memakan waktu 15-30 menit di store kami." },
            { q: "Apakah data saya aman saat diservis?", a: "Kami menjamin privasi data 100% dengan pengawasan CCTV di area teknisi." }
          ].map((faq, i) => (
            <details key={i} className="group bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden transition-all">
              <summary className="p-6 cursor-pointer flex justify-between items-center font-bold text-sm text-gray-300">
                {faq.q}
                <ArrowRight size={16} className="group-open:rotate-90 transition-transform" />
              </summary>
              <div className="p-6 pt-0 text-gray-500 text-sm font-light leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* --- FINAL STICKY CTA --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-premium-pink/10 rounded-full flex items-center justify-center mx-auto mb-10 text-premium-pink animate-bounce">
            <MessageSquare size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">KONSULTASI <span className="text-premium-pink italic">GRATIS.</span></h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto font-light">
            Jangan biarkan kendala pada gadget mengganggu produktivitas Anda. Admin kami online setiap hari pukul 09:00 - 21:00 WIB.
          </p>
          <a 
            href={waLink("Halo Admin Diva Phone, saya ingin konsultasi mengenai unit saya.")}
            className="inline-flex items-center gap-4 px-12 py-6 bg-premium-pink text-dark font-black rounded-[2rem] hover:scale-105 transition-all shadow-[0_20px_40px_rgba(255,182,193,0.2)] uppercase tracking-widest text-xs"
          >
            Hubungi Admin Sekarang <PhoneCall size={18} />
          </a>
        </div>
      </section>

    </div>
  );
}