import { Button, Flex, Typography, Tag, Card } from 'antd';

import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import Comment from '@/assets/shared/icon-comments.svg';

import './styles.module.css';

const { Title, Text } = Typography;

interface Props {
  title: string;
  detail: string;
  category: string;
  upvotes: number;
  comments: number;
  hasUserUpvoted?: boolean;
  onUpvote: () => void;
  onOpen?: () => void;
}

export function Feedback({
  title,
  detail,
  category,
  upvotes,
  comments,
  hasUserUpvoted,
  onUpvote,
  onOpen,
}: Props) {
  return (
    <Card
      hoverable={!!onOpen}
      onClick={onOpen}
      style={onOpen ? { cursor: 'pointer' } : undefined}
    >
      <Flex gap={48}>
        <Button
          aria-label={hasUserUpvoted ? 'Remove upvote' : 'Upvote'}
          aria-pressed={hasUserUpvoted}
          className={hasUserUpvoted ? 'upvoteButtonActive' : ''}
          style={{
            padding: 0,
            height: 55,
            width: 45,
            background: hasUserUpvoted ? '#4661e6' : '',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onUpvote();
          }}
        >
          <Flex vertical align="center" gap={6}>
            <ArrowUp />
            <Text style={{ color: hasUserUpvoted ? '#fff' : 'var(--accent)' }}>
              {upvotes}
            </Text>
          </Flex>
        </Button>

        <Flex vertical gap={8}>
          <Title
            level={3}
            style={{
              margin: 0,
            }}
          >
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
