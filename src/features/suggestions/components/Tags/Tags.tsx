import { Button, Card, Flex } from 'antd';

interface Props {
  tags: { id: string; label: string }[];
  actived: string;
  onClick: (id: string) => void;
}

export function Tags({ tags, actived, onClick }: Props) {
  return (
    <Card>
      <ul>
        <Flex wrap gap={10}>
          {tags.map((tag) => (
            <li key={tag.id}>
              <Button
                type={tag.id === actived ? 'primary' : 'default'}
                color={tag.id === actived ? 'geekblue' : undefined}
                variant="solid"
                onClick={() => {
                  onClick(tag.id);
                }}
              >
                {tag.label}
              </Button>
            </li>
          ))}
        </Flex>
      </ul>
    </Card>
  );
}
