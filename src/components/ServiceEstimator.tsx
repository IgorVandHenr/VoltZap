import React, { useState } from 'react';
import { 
  Zap, 
  Flame, 
  Droplets, 
  ToggleRight, 
  Lightbulb, 
  Wind, 
  Cpu, 
  ShieldAlert, 
  Check, 
  Trash2, 
  Sparkles, 
  FileText, 
  MapPin, 
  User, 
  Phone, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { servicesData } from '../data/services';
import { ServiceItem, BudgetRequest } from '../types';

interface ServiceEstimatorProps {
  whatsappNumber: string;
  city: string;
}

export default function ServiceEstimator({ whatsappNumber, city }: ServiceEstimatorProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'emergency' | 'residential'>('all');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    neighborhood: '',
    urgency: 'immediate' as 'immediate' | 'scheduled',
    description: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const filteredServices = servicesData.filter(service => {
    if (activeCategory === 'all') return true;
    return service.category === activeCategory;
  });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return <Zap className="w-5 h-5 text-blue-500 fill-blue-500/20" />;
      case 'FlameKindling': return <Flame className="w-5 h-5 text-red-500 fill-red-500/20" />;
      case 'Droplets': return <Droplets className="w-5 h-5 text-blue-500 fill-blue-500/20" />;
      case 'ToggleRight': return <ToggleRight className="w-5 h-5 text-emerald-500" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-blue-500 fill-blue-500/10" />;
      case 'Wind': return <Wind className="w-5 h-5 text-cyan-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-indigo-500" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-rose-500 fill-rose-500/15" />;
      default: return <Zap className="w-5 h-5 text-blue-500" />;
    }
  };

  const toggleService = (id: string) => {
    if (selectedServiceIds.includes(id)) {
      setSelectedServiceIds(selectedServiceIds.filter(item => item !== id));
    } else {
      setSelectedServiceIds([...selectedServiceIds, id]);
    }
  };

  const removeService = (id: string) => {
    setSelectedServiceIds(selectedServiceIds.filter(item => item !== id));
  };

  const clearSelection = () => {
    setSelectedServiceIds([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Calculations
  const selectedServicesObjects = servicesData.filter(s => selectedServiceIds.includes(s.id));
  
  const totalMin = selectedServicesObjects.reduce((acc, curr) => acc + curr.estimatedPriceMin, 0);
  const totalMax = selectedServicesObjects.reduce((acc, curr) => acc + curr.estimatedPriceMax, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServiceIds.length === 0) {
      alert('Por favor, selecione pelo menos 1 serviço antes de enviar!');
      return;
    }
    if (!formData.name || !formData.phone) {
      alert('Por favor, preencha seu nome e telefone.');
      return;
    }

    setFormStatus('success');

    // Generate custom pre-filled message for WhatsApp
    let servicesListText = selectedServicesObjects.map(s => ` - ${s.name} (R$ ${s.estimatedPriceMin} - ${s.estimatedPriceMax})`).join('\n');
    let msgType = formData.urgency === 'immediate' ? '🚨 SOLICITAÇÃO DE EMERGÊNCIA' : '📆 AGENDAMENTO RESIDENCIAL';
    
    let messageBody = `${msgType}
Olá! Gostaria de um eletricista profissional em ${city}.

*Cliente:* ${formData.name}
*Telefone:* ${formData.phone}
*Local:* ${formData.address}${formData.neighborhood ? ', Bairro: ' + formData.neighborhood : ''}

*Serviços Selecionados:*
${servicesListText}

*Estimativa Total:* R$ ${totalMin} a R$ ${totalMax}

${formData.description ? '*Observações:* ' + formData.description + '\n' : ''}*Gostaria de confirmar minha solicitação e verificar o tempo de chegada.*`;

    // Wait a brief second to let user see transition, then open WhatsApp in a new tab
    setTimeout(() => {
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageBody)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 1200);
  };

  return (
    <section id="estimador" className="py-20 bg-slate-50 border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-100 py-1 px-3 rounded-full">
            Simulador de Custos Grátis
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Monte Seu Orçamento Imediato
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Selecione uma ou mais opções abaixo para calcular uma estimativa de preço média de mercado. Sem surpresas ou taxas surpresas, com total transparência de valores!
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: Service Selector */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/60 rounded-xl max-w-lg">
              <button
                onClick={() => setActiveCategory('all')}
                className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${activeCategory === 'all' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Todos ({servicesData.length})
              </button>
              <button
                onClick={() => setActiveCategory('emergency')}
                className={`py-2 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeCategory === 'emergency' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Emergências
              </button>
              <button
                onClick={() => setActiveCategory('residential')}
                className={`py-2 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeCategory === 'residential' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Residenciais
              </button>
            </div>

            {/* List Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredServices.map(service => {
                const isSelected = selectedServiceIds.includes(service.id);
                return (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className={`cursor-pointer group flex flex-col justify-between p-5 rounded-2xl border text-left transition-all ${
                      isSelected 
                        ? 'bg-blue-500/5 border-blue-500 ring-2 ring-blue-500/20' 
                        : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Top Header Card */}
                      <div className="flex items-center justify-between">
                        <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-blue-100 text-blue-900' : 'bg-slate-100/80 text-slate-600 group-hover:bg-slate-100'}`}>
                          {getIcon(service.iconName)}
                        </div>
                        {isSelected ? (
                          <span className="bg-blue-600 text-white p-1 rounded-full"><Check className="w-3 h-3 stroke-[3]" /></span>
                        ) : (
                          <span className="w-5 h-5 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-blue-500 group-hover:border-blue-400 text-[10px] font-black">+</span>
                        )}
                      </div>

                      {/* Info text */}
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                          {service.name}
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-3">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Cost Estimates bar */}
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-400 font-mono text-[10px]">Méd. {service.estimatedTime}</span>
                      <span className="text-slate-800 font-bold">R$ {service.estimatedPriceMin} - {service.estimatedPriceMax}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* RIGHT SIDE: Interactive Order and Customer Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden sticky top-22">
              
              {/* Header Box */}
              <div className="bg-slate-950 p-6 text-white relative">
                <div className="absolute top-4 right-4 bg-blue-600 text-white p-1.5 rounded-md text-[10px] font-black tracking-wider uppercase">
                  Estimador
                </div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  Instrução de Serviço
                </h3>
                <p className="text-xs text-slate-400 mt-1">Estimativa de custos baseada em tabela comercial.</p>
              </div>

              {/* Selected List */}
              <div className="p-6 space-y-4">
                {selectedServicesObjects.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="inline-block bg-orange-50 text-orange-600 p-3 rounded-full">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-700">Nenhum Serviço Selecionado</div>
                      <div className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Selecione os reparos desejados no painel ao lado para simular o orçamento imediato.</div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3 uppercase tracking-wider font-bold">
                      <span>Serviços Planejados ({selectedServicesObjects.length})</span>
                      <button onClick={clearSelection} className="text-red-500 hover:text-red-600 flex items-center gap-1 normal-case font-semibold cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" /> Limpar
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto pr-1">
                      {selectedServicesObjects.map(service => (
                        <div key={service.id} className="py-2.5 flex items-center justify-between text-xs gap-4">
                          <span className="text-slate-800 font-bold leading-snug truncate">{service.name}</span>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-slate-600 font-bold whitespace-nowrap">R$ {service.estimatedPriceMin}-{service.estimatedPriceMax}</span>
                            <button onClick={() => removeService(service.id)} className="text-slate-300 hover:text-red-500 cursor-pointer">✕</button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Estimations pricing box */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between mt-5">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Total Calculado</span>
                        <span className="text-[11px] text-slate-500">Mão de obra média</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-slate-900 block font-mono">
                          R$ {totalMin} ~ {totalMax}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 justify-end">
                          <Check className="w-3 h-3 stroke-[3]" /> Sem taxa de visita
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Consumer Details Form */}
                <form onSubmit={handleSubmit} className="pt-4 border-t border-slate-100 space-y-3.5 text-left">
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                    Preencher Dados para Envio do Técnico
                  </div>

                  <div>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                        <User className="w-4 h-4" />
                      </span>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Nome Completo" 
                        className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="Celular (com WhatsApp)" 
                          className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      >
                        <option value="immediate">🚨 Emergência (Imediato)</option>
                        <option value="scheduled">📅 Agendar Reparo Comercial</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <MapPin className="w-4 h-4" />
                        </span>
                        <input 
                          type="text" 
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          placeholder="Endereço / Nº" 
                          className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <input 
                        type="text" 
                        name="neighborhood"
                        value={formData.neighborhood}
                        onChange={handleInputChange}
                        placeholder="Bairro" 
                        className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <textarea 
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Descreva o problema em poucas palavras (Ex: disjuntor cheirando queimado, tomada da cozinha sem energia...)" 
                      rows={2}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none"
                    ></textarea>
                  </div>

                  {formStatus === 'success' ? (
                    <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 text-center space-y-2 animate-fade-in">
                      <div className="font-bold flex items-center justify-center gap-1 text-sm">
                        <Check className="w-4 h-4 stroke-[3]" /> Redirecionando para WhatsApp...
                      </div>
                      <p className="text-[11px] text-emerald-600">Se o WhatsApp não abrir automaticamente, você enviou a solicitação com sucesso para as credenciais salvas no topo.</p>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={selectedServiceIds.length === 0}
                      className={`w-full py-4.5 px-6 rounded-2xl flex items-center justify-center gap-2 font-bold font-sans text-sm tracking-wide transition-all ${
                        selectedServiceIds.length > 0 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer active:scale-99' 
                          : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                      }`}
                    >
                      <span>SOLICITAR ORÇAMENTO NO WHATSAPP</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 font-mono">
                      *Impostos municipais e materiais elétricos não inclusos na média estimada.
                    </span>
                  </div>

                </form>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
