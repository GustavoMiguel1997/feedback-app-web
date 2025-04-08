import { Typography, Form, Input } from 'antd';

import { Select, Icon } from '@/components';

import { CustomLabel, FormWrapper } from '../../components';

const { Title } = Typography;

const OPTIONS_MOCK = [
  { value: '1', label: 'Feature' },
  { value: '2', label: 'Least Upvotes' },
  { value: '3', label: 'Most Comments' },
  { value: '4', label: 'Least Comments' },
];

export function EditFeedback() {
  function handleFinish() {
    console.log('FINISH');
  }

  return (
    <FormWrapper
      submitLabel="Update"
      icon={<Icon name="edit" />}
      onFinish={handleFinish}
      onDelete={() => {}}
    >
      <Title style={{ marginBottom: 48, marginTop: 24 }}>Editing</Title>

      <Form.Item
        name="title"
        layout="vertical"
        label={
          <CustomLabel
            label="Feedback Title"
            description="Add a short, descriptive headline"
          />
        }
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="category"
        layout="vertical"
        label={
          <CustomLabel
            label="Category"
            description="Choose a category for your feedback"
          />
        }
      >
        <Select
          defaultValue="1"
          width="100%"
          options={OPTIONS_MOCK}
          onSelect={() => {}}
        />
      </Form.Item>

      <Form.Item
        name="status"
        layout="vertical"
        label={
          <CustomLabel
            label="Update status"
            description="Change feedback state"
          />
        }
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
        layout="vertical"
        label={
          <CustomLabel
            label="Feedback Detail"
            description="Include any specific comments on what should be improved, added,
            etc."
          />
        }
      >
        <Input.TextArea rows={4} />
      </Form.Item>
    </FormWrapper>
  );
}
