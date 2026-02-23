"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Efek scroll untuk transisi navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menutup menu mobile secara paksa
  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Katalog", href: "/katalog" },
    { name: "Service", href: "/#service" },
    { name: "Testimoni", href: "/#testimoni" },
    { name: "Warranty", href: "/warranty" },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
          isScrolled 
            ? "bg-dark/70 backdrop-blur-2xl border-b border-white/5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* LOGO SECTION */}
          <Link 
            href="/" 
            onClick={closeMenu}
            className="flex items-center gap-3 group relative z-[110]"
          >
            <div className="w-10 h-10 bg-premium-pink rounded-xl flex items-center justify-center font-black text-dark shadow-[0_0_20px_rgba(255,182,193,0.3)] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              D
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter text-pearl">
                DIVA<span className="text-premium-pink">PHONE</span>
              </span>
              <span className="text-[7px] tracking-[0.4em] text-gray-500 font-bold uppercase">Authorized Premium</span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group ${
                    isActive ? "text-premium-pink" : "text-gray-400 hover:text-pearl"
                  }`}
                >
                  {link.name}
                  {/* Underline Animasi */}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-premium-pink transition-all duration-500 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-4 relative z-[110]">
            <Link 
              href="https://wa.me/6281280925277" 
              target="_blank" 
              className="hidden sm:block"
            >
              <button className="px-6 py-3 bg-white/5 border border-white/10 hover:border-premium-pink/50 text-pearl text-[10px] font-black rounded-xl transition-all hover:bg-premium-pink hover:text-dark uppercase tracking-widest flex items-center gap-2 group">
                Exclusive Order <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            {/* HAMBURGER BUTTON */}
            <button 
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="w-6 h-[2px] bg-pearl block rounded-full origin-center transition-all"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-[2px] bg-premium-pink block rounded-full transition-all"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="w-6 h-[2px] bg-pearl block rounded-full origin-center transition-all"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-dark/95 backdrop-blur-2xl flex flex-col lg:hidden"
          >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[80%] h-[50%] bg-premium-pink/5 blur-[120px] rounded-full" />
            
            <div className="flex flex-col gap-6 pt-40 px-10 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i, type: "spring" }}
                >
                  <Link 
                    href={link.href}
                    onClick={closeMenu} // Menutup menu saat link di-klik
                    className="text-5xl font-black text-pearl hover:text-premium-pink transition-colors tracking-tighter flex items-baseline gap-4 group"
                  >
                    <span className="text-xs font-serif italic text-premium-pink opacity-50 group-hover:opacity-100 transition-opacity">
                      0{i + 1}
                    </span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-auto p-10 space-y-8 bg-white/[0.02] border-t border-white/5"
            >
              <div className="flex justify-between items-center">
                <div className="flex gap-6">
                  <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-premium-pink transition-colors">
                    <Instagram size={20} />
                  </Link>
                  <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-premium-pink transition-colors">
                    <MessageCircle size={20} />
                  </Link>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 italic">
                  Jakarta, Indonesia
                </span>
              </div>
              <Link 
                href="https://wa.me/6281280925277"
                onClick={closeMenu}
                className="block w-full"
              >
                <button className="w-full py-5 bg-premium-pink text-dark font-black rounded-2xl shadow-[0_20px_40px_rgba(255,182,193,0.2)] uppercase tracking-widest text-[11px]">
                  WhatsApp Priority Support
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;