
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, Input, Spin, Typography } from 'antd';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';

import { Select, Icon } from '@/components';
import { useNotify } from '@/contexts/NotificationContext';
import { useUser } from '@/contexts/UserContext';
import { FeedbackCategory, FeedbackStatus } from '@/domain/models/Feedback';
import {
  useDeleteFeedback,
  useFeedbacks,
  useUpdateFeedback,
} from '@/hooks/useFeedbacks';
import { feedbackSchema, FeedbackFormData } from '@/types/schemas';

import { CustomLabel, FormWrapper } from '../../components';

const { Title } = Typography;

const CATEGORY_OPTIONS = [
  { value: 'feature', label: 'Feature' },
  { value: 'ui', label: 'UI' },
  { value: 'ux', label: 'UX' },
  { value: 'enhancement', label: 'Enhancement' },
  { value: 'bug', label: 'Bug' },
];

const STATUS_OPTIONS = [
  { value: 'suggestion', label: 'Suggestion' },
  { value: 'planned', label: 'Planned' },
  { value: 'in-progress', label: 'In-Progress' },
  { value: 'live', label: 'Live' },
];

export function EditFeedback() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const notify = useNotify();
  const user = useUser();

  const { data: feedbacks = [], isLoading } = useFeedbacks();
  const updateMutation = useUpdateFeedback();
  const deleteMutation = useDeleteFeedback();

  const feedback = feedbacks.find((f) => f.id === id);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      title: '',
      category: FeedbackCategory.FEATURE,
      detail: '',
      status: FeedbackStatus.SUGGESTION,
    },
  });

  // Prefill the form once the feedback is loaded
  useEffect(() => {
    if (feedback) {
      reset({
        title: feedback.title,
        category: feedback.category,
        detail: feedback.detail,
        status: feedback.status,
      });
    }
  }, [feedback, reset]);

  async function onSubmit(values: FeedbackFormData) {
    if (!id) return;

    try {
      await updateMutation.mutateAsync({
        id,
        updates: {
          title: values.title,
          category: values.category,
          detail: values.detail,
          status: values.status,
        },
      });

      notify.success({
        message: 'Feedback atualizado com sucesso',
        placement: 'topRight',
      });

      void navigate(`/feedback/${id}`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro ao atualizar feedback';
      notify.error({ message, placement: 'topRight' });
    }
  }

  async function handleDelete() {
    if (!id) return;

    try {
      await deleteMutation.mutateAsync(id);
      notify.success({
        message: 'Feedback excluído com sucesso',
        placement: 'topRight',
      });
      void navigate('/suggestions');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro ao excluir feedback';
      notify.error({ message, placement: 'topRight' });
    }
  }

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 96 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!feedback) {
    return (
      <div style={{ textAlign: 'center', marginTop: 96 }}>
        <Title level={3}>Feedback não encontrado</Title>
      </div>
    );
  }

  const isAuthor = user?.uid === feedback.authorId;
  const isSaving = updateMutation.isPending || deleteMutation.isPending;

  return (
    <FormWrapper
      submitLabel="Save Changes"
      icon={<Icon name="edit" />}
      isLoading={isSaving}
      onFinish={() => void handleSubmit(onSubmit)()}
      onDelete={isAuthor ? () => void handleDelete() : undefined}
    >
      <Title style={{ marginBottom: 48, marginTop: 24 }}>
        Editing &lsquo;{feedback.title}&rsquo;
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
              width="100%"
              options={CATEGORY_OPTIONS}
              onSelect={(value) => { field.onChange(value); }}
            />
          </Form.Item>
        )}
      />

      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <Form.Item
            layout="vertical"
            label={
              <CustomLabel
                label="Update Status"
                description="Change feedback state"
              />
            }
            validateStatus={errors.status ? 'error' : ''}
            help={errors.status?.message}
          >
            <Select
              value={field.value}
              width="100%"
              options={STATUS_OPTIONS}
              onSelect={(value) => { field.onChange(value); }}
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
                description="Include any specific comments on what should be improved, added, etc."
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
