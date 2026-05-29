import React from 'react';
import { ShieldAlert, CheckCircle, Flame, Droplets, ToggleRight, Lightbulb, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { servicesData } from '../data/services';

interface ServiceListProps {
  onSelectService: (id: string) => void;
  selectedIds: string[];
}

export default function ServiceList() {
  const emergencies = servicesData.filter(s => s.category === 'emergency');
  const residentials = servicesData.filter(s => s.category === 'residential');

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 py-1 px-3 rounded-full">
            Nossas Especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Serviços Elétricos Residenciais e Comerciais
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Profissionais certificados para resolver desde um pequeno reparo na tomada até uma reinstalação completa do quadro de energia do seu imóvel.
          </p>
        </div>

        {/* Categories Division */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Emergency column */}
          <div className="bg-rose-50/40 border border-rose-100 p-8 sm:p-10 rounded-3xl text-left space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-red-500 text-white p-3 rounded-2xl shadow-md flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-rose-950 font-sans uppercase tracking-tight">
                  1. Emergências de Plantão
                </h3>
                <p className="text-xs text-rose-800 font-medium">Resolvido de forma ágil e segura em horário comercial</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Problemas imprevistos que oferecem riscos de choques, incêndios ou perdas de aparelhos eletrodomésticos. Prioridade máxima na nossa frote no horário comercial.
            </p>

            <div className="space-y-4">
              {emergencies.map(service => (
                <div key={service.id} className="bg-white p-5 rounded-2xl border border-rose-100/60 shadow-xs flex gap-4 items-start">
                  <div className="bg-rose-50 p-2 rounded-xl text-rose-600 mt-0.5">
                    <Zap className="w-4 h-4 fill-rose-500 text-rose-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 text-sm">{service.name}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
                    <div className="flex items-center gap-3 pt-1 text-[10px] font-mono font-bold text-slate-400">
                      <span>Prazo: {service.estimatedTime}</span>
                      <span>•</span>
                      <span className="text-rose-600 font-sans font-extrabold">Emergência Prioritária</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Planned Residential column */}
          <div className="bg-blue-50/30 border border-blue-100/60 p-8 sm:p-10 rounded-3xl text-left space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-blue-600 text-white p-3 rounded-2xl shadow-md">
                <CheckCircle className="w-6 h-6 fill-white text-blue-600" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-slate-950 uppercase tracking-tight">
                  2. Instalações e Manutenções
                </h3>
                <p className="text-xs text-blue-800 font-medium">Melhorias e atualizações agendadas para casa ou apartamento</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Adequações estéticas, conforto e prevenção. Serviços realizados com agendamento flexível para não atrapalhar sua rotina residencial no dia a dia.
            </p>

            <div className="space-y-4">
              {residentials.map(service => (
                <div key={service.id} className="bg-white p-5 rounded-2xl border border-blue-100/45 shadow-xs flex gap-4 items-start">
                  <div className="bg-blue-50 p-2 rounded-xl text-blue-600 mt-0.5">
                    <Zap className="w-4 h-4 fill-blue-500 text-blue-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 text-sm">{service.name}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
                    <div className="flex items-center gap-3 pt-1 text-[10px] font-mono font-bold text-slate-400">
                      <span>Prazo: {service.estimatedTime}</span>
                      <span>•</span>
                      <span className="text-blue-600 font-sans font-extrabold">Agendamento Disponível</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Small warning disclaimer */}
        <div className="mt-12 bg-slate-50 p-5 rounded-2xl border border-slate-100 max-w-2xl mx-auto text-center">
          <p className="text-xs text-slate-500 leading-relaxed">
            💡 <strong>Atenção morador:</strong> Conforme determinação do Corpo de Bombeiros e as normas de segurança brasileiras, nunca tente fazer reparos elétricos sem disjuntor geral desligado ou sem certificação adequada. Previna riscos!
          </p>
        </div>

      </div>
    </section>
  );
}
