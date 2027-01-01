import { Check, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-[360px] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#1A1918] text-[#FAF8F5] px-4 py-3.5 shadow-xl border border-[#322F2C] flex items-start gap-3 animate-slide-up"
        >
          <span className="mt-0.5 text-[#B89D74] shrink-0">
            {toast.variant === 'info' ? (
              <Info className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Check className="w-4 h-4" strokeWidth={1.5} />
            )}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FAF8F5]">
              {toast.title}
            </p>
            {toast.description && (
              <p className="text-xs text-[#CFC4B4] mt-0.5 line-clamp-2">
                {toast.description}
              </p>
            )}
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  dismissToast(toast.id);
                }}
                className="mt-2 text-[11px] tracking-[0.12em] uppercase text-[#B89D74] hover:text-[#FAF8F5] transition-colors cursor-pointer underline underline-offset-4"
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#9A9186] hover:text-[#FAF8F5] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
}
