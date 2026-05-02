import Link from "next/link";
import Image from "next/image";

export default function WhatsAppIcon() {
  return (
    <Link 
      href="https://wa.me/1234567890" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        {/* Pulse effect */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-25 group-hover:opacity-40 transition-opacity" />
        
        {/* Main Icon */}
        <div className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-110 group-active:scale-95 overflow-hidden">
          <Image 
            src="/whatsapp.png" 
            alt="WhatsApp" 
            fill 
            className="object-cover"
          />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-4 px-4 py-2 bg-white text-primary text-xs font-bold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 whitespace-nowrap pointer-events-none border border-slate-100">
          Chat with Concierge
          <div className="absolute top-full right-6 w-2 h-2 bg-white transform rotate-45 -translate-y-1 border-r border-b border-slate-100" />
        </div>
      </div>
    </Link>
  );
}
