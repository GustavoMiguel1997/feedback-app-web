import { Button, Card, Flex, Typography, Grid } from 'antd';

import SuggestionIcon from '@/assets/suggestions/icon-suggestions.svg';
import { Select } from '@/components/Select/Select';

import styles from './styles.module.css';

const { Title } = Typography;

const { useBreakpoint } = Grid;

const OPTIONS_MOCK = [
  { value: '1', label: 'Most Upvotes' },
  { value: '2', label: 'Least Upvotes' },
  { value: '3', label: 'Most Comments' },
  { value: '4', label: 'Least Comments' },
];

interface Props {
  onAddNewFeedback: () => void;
}

export function Header({ onAddNewFeedback }: Props) {
  const screen = useBreakpoint();

  return (
    <Card className={styles.card}>
      <Flex align="center" gap={12}>
        {screen.sm && (
          <>
            <SuggestionIcon />
            <Title level={3}>6 Suggestions</Title>
          </>
        )}
        <Select
          defaultValue="1"
          prefix="Sort by : "
          isTransparent
          width="auto"
          options={OPTIONS_MOCK}
          onSelect={() => {}}
        />
        <Button
          type="primary"
          style={{ marginLeft: 'auto' }}
          onClick={onAddNewFeedback}
        >
          + Add Feedback
        </Button>
      </Flex>
    </Card>
  );
}
