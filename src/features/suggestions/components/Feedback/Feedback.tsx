import { Button, Flex, Typography, Tag, Card } from 'antd';

import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import Comment from '@/assets/shared/icon-comments.svg';

const { Title, Text } = Typography;

interface Props {
  title: string;
  detail: string;
  category: string;
  upvotes: number;
  comments: number;
  hasUserUpvoted?: boolean;
  onUpvote: () => void;
}

export function Feedback({
  title,
  detail,
  category,
  upvotes,
  comments,
  hasUserUpvoted,
  onUpvote,
}: Props) {
  return (
    <Card>
      <Flex gap={48}>
        <Button
          type={hasUserUpvoted ? 'primary' : 'default'}
          style={{ padding: 0, height: 55, width: 45 }}
          onClick={onUpvote}
        >
          <Flex vertical align="center" gap={6}>
            <ArrowUp />
            <Text>{upvotes}</Text>
          </Flex>
        </Button>

        <Flex vertical gap={8}>
          <Title level={3} style={{ margin: 0 }}>
            {title}
          </Title>
          <Text type="secondary">{detail}</Text>
          <Tag>{category}</Tag>
        </Flex>

        <Flex
          align="center"
          justify="center"
          gap={12}
          style={{ marginLeft: 'auto' }}
        >
          <Comment />
          <Text style={{ fontWeight: 600 }}>{comments}</Text>
        </Flex>
      </Flex>
    </Card>
  );
}
