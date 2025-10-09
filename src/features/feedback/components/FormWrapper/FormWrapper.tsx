import { Flex, Form, Button, FormInstance } from 'antd';
import { useImperativeHandle } from 'react';
import { useNavigate } from 'react-router';

import ArrowIcon from '@/assets/shared/icon-arrow-left.svg';
import { Centralize, Icon } from '@/components';

import styles from './styles.module.css';

interface Props {
  submitLabel: string;
  icon?: React.ReactNode;
  ref?: React.RefObject<FormInstance | null>;
  cancelLabel?: string;
  deleteLabel?: string;
  isLoading?: boolean;
  children: React.ReactNode;
  onFinish: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

export function FormWrapper(props: Props) {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  useImperativeHandle(props.ref, () => form);

  function handleGoBack() {
    if (props.onCancel) props.onCancel();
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
          onFinish={props.onFinish}
        >
          {props.icon ?? <Icon name="new" />}
          {props.children}

          <Form.Item label={null}>
            <Flex gap={12} justify="end">
              {props.onDelete && (
                <Button
                  color="danger"
                  variant="solid"
                  onClick={props.onDelete}
                  style={{ marginRight: 'auto' }}
                >
                  {props.deleteLabel ?? 'Delete'}
                </Button>
              )}

              <Button
                color="blue"
                variant="solid"
                onClick={handleGoBack}
                loading={props.isLoading}
              >
                {props.cancelLabel ?? 'Cancel'}
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={props.isLoading}
              >
                {props.submitLabel}
              </Button>
            </Flex>
          </Form.Item>
        </Form>
      </Flex>
    </Centralize>
  );
}
