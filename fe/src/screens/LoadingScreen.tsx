interface Props {
  subject: string;
}

export function LoadingScreen({ subject }: Props) {
  return (
    <div className="flex min-h-dvh items-center justify-center px-6" style={{ backgroundColor: 'var(--bg)' }}>
      <div
        className="fade-in flex flex-col items-center gap-4 rounded-[20px] border px-10 py-9"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border)',
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div
          aria-hidden
          className="h-11 w-11 animate-spin rounded-full border-[3px]"
          style={{ borderColor: 'var(--border)', borderTopColor: 'var(--accent)' }}
        />
        <p className="font-display text-2xl font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>
          Loading {subject}
        </p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Preparing your questions...
        </p>
      </div>
    </div>
  );
}
