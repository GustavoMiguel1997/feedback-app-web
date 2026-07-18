
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Dropdown, Flex, Form, FormInstance } from 'antd';
import type { MenuProps } from 'antd';
import { useImperativeHandle } from 'react';
import { useNavigate } from 'react-router';

import ArrowIcon from '@/assets/shared/icon-arrow-left.svg';
import { Centralize, Icon } from '@/components';
import { useUser } from '@/contexts/UserContext';
import { useAuth } from '@/hooks/useAuth';

import styles from './styles.module.css';

interface Props {
  submitLabel: string;
  icon?: React.ReactNode;
  ref?: React.RefObject<FormInstance | null>;
  cancelLabel?: string;
  deleteLabel?: string;
  isLoading?: boolean;
  children: React.ReactNode;
  onFinish: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

export function FormWrapper(props: Props) {
  const navigate = useNavigate();
  const user = useUser();
  const { logout } = useAuth();
  const [form] = Form.useForm();

  useImperativeHandle(props.ref, () => form);

  function handleGoBack() {
    if (props.onCancel) props.onCancel();
    void navigate(-1);
  }

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/login';
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div>
          <div style={{ fontWeight: 'bold' }}>
            {user?.displayName ?? 'Usuário'}
          </div>
          <div style={{ fontSize: '12px', color: '#647196' }}>
            {user?.email}
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Sair',
      icon: <LogoutOutlined />,
      onClick: () => void handleLogout(),
      danger: true,
    },
  ];

  return (
    <Centralize>
      <Flex vertical>
        <Flex justify="space-between" align="center" style={{ width: '100%' }}>
          <Button type="link" icon={<ArrowIcon />} onClick={handleGoBack}>
            Go back
          </Button>

          {user && (
            <Dropdown menu={{ items: menuItems }} trigger={['click']}>
              <Button icon={<UserOutlined />} size="small">
                {user.displayName ?? user.email?.split('@')[0]}
              </Button>
            </Dropdown>
          )}
        </Flex>

        <Form
          form={form}
          layout="vertical"
          className={styles.form}
          onFinish={props.onFinish}
        >
          {props.icon ?? <Icon name="new" />}
          {props.children}

          <Form.Item label={null}>
            <Flex gap={12} justify="end">
              {props.onDelete && (
                <Button
                  color="danger"
                  variant="solid"
                  onClick={props.onDelete}
                  style={{ marginRight: 'auto' }}
                >
                  {props.deleteLabel ?? 'Delete'}
                </Button>
              )}

              <Button
                color="blue"
                variant="solid"
                onClick={handleGoBack}
                loading={props.isLoading}
              >
                {props.cancelLabel ?? 'Cancel'}
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={props.isLoading}
              >
                {props.submitLabel}
              </Button>
            </Flex>
          </Form.Item>
        </Form>
      </Flex>
    </Centralize>
  );
}
