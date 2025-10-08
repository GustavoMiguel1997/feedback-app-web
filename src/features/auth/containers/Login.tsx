import { GoogleOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Space,
  Divider,
} from 'antd';
import type { AuthError } from 'firebase/auth';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { useNotify } from '@/contexts/NotificationContext';

import {
  firebaseErrorMessages,
  loginWithEmail,
  loginWithGoogle,
} from '../services/firebaseAuth';

const { Title, Text } = Typography;

export function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const notify = useNotify();

  const showErrorNotification = (error: AuthError) => {
    const code = error.code;
    const description =
      firebaseErrorMessages[code] || 'Ocorreu um erro. Tente novamente.';

    notify.error({
      message: 'Erro ao fazer login',
      description,
      placement: 'topRight',
    });
  };

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      await loginWithEmail(values.email, values.password);
      await navigate('/suggestions');
    } catch (error) {
      showErrorNotification(error as AuthError);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      message.success('Login com Google realizado!');
    } catch (error: any) {
      console.error(error);
      message.error('Erro ao fazer login com Google.');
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
            Entrar
          </Title>
          <Form
            layout="vertical"
            requiredMark={false}
            autoComplete="off"
            onFinish={(values: { email: string; password: string }) =>
              void onFinish(values)
            }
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

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Entrar
            </Button>
          </Form>

          <Divider>ou</Divider>

          <Button
            block
            icon={<GoogleOutlined />}
            size="large"
            onClick={() => void handleGoogleLogin()}
          >
            Entrar com Google
          </Button>

          <Text
            type="secondary"
            style={{ textAlign: 'center', display: 'block' }}
          >
            Não tem uma conta? <a href="/register">Cadastre-se</a>
          </Text>
        </Space>
      </Card>
    </div>
  );
}
