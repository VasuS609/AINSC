import { useMemo } from 'react';
import type { AnswerRecord } from '../types';
import { getRandomQuote } from '../data';
import styles from './ResultScreen.module.css';

interface Props {
  answers: AnswerRecord[];
  subjectLabel: string;
  onRetry: () => void;
  onHome: () => void;
}

export function ResultScreen({ answers, subjectLabel, onRetry, onHome }: Props) {
  const quote = useMemo(() => getRandomQuote(), []);

  const total = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  const incorrect = total - correct;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  // Find weak area: most common topic among wrong answers
  const weakArea = useMemo(() => {
    const wrongTopics = answers
      .filter((a) => !a.isCorrect && a.topic)
      .map((a) => a.topic!);
    if (!wrongTopics.length) return null;
    const freq = new Map<string, number>();
    for (const t of wrongTopics) freq.set(t, (freq.get(t) ?? 0) + 1);
    return [...freq.entries()].sort((a, b) => b[1] - a[1])[0][0];
  }, [answers]);

  const grade =
    percentage >= 80 ? { label: 'Excellent', color: 'success' } :
    percentage >= 60 ? { label: 'Good', color: 'medium' } :
    percentage >= 40 ? { label: 'Average', color: 'warn' } :
    { label: 'Needs Work', color: 'danger' };

  return (
    <div className={styles.wrapper}>
      <div className={styles.scroll}>
        {/* Score hero */}
        <section className={styles.hero}>
          <div className={`${styles.scoreRing} ${styles[`ring_${grade.color}`]}`}>
            <span className={styles.scoreNum}>{percentage}</span>
            <span className={styles.scorePct}>%</span>
          </div>
          <h2 className={styles.gradeLabel}>{grade.label}</h2>
          <p className={styles.subjectLabel}>{subjectLabel}</p>

          <div className={styles.statRow}>
            <div className={styles.stat}>
              <span className={styles.statNum}>{total}</span>
              <span className={styles.statLabel}>Attempted</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={`${styles.statNum} ${styles.statCorrect}`}>{correct}</span>
              <span className={styles.statLabel}>Correct</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={`${styles.statNum} ${styles.statWrong}`}>{incorrect}</span>
              <span className={styles.statLabel}>Wrong</span>
            </div>
          </div>
        </section>

        {/* Weak area */}
        {weakArea && (
          <section className={styles.section}>
            <p className={styles.sectionLabel}>Weak Area</p>
            <div className={styles.weakBox}>
              <span className={styles.weakIcon}>⚑</span>
              <div>
                <p className={styles.weakTitle}>Focus on this topic</p>
                <p className={styles.weakArea}>{weakArea.replace(/-/g, ' ')}</p>
              </div>
            </div>
          </section>
        )}

        {/* Answer breakdown */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>Answer Review</p>
          <div className={styles.answerList}>
            {answers.map((a, i) => (
              <div
                key={a.questionId}
                className={`${styles.answerRow} ${a.isCorrect ? styles.answerCorrect : styles.answerWrong}`}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <div className={styles.answerTop}>
                  <span className={styles.answerNum}>Q{i + 1}</span>
                  <span className={`${styles.answerBadge} ${a.isCorrect ? styles.badgeCorrect : styles.badgeWrong}`}>
                    {a.isCorrect ? 'Correct' : 'Wrong'}
                  </span>
                </div>
                <p className={styles.answerQ}>{a.questionText}</p>
                <div className={styles.answerDetail}>
                  <div className={styles.answerItem}>
                    <span className={styles.answerItemLabel}>Your answer</span>
                    <span className={`${styles.answerItemVal} ${a.isCorrect ? styles.valCorrect : styles.valWrong}`}>
                      {a.chosenOptionText}
                    </span>
                  </div>
                  {!a.isCorrect && (
                    <div className={styles.answerItem}>
                      <span className={styles.answerItemLabel}>Correct answer</span>
                      <span className={`${styles.answerItemVal} ${styles.valCorrect}`}>
                        {a.correctOptionText}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Motivational quote */}
        <section className={styles.section}>
          <blockquote className={styles.quote}>
            <p className={styles.quoteText}>"{quote.text}"</p>
            <footer className={styles.quoteSource}>— {quote.source}</footer>
          </blockquote>
        </section>

        {/* Actions */}
        <section className={styles.actions}>
          <button className={styles.retryBtn} onClick={onRetry}>
            Try Again
          </button>
          <button className={styles.homeBtn} onClick={onHome}>
            Home
          </button>
        </section>
      </div>
    </div>
  );
}
