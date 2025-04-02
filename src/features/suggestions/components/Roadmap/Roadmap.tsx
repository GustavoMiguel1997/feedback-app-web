import { Button, Card, Flex, Typography } from 'antd';

import styles from './styles.module.css';

const { Title, Text } = Typography;

export function Roadmap() {
  return (
    <Card>
      <Flex className={styles.block} align="baseline" justify="space-between">
        <Title level={3}>Roadmap</Title>
        <Button className={styles.button} type="link">
          View
        </Button>
      </Flex>

      <ul className={styles.list}>
        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">Planned</Text>
            <Text type="secondary" strong>
              2
            </Text>
          </Flex>
        </li>

        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">In-Progress</Text>
            <Text type="secondary" strong>
              2
            </Text>
          </Flex>
        </li>

        <li>
          <Flex align="baseline" justify="space-between">
            <Text type="secondary">Live</Text>
            <Text type="secondary" strong>
              2
            </Text>
          </Flex>
        </li>
      </ul>
    </Card>
  );
}
