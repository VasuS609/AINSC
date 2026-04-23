import { useMemo } from 'react';
import type { AnswerRecord } from '../types';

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
  const total = answers.length;
  const correct = answers.filter((answer) => answer.isCorrect).length;
  const incorrect = total - correct;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  const weakArea = useMemo(() => getWeakArea(answers), [answers]);
  const grade = getGrade(percentage);

  const ringClass =
    grade.color === 'success'
      ? 'border-(--success) bg-(--success-bg)'
      : grade.color === 'medium'
        ? 'border-(--accent) bg-(--accent-light)'
        : grade.color === 'warn'
          ? 'border-(--warn) bg-(--warn-bg)'
          : 'border-(--danger) bg-(--danger-bg)';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-(--bg)">
      <div className="flex flex-1 flex-col gap-8 overflow-y-auto px-6 pb-12 pt-8 [-webkit-overflow-scrolling:touch]">
        <section className="fade-up flex flex-col items-center gap-3">
          <div className={`mb-1 flex h-[130px] w-[130px] items-baseline justify-center rounded-full border-[5px] ${ringClass}`}>
            <span className="font-display text-[46px] font-bold leading-none text-(--text-primary)">{percentage}</span>
            <span className="ml-0.5 text-xl text-(--text-secondary)">%</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-(--text-primary)">{grade.label}</h2>
          <p className="text-[13px] uppercase tracking-[0.08em] text-(--text-muted)">{subjectLabel}</p>

          <div className="mt-2 flex w-full items-center rounded-[14px] border border-(--border) bg-(--bg-card) py-4">
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-(--text-primary)">{total}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Attempted</span>
            </div>
            <div className="h-9 w-px bg-(--border)" />
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-(--success)">{correct}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Correct</span>
            </div>
            <div className="h-9 w-px bg-(--border)" />
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="font-display text-[28px] font-bold leading-none text-(--danger)">{incorrect}</span>
              <span className="text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Wrong</span>
            </div>
          </div>
        </section>

        {weakArea && (
          <section className="fade-up" style={{ animationDelay: '0.08s' }}>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-(--text-muted)">Weak Area</p>
            <div className="flex items-start gap-3.5 rounded-[14px] border border-(--danger-border) bg-(--danger-bg) px-[18px] py-4">
              <span className="text-xl">⚑</span>
              <div>
                <p className="mb-0.5 text-xs text-(--text-muted)">Focus on this topic</p>
                <p className="text-base font-medium capitalize text-(--text-primary)">{weakArea.replace(/-/g, ' ')}</p>
              </div>
            </div>
          </section>
        )}

        <section className="fade-up" style={{ animationDelay: '0.12s' }}>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-(--text-muted)">Answer Review</p>
          <div className="flex flex-col gap-2.5">
            {answers.map((answer, index) => (
              <div
                key={answer.questionId}
                className={`fade-up rounded-[14px] border p-4 ${
                  answer.isCorrect
                    ? 'border-(--success-border) bg-(--success-bg)'
                    : 'border-(--danger-border) bg-(--danger-bg)'
                }`}
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.06em] text-(--text-muted)">Q{index + 1}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white ${
                      answer.isCorrect ? 'bg-(--success)' : 'bg-(--danger)'
                    }`}
                  >
                    {answer.isCorrect ? 'Correct' : 'Wrong'}
                  </span>
                </div>
                <p className="mb-3 text-sm leading-[1.5] text-(--text-primary)">{answer.questionText}</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="pt-0.5 text-xs text-(--text-muted)">Your answer</span>
                    <span
                      className={`text-right text-[13px] font-medium leading-[1.4] ${
                        answer.isCorrect ? 'text-(--success)' : 'text-(--danger)'
                      }`}
                    >
                      {answer.chosenOptionText}
                    </span>
                  </div>
                  {!answer.isCorrect && (
                    <div className="flex items-start justify-between gap-3">
                      <span className="pt-0.5 text-xs text-(--text-muted)">Correct answer</span>
                      <span className="text-right text-[13px] font-medium leading-[1.4] text-(--success)">
                        {answer.correctOptionText}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-up flex gap-3" style={{ animationDelay: '0.16s' }}>
          <button
            className="flex-1 rounded-[14px] bg-(--accent) px-4 py-4 text-[15px] font-medium text-(--accent-text) transition active:scale-[0.98] active:opacity-90"
            onClick={onRetry}
          >
            Try Again
          </button>
          <button
            className="flex-1 rounded-[14px] border-[1.5px] border-(--border) bg-(--bg-card) px-4 py-4 text-[15px] font-medium text-(--text-primary) transition active:scale-[0.98] active:bg-(--bg-muted)"
            onClick={onHome}
          >
            Home
          </button>
        </section>
      </div>
    </div>
  );
}
