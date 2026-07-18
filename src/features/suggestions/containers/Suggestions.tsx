import { Button, Col, Drawer, Flex, Grid, Row, Spin } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import CloseIcon from '@/assets/shared/mobile/icon-close.svg';
import HamburgerIcon from '@/assets/shared/mobile/icon-hamburger.svg';
import { useNotify } from '@/contexts/NotificationContext';
import { useAuthLoading } from '@/contexts/UserContext';
import { useFeedbacks, useToggleUpvote } from '@/hooks/useFeedbacks';

import styles from './styles.module.css';

import {
  EmptyFeedbackList,
  Feedback,
  Header,
  InfoCard,
  Roadmap,
  Tags,
} from '../components';
import { countByStatus, getSuggestions, SORT } from '../utils/feedbackFilters';


const { useBreakpoint } = Grid;

const TAGS = [
  { id: 'all', label: 'All' },
  { id: 'ui', label: 'UI' },
  { id: 'ux', label: 'UX' },
  { id: 'enhancement', label: 'Enhancement' },
  { id: 'bug', label: 'Bug' },
  { id: 'feature', label: 'Feature' },
];

export function Suggestions() {
  const screen = useBreakpoint();
  const navigate = useNavigate();
  const notify = useNotify();

  const isLoadingAuth = useAuthLoading();
  const { data: feedbacks = [], isLoading, isError } = useFeedbacks();
  const toggleUpvoteMutation = useToggleUpvote();

  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState<string>(SORT.MOST_UPVOTES);
  const [menuOpen, setMenuOpen] = useState(false);

  const isMobile = !screen.sm;

  if (isError) {
    notify.error({ type: 'error', message: 'Erro ao carregar feedbacks' });
  }

  const roadmapCounts = useMemo(() => countByStatus(feedbacks), [feedbacks]);

  // Only feedbacks with `suggestion` status appear on this page
  const suggestions = useMemo(
    () => getSuggestions(feedbacks, category, sort),
    [feedbacks, category, sort],
  );

  function handleAddFeedback() {
    void navigate('/new-feedback');
  }

  function handleSelectCategory(id: string) {
    setCategory(id);
    setMenuOpen(false);
  }

  function handleUpVote(feedbackId: string) {
    toggleUpvoteMutation.mutate(feedbackId, {
      onError: (error: Error) => {
        const message = error.message || 'Erro ao atualizar upvote';
        notify.error({ type: 'error', message });
      },
    });
  }

  const sidebar = (
    <>
      <InfoCard />
      <Tags tags={TAGS} actived={category} onClick={handleSelectCategory} />
      <Roadmap
        planned={roadmapCounts.planned}
        inProgress={roadmapCounts.inProgress}
        live={roadmapCounts.live}
        onView={() => void navigate('/roadmap')}
      />
    </>
  );

  let content;

  if (isLoadingAuth || isLoading) {
    content = <Spin size="large" style={{ marginTop: 240 }} />;
  } else if (suggestions.length === 0) {
    content = <EmptyFeedbackList onAddNewFeedback={handleAddFeedback} />;
  } else {
    content = suggestions.map((feedback) => (
      <Feedback
        key={feedback.id}
        title={feedback.title}
        detail={feedback.detail}
        category={feedback.category}
        upvotes={feedback.upvoteCount}
        hasUserUpvoted={feedback.userHasUpvoted}
        comments={feedback.commentCount}
        onUpvote={() => {
          if (feedback.id) handleUpVote(feedback.id);
        }}
        onOpen={() => {
          if (feedback.id) void navigate(`/feedback/${feedback.id}`);
        }}
      />
    ));
  }

  return (
    <Row className={styles.suggestions} gutter={[26, 26]}>
      {/* Mobile top bar with hamburger toggle */}
      {isMobile && (
        <Col span={24} className={styles.mobileBar}>
          <Flex align="center" justify="space-between" style={{ flex: 1 }}>
            <Flex vertical>
              <span className={styles.mobileBrand}>Frontend Mentor</span>
              <span className={styles.mobileTagline}>Feedback Board</span>
            </Flex>
            <Button
              type="text"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              icon={menuOpen ? <CloseIcon /> : <HamburgerIcon />}
              onClick={() => { setMenuOpen((open) => !open); }}
            />
          </Flex>
        </Col>
      )}

      {/* Desktop / tablet sidebar */}
      <Col xl={5} lg={6} md={24} sm={24} xs={0}>
        <Flex
          className={styles.items}
          vertical={screen.lg}
          gap={screen.md ? 26 : 12}
        >
          {sidebar}
        </Flex>
      </Col>

      <Col xl={19} lg={18} md={24} sm={24} xs={24}>
        <Flex vertical gap={screen.md ? 26 : 12}>
          <Header
            onAddNewFeedback={handleAddFeedback}
            count={suggestions.length}
            sort={sort}
            onSortChange={setSort}
          />
          {content}
        </Flex>
      </Col>

      {/* Mobile drawer holding the sidebar */}
      <Drawer
        placement="right"
        width={280}
        open={isMobile && menuOpen}
        onClose={() => { setMenuOpen(false); }}
        closable={false}
        styles={{ body: { background: '#f7f8fd' } }}
      >
        <Flex vertical gap={24}>
          {sidebar}
        </Flex>
      </Drawer>
    </Row>
  );
}
