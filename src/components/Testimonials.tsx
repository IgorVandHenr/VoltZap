import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Mariana Vasconcellos',
      role: 'Arquiteta e Cliente Residencial',
      text: 'Contratei para instalar um projeto luminotécnico complexo com mais de 30 spots e perfis de LED na minha sala. O serviço foi extremamente limpo, com medição perfeita a laser e fiação embutida impecável. Recomendo de olhos fechados!',
      stars: 5,
      scenario: 'Instalação de Iluminação LED'
    },
    {
      name: 'Carlos Alberto Mendes',
      role: 'Síndico / Morador',
      text: 'O disjuntor geral do meu apartamento começou a desarmar repentinamente sempre que ligava o forno e o chuveiro juntos. Chamei o atendimento de emergência em horário comercial e o técnico chegou em 40 minutos. Identificou o desgaste no borne e fez a substituição rápida.',
      stars: 5,
      scenario: 'Disjuntor Geral Desarmando'
    },
    {
      name: 'Beatriz Santos Pinheiro',
      role: 'Dona de Casa',
      text: 'Precisava instalar um chuveiro elétrico potente de 7800W e tinha medo da fiação antiga derreter. O eletricista verificou toda a fiação e o disjuntor, passou fios mais grossos de 6mm e instalou o conector cerâmico ideal. Nota 10 em segurança!',
      stars: 5,
      scenario: 'Instalação de Chuveiro Potente'
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black text-blue-400 bg-blue-400/10 border border-blue-400/20 py-1.5 px-4 rounded-full uppercase tracking-wider">
            Opinião de Quem Já Contratou
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Mais de <span className="text-blue-400">1.200 Residências Atendidas</span> com Sucesso
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            A satisfação dos nossos clientes é nossa maior prioridade. Veja as experiências de moradores que tiveram seus problemas resolvidos rapidamente e com garantia.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx} 
              className="bg-slate-800/60 backdrop-blur-xs border border-slate-700/50 p-8 rounded-3xl flex flex-col justify-between text-left space-y-6"
            >
              <div className="space-y-4">
                
                {/* Score Stars and Quote */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(rev.stars)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-600" />
                </div>

                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author & context */}
              <div className="pt-6 border-t border-slate-700/50 flex flex-col gap-2">
                <div>
                  <h4 className="font-bold text-sm text-white">{rev.name}</h4>
                  <p className="text-slate-400 text-xs">{rev.role}</p>
                </div>
                {/* Case studied badge */}
                <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 py-1 px-2.5 rounded-lg border border-blue-500/20 w-fit">
                  Serviço: {rev.scenario}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Badging assurance summary under testimonials */}
        <div className="mt-16 bg-slate-800/40 p-6 rounded-3xl border border-slate-700/40 max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <span className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl"><ShieldCheck className="w-8 h-8" /></span>
            <div>
              <h4 className="font-bold text-white text-base">Eletricista de Seguro e Credenciado</h4>
              <p className="text-slate-400 text-xs">Todos os profissionais passam por testes de capacitação técnica regulares antes de entrar na sua casa.</p>
            </div>
          </div>
          <a
            href="#estimador"
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3 px-6 rounded-xl transition-colors cursor-pointer w-full sm:w-auto"
          >
            FAZER ORÇAMENTO AGORA
          </a>
        </div>

      </div>
    </section>
  );
}
