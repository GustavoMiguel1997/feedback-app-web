import { Flex, Form, Button } from 'antd';
import { useNavigate } from 'react-router';

import ArrowIcon from '@/assets/shared/icon-arrow-left.svg';
import { Centralize, Icon } from '@/components';

import styles from './styles.module.css';

interface Props {
  submitLabel: string;
  icon?: React.ReactNode;
  cancelLabel?: string;
  deleteLabel?: string;
  children: React.ReactNode;
  onFinish: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

export function FormWrapper({
  submitLabel,
  icon,
  cancelLabel,
  deleteLabel,
  children,
  onFinish,
  onCancel,
  onDelete,
}: Props) {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  function handleGoBack() {
    if (onCancel) onCancel();
    void navigate(-1);
  }

  return (
    <Centralize>
      <Flex vertical>
        <Button
          type="link"
          style={{ marginRight: 'auto' }}
          icon={<ArrowIcon />}
          onClick={handleGoBack}
        >
          Go back
        </Button>

        <Form
          form={form}
          layout="vertical"
          className={styles.form}
          onFinish={onFinish}
        >
          {icon ?? <Icon name="new" />}
          {children}

          <Form.Item label={null}>
            <Flex gap={12} justify="end">
              {onDelete && (
                <Button
                  color="danger"
                  variant="solid"
                  onClick={onDelete}
                  style={{ marginRight: 'auto' }}
                >
                  {deleteLabel ?? 'Delete'}
                </Button>
              )}

              <Button color="blue" variant="solid" onClick={handleGoBack}>
                {cancelLabel ?? 'Cancel'}
              </Button>
              <Button type="primary" htmlType="submit">
                {submitLabel}
              </Button>
            </Flex>
          </Form.Item>
        </Form>
      </Flex>
    </Centralize>
  );
}
