import { GoogleOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { useNotify } from '@/contexts/NotificationContext';
import { useAuth } from '@/hooks/useAuth';
import { authSchema, AuthFormData } from '@/types/schemas';

const { Title, Text } = Typography;

export function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const notify = useNotify();
  const { login, loginWithGoogle } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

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

  const onSubmit = async (values: AuthFormData) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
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
      message.success('Login com Google realizado!');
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
            Entrar
          </Title>
          <Form
            layout="vertical"
            requiredMark={false}
            autoComplete="off"
            onFinish={() => void handleSubmit(onSubmit)()}
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Form.Item
                  label="E-mail"
                  validateStatus={errors.email ? 'error' : ''}
                  help={errors.email?.message}
                >
                  <Input
                    {...field}
                    prefix={<MailOutlined />}
                    placeholder="seuemail@exemplo.com"
                  />
                </Form.Item>
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <Form.Item
                  label="Senha"
                  validateStatus={errors.password ? 'error' : ''}
                  help={errors.password?.message}
                >
                  <Input.Password
                    {...field}
                    prefix={<LockOutlined />}
                    placeholder="Sua senha"
                  />
                </Form.Item>
              )}
            />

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
