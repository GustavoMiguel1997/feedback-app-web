import { Row, Col, Flex } from 'antd';

import styles from './styles.module.css';

import { InfoCard } from '../components/InfoCard/InfoCard';
import { Tags } from '../components/Tags/Tags';

export function Suggestions() {
  return (
    <Row gutter={36} className={styles.suggestions}>
      <Col span={6} lg={6} md={8} sm={24} xs={24}>
        <Flex vertical gap={36}>
          <InfoCard />

          <Tags
            tags={[
              { id: '1', label: 'All' },
              { id: '2', label: 'UI' },
              { id: '3', label: 'UX' },
              { id: '4', label: 'Enhancement' },
              { id: '5', label: 'Bug' },
              { id: '6', label: 'Feature' },
            ]}
            actived="3"
          />
        </Flex>
      </Col>
      <Col span={18} lg={18} md={16} sm={24} xs={24}>
        Content2
      </Col>
    </Row>
  );
}
