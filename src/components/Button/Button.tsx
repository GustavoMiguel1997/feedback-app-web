import { Button as AntButton, ButtonProps } from 'antd';

import { colors } from '@/providers/antTheme';

import styles from './styles.module.css';

type CustomVariant = 'secondary' | 'danger';

interface CustomButtonProps extends ButtonProps {
  customVariant?: CustomVariant;
}

export function Button(props: CustomButtonProps) {
  console.log(props.customVariant);

  return (
    <AntButton
      {...props}
      className={styles[props.customVariant ?? '']}
      style={{ backgroundColor: colors[props.customVariant ?? ''] }}
    />
  );
}
