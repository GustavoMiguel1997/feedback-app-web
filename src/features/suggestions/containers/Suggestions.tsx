import { Row, Col, Flex, Grid } from 'antd';
import { useNavigate } from 'react-router';

import styles from './styles.module.css';

import {
  Header,
  InfoCard,
  Roadmap,
  Tags,
  EmptyFeedbackList,
  Feedback,
} from '../components';

const { useBreakpoint } = Grid;

const TAGS_MOCK = [
  { id: '1', label: 'All' },
  { id: '2', label: 'UI' },
  { id: '3', label: 'UX' },
  { id: '4', label: 'Enhancement' },
  { id: '5', label: 'Bug' },
  { id: '6', label: 'Feature' },
];

const IS_EMPTY = false;

export function Suggestions() {
  const screen = useBreakpoint();
  const navigate = useNavigate();

  function handleClick() {}

  function handleAddFeedback() {
    void navigate('/new-feedback');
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

          {IS_EMPTY ? (
            <EmptyFeedbackList onAddNewFeedback={handleAddFeedback} />
          ) : (
            <Feedback />
          )}
        </Flex>
      </Col>
    </Row>
  );
}
