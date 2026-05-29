import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

interface WhatsappButtonProps {
  whatsappNumber: string;
  city: string;
}

export default function WhatsappButton({ whatsappNumber, city }: WhatsappButtonProps) {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show a subtle notification dot/badge 3 seconds after loading to double engagement
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const defaultMsg = `Olha! Preciso de um atendimento elétrico residencial ou de emergência em ${city}. Pode me ajudar?`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 group flex flex-col items-end">
      
      {/* Dynamic Pop-up Tooltip */}
      <div className="mb-2 bg-slate-900 text-white text-xs py-2 px-3.5 rounded-xl border border-slate-700 shadow-xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap flex items-center gap-1.5 font-bold font-sans">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        Eletricista de Plantão: Falar Agora
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        className="relative bg-emerald-500 hover:bg-emerald-600 text-white p-4.5 rounded-full shadow-2xl active:scale-95 transition-all duration-300 hover:rotate-3 flex items-center justify-center cursor-pointer animate-pulse-soft"
        id="floating-whatsapp-btn"
      >
        {/* Glowing surrounding wave in background */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping"></span>
        
        <MessageCircle className="w-7 h-7 fill-white text-emerald-500" />

        {/* Pulse badge notification count */}
        {showNotification && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white font-sans text-[10px] font-black w-5.5 h-5.5 rounded-full border border-white flex items-center justify-center shadow-md animate-bounce">
            1
          </span>
        )}
      </a>
    </div>
  );
}
