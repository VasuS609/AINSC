import { useState, useEffect } from 'react';
import type { Question, AnswerRecord, EntityId } from '../types';

interface Props {
  questions: Question[];
  subjectLabel: string;
  onComplete: (answers: AnswerRecord[]) => void;
  onQuit: () => void;
}

type AnswerState = 'idle' | 'correct' | 'wrong';

export function QuizScreen({ questions, subjectLabel, onComplete, onQuit }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [pickedId, setPickedId] = useState<EntityId | null>(null);
  const [state, setState] = useState<AnswerState>('idle');

  const question = questions[index];
  const total = questions.length;
  const progress = total > 0 ? (index / total) * 100 : 0;
  const hasAnswered = state !== 'idle';
  const correctOption = question.options.find((o) => o.isCorrect);

  useEffect(() => {
    setPickedId(null);
    setState('idle');
  }, [index]);

  const handlePick = (optionId: EntityId) => {
    if (hasAnswered) return;
    setPickedId(optionId);

    const picked = question.options.find((o) => o.id === optionId)!;
    const correct = correctOption!;
    const isCorrect = picked.isCorrect;

    setState(isCorrect ? 'correct' : 'wrong');

    const record: AnswerRecord = {
      questionId: question.id,
      questionText: question.text,
      chosenOptionId: optionId,
      chosenOptionText: picked.text,
      correctOptionText: correct.text,
      isCorrect,
      topic: question.topic,
    };

    setAnswers((prev) => [...prev, record]);
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      onComplete([...answers]);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const getDifficultyTag = (difficulty?: string) => {
    if (difficulty === 'easy') return 'bg-[var(--success-bg)] text-[var(--success)]';
    if (difficulty === 'hard') return 'bg-[var(--danger-bg)] text-[var(--danger)]';
    return 'bg-[var(--tag-bg)] text-[var(--tag-text)]';
  };

  const getOptionClass = (optionId: EntityId) => {
    const base =
      'fade-up flex w-full items-center gap-3.5 rounded-[14px] border-[1.5px] px-4 py-4 text-left transition duration-150';

    if (state === 'idle') {
      return `${base} border-[var(--border)] bg-[var(--bg-card)] active:scale-[0.98] active:bg-[var(--bg-muted)]`;
    }

    if (optionId === pickedId) {
      return state === 'correct'
        ? `${base} border-[var(--success-border)] bg-[var(--success-bg)]`
        : `${base} border-[var(--danger-border)] bg-[var(--danger-bg)]`;
    }

    const opt = question.options.find((o) => o.id === optionId);
    if (state === 'wrong' && opt?.isCorrect) {
      return `${base} border-[var(--success-border)] bg-[var(--success-bg)]`;
    }

    return `${base} border-[var(--border)] bg-[var(--bg-card)] opacity-45`;
  };

  const getOptionLetterClass = (optionId: EntityId) => {
    if (state !== 'idle' && optionId === pickedId) {
      return state === 'correct'
        ? 'bg-[var(--success)] text-white'
        : 'bg-[var(--danger)] text-white';
    }

    const opt = question.options.find((o) => o.id === optionId);
    if (state === 'wrong' && opt?.isCorrect) {
      return 'bg-[var(--success)] text-white';
    }

    return 'bg-[var(--bg-muted)] text-[var(--text-secondary)]';
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-[var(--bg)]">
      <header className="flex items-center gap-3 px-6 pb-3 pt-5">
        <button
          className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-secondary)] transition active:bg-[var(--danger-bg)] active:text-[var(--danger)]"
          onClick={onQuit}
          aria-label="Quit quiz"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="flex-1 text-center">
          <span className="font-display text-[22px] font-bold text-[var(--text-primary)]">{index + 1}</span>
          <span className="text-sm text-[var(--text-muted)]"> / {total}</span>
        </div>

        <div className="max-w-[90px] text-right text-xs leading-[1.3] text-[var(--text-muted)]">{subjectLabel}</div>
      </header>

      <div className="mx-6 h-[3px] overflow-hidden rounded-full bg-[var(--border)]">
        <div className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <main className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-6 [-webkit-overflow-scrolling:touch]">
        <div className="fade-up rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-6" key={question.id}>
          <p className="mb-3.5 font-display text-[19px] leading-[1.6] text-[var(--text-primary)]">{question.text}</p>
          {question.difficulty && (
            <span
              className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] ${getDifficultyTag(
                question.difficulty,
              )}`}
            >
              {question.difficulty}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2.5">
          {question.options.map((opt, i) => (
            <button
              key={opt.id}
              className={getOptionClass(opt.id)}
              onClick={() => handlePick(opt.id)}
              disabled={hasAnswered}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <span
                className={`inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition ${getOptionLetterClass(
                  opt.id,
                )}`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 text-[15px] leading-[1.4] text-[var(--text-primary)]">{opt.text}</span>
              {hasAnswered && opt.id === pickedId && (
                <span
                  className={`inline-flex h-7 w-7 flex-shrink-0 items-center justify-center ${
                    state === 'correct' ? 'text-[var(--success)]' : 'text-[var(--danger)]'
                  }`}
                  aria-hidden
                >
                  {state === 'correct' ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  )}
                </span>
              )}
              {hasAnswered && state === 'wrong' && opt.isCorrect && (
                <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center text-[var(--success)]" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>

        {hasAnswered && (
          <div
            className={`fade-up flex items-start gap-3 rounded-[14px] border px-[18px] py-[14px] ${
              state === 'correct'
                ? 'border-[var(--success-border)] bg-[var(--success-bg)]'
                : 'border-[var(--danger-border)] bg-[var(--danger-bg)]'
            }`}
          >
            <span
              className={`mt-0.5 text-base font-bold ${
                state === 'correct' ? 'text-[var(--success)]' : 'text-[var(--danger)]'
              }`}
              aria-hidden
            >
              {state === 'correct' ? '✓' : '✗'}
            </span>
            <span className="text-sm leading-[1.5] text-[var(--text-primary)]">
              {state === 'correct' ? 'Correct!' : `Correct answer: ${correctOption?.text}`}
            </span>
          </div>
        )}
      </main>

      {hasAnswered && (
        <div className="fade-up border-t border-[var(--border)] bg-[var(--bg)] px-6 pb-9 pt-4">
          <button
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[14px] bg-[var(--accent)] px-6 py-[18px] text-base font-medium text-[var(--accent-text)] shadow-[var(--shadow-md)] transition active:scale-[0.98] active:opacity-90"
            onClick={handleNext}
          >
            {index + 1 >= total ? 'See Results' : 'Next Question'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
