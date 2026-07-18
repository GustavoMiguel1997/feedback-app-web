import { Button, Result } from 'antd';
import { useNavigate } from 'react-router';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="Ops! A página que você procura não existe."
      extra={
        <Button type="primary" onClick={() => void navigate('/suggestions')}>
          Voltar para o início
        </Button>
      }
    />
  );
}
