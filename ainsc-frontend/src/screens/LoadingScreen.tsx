import styles from './LoadingScreen.module.css';

interface Props {
  subject: string;
}

export function LoadingScreen({ subject }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.spinner} aria-hidden />
        <p className={styles.text}>Loading {subject}</p>
        <p className={styles.sub}>Preparing your questions…</p>
      </div>
    </div>
  );
}
