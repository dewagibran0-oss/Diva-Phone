"use client";
import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Youtube, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Tentang Kami", href: "/about" },
    { name: "Katalog Produk", href: "/katalog" },
    { name: "Syarat & Ketentuan", href: "/terms" },
    { name: "Garansi & Service", href: "/warranty" },
  ];

  const socialLinks = [
    { Icon: Instagram, href: "#" },
    { Icon: Twitter, href: "#" },
    { Icon: Youtube, href: "#" },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-premium-pink/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* BRAND COLUMN */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-premium-pink rounded-xl flex items-center justify-center font-black text-dark text-lg shadow-[0_0_20px_rgba(255,182,193,0.3)]">
                D
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase text-pearl">
                DIVA<span className="text-premium-pink text-sm ml-1">PHONE</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Destinasi gadget premium nomor satu di Indonesia. Kami tidak hanya menjual perangkat, kami memberikan pengalaman teknologi bintang lima.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href }, i) => (
                <Link 
                  key={i} 
                  href={href}
                  className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:bg-premium-pink hover:text-dark hover:border-premium-pink transition-all duration-500 group"
                >
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-pearl font-bold uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-500 text-sm hover:text-premium-pink transition-colors flex items-center group gap-2"
                  >
                    <span className="w-0 h-[1px] bg-premium-pink group-hover:w-4 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-pearl font-bold uppercase tracking-[0.2em] text-xs mb-8">Hubungi Kami</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center text-premium-pink shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="text-sm">
                  <p className="text-pearl font-bold mb-1">Lokasi Utama</p>
                  <p className="text-gray-500 font-light leading-snug">ITC Kuningan Lantai 3 Jembatan 1, Jl. Prof. DR. Satrio, RT.11/RW.4, Jakarta Selatan, Indonesia</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group text-sm">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center text-premium-pink shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-pearl font-bold mb-1">WhatsApp Official</p>
                  <p className="text-gray-500 font-light">+62-812-8092-5277</p>
                </div>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER / CTA */}
          <div className="bg-white/[0.03] p-8 rounded-[2rem] border border-white/5 relative group overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-premium-pink/10 blur-3xl rounded-full group-hover:bg-premium-pink/20 transition-all" />
            <h4 className="text-pearl font-bold text-lg mb-4">Diva Priority</h4>
            <p className="text-gray-500 text-xs leading-relaxed mb-6">Dapatkan info pre-order produk limited edition pertama kali.</p>
            <Link href="https://wa.me/6281280925277" className="flex items-center justify-between w-full py-4 px-6 bg-premium-pink text-dark font-black text-[10px] uppercase tracking-widest rounded-xl hover:shadow-[0_10px_30px_rgba(255,182,193,0.3)] transition-all">
              Join Community <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">
            © {currentYear} DIVA PHONE. Crafted for Excellence.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
            <Link href="/terms" className="hover:text-premium-pink transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-premium-pink transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;