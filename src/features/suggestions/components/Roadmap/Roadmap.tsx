import { Button, Card, Flex, Typography } from 'antd';

import styles from './styles.module.css';

const { Title, Text } = Typography;

interface Props {
  planned?: number;
  inProgress?: number;
  live?: number;
  onView?: () => void;
}

export function Roadmap({
  planned = 0,
  inProgress = 0,
  live = 0,
  onView,
}: Props) {
  return (
    <Card>
      <Flex className={styles.block} align="baseline" justify="space-between">
        <Title level={3}>Roadmap</Title>
        <Button className={styles.button} type="link" onClick={onView}>
          View
        </Button>
      </Flex>

      <ul className={styles.list}>
        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">Planned</Text>
            <Text type="secondary" strong>
              {planned}
            </Text>
          </Flex>
        </li>

        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">In-Progress</Text>
            <Text type="secondary" strong>
              {inProgress}
            </Text>
          </Flex>
        </li>

        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">Live</Text>
            <Text type="secondary" strong>
              {live}
            </Text>
          </Flex>
        </li>
      </ul>
    </Card>
  );
}
