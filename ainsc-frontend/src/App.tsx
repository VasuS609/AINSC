import { useState, useCallback } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { HomeScreen } from './screens/HomeScreen';
import { SubjectScreen } from './screens/SubjectScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultScreen } from './screens/ResultScreen';
import { LoadingScreen } from './screens/LoadingScreen';
import { fetchQuestions } from './services/api';
import { SCREEN_NAMES } from './constants';
import { logger } from './utils/logger';
import type { Subject, Difficulty, QuestionCount, Question, AnswerRecord } from './types';

// ─── Type definitions ─────────────────────────────────────────────────────────
type Screen = (typeof SCREEN_NAMES)[keyof typeof SCREEN_NAMES];

interface QuizState {
  subject: Subject;
  difficulty: Difficulty;
  count: QuestionCount;
  questions: Question[];
  answers: AnswerRecord[];
}

/**
 * Main application component managing navigation and quiz state
 */
export default function App() {
  const [screen, setScreen] = useState<Screen>(SCREEN_NAMES.HOME as Screen);
  const [quizState, setQuizState] = useState<Partial<QuizState>>({});

  // ─── Navigation handlers ──────────────────────────────────────────────────
  const goToSubjects = useCallback(() => {
    logger.info('Navigating to subjects screen');
    setScreen(SCREEN_NAMES.SUBJECT as Screen);
  }, []);

  /**
   * Initiate quiz: fetch questions and transition to quiz screen
   */
  const startQuiz = useCallback(
    async (subject: Subject, difficulty: Difficulty, count: QuestionCount) => {
      logger.info('Starting quiz', { subject: subject.id, difficulty, count });
      setQuizState({ subject, difficulty, count });
      setScreen(SCREEN_NAMES.LOADING as Screen);

      try {
        const questions = await fetchQuestions(subject.id, count, difficulty);
        setQuizState((prev) => ({ ...prev, questions }));
        setScreen(SCREEN_NAMES.QUIZ as Screen);
        logger.info('Questions loaded successfully', { count: questions.length });
      } catch (err) {
        logger.error('Failed to load questions', err);
        setScreen(SCREEN_NAMES.SUBJECT as Screen);
        alert('Could not load questions. Please try again.');
      }
    },
    []
  );

  /**
   * Handle quiz completion and show results
   */
  const onQuizComplete = useCallback((answers: AnswerRecord[]) => {
    logger.info('Quiz completed', { correct: answers.filter((a) => a.isCorrect).length, total: answers.length });
    setQuizState((prev) => ({ ...prev, answers }));
    setScreen(SCREEN_NAMES.RESULT as Screen);
  }, []);

  /**
   * Retry the current quiz
   */
  const onRetry = useCallback(() => {
    const { subject, difficulty, count } = quizState;
    if (subject && difficulty && count) {
      logger.info('Retrying quiz');
      startQuiz(subject, difficulty, count);
    }
  }, [quizState, startQuiz]);


  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <ThemeProvider>
      {screen === SCREEN_NAMES.HOME && <HomeScreen onStart={goToSubjects} />}

      {screen === SCREEN_NAMES.SUBJECT && (
        <SubjectScreen
          onBack={() => setScreen(SCREEN_NAMES.HOME as Screen)}
          onStart={startQuiz}
        />
      )}

      {screen === SCREEN_NAMES.LOADING && (
        <LoadingScreen subject={quizState.subject?.label ?? 'questions'} />
      )}

      {screen === SCREEN_NAMES.QUIZ && quizState.questions && quizState.subject && (
        <QuizScreen
          questions={quizState.questions}
          subjectLabel={quizState.subject.label}
          onComplete={onQuizComplete}
          onQuit={() => setScreen(SCREEN_NAMES.SUBJECT as Screen)}
        />
      )}

      {screen === SCREEN_NAMES.RESULT && quizState.answers && quizState.subject && (
        <ResultScreen
          answers={quizState.answers}
          subjectLabel={quizState.subject.label}
          onRetry={onRetry}
          onHome={() => setScreen(SCREEN_NAMES.HOME as Screen)}
        />
      )}
    </ThemeProvider>
  );
}
