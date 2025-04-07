import { Button, Typography, Form, Input } from 'antd';
import { useNavigate } from 'react-router';

import ArrowIcon from '@/assets/shared/icon-arrow-left.svg';
import { Centralize, Select } from '@/components';

import styles from './styles.module.css';

import { CustomLabel, IconPlus } from '../../components/';

const { Title } = Typography;

const OPTIONS_MOCK = [
  { value: '1', label: 'Feature' },
  { value: '2', label: 'Least Upvotes' },
  { value: '3', label: 'Most Comments' },
  { value: '4', label: 'Least Comments' },
];

export function NewFeedback() {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  return (
    <Centralize>
      <Button type="link" icon={<ArrowIcon />} onClick={() => navigate(-1)}>
        Go back
      </Button>

      <Form form={form} layout="vertical" className={styles.form}>
        <IconPlus />

        <Title style={{ marginBottom: 48, marginTop: 24 }}>
          Create New Feedback
        </Title>

        <Form.Item
          name="title"
          label={
            <CustomLabel
              label="Feedback Title"
              description="Add a short, descriptive headline"
            />
          }
          layout="vertical"
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="category"
          label={
            <CustomLabel
              label="Category"
              description="Choose a category for your feedback"
            />
          }
          layout="vertical"
        >
          <Select
            defaultValue="1"
            width="100%"
            options={OPTIONS_MOCK}
            onSelect={() => {}}
          />
        </Form.Item>

        <Form.Item
          name="defatil"
          label={
            <CustomLabel
              label="Feedback Detail"
              description="Include any specific comments on what should be improved, added,
            etc."
            />
          }
          layout="vertical"
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Centralize>
  );
}
