import { useState } from 'react';
import { SUBJECTS } from '../data';
import type { Difficulty, QuestionCount, Subject } from '../types';
import { ThemeToggle } from '../components/ThemeToggle';
import styles from './SubjectScreen.module.css';

interface Props {
  onBack: () => void;
  onStart: (subject: Subject, difficulty: Difficulty, count: QuestionCount) => void;
}

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'all', label: 'All Levels' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const COUNTS: QuestionCount[] = [10, 20, 50];

export function SubjectScreen({ onBack, onStart }: Props) {
  const [difficulty, setDifficulty] = useState<Difficulty>('all');
  const [count, setCount] = useState<QuestionCount>(10);
  const [selected, setSelected] = useState<Subject | null>(null);

  const handleSubjectTap = (subject: Subject) => {
    setSelected(subject);
  };

  const handleStart = () => {
    if (!selected) return;
    onStart(selected, difficulty, count);
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <header className={styles.header}>
        <button onClick={onBack} className={styles.back} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
        <h2 className={styles.title}>Practice</h2>
        <ThemeToggle />
      </header>

      <div className={styles.scroll}>
        {/* Difficulty filter */}
        <section className={styles.section}>
          <p className={styles.label}>Difficulty</p>
          <div className={styles.pills}>
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                className={`${styles.pill} ${difficulty === d.value ? styles.pillActive : ''}`}
                onClick={() => setDifficulty(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </section>

        {/* Question count */}
        <section className={styles.section}>
          <p className={styles.label}>Questions</p>
          <div className={styles.countRow}>
            {COUNTS.map((c) => (
              <button
                key={c}
                className={`${styles.countBtn} ${count === c ? styles.countActive : ''}`}
                onClick={() => setCount(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        {/* Subjects */}
        <section className={styles.section}>
          <p className={styles.label}>Select Subject</p>
          <div className={styles.subjectList}>
            {SUBJECTS.map((s, i) => (
              <button
                key={s.id}
                className={`${styles.subjectCard} ${selected?.id === s.id ? styles.subjectActive : ''}`}
                onClick={() => handleSubjectTap(s)}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className={styles.subjectIcon}>{s.icon}</span>
                <div className={styles.subjectInfo}>
                  <span className={styles.subjectLabel}>{s.label}</span>
                  <span className={styles.subjectDesc}>{s.description}</span>
                </div>
                {selected?.id === s.id && (
                  <span className={styles.check} aria-hidden>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Start button */}
      <div className={styles.startBar}>
        <button
          className={styles.startBtn}
          onClick={handleStart}
          disabled={!selected}
        >
          {selected ? `Start ${selected.label}` : 'Select a subject'}
          {selected && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
