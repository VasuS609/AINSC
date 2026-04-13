import { useState, useEffect } from 'react';
import type { Question, AnswerRecord, EntityId } from '../types';
import styles from './QuizScreen.module.css';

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
  const [showNext, setShowNext] = useState(false);

  const question = questions[index];
  const total = questions.length;
  const progress = ((index) / total) * 100;

  // Reset per question
  useEffect(() => {
    setPickedId(null);
    setState('idle');
    setShowNext(false);
  }, [index]);

  const handlePick = (optionId: EntityId) => {
    if (state !== 'idle') return; // already answered
    setPickedId(optionId);

    const picked = question.options.find((o) => o.id === optionId)!;
    const correct = question.options.find((o) => o.isCorrect)!;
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
    setShowNext(true);
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      onComplete([...answers]);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const getOptionClass = (optionId: EntityId) => {
    if (state === 'idle') return styles.option;
    if (optionId === pickedId) {
      return `${styles.option} ${state === 'correct' ? styles.correct : styles.wrong}`;
    }
    // Show the correct answer in green when user got it wrong
    const opt = question.options.find((o) => o.id === optionId);
    if (state === 'wrong' && opt?.isCorrect) return `${styles.option} ${styles.correct}`;
    return `${styles.option} ${styles.dimmed}`;
  };

  return (
    <div className={styles.wrapper}>
      {/* Top bar */}
      <header className={styles.header}>
        <button className={styles.quit} onClick={onQuit} aria-label="Quit quiz">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className={styles.counter}>
          <span className={styles.counterCurrent}>{index + 1}</span>
          <span className={styles.counterTotal}> / {total}</span>
        </div>

        <div className={styles.subject}>{subjectLabel}</div>
      </header>

      {/* Progress bar */}
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      {/* Question */}
      <main className={styles.main}>
        <div className={styles.questionCard} key={question.id}>
          <p className={styles.questionText}>{question.text}</p>
          {question.difficulty && (
            <span className={`${styles.diffTag} ${styles[`diff_${question.difficulty}`]}`}>
              {question.difficulty}
            </span>
          )}
        </div>

        {/* Options */}
        <div className={styles.options}>
          {question.options.map((opt, i) => (
            <button
              key={opt.id}
              className={getOptionClass(opt.id)}
              onClick={() => handlePick(opt.id)}
              disabled={state !== 'idle'}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <span className={styles.optionLetter}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className={styles.optionText}>{opt.text}</span>
              {state !== 'idle' && opt.id === pickedId && (
                <span className={styles.optionIcon} aria-hidden>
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
              {state !== 'idle' && state === 'wrong' && opt.isCorrect && (
                <span className={styles.optionIcon} aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Feedback banner */}
        {state !== 'idle' && (
          <div className={`${styles.feedback} ${state === 'correct' ? styles.feedbackCorrect : styles.feedbackWrong}`}>
            <span className={styles.feedbackIcon} aria-hidden>
              {state === 'correct' ? '✓' : '✗'}
            </span>
            <span className={styles.feedbackText}>
              {state === 'correct' ? 'Correct!' : `Correct answer: ${question.options.find((o) => o.isCorrect)?.text}`}
            </span>
          </div>
        )}
      </main>

      {/* Next / Finish button */}
      {showNext && (
        <div className={styles.nextBar}>
          <button className={styles.nextBtn} onClick={handleNext}>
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
