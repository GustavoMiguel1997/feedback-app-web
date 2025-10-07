import { NotificationInstance } from 'antd/es/notification/interface';
import { createContext, useContext } from 'react';

interface NotificationContextProps {
  notify: NotificationInstance;
}

export const NotificationContext =
  createContext<NotificationContextProps | null>(null);

export const useNotify = () => {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error('useNotify must be used within NotificationProvider');
  return context.notify;
};
