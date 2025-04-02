import { Card, Typography } from 'antd';

import styles from './styles.module.css';

const { Title } = Typography;

export function Header() {
  return (
    <Card className={styles.card}>
      <Title level={3}>6 Suggestions</Title>
    </Card>
  );
}
