
export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Engineering' | 'Safety' | 'Flight' | 'Service';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
