import { Select as AntdSelect } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { useMemo } from 'react';

import ArrowDownIcon from '@/assets/shared/icon-arrow-down.svg';
import CheckIcon from '@/assets/shared/icon-check.svg';

import { optionStyle } from './styles';
import './style.css';

interface Props {
  defaultValue?: string;
  value?: string;
  options: DefaultOptionType[];
  prefix?: React.ReactNode;
  isTransparent?: boolean;
  width?: number | 'auto' | '100%';
  onSelect?: (value: string, option: DefaultOptionType) => void;
}

export function Select({
  defaultValue,
  value,
  options,
  width = 'auto',
  prefix,
  isTransparent,
  onSelect,
}: Props) {
  const optionsWithCustomStyle = useMemo(
    () =>
      options.map((option) => ({
        ...option,
        style: {
          ...optionStyle,
        },
      })),
    [options],
  );

  return (
    <AntdSelect
      className={isTransparent ? 'transparentSelect' : ''}
      variant={isTransparent ? 'borderless' : 'filled'}
      style={{ width }}
      defaultValue={defaultValue}
      value={value}
      prefix={prefix}
      menuItemSelectedIcon={<CheckIcon />}
      suffixIcon={<ArrowDownIcon />}
      options={optionsWithCustomStyle}
      onSelect={onSelect}
    />
  );
}
