"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  RefreshCcw, 
  Truck, 
  CreditCard, 
  Star, 
  Quote,
  CheckCircle2
} from "lucide-react";

const services = [
  {
    title: "Priority Warranty",
    desc: "Garansi resmi tambahan 1 tahun khusus member Diva Priority.",
    icon: <ShieldCheck size={32} />,
  },
  {
    title: "Instant Trade-In",
    desc: "Tukar tambah dengan harga buyback tertinggi di pasaran.",
    icon: <RefreshCcw size={32} />,
  },
  {
    title: "White Glove Delivery",
    desc: "Pengiriman eksklusif dengan kurir pribadi untuk keamanan mutlak.",
    icon: <Truck size={32} />,
  },
  {
    title: "0% Installment",
    desc: "Cicilan 0% hingga 24 bulan tanpa biaya admin tersembunyi.",
    icon: <CreditCard size={32} />,
  },
];

const testimonials = [
  {
    name: "Siska Amelia",
    role: "Entrepreneur",
    comment: "Pelayanan di Diva Phone benar-benar sekelas butik mewah. iPhone 15 Pro Max saya sampai dalam 2 jam dengan packing yang sangat elegan.",
    stars: 5,
  },
  {
    name: "Dimas Pratama",
    role: "Tech Enthusiast",
    comment: "Trade-in paling gampang! HP lama saya dihargai sangat tinggi dibanding toko lain. Prosesnya cuma 15 menit langsung bawa pulang S24 Ultra.",
    stars: 5,
  },
  {
    name: "Riana Putri",
    role: "Content Creator",
    comment: "Asuransi layar yang mereka berikan sangat menenangkan hati. Staffnya sangat paham teknis dan membantu setup data sampai selesai.",
    stars: 5,
  },
];

const ServiceTestimoni = () => {
  return (
    <div className="bg-dark pt-20 pb-32">
      
      {/* SECTION SERVICE */}
      <section id="service" className="px-6 mb-40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-premium-pink font-black tracking-[0.4em] uppercase text-[10px] mb-4"
            >
              Our Commitment
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black text-pearl tracking-tighter">
              Layanan <span className="italic font-serif text-rose-gold">Prioritas.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-premium-pink/30 hover:bg-white/[0.05] transition-all group"
              >
                <div className="text-premium-pink mb-6 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-pearl mb-4">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION TESTIMONI */}
      <section id="testimoni" className="px-6 relative">
        {/* Glow Decor */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-premium-pink/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black text-pearl tracking-tighter mb-6">
                Suara <span className="italic font-serif text-rose-gold">Pelanggan.</span>
              </h2>
              <p className="text-gray-400 font-light text-lg">
                Kepercayaan Anda adalah aset terbesar kami. Berikut adalah pengalaman mereka bersama Diva Phone.
              </p>
            </div>
            <div className="flex items-center gap-4 text-pearl font-bold italic underline decoration-premium-pink decoration-2 underline-offset-8">
              4.9/5 Rating dari 2,000+ Pelanggan
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/[0.03] backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-[3rem] relative"
              >
                <Quote className="absolute top-8 right-10 text-premium-pink opacity-20" size={40} />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(testi.stars)].map((_, i) => (
                    <Star key={i} size={14} className="text-premium-pink fill-premium-pink" />
                  ))}
                </div>

                <p className="text-pearl font-light leading-relaxed mb-8 italic">
                  "{testi.comment}"
                </p>

                <div className="flex items-center gap-4 border-t border-white/5 pt-8">
                  <div className="w-12 h-12 bg-linear-to-br from-premium-pink to-rose-gold rounded-full flex items-center justify-center font-black text-dark text-xs shadow-lg">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-pearl">{testi.name}</h4>
                      <CheckCircle2 size={14} className="text-blue-400" />
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">{testi.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA FINAL */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-24 bg-linear-to-r from-premium-pink to-rose-gold p-1 rounded-[3rem]"
          >
            <div className="bg-dark rounded-[2.9rem] px-8 py-12 md:py-16 text-center">
              <h3 className="text-2xl md:text-4xl font-black text-pearl mb-6">Siap Menjadi Bagian dari Diva Priority?</h3>
              <p className="text-gray-400 mb-10 max-w-xl mx-auto font-light">
                Dapatkan penawaran eksklusif, undangan pre-order produk terbaru, dan layanan konsultasi gadget gratis setiap hari.
              </p>
              <button className="px-10 py-5 bg-pearl text-dark font-black rounded-2xl hover:bg-premium-pink transition-all active:scale-95 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                JOIN COMMUNITY VIA WHATSAPP
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceTestimoni;