import React from 'react';
import { Zap, ShieldCheck, Clock, Plus, ArrowRight, MessageSquareCode } from 'lucide-react';

interface HeroProps {
  whatsappNumber: string;
  electricianName: string;
  city: string;
}

export default function Hero({ whatsappNumber, electricianName, city }: HeroProps) {
  const defaultMsg = `Olha! Preciso de um atendimento elétrico profissional em ${city}. Pode me dar um retorno?`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <section id="hero" className="relative bg-slate-900 overflow-hidden py-16 lg:py-24">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/30 text-blue-400 py-1.5 px-4 rounded-full text-xs font-semibold tracking-wider uppercase mx-auto lg:mx-0">
              <Zap className="w-3.5 h-3.5 fill-blue-400 animate-pulse text-blue-400" />
              <span>Serviços de Curto-Circuito & Elétrica Residencial</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Precisando de Eletricista em <span className="text-blue-500 font-extrabold underline decoration-blue-500/50 decoration-wavy">{city}</span>?
            </h1>

            {/* Secondary Copy */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Atendimento ágil para resolver de imediato curto-circuitos, disjuntores desarmando e chuveiros com defeito, além de instalações planejadas em horário comercial.
            </p>

            {/* Interactive badging section */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2.5 bg-slate-800/50 border border-slate-700/50 p-3 rounded-2xl">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-tight">Chegada Rápida</div>
                  <div className="text-[10px] text-slate-400">Atendimento imediato</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 bg-slate-800/50 border border-slate-700/50 p-3 rounded-2xl">
                <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-tight font-sans">Norma NBR 5410</div>
                  <div className="text-[10px] text-slate-400">Segurança garantida</div>
                </div>
              </div>

              <div className="col-span-2 md:col-span-1 flex items-center gap-2.5 bg-slate-800/50 border border-slate-700/50 p-3 rounded-2xl self-center justify-center md:justify-start">
                <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                  <span className="text-xs font-extrabold">90</span>
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-tight">Dias de Garantia</div>
                  <div className="text-[10px] text-slate-400">Serviços garantidos</div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="group relative flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-slate-950 font-extrabold text-base py-4 px-8 rounded-2xl transition-all shadow-lg hover:shadow-emerald-500/20 shadow-emerald-500/10 hover:-translate-y-0.5 cursor-pointer"
              >
                {/* Floating shine animation */}
                <span className="absolute inset-x-0 h-full w-20 bg-white/20 blur-md transform -skew-x-20 -translate-x-full group-hover:animate-shine"></span>
                <MessageSquareCode className="w-5 h-5 animate-bounce fill-slate-950 text-slate-950" />
                <span>CHAMAR NO WHATSAPP</span>
              </a>

              <a 
                href="#estimador"
                className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-200 border border-slate-700 hover:border-blue-500 py-4 px-8 rounded-2xl text-sm font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Simular Preço do Serviço</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Tiny reassurance */}
            <p className="text-xs text-slate-400 flex items-center justify-center lg:justify-start gap-1 justify-items-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              Não cobramos taxa de visita em horário comercial para serviços aprovados!
            </p>

          </div>

          {" "}
          {/* Image & Embedded Trust Badge Column */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800/80">
              <img 
                src="/src/assets/images/electrician_hero_1780013729490.png" 
                alt="Eletricista residencial trabalhando de forma profissional e protegida" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
                id="hero-img-professional"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              {/* Trust Tag over the Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl border border-slate-700/40 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 text-white p-2 rounded-xl">
                    <ShieldCheck className="w-5 h-5 fill-white text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white uppercase tracking-wider">Atendimento Seguro</div>
                    <div className="text-[11px] text-slate-300">Todos os eletricistas utilizam EPIs completos, botas isolantes e ferramentas homologadas.</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Absolute positioning of helper detail element */}
            <div className="absolute -top-4 -right-4 bg-blue-600 text-white py-2.5 px-4 rounded-2xl font-black text-xs shadow-lg flex items-center gap-1.5 uppercase tracking-wider rotate-3 hidden sm:flex">
              <Zap className="w-4 h-4 fill-white" />
              <span>Plantão Ativo!</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
