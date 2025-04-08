import ArrowUp from '@/assets/shared/icon-arrow-up.svg';
import Edit from '@/assets/shared/icon-edit-feedback.svg';
import New from '@/assets/shared/icon-new-feedback.svg';

import styles from './styles.module.css';

interface Props {
  name: 'new' | 'edit' | 'arrowUp';
}

const icons: Record<Props['name'], React.FC<React.SVGProps<SVGSVGElement>>> = {
  new: New,
  edit: Edit,
  arrowUp: ArrowUp,
};

export function Icon({ name }: Props) {
  const CurrentIcon = icons[name];

  return (
    <div className={styles.icon}>
      <CurrentIcon />
    </div>
  );
}
