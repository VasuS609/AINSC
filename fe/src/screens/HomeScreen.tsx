import { ThemeToggle } from '../components/ThemeToggle';
import { Button } from '../components/common/Button';
import { APP_TITLE } from '../constants/app';
import styles from './HomeScreen.module.css';
import img from '../assets/ship.png';

interface HomeScreenProps {
  onStart: () => void;
}

/**
 * Landing screen that introduces the app and initiates quiz flow
 */
export function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <span className={styles.badge}>{APP_TITLE}</span>
        <ThemeToggle />
      </header>

      <main className={styles.hero}>
        <div className={styles.emblem} aria-hidden>
          <img src={img} alt="Navy Emblem" />
        </div>

        <h1 className={styles.heading}>{APP_TITLE}</h1>

        <blockquote className={styles.quote}>
          <p className={styles.quoteText}>
            "You are only entitled to the action,<br />never to its fruits."
          </p>
          <footer className={styles.quoteSource}>— Bhagavad Gita</footer>
        </blockquote>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerHint}>Select a subject and start practising</p>
        <Button variant="primary" onClick={onStart}>
          <span>Select Subject</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Button>
      </footer>
    </div>
  );
}
