import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Card, Dropdown, Flex, Grid, Typography } from 'antd';
import type { MenuProps } from 'antd';


import SuggestionIcon from '@/assets/suggestions/icon-suggestions.svg';
import { Select } from '@/components/Select/Select';
import { useUser } from '@/contexts/UserContext';
import { useAuth } from '@/hooks/useAuth';

import styles from './styles.module.css';

import { SORT } from '../../utils/feedbackFilters';

const { Title } = Typography;

const { useBreakpoint } = Grid;

const SORT_OPTIONS = [
  { value: SORT.MOST_UPVOTES, label: 'Most Upvotes' },
  { value: SORT.LEAST_UPVOTES, label: 'Least Upvotes' },
  { value: SORT.MOST_COMMENTS, label: 'Most Comments' },
  { value: SORT.LEAST_COMMENTS, label: 'Least Comments' },
];

interface Props {
  onAddNewFeedback: () => void;
  count: number;
  sort: string;
  onSortChange: (value: string) => void;
}

export function Header({
  onAddNewFeedback,
  count,
  sort,
  onSortChange,
}: Props) {
  const screen = useBreakpoint();
  const user = useUser();
  const { logout } = useAuth();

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

  return (
    <Card className={styles.card}>
      <Flex align="center" gap={12}>
        {screen.sm && (
          <>
            <SuggestionIcon />
            <Title level={3}>
              {count} {count === 1 ? 'Suggestion' : 'Suggestions'}
            </Title>
          </>
        )}
        <Select
          value={sort}
          prefix="Sort by : "
          isTransparent
          width="auto"
          options={SORT_OPTIONS}
          onSelect={(value) => { onSortChange(value); }}
        />
        <Button
          type="primary"
          style={{ marginLeft: 'auto' }}
          onClick={onAddNewFeedback}
        >
          + Add Feedback
        </Button>

        {user && (
          <Dropdown menu={{ items: menuItems }} trigger={['click']}>
            <Button icon={<UserOutlined />}>
              {screen.md ? (user.displayName ?? user.email?.split('@')[0]) : ''}
            </Button>
          </Dropdown>
        )}
      </Flex>
    </Card>
  );
}
