import { Row, Col, Flex, Grid } from 'antd';

import styles from './styles.module.css';

import { Header } from '../components/Header/Header';
import { InfoCard } from '../components/InfoCard/InfoCard';
import { Roadmap } from '../components/Roadmap/Roadmap';
import { Tags } from '../components/Tags/Tags';

const { useBreakpoint } = Grid;

const TAGS_MOCK = [
  { id: '1', label: 'All' },
  { id: '2', label: 'UI' },
  { id: '3', label: 'UX' },
  { id: '4', label: 'Enhancement' },
  { id: '5', label: 'Bug' },
  { id: '6', label: 'Feature' },
];

export function Suggestions() {
  const screen = useBreakpoint();

  function handleClick() {}

  return (
    <Row gutter={26} className={styles.suggestions}>
      <Col span={6} lg={6} md={8} sm={24} xs={0}>
        <Flex
          className={styles.items}
          vertical={screen.md}
          gap={screen.md ? 12 : 26}
        >
          <InfoCard />
          <Tags tags={TAGS_MOCK} actived="1" onClick={handleClick} />
          <Roadmap />
        </Flex>
      </Col>
      <Col span={18} lg={18} md={16} sm={24} xs={24}>
        <Header />
      </Col>
    </Row>
  );
}
