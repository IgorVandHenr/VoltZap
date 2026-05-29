export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  category: 'emergency' | 'residential';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  estimatedTime: string;
  iconName: string; // Used to map to Lucide icons
}

export interface BudgetRequest {
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  clientNeighborhood: string;
  selectedServices: string[];
  urgency: 'immediate' | 'scheduled';
  description: string;
  status: 'idle' | 'submitting' | 'success' | 'error';
}

export interface TimeCheckStatus {
  isOpen: boolean;
  currentDay: string;
  currentTime: string;
  message: string;
  secondaryMessage: string;
}
