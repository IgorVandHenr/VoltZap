import React, { useState, useEffect } from 'react';
import { Zap, Phone, Clock, Settings, X, ChevronDown, Check } from 'lucide-react';
import { getCommercialHoursStatus } from '../utils/timeCheck';
import { TimeCheckStatus } from '../types';

interface HeaderProps {
  whatsappNumber: string;
  setWhatsappNumber: (num: string) => void;
  electricianName: string;
  setElectricianName: (name: string) => void;
  city: string;
  setCity: (city: string) => void;
}

export default function Header({
  whatsappNumber,
  setWhatsappNumber,
  electricianName,
  setElectricianName,
  city,
  setCity
}: HeaderProps) {
  const [status, setStatus] = useState<TimeCheckStatus>(getCommercialHoursStatus());
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Buffer values for form inputs
  const [inputPhone, setInputPhone] = useState(whatsappNumber);
  const [inputName, setInputName] = useState(electricianName);
  const [inputCity, setInputCity] = useState(city);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getCommercialHoursStatus());
    }, 30000); // update every 30s
    return () => clearInterval(timer);
  }, []);

  const handleApplyConfig = (e: React.FormEvent) => {
    e.preventDefault();
    // Normalize phone number (digits only)
    const normalized = inputPhone.replace(/\D/g, '');
    if (normalized.length >= 10) {
      setWhatsappNumber(normalized);
    } else {
      setWhatsappNumber(inputPhone);
    }
    setElectricianName(inputName);
    setCity(inputCity);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setIsConfigOpen(false);
    }, 1500);
  };

  const formattedPhone = (num: string) => {
    // Basic formatting for Brazilian mobile phone numbers (5511999999999 or 11999999999)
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
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm" id="main-header">
      {/* Top Banner indicating status */}
      <div className={`py-1.5 px-4 text-xs font-medium text-center transition-colors duration-300 ${status.isOpen ? 'bg-blue-50 text-blue-900 border-b border-blue-100' : 'bg-slate-100 text-slate-700 border-b border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-2">
          <span className="flex items-center gap-1">
            <span className={`inline-block w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <strong>{status.message}</strong> | Expediente: Seg a Sex 08h-18h, Sab 08h-13h.
          </span>
          <span className="hidden sm:inline opacity-70">•</span>
          <span className="text-[11px] opacity-90">{status.secondaryMessage}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 fill-white text-white" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 tracking-tight leading-tight flex items-center gap-1.5">
              {electricianName.includes("VoltService") ? (
                <>VoltZap <span className="text-blue-600 font-extrabold">Elétrica</span></>
              ) : electricianName}
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-wider text-blue-600 font-extrabold">Parceiro VoltZap</p>
          </div>
        </a>

        {/* Regular Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#servicos" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Serviços</a>
          <a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Como Funciona</a>
          <a href="#estimador" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Calculadora de Custos</a>
          <a href="#depoimentos" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Depoimentos</a>
        </nav>

        {/* Action Button & Settings Toggle */}
        <div className="flex items-center gap-3">
          {/* Custom Config Button - great for AI Studio testers to input their real WhatsApp */}
          <button 
            onClick={() => setIsConfigOpen(!isConfigOpen)}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 py-1.5 px-3 rounded-lg border border-slate-200 transition-all font-medium"
            title="Personalizar dados do profissional"
          >
            <Settings className="w-3.5 h-3.5 animate-spin-slow text-slate-400" />
            <span className="hidden sm:inline">Ajustar WhatsApp</span>
          </button>

          <a 
            href={`https://wa.me/${whatsappNumber}?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+eletricista+profissional+em+${encodeURIComponent(city)}.`}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>FALAR NO WHATSAPP</span>
          </a>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-50"
          >
            <span className="sr-only">Abrir menu</span>
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 bg-slate-800 rounded-sm transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 bg-slate-800 rounded-sm transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 bg-slate-800 rounded-sm transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Customizer Drawer Panel */}
      {isConfigOpen && (
        <div className="bg-slate-50 border-b border-gray-200 py-4 px-4 sm:px-6 shadow-inner animate-fade-in">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Settings className="w-4 h-4 text-blue-600" />
                Painel de Personalização do Modelo (Ideal para demonstração)
              </h3>
              <button 
                onClick={() => setIsConfigOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-xs text-slate-500 mb-4">
              Use este painel para atualizar as informações exibidas na página em tempo real. Os botões de WhatsApp e o formulário direcionarão os contatos e mensagens diretamente para as credenciais inseridas aqui.
            </p>

            <form onSubmit={handleApplyConfig} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">WhatsApp de Destino</label>
                <input 
                  type="text" 
                  value={inputPhone} 
                  onChange={(e) => setInputPhone(e.target.value)}
                  placeholder="EX: 5511999999999"
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nome Fantasia / Eletricista</label>
                <input 
                  type="text" 
                  value={inputName} 
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="Ex: Silva Eletrotécnica"
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Cidade Principal</label>
                <input 
                  type="text" 
                  value={inputCity} 
                  onChange={(e) => setInputCity(e.target.value)}
                  placeholder="Ex: São Paulo"
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div className="sm:col-span-3 flex justify-end items-center gap-3 pt-1">
                {successMsg && (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 animate-pulse">
                    <Check className="w-3.5 h-3.5" /> Informações atualizadas com sucesso!
                  </span>
                )}
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-5 rounded-lg transition-colors cursor-pointer"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 py-4 px-6 space-y-3 shadow-inner">
          <a 
            href="#servicos" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            Serviços Prestados
          </a>
          <a 
            href="#como-funciona" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            Como Funciona
          </a>
          <a 
            href="#estimador" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            Simulador de Custos
          </a>
          <a 
            href="#depoimentos" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            Depoimentos
          </a>
          
          <div className="pt-2 border-t border-slate-100">
            <a 
              href={`https://wa.me/${whatsappNumber}?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+eletricista+profissional+em+${encodeURIComponent(city)}.`}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-sm font-bold tracking-wide transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>FALAR NO WHATSAPP</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
