import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'em-short-circuit',
    name: 'Diagnóstico de Curto-Circuito',
    description: 'Localização de falhas de isolamento, queda de energia parcial, ou fios aquecidos que desarmam o disjuntor.',
    category: 'emergency',
    estimatedPriceMin: 180,
    estimatedPriceMax: 320,
    estimatedTime: '1 a 2 horas',
    iconName: 'Zap'
  },
  {
    id: 'em-breaker',
    name: 'Troca de Disjuntor / Barramento',
    description: 'Substituição emergencial de disjuntores desgastados que desarmam sem motivo ou apresentam barulho/cheiro de queimado.',
    category: 'emergency',
    estimatedPriceMin: 120,
    estimatedPriceMax: 190,
    estimatedTime: '30 a 60 min',
    iconName: 'FlameKindling'
  },
  {
    id: 'em-shower',
    name: 'Instalação / Conserto de Chuveiro',
    description: 'Instalação de novo chuveiro elétrico de qualquer marca ou substituição de resistência queimada de forma segura.',
    category: 'emergency',
    estimatedPriceMin: 110,
    estimatedPriceMax: 170,
    estimatedTime: '30 a 50 min',
    iconName: 'Droplets'
  },
  {
    id: 'res-outlets',
    name: 'Novas Tomadas e Interruptores',
    description: 'Instalação de novas tomadas simples ou interruptores paralelos (Three-Way) para maior comodidade em cabeceiras e corredores.',
    category: 'residential',
    estimatedPriceMin: 45,
    estimatedPriceMax: 90,
    estimatedTime: '30 a 60 min por ponto',
    iconName: 'ToggleRight'
  },
  {
    id: 'res-lighting',
    name: 'Instalação de Luminárias / Spots / Pendentes',
    description: 'Projetos de iluminação, instalação de plafons LED, trilhos eletrificados, pendentes de design e fitas LED dimerizáveis.',
    category: 'residential',
    estimatedPriceMin: 60,
    estimatedPriceMax: 130,
    estimatedTime: '40 a 90 min por ponto',
    iconName: 'Lightbulb'
  },
  {
    id: 'res-fan',
    name: 'Instalação de Ventilador de Teto',
    description: 'Montagem completa e fixação segura no teto com passagem da fiação de controle e balanceamento das pás.',
    category: 'residential',
    estimatedPriceMin: 150,
    estimatedPriceMax: 240,
    estimatedTime: '1 a 2 horas',
    iconName: 'Wind'
  },
  {
    id: 'res-power-panel',
    name: 'Reforma do Quadro de Distribuição (QDC)',
    description: 'Organização de cabos, inclusão de DPS (Dispositivo de Proteção contra surtos) e DR (Proteção contra choques), atendendo à norma NBR 5410.',
    category: 'residential',
    estimatedPriceMin: 350,
    estimatedPriceMax: 780,
    estimatedTime: '3 a 6 horas',
    iconName: 'Cpu'
  },
  {
    id: 'res-grounding',
    name: 'Aterramento Elétrico e Proteção',
    description: 'Hastes de aterramento para proteger equipamentos eletrônicos sensíveis, lavadoras e eletrodomésticos de queimas.',
    category: 'residential',
    estimatedPriceMin: 200,
    estimatedPriceMax: 450,
    estimatedTime: '2 a 4 horas',
    iconName: 'ShieldAlert'
  }
];

export const defaultWhatsappNumber = '5511999999999'; // Can be customized by the user in the UI!
