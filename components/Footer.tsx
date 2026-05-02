import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="relative w-56 h-20 mb-8 rounded-md overflow-hidden">
              <Image 
                src="/logo.jpg" 
                alt="Whitewash Renovations Logo" 
                fill 
                className="object-contain object-left"
              />
            </div>
            <p className="text-secondary text-lg max-w-sm mb-10 leading-relaxed">Defining the next era of home maintenance through architectural integrity and minimalist perfection.</p>
            <div className="flex gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <div className="w-2 h-2 bg-current rounded-full" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h5 className="font-black uppercase tracking-[0.2em] text-xs text-primary mb-8">Navigation</h5>
            <ul className="space-y-4">
              <li><Link href="/" className="text-secondary font-bold hover:text-primary transition-colors">Our Ethos</Link></li>
              <li><Link href="/#portfolio" className="text-secondary font-bold hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/#services" className="text-secondary font-bold hover:text-primary transition-colors">Divisions</Link></li>
              <li><Link href="/#quote" className="text-secondary font-bold hover:text-primary transition-colors">Concierge</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black uppercase tracking-[0.2em] text-xs text-primary mb-8">Headquarters</h5>
            <p className="text-secondary font-bold leading-relaxed">
              1200 Architecture Way<br />
              Design District<br />
              NSW 2000, Australia
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-slate-100">
          <p className="text-sm text-accent font-bold">© 2026 WHITEWASH PREMIUM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10 text-xs font-black uppercase tracking-widest text-accent">
            <Link href="#" className="hover:text-primary">Privacy Protocol</Link>
            <Link href="#" className="hover:text-primary">Legal Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
