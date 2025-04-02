import { Tag, Card, Flex } from 'antd';

import styles from './styles.module.css';

interface Props {
  tags: { id: string; label: string }[];
  actived: string;
}

export function Tags({ tags, actived }: Props) {
  return (
    <Card>
      <ul>
        <Flex wrap gap={10}>
          {tags.map((tag) => (
            <li key={tag.id}>
              <Tag
                className={styles.tag}
                color={actived === tag.id ? '#4661E6' : '#F2F4FF'}
                onClick={() => console.log('CLICK')}
              >
                {tag.label}
              </Tag>
            </li>
          ))}
        </Flex>
      </ul>
    </Card>
  );
}
