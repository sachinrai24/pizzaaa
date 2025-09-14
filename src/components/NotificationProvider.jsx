"use client";
import { createContext, useContext, useState, useCallback } from "react";
import Notification from "./Toast";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  // Show new notification
  const showNotification = useCallback((options) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, ...options }]);

    // Auto remove after duration if provided
    if (options.duration) {
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, options.duration);
    }
  }, []);

  // Remove manually
  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      {/* Notification container (top-center like toast) */}
      <div className="fixed top-6 inset-x-0 flex flex-col items-center space-y-3 z-50">
        {notifications.map((n) => (
          <Notification
            key={n.id}
            {...n}
            onClose={() => removeNotification(n.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

// Custom hook
export const useNotification = () => useContext(NotificationContext);