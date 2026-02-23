"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, Phone, ArrowUpRight } from "lucide-react";

const locations = [
  {
    city: "Jakarta Selatan",
    name: "Diva Phone - ITC Kuningan",
    address: "ITC Kuningan Lantai 3 Jembatan 1 Jl. Prof. DR. Satrio, RT.11/RW.4, Jakarta Selatan, Indonesia",
    hours: "11:00 - 20:00 WIB",
    phone: "+62-812-8092-5277",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3031138326583!2d106.82318807458957!3d-6.223705060953335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3fbc44cea23%3A0x1c82784a92dd79ba!2sITC%20Kuningan!5e0!3m2!1sid!2sid!4v1720859366418!5m2!1sid!2sid",
    direction: "https://g.co/kgs/xsTVjxY"
  }
];

const StoreLocation = () => {
  return (
    <section id="location" className="py-24 px-6 bg-dark">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-premium-pink font-black tracking-[0.4em] uppercase text-[10px] mb-4"
            >
              Visit Our Boutique
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black text-pearl tracking-tighter uppercase italic font-serif">
              LOKASI <span className="text-rose-gold text-5xl md:text-7xl">OFFLINE.</span>
            </h2>
          </div>
          <p className="text-gray-500 font-light text-sm md:text-right max-w-xs">
            Nikmati pengalaman mencoba langsung unit demo terbaru dalam suasana yang nyaman dan eksklusif.
          </p>
        </div>

        {/* MAP & INFO CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* INFO CARD */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 space-y-6"
          >
            {locations.map((loc, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] h-full flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-premium-pink/10 rounded-full text-premium-pink text-[10px] font-black uppercase tracking-widest mb-8">
                    <MapPin size={12} /> Headquarter
                  </div>
                  <h3 className="text-2xl font-bold text-pearl mb-4">{loc.name}</h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed mb-10">
                    {loc.address}
                  </p>

                  <div className="space-y-6 mb-12">
                    <div className="flex items-center gap-4 text-sm text-pearl group">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-rose-gold group-hover:bg-rose-gold group-hover:text-dark transition-all">
                        <Clock size={18} />
                      </div>
                      <span>{loc.hours}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-pearl group">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-rose-gold group-hover:bg-rose-gold group-hover:text-dark transition-all">
                        <Phone size={18} />
                      </div>
                      <span>{loc.phone}</span>
                    </div>
                  </div>
                </div>

                <a 
                  href={loc.direction}
                  target="_blank"
                  className="w-full py-5 bg-pearl text-dark font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-premium-pink transition-all uppercase tracking-widest text-xs group"
                >
                  <Navigation size={18} className="group-hover:rotate-12 transition-transform" />
                  Buka di Google Maps <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </motion.div>

          {/* MAP DISPLAY */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-7 h-[500px] lg:h-auto min-h-[400px] rounded-[3rem] overflow-hidden border border-white/10 relative group"
          >
            {/* Overlay Gradient agar Map tidak terlalu terang */}
            <div className="absolute inset-0 bg-dark/20 pointer-events-none z-10 group-hover:bg-transparent transition-all duration-700" />
            
            <iframe
              src={locations[0].mapUrl}
              className="w-full h-full grayscale-[0.8] contrast-[1.2] invert-[0.9] hue-rotate-[180deg] group-hover:grayscale-0 group-hover:invert-0 transition-all duration-1000"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Floating Badge */}
            <div className="absolute bottom-6 right-6 z-20 bg-dark/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 hidden md:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-premium-pink mb-1">Live Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-pearl text-xs font-bold">Store Open - Welcome!</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default StoreLocation;