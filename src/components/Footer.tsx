import React from 'react';
import { Zap, Heart, ShieldAlert, PhoneCall } from 'lucide-react';

interface FooterProps {
  whatsappNumber: string;
  electricianName: string;
  city: string;
}

export default function Footer({ whatsappNumber, electricianName, city }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const formattedPhone = (num: string) => {
    let cleaned = num.replace(/\D/g, '');
    if (cleaned.startsWith('55') && cleaned.length >= 12) {
      cleaned = cleaned.substring(2);
    }
    if (cleaned.length === 11) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 7)}-${cleaned.substring(7)}`;
    }
    if (cleaned.length === 10) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 6)}-${cleaned.substring(6)}`;
    }
    return num;
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 border-t border-slate-900" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left items-start">
          
          {/* Logo and details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white p-2 rounded-lg">
                <Zap className="w-5 h-5 fill-white" />
              </span>
              <span className="text-white font-black text-lg tracking-tight">
                {electricianName.includes("VoltService") ? (
                  <>VoltZap <span className="text-blue-500 font-black">Elétrica</span></>
                ) : electricianName}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Eletricistas qualificados e experientes focados no atendimento de urgências residenciais e manutenções agendadas de forma limpa, segura e transparente em {city}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider font-mono">Links Úteis</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-blue-400 transition-colors">Voltar ao Topo</a></li>
              <li><a href="#servicos" className="hover:text-blue-400 transition-colors">Serviços Disponíveis</a></li>
              <li><a href="#como-funciona" className="hover:text-blue-400 transition-colors">Como Funciona</a></li>
              <li><a href="#estimador" className="hover:text-blue-400 transition-colors">Orçamento Imediato</a></li>
            </ul>
          </div>

          {/* Legal / safety rules */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider font-mono">Regras de Atendimento</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5">
                <span className="block w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                <span>Atendimento prioritário em {city} e região metropolitana.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="block w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                <span>Mão de obra assegurada pela norma brasileira NBR 5410 da ABNT.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="pt-8 border-t border-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left text-xs">
          <div>
            <p>© {currentYear} {electricianName}. Todos os direitos reservados.</p>
            <p className="text-[10px] text-slate-600 mt-1">
              As estimativas mostradas no site são referenciais. Preços válidos mediante confirmação do profissional em chat.
            </p>
          </div>
          <div className="sm:text-right text-[10px] text-slate-500 self-center flex items-center justify-center sm:justify-end gap-1">
            <span>Desenvolvido com padrão de excelência elétrica residencial</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
