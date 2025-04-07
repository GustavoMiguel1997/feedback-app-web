import styles from './styles.module.css';

interface Props {
  children: React.ReactNode;
}

export function Centralize({ children }: Props) {
  return <div className={styles.centralize}>{children}</div>;
}
