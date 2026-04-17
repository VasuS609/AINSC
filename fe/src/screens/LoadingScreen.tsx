interface Props {
  subject: string;
}

export function LoadingScreen({ subject }: Props) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--bg)] px-6">
      <div className="fade-in flex flex-col items-center gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] px-10 py-9 shadow-[0_14px_40px_rgba(0,0,0,0.08)]">
        <div
          aria-hidden
          className="h-11 w-11 animate-spin rounded-full border-[3px] border-[var(--border)] border-t-[var(--accent)]"
        />
        <p className="font-display text-2xl font-semibold capitalize text-[var(--text-primary)]">Loading {subject}</p>
        <p className="text-sm text-[var(--text-muted)]">Preparing your questions...</p>
      </div>
    </div>
  );
}
