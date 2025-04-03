import { Card, Flex, Typography } from 'antd';

import SuggestionIcon from '@/assets/suggestions/icon-suggestions.svg';
import { Select } from '@/components/Select/Select';
import { colors } from '@/providers/antTheme';

import styles from './styles.module.css';

const { Title } = Typography;

export function Header() {
  return (
    <Card className={styles.card} style={{ backgroundColor: colors.darkBlue }}>
      <Flex align="center" gap={12}>
        <SuggestionIcon />
        <Title level={3}>6 Suggestions</Title>
        <Select
          defaultValue="lucy"
          width={200}
          options={[
            { value: 'jack', label: 'Feature' },
            { value: 'lucy', label: 'UI' },
            {
              value: 'Yiminghe',
              label: 'UX',
            },
          ]}
        />
      </Flex>
    </Card>
  );
}
