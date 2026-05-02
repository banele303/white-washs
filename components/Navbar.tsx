"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const showSolidNav = !isHome || isScrolled || isMobileMenuOpen;

  return (
    <>
      <nav className={`fixed top-0 w-full z-[60] transition-all duration-500 ${showSolidNav ? "glass-nav py-4 shadow-sm" : "py-6 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-4 group cursor-pointer relative z-[70]">
            <div className="relative w-40 md:w-48 h-12 md:h-16 rounded-md overflow-hidden bg-white">
              <Image 
                src="/logo.jpg" 
                alt="Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-10">
            <div 
              className="relative group"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-all ${showSolidNav ? "text-primary" : "text-white"}`}>
                Services
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              
              <div className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-300 origin-top transform ${isDropdownOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}>
                <div className="py-2">
                  <Link href="/services/decking" className="block px-6 py-4 text-sm font-bold text-primary hover:bg-bg-cool transition-colors border-b border-slate-50 last:border-0">DECKING & PERGOLAS</Link>
                  <Link href="/services/painting" className="block px-6 py-4 text-sm font-bold text-primary hover:bg-bg-cool transition-colors border-b border-slate-50 last:border-0">PAINTING & WATERPROOFING</Link>
                  <Link href="/services/roofing" className="block px-6 py-4 text-sm font-bold text-primary hover:bg-bg-cool transition-colors">ROOFING & INTEGRITY</Link>
                </div>
              </div>
            </div>

            <Link href="/#our-process" className={`text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-all ${showSolidNav ? "text-primary" : "text-white"}`}>Our Process</Link>
            <Link href="/#portfolio" className={`text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-all ${showSolidNav ? "text-primary" : "text-white"}`}>Portfolio</Link>
            <Link href="/#testimonials" className={`text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-all ${showSolidNav ? "text-primary" : "text-white"}`}>Testimonials</Link>
            <Link href="/#quote" className={`premium-btn ${!showSolidNav && "bg-white text-primary hover:bg-slate-100"}`}>Get a Quote</Link>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden relative z-[70] p-2 transition-colors duration-500 ${showSolidNav ? "text-primary" : "text-white"}`}
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[55] bg-white transition-all duration-500 lg:hidden ${isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}>
        <div className="flex flex-col h-full pt-32 pb-12 px-6">
          <div className="flex-1 space-y-8">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-accent mb-6 block">Our Divisions</span>
              <div className="space-y-4">
                <Link onClick={() => setIsMobileMenuOpen(false)} href="/services/decking" className="block text-3xl font-black text-primary tracking-tighter">DECKING</Link>
                <Link onClick={() => setIsMobileMenuOpen(false)} href="/services/painting" className="block text-3xl font-black text-primary tracking-tighter">PAINTING</Link>
                <Link onClick={() => setIsMobileMenuOpen(false)} href="/services/roofing" className="block text-3xl font-black text-primary tracking-tighter">ROOFING</Link>
              </div>
            </div>
            <div className="w-full h-px bg-slate-100" />
            <div className="space-y-6">
              <Link href="/#our-process" onClick={() => setIsMobileMenuOpen(false)} className="block text-xl font-bold uppercase tracking-widest text-primary/60">Our Process</Link>
              <Link href="/#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="block text-xl font-bold uppercase tracking-widest text-primary/60">Portfolio</Link>
              <Link href="/#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block text-xl font-bold uppercase tracking-widest text-primary/60">Testimonials</Link>
            </div>
          </div>
          <Link href="/#quote" onClick={() => setIsMobileMenuOpen(false)} className="premium-btn w-full py-6 text-center text-xl">Get a Quote</Link>
        </div>
      </div>
    </>
  );
}
