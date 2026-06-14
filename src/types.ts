export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ValuePropItem {
  id: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface SimulatorScenario {
  id: string;
  role: 'buyer' | 'seller';
  clientName: string;
  scenarioTitle: string;
  description: string;
  initialMessage: string;
  dialogueTree: Record<string, {
    agentText: string;
    options: { text: string; nextId: string; qualifies?: boolean; timeline?: string; budget?: string; requiresBooking?: boolean }[];
    isEnd?: boolean;
    requiresBooking?: boolean;
  }>;
}

export interface DemoBookingState {
  fullName: string;
  email: string;
  companyName: string;
  phoneNumber: string;
  preferredTime: string;
}
