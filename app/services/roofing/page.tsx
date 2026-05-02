"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function RoofingPage() {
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
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Service Hero - Contained and Rounded */}
      <section className="relative pt-32 pb-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto relative h-[70vh] min-h-[600px] rounded-[4rem] overflow-hidden shadow-2xl bg-bg-cool">
          <Image
            src="/roofing.png"
            alt="Premium Roofing"
            fill
            priority
            className="object-contain"
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]" />
          <div className="relative h-full flex flex-col justify-center px-12 md:px-24">
            <div className="max-w-3xl animate-fade-up">
              <div className="w-20 h-1 bg-white/50 mb-8" />
              <h1 className="text-6xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter mb-8">
                Roofing & <br />Integrity
              </h1>
              <p className="text-xl text-slate-200 font-medium max-w-xl leading-relaxed">
                Structural peaks defined by engineering and aesthetic purity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="reveal-on-scroll">
              <span className="text-accent font-black tracking-[0.3em] uppercase text-xs mb-4 block">The Peak</span>
              <h2 className="text-5xl md:text-6xl font-black text-primary mb-8 leading-tight">Mastering the <br />Architectural Peak.</h2>
              <p className="text-xl text-secondary leading-relaxed mb-10">
                A roof is more than just a cover; it's a complex system of drainage, ventilation, and structural load management. We specialize in high-end roofing solutions that prioritize both technical perfection and visual elegance.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-primary text-lg mb-2">Slate & Tile</h4>
                  <p className="text-secondary text-sm">Specialized installation of heritage and modern architectural roofing units.</p>
                </div>
                <div>
                  <h4 className="font-black text-primary text-lg mb-2">Integrity Audit</h4>
                  <p className="text-secondary text-sm">Thermal imaging and structural analysis included in every restoration.</p>
                </div>
              </div>
            </div>
            <div className="relative h-[700px] rounded-[3rem] overflow-hidden reveal-on-scroll">
              <Image src="/roofing_2.png" alt="Roofing Detail" fill className="object-cover" />
            </div>
          </div>

          {/* New Section: The Protocol (Structural Phases) */}
          <div className="py-24 border-t border-slate-100 reveal-on-scroll mb-32">
            <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter mb-16">The Summit <br />Protocol.</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { phase: "PHASE 01", title: "Structural Analysis", desc: "Drone-assisted thermal imaging and structural integrity scans of the peak.", img: "/plan.png" },
                { phase: "PHASE 02", title: "Drainage Logistics", desc: "Redesigning water pathing to ensure absolute protection against moisture buildup.", img: "/roofing.png" },
                { phase: "PHASE 03", title: "Integrity Restoration", desc: "Installation using storm-spec fasteners and industrial-grade flashing.", img: "/roofing_2.png" }
              ].map((step, i) => (
                <div key={i} className="space-y-6">
                  <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                    <Image src={step.img} alt={step.title} fill className="object-cover" />
                  </div>
                  <span className="text-accent font-black tracking-widest text-xs">{step.phase}</span>
                  <h4 className="text-2xl font-black text-primary">{step.title}</h4>
                  <p className="text-secondary leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Section */}
          <div className="reveal-on-scroll mb-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter">Engineered <br />Horizons.</h3>
              <p className="text-secondary max-w-md">Our roofing projects are defined by clean lines and industrial-grade reliability. We don't just fix leaks; we build fortresses.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[600px]">
              <div className="md:col-span-2 relative rounded-3xl overflow-hidden group">
                <Image src="/roofing.png" alt="Full View" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                  <p className="text-white font-black text-2xl">Peak Performance</p>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden group">
                <Image src="/waterproofing.png" alt="Detail View" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                  <p className="text-white font-black text-2xl">Weather Shield</p>
                </div>
              </div>
            </div>
          </div>

          {/* New Section: Roof Lifecycle Care */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 reveal-on-scroll">
            <div className="order-2 lg:order-1 relative h-[600px] rounded-[3rem] overflow-hidden">
              <Image src="/decking.png" alt="Maintenance" fill className="object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter mb-8">Structural <br />Continuity.</h3>
              <p className="text-xl text-secondary leading-relaxed mb-8">
                The peak of your home faces the most extreme conditions. Our lifecycle care program ensures that every tile, slate, and fastening remains at 100% capacity.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Gutter Integrity Scan", desc: "Ensuring moisture pathing remains unobstructed by organic debris." },
                  { title: "Fastener Tension Audit", desc: "Checking industrial storm-spec fittings after major weather events." },
                  { title: "Thermal Leak Detection", desc: "Proactive scanning to find moisture before it becomes a problem." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 bg-bg-cool rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-black text-primary">{i+1}</span>
                    </div>
                    <div>
                      <h5 className="font-black text-primary mb-1">{item.title}</h5>
                      <p className="text-secondary text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-20 border-y border-slate-100 reveal-on-scroll">
            {[
              { label: "Material Grade", val: "Premium Architectural" },
              { label: "Ventilation", val: "Active Air Protocol" },
              { label: "Fastening", val: "Industrial Storm-Spec" },
              { label: "Support", val: "24/7 Concierge" }
            ].map((spec, i) => (
              <div key={i}>
                <span className="text-[10px] font-black uppercase tracking-widest text-accent mb-2 block">{spec.label}</span>
                <p className="text-xl font-bold text-primary">{spec.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/roofing.png" alt="Bg" fill className="object-cover grayscale" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter">Ready to secure <br />your summit?</h2>
          <a href="/#quote" className="premium-btn px-16 py-6 text-xl bg-white text-primary hover:bg-slate-100">
            Secure a Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
