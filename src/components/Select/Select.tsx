import { Select as AntSelect } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { useMemo } from 'react';

import ArrowDownIcon from '@/assets/shared/icon-arrow-down.svg';
import CheckIcon from '@/assets/shared/icon-check.svg';

import { styles } from './styles';

interface Props {
  width?: number;
  defaultValue?: string;
  options: DefaultOptionType[];
  onSelect: (value: string, option: DefaultOptionType) => void;
}

export function Select({
  width = 200,
  defaultValue,
  options,
  onSelect,
}: Props) {
  const optionsWithCustomStyle = useMemo(() => {
    return options.map((option) => ({
      ...option,
      style: {
        ...styles,
      },
    }));
  }, [options]);

  return (
    <AntSelect
      style={{ width }}
      defaultValue={defaultValue}
      menuItemSelectedIcon={<CheckIcon />}
      suffixIcon={<ArrowDownIcon />}
      options={optionsWithCustomStyle}
      onSelect={onSelect}
    />
  );
}
