import { useEffect, useState } from 'react';
import type { Difficulty, QuestionCount, Subject } from '../types';
import { ThemeToggle } from '../components/ThemeToggle';
import { QUESTION_COUNT_OPTIONS } from '../constants/ui';
import { fetchSubjects } from '../services/api';

const LOADING_SUBJECTS = 'Loading subjects...';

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

export function SubjectScreen({ onBack, onStart }: Props) {
  const [difficulty, setDifficulty] = useState<Difficulty>('all');
  const [count, setCount] = useState<QuestionCount>(QUESTION_COUNT_OPTIONS[0]);
  const [selected, setSelected] = useState<Subject | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadSubjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const items = await fetchSubjects();
        if (!active) return;

        setSubjects(items);
      } catch (err) {
        if (!active) return;

        setError(err instanceof Error ? err.message : 'Unable to load subjects');
        setSubjects([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadSubjects();

    return () => {
      active = false;
    };
  }, []);

  const handleStart = () => {
    if (!selected) return;
    onStart(selected, difficulty, count);
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-[var(--bg)]">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-[var(--bg)] px-6 pt-5 backdrop-blur-sm">
        <button
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-secondary)] transition active:bg-[var(--border)]"
          aria-label="Go back"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
        <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">Practice</h2>
        <ThemeToggle />
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-0 pt-6 [-webkit-overflow-scrolling:touch]">
        <section className="mb-7">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">Difficulty</p>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                className={`rounded-full border px-4 py-2 text-[13px] transition ${
                  difficulty === d.value
                    ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-text)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
                onClick={() => setDifficulty(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-7">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">Questions</p>
          <div className="flex gap-2.5">
            {QUESTION_COUNT_OPTIONS.map((c) => (
              <button
                key={c}
                className={`flex-1 rounded-[10px] border-[1.5px] px-3 py-3 font-display text-xl font-medium transition ${
                  count === c
                    ? 'border-[var(--accent)] bg-[var(--accent-light)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
                onClick={() => setCount(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-7">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">Select Subject</p>
          {loading && <p className="rounded-[14px] border border-[var(--border)] bg-[var(--bg-card)] px-4 py-5 text-sm text-[var(--text-muted)]">{LOADING_SUBJECTS}</p>}

          {!loading && error && (
            <div className="rounded-[14px] border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-4 text-sm text-[var(--text-primary)]">
              {error}
            </div>
          )}

          {!loading && !error && subjects.length === 0 && (
            <div className="rounded-[14px] border border-[var(--border)] bg-[var(--bg-card)] px-4 py-4 text-sm text-[var(--text-muted)]">
              No subjects are available yet.
            </div>
          )}

          {!loading && !error && subjects.length > 0 && (
            <div className="flex flex-col gap-2.5">
              {subjects.map((s, i) => (
                <button
                  key={s.id}
                  className={`fade-up flex items-center gap-3.5 rounded-[14px] border-[1.5px] p-4 text-left transition active:scale-[0.98] ${
                    selected?.id === s.id
                      ? 'border-[var(--accent)] bg-[var(--accent-light)]'
                      : 'border-[var(--border)] bg-[var(--bg-card)] active:bg-[var(--bg-muted)]'
                  }`}
                  onClick={() => setSelected(s)}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <span
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] text-[26px] ${
                      selected?.id === s.id ? 'bg-[var(--accent-light)]' : 'bg-[var(--bg-muted)]'
                    }`}
                  >
                    {s.icon}
                  </span>
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="text-[15px] font-medium text-[var(--text-primary)]">{s.label}</span>
                    <span className="text-xs text-[var(--text-muted)]">{s.description}</span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {typeof s.questionCount === 'number' ? `${s.questionCount} questions` : 'Question count unavailable'}
                    </span>
                  </div>
                  {selected?.id === s.id && (
                    <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white" aria-hidden>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="sticky bottom-0 border-t border-[var(--border)] bg-[var(--bg)] px-6 pb-9 pt-4">
        <button
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-[14px] bg-[var(--accent)] px-6 py-[18px] text-base font-medium text-[var(--accent-text)] shadow-[var(--shadow-md)] transition active:scale-[0.98] active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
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
