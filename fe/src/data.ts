const QUOTES = [
  { text: 'Discipline is choosing what you want most over what you want now.', source: 'Abraham Lincoln' },
  { text: 'Success is the sum of small efforts repeated day in and day out.', source: 'Robert Collier' },
  { text: 'The expert in anything was once a beginner.', source: 'Helen Hayes' },
  { text: 'Do not stop when you are tired. Stop when you are done.', source: 'Anonymous' },
] as const;

export function getRandomQuote() {
  const index = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[index];
}
