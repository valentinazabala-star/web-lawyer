export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}
