export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  customerName: string;
  message: string;
  isAdmin: boolean;
  timestamp: number;
}

export interface ChatSession {
  customerName: string;
  messages: ChatMessage[];
  lastActive: number;
}

export interface AdminState {
  isLoggedIn: boolean;
  email: string;
}
