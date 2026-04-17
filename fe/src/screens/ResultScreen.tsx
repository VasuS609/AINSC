import { useMemo } from 'react';
import type { AnswerRecord } from '../types';
import { getRandomQuote } from '../data';

interface Props {
  answers: AnswerRecord[];
  subjectLabel: string;
  onRetry: () => void;
  onHome: () => void;
}

function getGrade(percentage: number) {
  if (percentage >= 80) return { label: 'Excellent', color: 'success' as const };
  if (percentage >= 60) return { label: 'Good', color: 'medium' as const };
  if (percentage >= 40) return { label: 'Average', color: 'warn' as const };
  return { label: 'Needs Work', color: 'danger' as const };
}

function getWeakArea(answers: AnswerRecord[]) {
  const counts = new Map<string, number>();

  for (const answer of answers) {
    if (answer.isCorrect || !answer.topic) continue;
    counts.set(answer.topic, (counts.get(answer.topic) ?? 0) + 1);
  }

  let topTopic: string | null = null;
  let topCount = 0;

  for (const [topic, count] of counts) {
    if (count > topCount) {
      topTopic = topic;
      topCount = count;
    }
  }

  return topTopic;
}

export function ResultScreen({ answers, subjectLabel, onRetry, onHome }: Props) {
  const quote = useMemo(getRandomQuote, []);

  const total = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  const incorrect = total - correct;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  const weakArea = useMemo(() => getWeakArea(answers), [answers]);
  const grade = getGrade(percentage);

  const ringClass =
    grade.color === 'success'
      ? 'border-[var(--success)] bg-[var(--success-bg)]'
      : grade.color === 'medium'
        ? 'border-[var(--accent)] bg-[var(--accent-light)]'
        : grade.color === 'warn'
          ? 'border-[var(--warn)] bg-[var(--warn-bg)]'
          : 'border-[var(--danger)] bg-[var(--danger-bg)]';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-[var(--bg)]">
      <div className="flex flex-1 flex-col gap-8 overflow-y-auto px-6 pb-12 pt-8 [-webkit-overflow-scrolling:touch]">
        <section className="fade-up flex flex-col items-center gap-3">
          <div className={`mb-1 flex h-[130px] w-[130px] items-baseline justify-center rounded-full border-[5px] ${ringClass}`}>
            <span className="font-display text-[46px] font-bold leading-none text-[var(--text-primary)]">{percentage}</span>
            <span className="ml-0.5 text-xl text-[var(--text-secondary)]">%</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{grade.label}</h2>
          <p className="text-[13px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{subjectLabel}</p>

          <div className="mt-2 flex w-full items-center rounded-[14px] border border-[var(--border)] bg-[var(--bg-card)] py-4">
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-[var(--text-primary)]">{total}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Attempted</span>
            </div>
            <div className="h-9 w-px bg-[var(--border)]" />
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-[var(--success)]">{correct}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Correct</span>
            </div>
            <div className="h-9 w-px bg-[var(--border)]" />
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-[var(--danger)]">{incorrect}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Wrong</span>
            </div>
          </div>
        </section>

        {weakArea && (
          <section className="fade-up" style={{ animationDelay: '0.08s' }}>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">Weak Area</p>
            <div className="flex items-start gap-3.5 rounded-[14px] border border-[var(--danger-border)] bg-[var(--danger-bg)] px-[18px] py-4">
              <span className="text-xl">⚑</span>
              <div>
                <p className="mb-0.5 text-xs text-[var(--text-muted)]">Focus on this topic</p>
                <p className="text-base font-medium capitalize text-[var(--text-primary)]">{weakArea.replace(/-/g, ' ')}</p>
              </div>
            </div>
          </section>
        )}

        <section className="fade-up" style={{ animationDelay: '0.12s' }}>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">Answer Review</p>
          <div className="flex flex-col gap-2.5">
            {answers.map((a, i) => (
              <div
                key={a.questionId}
                className={`fade-up rounded-[14px] border p-4 ${
                  a.isCorrect
                    ? 'border-[var(--success-border)] bg-[var(--success-bg)]'
                    : 'border-[var(--danger-border)] bg-[var(--danger-bg)]'
                }`}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)]">Q{i + 1}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white ${
                      a.isCorrect ? 'bg-[var(--success)]' : 'bg-[var(--danger)]'
                    }`}
                  >
                    {a.isCorrect ? 'Correct' : 'Wrong'}
                  </span>
                </div>
                <p className="mb-3 text-sm leading-[1.5] text-[var(--text-primary)]">{a.questionText}</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="pt-0.5 text-xs text-[var(--text-muted)]">Your answer</span>
                    <span
                      className={`text-right text-[13px] font-medium leading-[1.4] ${
                        a.isCorrect ? 'text-[var(--success)]' : 'text-[var(--danger)]'
                      }`}
                    >
                      {a.chosenOptionText}
                    </span>
                  </div>
                  {!a.isCorrect && (
                    <div className="flex items-start justify-between gap-3">
                      <span className="pt-0.5 text-xs text-[var(--text-muted)]">Correct answer</span>
                      <span className="text-right text-[13px] font-medium leading-[1.4] text-[var(--success)]">
                        {a.correctOptionText}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-up" style={{ animationDelay: '0.16s' }}>
          <blockquote className="rounded-[14px] border border-[var(--border)] border-l-[3px] border-l-[var(--accent)] bg-[var(--bg-card)] px-[22px] py-5">
            <p className="mb-2.5 font-display text-[15px] italic leading-[1.7] text-[var(--text-primary)]">"{quote.text}"</p>
            <footer className="text-xs text-[var(--text-muted)]">- {quote.source}</footer>
          </blockquote>
        </section>

        <section className="fade-up flex gap-3" style={{ animationDelay: '0.2s' }}>
          <button
            className="flex-1 rounded-[14px] bg-[var(--accent)] px-4 py-4 text-[15px] font-medium text-[var(--accent-text)] transition active:scale-[0.98] active:opacity-90"
            onClick={onRetry}
          >
            Try Again
          </button>
          <button
            className="flex-1 rounded-[14px] border-[1.5px] border-[var(--border)] bg-[var(--bg-card)] px-4 py-4 text-[15px] font-medium text-[var(--text-primary)] transition active:scale-[0.98] active:bg-[var(--bg-muted)]"
            onClick={onHome}
          >
            Home
          </button>
        </section>
      </div>
    </div>
  );
}
