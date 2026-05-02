"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function PaintingPage() {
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
        <div className="max-w-7xl mx-auto relative h-[80vh] min-h-[600px] rounded-[4rem] overflow-hidden shadow-2xl bg-bg-cool">
          <Image
            src="/painters_hero.png"
            alt="Professional Painters"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]" />
          <div className="relative h-full flex flex-col justify-center px-12 md:px-24">
            <div className="max-w-3xl animate-fade-up">
              <div className="w-20 h-1 bg-white/50 mb-8" />
              <h1 className="text-6xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter mb-8">
                Painting & <br />Waterproofing
              </h1>
              <p className="text-xl text-slate-200 font-medium max-w-xl leading-relaxed">
                Industrial-grade protection for residential landmarks.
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
              <span className="text-accent font-black tracking-[0.3em] uppercase text-xs mb-4 block">The Protection</span>
              <h2 className="text-5xl md:text-6xl font-black text-primary mb-8 leading-tight">Advanced Membrane <br />Technology.</h2>
              <p className="text-xl text-secondary leading-relaxed mb-10">
                Waterproofing is a surgical process. We employ elastomeric membrane technology that expands and contracts with your home, providing a permanent shield against moisture ingress and structural decay.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-primary text-lg mb-2">Multi-Stage</h4>
                  <p className="text-secondary text-sm">3-layer application protocol including primer, membrane, and top-shield.</p>
                </div>
                <div>
                  <h4 className="font-black text-primary text-lg mb-2">Aesthetics</h4>
                  <p className="text-secondary text-sm">Finishes that maintain the architectural purity of your home's design.</p>
                </div>
              </div>
            </div>
            <div className="relative h-[700px] rounded-[3rem] overflow-hidden reveal-on-scroll">
              <Image src="/waterproofing_2.png" alt="Waterproofing Detail" fill className="object-cover" />
            </div>
          </div>

          {/* New Section: The Protocol (Application Phases) */}
          <div className="py-24 border-t border-slate-100 reveal-on-scroll mb-32">
            <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter mb-16">The Shield <br />Protocol.</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { phase: "PHASE 01", title: "Surface Forensics", desc: "Thermal imaging and moisture testing to identify structural vulnerabilities before application.", img: "/painters_hero.png" },
                { phase: "PHASE 02", title: "Primer Saturation", desc: "Industrial-grade priming to ensure absolute adhesion to the substrate.", img: "/waterproofing.png" },
                { phase: "PHASE 03", title: "Membrane Seal", desc: "Dual-coat elastomeric application with reinforced corner joins.", img: "/waterproofing_2.png" }
              ].map((step, i) => (step.img && (
                <div key={i} className="space-y-6">
                  <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                    <Image src={step.img} alt={step.title} fill className="object-cover" />
                  </div>
                  <span className="text-accent font-black tracking-widest text-xs">{step.phase}</span>
                  <h4 className="text-2xl font-black text-primary">{step.title}</h4>
                  <p className="text-secondary leading-relaxed">{step.desc}</p>
                </div>
              )))}
            </div>
          </div>

          {/* Gallery Section */}
          <div className="reveal-on-scroll mb-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter">Laboratory <br />Precision.</h3>
              <p className="text-secondary max-w-md">Our application process is documented at every stage to ensure compliance with industrial waterproofing standards.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[600px]">
              <div className="md:col-span-2 relative rounded-3xl overflow-hidden group">
                <Image src="/painters_hero.png" alt="Full View" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                  <p className="text-white font-black text-2xl">Expert Application</p>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden group">
                <Image src="/waterproofing.png" alt="Detail View" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                  <p className="text-white font-black text-2xl">Total Seal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Integrity Maintenance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 reveal-on-scroll">
            <div className="order-2 lg:order-1 relative h-[600px] rounded-[3rem] overflow-hidden">
              <Image src="/painters_hero.png" alt="Maintenance" fill className="object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-4xl font-black text-primary uppercase italic tracking-tighter mb-8">Asset <br />Preservation.</h3>
              <p className="text-xl text-secondary leading-relaxed mb-8">
                Protective coatings require monitoring. We provide a lifecycle management service to ensure your home's envelope remains impervious to time and weather.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Biannual Inspection", desc: "Checking for substrate movement and coating elasticity." },
                  { title: "Soft-Wash Protocol", desc: "Gentle chemical cleaning to prevent mold and organic etching." },
                  { title: "Top-Shield Renewal", desc: "Aesthetic refresh of the protective layer every 5-7 years." }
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
              { label: "Membrane Type", val: "Polyurethane Liquid" },
              { label: "UV Resistance", val: "Ultra-High Grade" },
              { label: "Application", val: "Surgical Airless" },
              { label: "Integrity Check", val: "Flood Test Verified" }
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
          <Image src="/waterproofing.png" alt="Bg" fill className="object-cover grayscale" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter">Ready to protect <br />your heritage?</h2>
          <a href="/#quote" className="premium-btn px-16 py-6 text-xl bg-white text-primary hover:bg-slate-100">
            Secure a Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
