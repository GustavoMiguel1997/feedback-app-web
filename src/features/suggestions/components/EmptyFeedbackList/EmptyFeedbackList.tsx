import { Button, Card, Flex, Typography } from 'antd';

import EmptyIcon from '@/assets/suggestions/illustration-empty.svg';

const { Title, Paragraph } = Typography;

interface Props {
  onAddNewFeedback: () => void;
}

export function EmptyFeedbackList({ onAddNewFeedback }: Props) {
  return (
    <Card>
      <Flex
        vertical
        align="center"
        justify="center"
        style={{ height: 600 }}
        gap={24}
      >
        <EmptyIcon />
        <Title level={2}>There is no feedback yet.</Title>
        <Flex vertical>
          <Paragraph type="secondary" style={{ margin: 0 }}>
            Got a suggestion? Found a bug that needs to be squashed?
          </Paragraph>
          <Paragraph type="secondary">
            We love hearing about new ideas to improve our app.
          </Paragraph>
        </Flex>
        <Button type="primary" onClick={onAddNewFeedback}>
          + Add Feedback
        </Button>
      </Flex>
    </Card>
  );
}
