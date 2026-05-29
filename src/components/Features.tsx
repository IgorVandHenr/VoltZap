import React from 'react';
import { Shield, Sparkles, Sliders, HardHat, Check, Heart, Trophy } from 'lucide-react';

export default function Features() {
  const guarantees = [
    {
      title: 'Adequado à Norma NBR 5410',
      description: 'Garantimos que todas as instalações, fiações e furos respeitem a regulamentação brasileira de segurança elétrica residenciais.',
      icon: <Shield className="w-6 h-6 text-emerald-500" />
    },
    {
      title: 'Ferramental Seguro 1000V',
      description: 'Trabalhamos exclusivamente com chaves VDE isoladas, multímetros e alicates calibrados para máxima segurança do seu imóvel.',
      icon: <HardHat className="w-6 h-6 text-blue-500" />
    },
    {
      title: 'Sem Surpresas no Orçamento',
      description: 'O valor combinado na simulação ou visita técnica é mantido até o final. Transparência extrema com o cliente.',
      icon: <Trophy className="w-6 h-6 text-blue-600" />
    }
  ];

  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 py-1 px-3 rounded-full">
            Diferenciais de Qualidade
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Por que Escolher Nossos Eletricistas?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Estar prevenido contra problemas na rede elétrica protege sua família e valoriza seu imóvel. Atuamos com as melhores práticas de engenharia e segurança elétrica.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guarantees.map((item, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-white transition-all space-y-5 text-left"
            >
              <div className="bg-white inline-block p-3 rounded-2xl shadow-xs border border-slate-100">
                {item.icon}
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Steps how it works flow */}
        <div className="mt-20 pt-16 border-t border-slate-100">
          <div className="text-center mb-12">
            <h3 className="text-xl font-bold text-slate-900">Passo a Passo de Atendimento</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Como cuidamos do seu problema do início ao fim</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative text-center space-y-3">
              <div className="mx-auto bg-blue-600 text-white font-black text-lg w-12 h-12 rounded-full flex items-center justify-center shadow-sm">
                1
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Monte o Orçamento</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">Selecione os defeitos ou instalações necessárias no nosso formulário interativo de custos.</p>
            </div>

            <div className="relative text-center space-y-3">
              <div className="mx-auto bg-blue-600 text-white font-black text-lg w-12 h-12 rounded-full flex items-center justify-center shadow-sm">
                2
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Fale no WhatsApp</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">Envie seus dados para nosso WhatsApp de atendimento comercial pré-configurado.</p>
            </div>

            <div className="relative text-center space-y-3">
              <div className="mx-auto bg-blue-600 text-white font-black text-lg w-12 h-12 rounded-full flex items-center justify-center shadow-sm">
                3
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Envio do Técnico</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">Em caso de emergência, enviamos o profissional em até 1 hora com EPIs e ferramental completo.</p>
            </div>

            <div className="relative text-center space-y-3">
              <div className="mx-auto bg-emerald-500 text-white font-black text-lg w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                4
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Serviço Concluído</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">Realizamos testes finais e emitimos o termo de garantia de 90 dias faturado de forma transparente.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
