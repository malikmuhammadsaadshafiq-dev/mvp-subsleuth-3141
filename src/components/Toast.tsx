'use client';

import { X } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, type = "info", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: "bg-success/20 border-success",
    error: "bg-error/20 border-error",
    info: "bg-accent/20 border-accent",
  }[type];

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slideIn">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-md border ${bgColor} bg-raised shadow-lg`}>
        <span className="text-sm text-text-primary">{message}</span>
        <button
          onClick={onClose}
          className="p-1 hover:bg-hover rounded transition-colors"
        >
          <X className="w-4 h-4 text-text-secondary" />
        </button>
      </div>
    </div>
  );
}