import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Flex, Spin, Tag, Typography } from 'antd';
import { useNavigate } from 'react-router';

import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import CommentsIcon from '@/assets/shared/icon-comments.svg';
import { useNotify } from '@/contexts/NotificationContext';
import type { FeedbackWithMeta } from '@/domain/models/Feedback';
import { FeedbackStatus } from '@/domain/models/Feedback';
import { useFeedbacks, useToggleUpvote } from '@/hooks/useFeedbacks';

import styles from './styles.module.css';

const { Title, Text } = Typography;

interface ColumnConfig {
  status: FeedbackStatus;
  label: string;
  subtitle: string;
  color: string;
}

const COLUMNS: ColumnConfig[] = [
  {
    status: FeedbackStatus.PLANNED,
    label: 'Planned',
    subtitle: 'Ideas prioritized for research',
    color: '#F49F85',
  },
  {
    status: FeedbackStatus.IN_PROGRESS,
    label: 'In-Progress',
    subtitle: 'Currently being developed',
    color: '#AD1FEA',
  },
  {
    status: FeedbackStatus.LIVE,
    label: 'Live',
    subtitle: 'Released features',
    color: '#62BCFA',
  },
];

interface RoadmapCardProps {
  feedback: FeedbackWithMeta;
  color: string;
  label: string;
  onOpen: () => void;
  onUpvote: () => void;
  isUpvoting: boolean;
}

function RoadmapCard({
  feedback,
  color,
  label,
  onOpen,
  onUpvote,
  isUpvoting,
}: RoadmapCardProps) {
  return (
    <Card className={styles.card} style={{ borderTopColor: color }}>
      <div className={styles.statusRow}>
        <span className={styles.statusDot} style={{ background: color }} />
        <Text className={styles.statusLabel}>{label}</Text>
      </div>

      <Title level={4} className={styles.cardTitle} onClick={onOpen}>
        {feedback.title}
      </Title>
      <Text className={styles.cardDetail}>{feedback.detail}</Text>
      <Tag className={styles.tag}>{feedback.category}</Tag>

      <div className={styles.cardFooter}>
        <Button
          aria-label={feedback.userHasUpvoted ? 'Remove upvote' : 'Upvote'}
          aria-pressed={feedback.userHasUpvoted}
          className={
            feedback.userHasUpvoted
              ? `${styles.upvote} ${styles.upvoteActive}`
              : styles.upvote
          }
          onClick={onUpvote}
          loading={isUpvoting}
        >
          <Flex align="center" gap={8}>
            <ArrowUp />
            {feedback.upvoteCount}
          </Flex>
        </Button>

        <span className={styles.comments}>
          <CommentsIcon />
          {feedback.commentCount}
        </span>
      </div>
    </Card>
  );
}

export function Roadmap() {
  const navigate = useNavigate();
  const notify = useNotify();

  const { data: feedbacks = [], isLoading } = useFeedbacks();
  const toggleUpvoteMutation = useToggleUpvote();

  function handleUpvote(feedbackId?: string) {
    if (!feedbackId) return;
    toggleUpvoteMutation.mutate(feedbackId, {
      onError: (error: Error) => {
        notify.error({
          type: 'error',
          message: error.message || 'Erro ao atualizar upvote',
        });
      },
    });
  }

  return (
    <div className={styles.container}>
      <div className={styles.topbar}>
        <div className={styles.topbarTitles}>
          <Button
            type="link"
            className={styles.back}
            icon={<ArrowLeftOutlined />}
            onClick={() => void navigate('/suggestions')}
          >
            Go Back
          </Button>
          <Title level={2} className={styles.title}>
            Roadmap
          </Title>
        </div>
        <Button type="primary" onClick={() => void navigate('/new-feedback')}>
          + Add Feedback
        </Button>
      </div>

      {isLoading ? (
        <Flex justify="center" style={{ marginTop: 96 }}>
          <Spin size="large" />
        </Flex>
      ) : (
        <div className={styles.board}>
          {COLUMNS.map((column) => {
            const items = feedbacks
              .filter((f) => f.status === column.status)
              .sort((a, b) => b.upvoteCount - a.upvoteCount);

            return (
              <div key={column.status} className={styles.column}>
                <div className={styles.columnHeader}>
                  <Title level={4} className={styles.columnTitle}>
                    {column.label} ({items.length})
                  </Title>
                  <Text className={styles.columnSubtitle}>
                    {column.subtitle}
                  </Text>
                </div>

                {items.length === 0 ? (
                  <Empty
                    className={styles.empty}
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No items yet"
                  />
                ) : (
                  items.map((feedback) => (
                    <RoadmapCard
                      key={feedback.id}
                      feedback={feedback}
                      color={column.color}
                      label={column.label}
                      onOpen={() =>
                        void navigate(`/feedback/${feedback.id ?? ''}`)
                      }
                      onUpvote={() => { handleUpvote(feedback.id); }}
                      isUpvoting={toggleUpvoteMutation.isPending}
                    />
                  ))
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
