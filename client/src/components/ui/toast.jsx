import * as React from 'react';
import { useNotificationStore } from '../../store/notificationStore.js';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export function Toaster() {
  const { notifications, removeNotification } = useNotificationStore();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => {
        let Icon = Info;
        let borderClass = 'border-indigo-500/40 text-indigo-300';
        if (n.type === 'success') {
          Icon = CheckCircle;
          borderClass = 'border-emerald-500/40 text-emerald-300';
        } else if (n.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-amber-500/40 text-amber-300';
        } else if (n.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-rose-500/40 text-rose-300';
        }

        return (
          <div
            key={n.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-slate-900/95 p-4 shadow-xl backdrop-blur-md transition-all duration-300 ${borderClass}`}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <p className="font-semibold text-white">{n.title}</p>
              {n.message && <p className="text-slate-300 mt-0.5">{n.message}</p>}
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
