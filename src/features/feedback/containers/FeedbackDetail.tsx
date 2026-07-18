
import {
  ArrowLeftOutlined,
  EditOutlined,
  LogoutOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Card, Dropdown, Flex, Spin, Tag, Typography } from 'antd';
import type { MenuProps } from 'antd';
import { useNavigate, useParams } from 'react-router';

import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import CommentsIcon from '@/assets/shared/icon-comments.svg';
import { useNotify } from '@/contexts/NotificationContext';
import { useUser } from '@/contexts/UserContext';
import { useAuth } from '@/hooks/useAuth';
import { useComments } from '@/hooks/useComments';
import { useFeedbacks, useToggleUpvote } from '@/hooks/useFeedbacks';

import styles from './styles.module.css';

import { CommentList } from '../components';

const { Title, Text } = Typography;

export function FeedbackDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useUser();
  const notify = useNotify();
  const { logout } = useAuth();

  const { data: feedbacks = [], isLoading: isLoadingFeedback } = useFeedbacks();
  const { data: comments = [], isLoading: isLoadingComments } = useComments(id);
  const toggleUpvoteMutation = useToggleUpvote();

  const feedback = feedbacks.find((f) => f.id === id);

  const handleUpvote = () => {
    if (!id || !user) return;
    toggleUpvoteMutation.mutate(id, {
      onError: (error: Error) => {
        const message = error.message || 'Erro ao atualizar upvote';
        notify.error({ type: 'error', message });
      },
    });
  };

  const handleEdit = () => {
    if (id) {
      void navigate(`/feedback/edit/${id}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/login';
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div>
          <div style={{ fontWeight: 'bold' }}>
            {user?.displayName ?? 'Usuário'}
          </div>
          <div style={{ fontSize: '12px', color: '#647196' }}>
            {user?.email}
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Sair',
      icon: <LogoutOutlined />,
      onClick: () => void handleLogout(),
      danger: true,
    },
  ];

  if (isLoadingFeedback) {
    return (
      <div className={styles.loading}>
        <Spin size="large" />
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <Button
            icon={<ArrowLeftOutlined />}
            type="text"
            onClick={() => void navigate(-1)}
            className={styles.backButton}
          >
            Go Back
          </Button>
        </div>
        <Card>
          <Text>Feedback not found</Text>
        </Card>
      </div>
    );
  }

  const isAuthor = user?.uid === feedback.authorId;

  return (
    <div className={styles.container}>
      {/* Header with navigation */}
      <div className={styles.header}>
        <Button
          icon={<ArrowLeftOutlined />}
          type="text"
          onClick={() => void navigate(-1)}
          className={styles.backButton}
        >
          Go Back
        </Button>

        <Flex gap={8} style={{ marginLeft: 'auto' }}>
          {isAuthor && (
            <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
              Edit Feedback
            </Button>
          )}

          {user && (
            <Dropdown menu={{ items: menuItems }} trigger={['click']}>
              <Button icon={<UserOutlined />}>
                {user.displayName ?? user.email?.split('@')[0]}
              </Button>
            </Dropdown>
          )}
        </Flex>
      </div>

      {/* Feedback card */}
      <Card className={styles.feedbackCard}>
        <Flex gap={24} className={styles.feedbackContent}>
          <Button
            aria-label={feedback.userHasUpvoted ? 'Remove upvote' : 'Upvote'}
            aria-pressed={feedback.userHasUpvoted}
            className={
              feedback.userHasUpvoted
                ? `${styles.upvoteButton} ${styles.upvoteButtonActive}`
                : styles.upvoteButton
            }
            onClick={handleUpvote}
            loading={toggleUpvoteMutation.isPending}
          >
            <Flex vertical align="center" gap={6}>
              <ArrowUp />
              <Text className={styles.upvoteCount}>{feedback.upvoteCount}</Text>
            </Flex>
          </Button>

          <Flex vertical gap={8} className={styles.feedbackInfo}>
            <Title level={3} className={styles.feedbackTitle}>
              {feedback.title}
            </Title>
            <Text type="secondary" className={styles.feedbackDescription}>
              {feedback.detail}
            </Text>
            <Tag className={styles.feedbackTag}>{feedback.category}</Tag>
          </Flex>

          <Flex
            align="center"
            justify="center"
            gap={12}
            className={styles.commentCount}
          >
            <CommentsIcon className={styles.commentIcon} />
            <Text className={styles.commentCountText}>
              {comments.reduce((acc, c) => acc + 1 + c.replies.length, 0)}
            </Text>
          </Flex>
        </Flex>
      </Card>

      {/* Comments section */}
      {feedback.id && (
        <CommentList
          feedbackId={feedback.id}
          comments={comments}
          isLoading={isLoadingComments}
        />
      )}
    </div>
  );
}
