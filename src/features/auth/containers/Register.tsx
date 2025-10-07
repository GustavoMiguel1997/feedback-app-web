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
import { useState } from 'react';

import { registerWithEmail, loginWithGoogle } from '../services/firebaseAuth';

const { Title, Text } = Typography;

export function Register() {
  const [loading, setLoading] = useState(false);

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
      await registerWithEmail(values.email, values.password);
      message.success('Cadastro realizado com sucesso!');
    } catch (error: any) {
      console.error(error);
      message.error('Erro ao cadastrar. Verifique os dados e tente novamente.');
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
            Cadastro
          </Title>

          <Form
            layout="vertical"
            onFinish={onFinish}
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
            onClick={handleGoogleLogin}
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
