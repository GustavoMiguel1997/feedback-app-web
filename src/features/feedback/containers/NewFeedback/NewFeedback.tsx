import { Typography, Form, Input, FormInstance } from 'antd';
import { useEffect, useRef, useState } from 'react';

import { Select } from '@/components';
import { useNotify } from '@/contexts/NotificationContext';
import { useUser } from '@/contexts/UserContext';

import { CustomLabel, FormWrapper } from '../../components';
import { createFeedback } from '../../services/feedbackService';
import { EFeedbackCategory } from '../../../../types/feedback';

const { Title } = Typography;

interface FormValues {
  title: string;
  category: string;
  detatil: string;
}

const OPTIONS_MOCK = [
  { value: 'feature', label: 'Feature' },
  { value: 'ui', label: 'UI' },
  { value: 'ux', label: 'UX' },
  { value: 'enhancement', label: 'Enhancement' },
  { value: 'bug', label: 'Bug' },
];

export function NewFeedback() {
  const formRef = useRef<FormInstance>(null);
  const [loading, setLoading] = useState(false);
  const user = useUser();
  const notify = useNotify();

  useEffect(() => {
    formRef.current?.setFieldsValue({ category: 'feature' });
  }, []);

  async function handleFinish(values: FormValues) {
    if (!user) return;
    if (!values.title || !values.detatil) return;

    try {
      setLoading(true);

      await createFeedback({
        authorId: user.uid,
        title: values.title,
        category: EFeedbackCategory.FEATURE,
        detail: values.detatil,
      });

      notify.success({
        message: 'Feedback criado com sucesso',
        placement: 'topRight',
      });

      formRef.current?.resetFields();
    } catch (error) {
      notify.error({
        message: 'Erro ao criar feedback',
        placement: 'topRight',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormWrapper
      submitLabel="Add Feedback"
      ref={formRef}
      isLoading={loading}
      onFinish={handleFinish}
    >
      <Title style={{ marginBottom: 48, marginTop: 24 }}>
        Create New Feedback
      </Title>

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
          defaultValue="feature"
          width="100%"
          options={OPTIONS_MOCK}
          onSelect={(value) =>
            formRef.current?.setFieldsValue({ category: value })
          }
        />
      </Form.Item>

      <Form.Item
        name="detatil"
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
