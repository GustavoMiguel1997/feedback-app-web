
import { GoogleOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Divider,
  Form,
  Input,
  message,
  Space,
  Typography,
} from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { useNotify } from '@/contexts/NotificationContext';
import { useAuth } from '@/hooks/useAuth';

const { Title, Text } = Typography;

export function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const notify = useNotify();
  const { register, loginWithGoogle } = useAuth();

  const showErrorNotification = (error: unknown) => {
    const description =
      error instanceof Error
        ? error.message
        : 'Ocorreu um erro. Tente novamente.';

    notify.error({
      message: 'Erro ao fazer login',
      description,
      placement: 'topRight',
    });
  };

  const onFinish = async (values: {
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    if (values.password !== values.confirmPassword) {
      message.error('As senhas não coincidem!');
      return;
    }

    setLoading(true);
    try {
      await register(values.email, values.password);
      await navigate('/suggestions');
    } catch (error) {
      showErrorNotification(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      await navigate('/suggestions');
    } catch (error) {
      showErrorNotification(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f5f5f5',
        padding: '16px',
      }}
    >
      <Card
        style={{
          maxWidth: 400,
          width: '100%',
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <Title level={3} style={{ textAlign: 'center' }}>
            Cadastro
          </Title>

          <Form
            layout="vertical"
            onFinish={(values) =>
              void onFinish(
                values as {
                  email: string;
                  password: string;
                  confirmPassword: string;
                },
              )
            }
            requiredMark={false}
            autoComplete="off"
          >
            <Form.Item
              name="email"
              label="E-mail"
              rules={[
                { required: true, message: 'Por favor insira seu e-mail!' },
                { type: 'email', message: 'Digite um e-mail válido!' },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="seuemail@exemplo.com"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Senha"
              rules={[
                { required: true, message: 'Por favor insira sua senha!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Sua senha"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Confirme a senha"
              rules={[
                { required: true, message: 'Por favor confirme sua senha!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Confirme sua senha"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Cadastrar
            </Button>
          </Form>

          <Divider>ou</Divider>

          <Button
            icon={<GoogleOutlined />}
            onClick={() => void handleGoogleLogin()}
            block
            size="large"
          >
            Cadastrar-se com Google
          </Button>

          <Text
            type="secondary"
            style={{ textAlign: 'center', display: 'block' }}
          >
            Já tem uma conta? <a href="/login">Faça login</a>
          </Text>
        </Space>
      </Card>
    </div>
  );
}
