import { ThemeToggle } from '../components/ThemeToggle';
import { Button } from '../components/common/Button';
import { APP_TITLE } from '../constants/app';
import img from '../assets/ship.png';

interface HomeScreenProps {
  onStart: () => void;
}

/**
 * Landing screen that introduces the app and initiates quiz flow
 */
export function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="screen bg-[var(--bg)]">
      <header className="flex items-center justify-between pt-5">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">{APP_TITLE}</span>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-1 pb-6 pt-10 text-center">
        <div aria-hidden className="fade-up mb-6 w-28 sm:w-32" style={{ animationDelay: '0.1s' }}>
          <img src={img} alt="Navy Emblem" className="h-auto w-full drop-shadow-[0_8px_20px_rgba(0,0,0,0.12)]" />
        </div>

        <h1
          className="fade-up mb-2 font-display text-5xl font-bold leading-none tracking-[-0.02em] text-[var(--text-primary)] sm:text-[52px]"
          style={{ animationDelay: '0.2s' }}
        >
          {APP_TITLE}
        </h1>

        <blockquote
          className="fade-up w-full rounded-[14px] border border-[var(--border)] border-l-[3px] border-l-[var(--accent)] bg-[var(--bg-card)] px-6 py-5 text-left"
          style={{ animationDelay: '0.35s' }}
        >
          <p className="mb-2.5 font-display text-base leading-[1.7] text-[var(--text-primary)]">
            "You are only entitled to the action,<br />never to its fruits."
          </p>
          <footer className="text-xs font-medium tracking-[0.04em] text-[var(--text-muted)]">- Bhagavad Gita</footer>
        </blockquote>
      </main>

      <footer className="fade-up pb-10" style={{ animationDelay: '0.45s' }}>
        <p className="mb-3.5 text-center text-[13px] text-[var(--text-muted)]">Select a subject and start practising</p>
        <Button variant="primary" onClick={onStart} className="rounded-[16px]">
          <span>Select Subject</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Button>
      </footer>
    </div>
  );
}
