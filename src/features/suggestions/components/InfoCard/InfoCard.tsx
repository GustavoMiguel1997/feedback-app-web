import { Card, Typography } from 'antd';

import styles from './styles.module.css';

const { Title, Paragraph } = Typography;

export function InfoCard() {
  return (
    <Card className={styles.card}>
      <Title level={2}>Frontend Mentor</Title>
      <Paragraph className={styles.customTypography}>Feedback Board</Paragraph>
    </Card>
  );
}
