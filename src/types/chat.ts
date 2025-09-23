export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  model?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  model: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description?: string;
  maxTokens: number;
  supportsStreaming: boolean;
  pricing?: {
    prompt: number;
    completion: number;
  };
}

export interface PromptTemplate {
  id: string;
  name: string;
  content: string;
  category: string;
  variables?: string[];
  isUserDefined: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PageType = 'notes' | 'todos' | 'chat' | 'pomodoro' | 'projects';