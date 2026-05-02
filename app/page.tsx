"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal-on-scroll");
      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-primary selection:text-white">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
        <Image
          src="/hero.png"
          alt="Architectural Excellence"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-105 animate-[scale-slow_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative max-w-7xl mx-auto px-6 w-full pt-20 -mt-24 lg:mt-0">
          <div className="max-w-4xl animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">Available for New Projects 2026</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tighter mb-8 hero-text-glow uppercase">
              ELEVATING THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400">ARCHITECTURAL</span> <br />
              STANDARD.
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-2xl font-medium leading-relaxed mb-12 opacity-90">
              Bespoke construction and protective maintenance for properties that demand nothing less than absolute perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#quote" className="premium-btn text-lg px-12 py-5 bg-white text-primary hover:bg-slate-100">
                Start Consultation
              </a>
              <a href="#portfolio" className="premium-btn text-lg px-12 py-5 bg-transparent border-2 border-white/30 text-white hover:bg-white/10">
                Explore Work
              </a>
            </div>
          </div>
        </div>
        
        {/* Trust Bar */}
        <div className="absolute bottom-0 w-full bg-black/20 backdrop-blur-md border-t border-white/10 py-8 px-6">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-8 opacity-60">
            <span className="text-white font-black tracking-widest text-sm grayscale italic">MASTER BUILDERS</span>
            <span className="text-white font-black tracking-widest text-sm grayscale italic">ISO 9001 CERTIFIED</span>
            <span className="text-white font-black tracking-widest text-sm grayscale italic">HIA MEMBER</span>
            <span className="text-white font-black tracking-widest text-sm grayscale italic">PREMIUM GRADE</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: "Projects Completed", val: "250+" },
            { label: "Retention Rate", val: "98%" },
            { label: "Expert Craftsmen", val: "45" },
            { label: "Year Warranty", val: "10" }
          ].map((stat, i) => (
            <div key={i} className="text-center reveal-on-scroll">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">{stat.val}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-accent">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-bg-cool">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-20 reveal-on-scroll">
            <h2 className="text-5xl md:text-6xl font-black text-primary mb-6">Mastery in Every Detail.</h2>
            <p className="text-xl text-secondary leading-relaxed">We don't just maintain; we enhance. Our specialized divisions bring industrial-grade precision to residential landmarks.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Decking & Pergolas",
                desc: "High-end timber engineering using premium hardwoods and concealed fastening systems for a seamless architectural finish.",
                icon: "M12 3v19M5 8h14M5 16h14",
                img: "/decking.png"
              },
              {
                title: "Painting & Waterproofing",
                desc: "Laboratory-tested protective coatings and precision application techniques that ensure structural longevity and aesthetic purity.",
                icon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
                img: "/waterproofing.png"
              },
              {
                title: "Roofing & Integrity",
                desc: "Comprehensive structural maintenance and specialized roofing solutions designed for ultimate all-weather reliability.",
                icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
                img: "/roofing.png"
              }
            ].map((s, i) => (
              <div key={i} className="service-card group rounded-2xl p-6 reveal-on-scroll">
                <div className="mb-8 overflow-hidden rounded-xl h-64 relative">
                  <Image 
                    src={s.img} 
                    alt={s.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                </div>
                <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon}/></svg>
                </div>
                <h3 className="text-2xl font-black mb-4">{s.title}</h3>
                <p className="text-secondary leading-relaxed mb-8">{s.desc}</p>
                <a href="#quote" className="inline-flex items-center font-bold text-sm tracking-widest uppercase gap-2 group-hover:gap-4 transition-all">
                  Inquire Division <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="our-process" className="section-padding bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="reveal-on-scroll">
              <h2 className="text-5xl md:text-6xl font-black text-primary mb-10 leading-tight">A Protocol for <br />Perfection.</h2>
              <div className="space-y-12">
                {[
                  { step: "01", title: "Consult & Architect", text: "Deep technical analysis of your property's requirements and aesthetic goals." },
                  { step: "02", stepLabel: "The Protocol", title: "Precision Execution", text: "Our elite crew implements the solution with uncompromising attention to detail." },
                  { step: "03", title: "Lifetime Protection", text: "Final integrity checks and application of premium-grade protective finishes." }
                ].map((p, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 process-number rounded-full flex items-center justify-center text-white font-black text-xl">
                      {p.step}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-3">{p.title}</h4>
                      <p className="text-secondary text-lg leading-relaxed">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] reveal-on-scroll">
              <Image 
                src="/hero.png" 
                alt="Process" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover rounded-3xl" 
              />
              <div className="absolute -bottom-10 -left-10 bg-primary p-12 rounded-2xl shadow-2xl hidden md:block">
                <p className="text-white text-3xl font-black tracking-tighter">"Surgical <br />Precision."</p>
                <div className="w-12 h-1 bg-white/30 mt-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Masonry */}
      <section id="portfolio" className="section-padding bg-bg-cool">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 reveal-on-scroll">
            <div>
              <h2 className="text-5xl md:text-6xl font-black text-primary mb-4 italic tracking-tighter">THE ARCHIVE.</h2>
              <p className="text-xl text-accent font-medium">Selected works from our premium residential portfolio.</p>
            </div>
            <a href="#" className="premium-btn premium-btn-outline">Download Lookbook</a>
          </div>
          
          <div className="masonry reveal-on-scroll">
            {[
              { img: "/decking.png", title: "Coastal Timber", cat: "Decking" },
              { img: "/waterproofing.png", title: "Minimalist Slate", cat: "Waterproofing" },
              { img: "/roofing.png", title: "Modern Peak", cat: "Roofing" },
              { img: "/hero.png", title: "Estate Pergola", cat: "Construction" },
              { img: "/decking.png", title: "Zen Garden Deck", cat: "Decking" },
              { img: "/waterproofing.png", title: "Industrial Shield", cat: "Maintenance" }
            ].map((item, i) => (
              <div key={i} className="masonry-item relative group overflow-hidden rounded-2xl bg-slate-200">
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="!relative w-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                  <span className="text-white/60 text-xs font-bold uppercase tracking-[0.3em] mb-2">{item.cat}</span>
                  <h5 className="text-white text-2xl font-black">{item.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="absolute -top-20 -right-20 text-[20rem] font-black text-white/5 pointer-events-none select-none">"</div>
          <div className="max-w-3xl reveal-on-scroll">
            <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter">What Excellence <br />Sounds Like.</h2>
            <div className="space-y-16">
              {[
                { quote: "Whitewash transformed our estate with a level of professionalism we hadn't seen in two decades of home ownership.", author: "Alexander Sterling", role: "Estate Owner" },
                { quote: "The precision in their waterproofing work is unmatched. They don't just fix problems; they prevent them for life.", author: "Marcus Thorne", role: "Architect" }
              ].map((t, i) => (
                <div key={i} className="border-l-4 border-white/20 pl-10 reveal-on-scroll">
                  <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-6 italic">"{t.quote}"</p>
                  <div>
                    <span className="block text-xl font-black uppercase tracking-widest">{t.author}</span>
                    <span className="text-white/40 font-bold uppercase text-xs tracking-widest mt-1">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="section-padding bg-bg-cool">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 reveal-on-scroll">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fbbf24" className="drop-shadow-sm"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  ))}
                </div>
                <span className="text-xl font-black text-primary ml-2">4.9 / 5.0</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter italic">Verified Excellence.</h2>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 relative">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              </div>
              <div>
                <p className="font-black text-primary text-sm uppercase tracking-widest leading-none mb-1">Google Rating</p>
                <p className="text-[10px] text-secondary font-bold uppercase tracking-widest leading-none">Based on 148 reviews</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Julian Rossi", initial: "J", time: "2 weeks ago", text: "Absolute surgical precision. The crew at Whitewash handled our roof restoration with a level of professionalism that is rare in the industry. Highly recommended for premium properties." },
              { name: "Sarah Jenkins", initial: "S", time: "1 month ago", text: "The decking work they did is flawless. No visible fasteners and the timber selection is top-grade. They truly understand architectural integrity. 5 stars." },
              { name: "David Thorne", initial: "D", time: "3 months ago", text: "Professional, clean, and efficient. The waterproofing membrane they applied has solved issues we've had for years. The best in NSW without a doubt." }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-50 reveal-on-scroll group hover:shadow-xl transition-all duration-500">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                      {review.initial}
                    </div>
                    <div>
                      <h5 className="font-black text-primary leading-none mb-1">{review.name}</h5>
                      <p className="text-[10px] text-accent font-bold uppercase tracking-widest">{review.time}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    ))}
                  </div>
                </div>
                <p className="text-secondary leading-relaxed italic">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-bg-cool rounded-[3rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl reveal-on-scroll">
            <div className="p-12 md:p-20 bg-primary text-white">
              <h2 className="text-5xl font-black mb-8 leading-tight">Ready for a <br />Consultation?</h2>
              <p className="text-xl text-slate-300 mb-12 font-medium">Join our exclusive client list and experience maintenance as an art form.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <span className="text-xl font-bold">+1 (800) WHITEWASH</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  </div>
                  <span className="text-xl font-bold">concierge@whitewash.com</span>
                </div>
              </div>
            </div>
            
            <div className="p-12 md:p-20">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-primary mb-2">Full Name</label>
                    <input type="text" placeholder="John Doe" className="quote-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-primary mb-2">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="quote-input" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-primary mb-2">Service Required</label>
                  <select className="quote-input appearance-none">
                    <option>Select Division</option>
                    <option>Decking & Pergolas</option>
                    <option>Painting & Waterproofing</option>
                    <option>Roofing & Maintenance</option>
                    <option>Full Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-primary mb-2">Project Brief</label>
                  <textarea placeholder="Tell us about your property..." rows={4} className="quote-input"></textarea>
                </div>
                <button type="submit" className="premium-btn w-full py-5 text-lg">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Global CSS for custom animations */}
      <style jsx global>{`
        @keyframes scale-slow {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
}
