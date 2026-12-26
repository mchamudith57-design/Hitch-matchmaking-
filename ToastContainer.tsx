import { CheckCircle2, Heart, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToastContainer() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none px-4 w-full max-w-md"
    >
      {toasts.map((toast) => {
        const toneClass =
          toast.tone === 'rose'
            ? 'pill-porondam'
            : toast.tone === 'gold'
              ? 'pill-gold'
              : 'pill-sage';
        const Icon = toast.tone === 'rose' ? Heart : toast.tone === 'gold' ? Sparkles : CheckCircle2;
        return (
          <div
            key={toast.id}
            className={`${toneClass} animate-fade-up inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-lg backdrop-blur-xl`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span>{toast.text}</span>
          </div>
        );
      })}
    </div>
  );
}
