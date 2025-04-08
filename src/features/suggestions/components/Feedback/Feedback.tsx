import { Button, Flex, Typography, Tag, Card } from 'antd';

import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import Comment from '@/assets/shared/icon-comments.svg';

const { Title, Text } = Typography;

export function Feedback() {
  return (
    <Card>
      <Flex gap={48}>
        <Button style={{ padding: 0, height: 55, width: 45 }}>
          <Flex vertical align="center" gap={6}>
            <ArrowUp />
            <Text>112</Text>
          </Flex>
        </Button>

        <Flex vertical gap={8}>
          <Title level={3} style={{ margin: 0 }}>
            Add tags for solutions
          </Title>
          <Text type="secondary">
            Easier to search for solutions based on a specific stack.
          </Text>
          <Tag>Enhancement</Tag>
        </Flex>

        <Flex
          align="center"
          justify="center"
          gap={12}
          style={{ marginLeft: 'auto' }}
        >
          <Comment />
          <Text style={{ fontWeight: 600 }}>2</Text>
        </Flex>
      </Flex>
    </Card>
  );
}
