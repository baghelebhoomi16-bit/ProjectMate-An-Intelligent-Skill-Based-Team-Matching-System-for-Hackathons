import * as React from 'react';
import { useNotificationStore } from '../../store/notificationStore.js';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export function Toaster() {
  const { notifications, removeNotification } = useNotificationStore();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none px-3 sm:px-0">
      {notifications.map((n) => {
        let Icon = Info;
        let borderClass = 'border-[#DC2626] text-[#FCA5A5]';
        if (n.type === 'success') {
          Icon = CheckCircle;
          borderClass = 'border-[#16A34A] text-[#86EFAC]';
        } else if (n.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-[#D97706] text-[#FCD34D]';
        } else if (n.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-[#EF4444] text-[#FCA5A5]';
        }

        return (
          <div
            key={n.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-lg border bg-[#1A1D1B] p-4 shadow-xl transition-all duration-300 font-body ${borderClass}`}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <p className="font-semibold text-[#F5F3EE]">{n.title}</p>
              {n.message && <p className="text-[#CCC8BE] mt-0.5">{n.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => removeNotification(n.id)}
              className="text-[#A6A298] hover:text-[#F5F3EE] border border-[#3D3F3D] hover:border-[#A6A298] p-1 rounded transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
