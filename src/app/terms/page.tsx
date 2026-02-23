"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  ShieldAlert, 
  CreditCard, 
  Truck, 
  RefreshCcw, 
  Scale,
  ChevronRight,
  Gavel
} from "lucide-react";

const termSections = [
  {
    id: "umum",
    title: "Ketentuan Umum",
    icon: <Gavel size={20} />,
    content: "Dengan mengakses dan melakukan pemesanan di Diva Phone, Anda dianggap telah membaca, memahami, dan menyetujui seluruh kontrak layanan kami. Kami berhak melakukan perubahan ketentuan tanpa pemberitahuan sebelumnya untuk meningkatkan kualitas layanan."
  },
  {
    id: "pembayaran",
    title: "Kebijakan Transaksi",
    icon: <CreditCard size={20} />,
    content: "Seluruh transaksi hanya dianggap sah jika dilakukan melalui saluran pembayaran resmi Diva Phone (Virtual Account, Midtrans, atau Transfer Bank atas nama perusahaan). Kami tidak bertanggung jawab atas transaksi di luar kanal resmi tersebut. Harga dapat berubah sewaktu-waktu mengikuti fluktuasi pasar gadget global."
  },
  {
    id: "pengiriman",
    title: "Pengiriman & Asuransi",
    icon: <Truck size={20} />,
    content: "Setiap pengiriman unit wajib menggunakan asuransi penuh. Diva Phone menjamin keamanan paket hingga sampai di tangan Anda. Jika terjadi kerusakan fisik akibat kelalaian kurir, Anda wajib melampirkan video unboxing tanpa cut sebagai syarat klaim asuransi."
  },
  {
    id: "garansi",
    title: "Klaim & Garansi",
    icon: <ShieldAlert size={20} />,
    content: "Garansi tidak berlaku (void) jika segel toko rusak, perangkat terkena air (liquid damage), atau terjadi kerusakan akibat kesalahan pengguna (human error) seperti layar pecah atau modifikasi software ilegal."
  },
  {
    id: "pembatalan",
    title: "Pembatalan & Refund",
    icon: <RefreshCcw size={20} />,
    content: "Pembatalan pesanan hanya dapat dilakukan sebelum proses pengiriman dimulai. Dana refund akan diproses dalam waktu 3-5 hari kerja setelah permintaan disetujui, sesuai dengan metode pembayaran asal."
  }
];

export default function TermsPage() {
  const [activeTab, setActiveTab] = useState("umum");

  return (
    <div className="min-h-screen bg-dark text-pearl pb-32">
      
      {/* HEADER SECTION */}
      <header className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-premium-pink/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center lg:justify-start gap-2 text-premium-pink mb-6 uppercase tracking-[0.4em] text-[10px] font-black"
          >
            <Scale size={16} /> Legal & Agreement
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none"
          >
            SYARAT <br /> <span className="italic font-serif text-rose-gold lowercase">&</span> KETENTUAN.
          </motion.h1>
        </div>
      </header>

      {/* CONTENT SECTION */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* SIDEBAR NAVIGATION (Desktop) */}
          <aside className="w-full lg:w-1/3 space-y-2">
            {termSections.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-6 rounded-2xl border transition-all duration-500 group ${
                  activeTab === item.id 
                  ? "bg-white/10 border-premium-pink/50 translate-x-4" 
                  : "bg-transparent border-white/5 hover:bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`${activeTab === item.id ? "text-premium-pink" : "text-gray-500"} transition-colors`}>
                    {item.icon}
                  </div>
                  <span className={`text-sm font-bold tracking-widest uppercase ${activeTab === item.id ? "text-pearl" : "text-gray-500"}`}>
                    {item.title}
                  </span>
                </div>
                <ChevronRight 
                  size={16} 
                  className={`transition-transform duration-500 ${activeTab === item.id ? "rotate-90 text-premium-pink" : "text-gray-700"}`} 
                />
              </button>
            ))}
          </aside>

          {/* MAIN TEXT DISPLAY */}
          <article className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white/[0.02] border border-white/5 p-8 md:p-16 rounded-[3rem] min-h-[400px] flex flex-col justify-center"
              >
                <div className="w-16 h-16 bg-premium-pink/10 rounded-2xl flex items-center justify-center text-premium-pink mb-10">
                  {termSections.find(t => t.id === activeTab)?.icon}
                </div>
                <h2 className="text-3xl font-black mb-8 uppercase tracking-tight text-rose-gold">
                  {termSections.find(t => t.id === activeTab)?.title}
                </h2>
                <div className="prose prose-invert prose-p:text-gray-400 prose-p:leading-loose prose-p:text-lg font-light italic font-serif">
                  <p>
                    {termSections.find(t => t.id === activeTab)?.content}
                  </p>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/5">
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest font-black flex items-center gap-2">
                    <FileText size={12} /> Terakhir diperbarui: Februari 2026
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </article>
        </div>

        {/* HELP FOOTER */}
        <section className="mt-32 p-10 md:p-20 rounded-[4rem] bg-linear-to-b from-premium-pink/10 to-transparent border border-white/5 text-center">
          <h3 className="text-2xl md:text-4xl font-bold mb-6">Butuh Penjelasan Lebih Lanjut?</h3>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10 font-light">
            Jika ada poin dalam syarat dan ketentuan yang kurang jelas, tim legal kami siap memberikan penjelasan secara transparan.
          </p>
          <a 
            href="https://wa.me/6281280925277" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-pearl text-dark font-black rounded-2xl hover:bg-premium-pink transition-all"
          >
            HUBUNGI ASISTEN LEGAL
          </a>
        </section>
      </main>
    </div>
  );
}