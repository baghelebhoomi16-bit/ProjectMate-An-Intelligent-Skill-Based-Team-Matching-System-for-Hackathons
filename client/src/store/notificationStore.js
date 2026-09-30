import { create } from 'zustand';

export const useNotificationStore = create((set) => ({
  notifications: [],

  addNotification: (notif) =>
    set((state) => ({
      notifications: [
        {
          id: notif.id || crypto.randomUUID(),
          title: notif.title || 'Notification',
          message: notif.message,
          type: notif.type || 'info', // 'info' | 'success' | 'warning' | 'error'
          createdAt: Date.now(),
        },
        ...state.notifications.slice(0, 19),
      ],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearAll: () => set({ notifications: [] }),
}));
