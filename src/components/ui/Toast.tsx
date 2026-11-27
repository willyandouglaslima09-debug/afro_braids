'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
  open: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onClose: () => void;
}

export function Toast({
  open,
  message,
  type = 'success',
  duration = 3500,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const styleMap: Record<ToastType, string> = {
    success: 'bg-liberdade text-white border-liberdade',
    error: 'bg-raiz text-areia-claro border-fogo',
    info: 'bg-terra text-areia-claro border-terra',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 transition-all"
    >
      <div
        className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 shadow-lg ${styleMap[type]}`}
      >
        <div className="flex items-center gap-2.5 text-sm font-medium">
          {type === 'error' ? (
            <AlertCircle className="h-5 w-5 shrink-0 text-fogo" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <span>{message}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar notificação"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}