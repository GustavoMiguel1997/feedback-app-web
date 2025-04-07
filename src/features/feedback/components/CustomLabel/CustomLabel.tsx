import { Typography, Flex } from 'antd';

const { Text } = Typography;

interface Props {
  label: string;
  description?: string;
}

export function CustomLabel({ label, description }: Props) {
  return (
    <Flex vertical style={{ marginBottom: 8 }}>
      {label}
      {description && (
        <Text type="secondary" style={{ fontSize: 14, fontWeight: 'normal' }}>
          {description}
        </Text>
      )}
    </Flex>
  );
}
