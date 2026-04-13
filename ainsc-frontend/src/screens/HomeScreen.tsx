import { ThemeToggle } from '../components/ThemeToggle';
import styles from './HomeScreen.module.css';

interface Props {
  onStart: () => void;
}

export function HomeScreen({ onStart }: Props) {
  return (
    <div className={styles.wrapper}>
      {/* Top bar */}
      <header className={styles.header}>
        <span className={styles.badge}>AINSC · 26</span>
        <ThemeToggle />
      </header>

      {/* Hero */}
      <main className={styles.hero}>
        <div className={styles.emblem} aria-hidden>⚓</div>

        <h1 className={styles.heading}>AINSC-26</h1>

        <p className={styles.tagline}>
          Agniveer Indian Navy<br />Senior Secondary Recruit
        </p>

        <blockquote className={styles.quote}>
          <p className={styles.quoteText}>
            "You are only entitled to the action,<br />never to its fruits."
          </p>
          <footer className={styles.quoteSource}>— Bhagavad Gita</footer>
        </blockquote>
      </main>

      {/* CTA */}
      <footer className={styles.footer}>
        <p className={styles.footerHint}>Select a subject and start practising</p>
        <button className={styles.cta} onClick={onStart}>
          <span>Service Subject</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </footer>
    </div>
  );
}
