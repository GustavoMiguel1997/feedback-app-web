import { notification } from 'antd';
import { ReactNode } from 'react';


import { NotificationContext } from '@/contexts/NotificationContext';

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider = ({
  children,
}: NotificationProviderProps) => {
  const [api, contextHolder] = notification.useNotification();

  return (
    <NotificationContext.Provider value={{ notify: api }}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  );
};
