export interface Template {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  images: string[];
  demoUrl: string;
  category?: string;
}

export type ModalState = 'detail' | 'checkout' | 'payment' | null;

export interface AppState {
  modalState: ModalState;
  selectedTemplate: Template | null;
}
