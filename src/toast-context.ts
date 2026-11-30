import { createContext, useContext } from 'react';

export type ToastKind = 'success' | 'error' | 'info';
export interface ToastApi {
  notify: (message: string, kind?: ToastKind) => void;
}

export const ToastContext = createContext<ToastApi>({ notify: () => undefined });
export const useToast = (): ToastApi => useContext(ToastContext);
