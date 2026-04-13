import { ThemeToggle } from '../components/ThemeToggle';
import { Button, Icon } from '../components/common';
import { APP_TITLE } from '../constants';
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
      {/* Header bar with branding and theme toggle */}
      <header className={styles.header}>
        <span className={styles.badge}>{APP_TITLE}</span>
        <ThemeToggle />
      </header>

      {/* Hero section with emblem and quote */}
      <main className={styles.hero}>
        {/* Navy emblem emoji */}
        <div className={styles.emblem} aria-hidden>
          <img src={img} alt="Navy Emblem" />
        </div>

        {/* Main heading */}
        <h1 className={styles.heading}>{APP_TITLE}</h1>

        {/* Motivational quote */}
        <blockquote className={styles.quote}>
          <p className={styles.quoteText}>
            "You are only entitled to the action,<br />never to its fruits."
          </p>
          <footer className={styles.quoteSource}>— Bhagavad Gita</footer>
        </blockquote>
      </main>

      {/* Call-to-action footer */}
      <footer className={styles.footer}>
        <p className={styles.footerHint}>Select a subject and start practising</p>
        <Button variant="primary" onClick={onStart}>
          <span>Select Subject</span>
          <Icon name="arrow-right" ariaHidden />
        </Button>
      </footer>
    </div>
  );
}
