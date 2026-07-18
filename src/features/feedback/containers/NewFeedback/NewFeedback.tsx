import { zodResolver } from '@hookform/resolvers/zod';
import { Typography, Form, Input, FormInstance } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';

import { createFeedback as createFeedbackUseCase } from '@/application/useCases';
import { Select } from '@/components';
import { useNotify } from '@/contexts/NotificationContext';
import { useUser } from '@/contexts/UserContext';
import { FeedbackCategory } from '@/domain/models/Feedback';
import { feedbackRepository } from '@/infrastructure/firebase';
import { feedbackSchema, FeedbackFormData } from '@/types/schemas';

import { CustomLabel, FormWrapper } from '../../components';

const { Title } = Typography;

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

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      title: '',
      category: FeedbackCategory.FEATURE,
      detail: '',
    },
  });

  useEffect(() => {
    formRef.current?.setFieldsValue({ category: 'feature' });
  }, []);

  async function onSubmit(values: FeedbackFormData) {
    if (!user) return;

    try {
      setLoading(true);

      // Call use case instead of service directly
      await createFeedbackUseCase(feedbackRepository, {
        authorId: user.uid,
        title: values.title,
        category: values.category as FeedbackCategory,
        detail: values.detail,
      });

      notify.success({
        message: 'Feedback criado com sucesso',
        placement: 'topRight',
      });

      reset();
      formRef.current?.resetFields();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro ao criar feedback';
      notify.error({
        message,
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
      onFinish={() => void handleSubmit(onSubmit)()}
    >
      <Title style={{ marginBottom: 48, marginTop: 24 }}>
        Create New Feedback
      </Title>

      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <Form.Item
            layout="vertical"
            label={
              <CustomLabel
                label="Feedback Title"
                description="Add a short, descriptive headline"
              />
            }
            validateStatus={errors.title ? 'error' : ''}
            help={errors.title?.message}
          >
            <Input {...field} />
          </Form.Item>
        )}
      />

      <Controller
        name="category"
        control={control}
        render={({ field }) => (
          <Form.Item
            layout="vertical"
            label={
              <CustomLabel
                label="Category"
                description="Choose a category for your feedback"
              />
            }
            validateStatus={errors.category ? 'error' : ''}
            help={errors.category?.message}
          >
            <Select
              value={field.value}
              defaultValue="feature"
              width="100%"
              options={OPTIONS_MOCK}
              onSelect={(value) => {
                field.onChange(value);
                setValue('category', value as FeedbackCategory);
                formRef.current?.setFieldsValue({ category: value });
              }}
            />
          </Form.Item>
        )}
      />

      <Controller
        name="detail"
        control={control}
        render={({ field }) => (
          <Form.Item
            layout="vertical"
            label={
              <CustomLabel
                label="Feedback Detail"
                description="Include any specific comments on what should be improved, added,
            etc."
              />
            }
            validateStatus={errors.detail ? 'error' : ''}
            help={errors.detail?.message}
          >
            <Input.TextArea rows={4} {...field} />
          </Form.Item>
        )}
      />
    </FormWrapper>
  );
}
