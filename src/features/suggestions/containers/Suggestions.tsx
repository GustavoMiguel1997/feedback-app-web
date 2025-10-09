import { Row, Col, Flex, Grid, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { useNotify } from '@/contexts/NotificationContext';
import { useUser } from '@/contexts/UserContext';
import { TFeedback } from '@/types/feedback';

import styles from './styles.module.css';

import {
  Header,
  InfoCard,
  Roadmap,
  Tags,
  EmptyFeedbackList,
  Feedback,
} from '../components';
import {
  getFeedbacksWithUserUpvote,
  toggleUpvote,
} from '../services/feedbackService';

const { useBreakpoint } = Grid;

const TAGS_MOCK = [
  { id: 'all', label: 'All' },
  { id: 'ui', label: 'UI' },
  { id: 'ux', label: 'UX' },
  { id: 'enhancement', label: 'Enhancement' },
  { id: 'bug', label: 'Bug' },
  { id: 'feature', label: 'Feature' },
];

interface FeedbackState extends TFeedback {
  id: string;
  userHasUpvoted?: boolean;
  comments: number;
}

export function Suggestions() {
  const screen = useBreakpoint();
  const navigate = useNavigate();
  const user = useUser();
  const notify = useNotify();

  const [feedbacks, setFeedbacks] = useState<FeedbackState[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      void tryPopulateFeedbacks();
    }
  }, [user]);

  async function tryPopulateFeedbacks() {
    try {
      setLoading(true);
      await populateFeedbacks();
    } catch (error) {
      notify.error({ type: 'error', message: 'Erro ao carregar feedbacks' });
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function populateFeedbacks() {
    if (!user) return;
    const data = await getFeedbacksWithUserUpvote(user.uid);

    const transformedData = data.map((item) => ({
      ...item,
      comments: 0,
    }));

    setFeedbacks(transformedData);
  }

  function handleClick() {}

  function handleAddFeedback() {
    void navigate('/new-feedback');
  }

  function handleUpVote(feedbackId: string) {
    if (!user) return;

    void toggleUpvote(feedbackId, user.uid);
  }

  let content;

  if (loading) {
    content = <Spin size="large" style={{ marginTop: 240 }} />;
  } else if (feedbacks.length === 0) {
    content = <EmptyFeedbackList onAddNewFeedback={handleAddFeedback} />;
  } else {
    content = feedbacks.map((feedback) => (
      <Feedback
        key={feedback.id}
        title={feedback.title}
        detail={feedback.detail}
        category={feedback.category}
        upvotes={feedback.upvoteCount}
        hasUserUpvoted={feedback.userHasUpvoted}
        comments={feedback.comments}
        onUpvote={() => {
          handleUpVote(feedback.id);
        }}
      />
    ));
  }

  return (
    <Row className={styles.suggestions} gutter={[26, 26]}>
      <Col xl={5} lg={6} md={24} sm={24} xs={0}>
        <Flex
          className={styles.items}
          vertical={screen.lg}
          gap={screen.md ? 26 : 12}
        >
          <InfoCard />
          <Tags tags={TAGS_MOCK} actived="1" onClick={handleClick} />
          <Roadmap />
        </Flex>
      </Col>
      <Col xl={19} lg={18} md={24} sm={24} xs={24}>
        <Flex vertical gap={screen.md ? 26 : 12}>
          <Header onAddNewFeedback={handleAddFeedback} />
          {content}
        </Flex>
      </Col>
    </Row>
  );
}
