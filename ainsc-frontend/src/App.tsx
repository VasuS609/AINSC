import { useState, useCallback } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { HomeScreen } from './screens/HomeScreen';
import { SubjectScreen } from './screens/SubjectScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultScreen } from './screens/ResultScreen';
import { LoadingScreen } from './screens/LoadingScreen';
import { fetchQuestions } from './services/api';
import type { Subject, Difficulty, QuestionCount, Question, AnswerRecord } from './types';

// ─── Screen names — the app's entire navigation lives here ────────────────────
type Screen = 'home' | 'subject' | 'loading' | 'quiz' | 'result';

interface QuizState {
  subject: Subject;
  difficulty: Difficulty;
  count: QuestionCount;
  questions: Question[];
  answers: AnswerRecord[];
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [quizState, setQuizState] = useState<Partial<QuizState>>({});

  // ─── Navigate to subject picker ───────────────────────────────────────────
  const goToSubjects = useCallback(() => setScreen('subject'), []);

  // ─── User selected subject + settings → fetch questions ──────────────────
  const startQuiz = useCallback(
    async (subject: Subject, difficulty: Difficulty, count: QuestionCount) => {
      setQuizState({ subject, difficulty, count });
      setScreen('loading');

      try {
        const questions = await fetchQuestions(subject.id, count, difficulty);
        setQuizState((prev) => ({ ...prev, questions }));
        setScreen('quiz');
      } catch (err) {
        console.error('Failed to load questions:', err);
        // In case of error, go back to subject screen
        setScreen('subject');
        alert('Could not load questions. Please try again.');
      }
    },
    []
  );

  // ─── Quiz completed → show results ───────────────────────────────────────
  const onQuizComplete = useCallback((answers: AnswerRecord[]) => {
    setQuizState((prev) => ({ ...prev, answers }));
    setScreen('result');
  }, []);

  // ─── Retry same quiz ──────────────────────────────────────────────────────
  const onRetry = useCallback(() => {
    const { subject, difficulty, count } = quizState;
    if (subject && difficulty && count) {
      startQuiz(subject, difficulty, count);
    }
  }, [quizState, startQuiz]);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <ThemeProvider>
      {screen === 'home' && (
        <HomeScreen onStart={goToSubjects} />
      )}

      {screen === 'subject' && (
        <SubjectScreen
          onBack={() => setScreen('home')}
          onStart={startQuiz}
        />
      )}

      {screen === 'loading' && (
        <LoadingScreen subject={quizState.subject?.label ?? 'questions'} />
      )}

      {screen === 'quiz' && quizState.questions && quizState.subject && (
        <QuizScreen
          questions={quizState.questions}
          subjectLabel={quizState.subject.label}
          onComplete={onQuizComplete}
          onQuit={() => setScreen('subject')}
        />
      )}

      {screen === 'result' && quizState.answers && quizState.subject && (
        <ResultScreen
          answers={quizState.answers}
          subjectLabel={quizState.subject.label}
          onRetry={onRetry}
          onHome={() => setScreen('home')}
        />
      )}
    </ThemeProvider>
  );
}
