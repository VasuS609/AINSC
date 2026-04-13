import type { Subject, Question } from '../types';

// ─── Subjects (topics) ────────────────────────────────────────────────────────

export const SUBJECTS: Subject[] = [
  {
    id: 'naval-orientation',
    label: 'Naval Orientation',
    icon: '⚓',
    description: 'History, ranks, and naval tradition',
  },
  {
    id: 'seamanship',
    label: 'Seamanship',
    icon: '🧭',
    description: 'Knots, tides, navigation basics',
  },
  {
    id: 'naval-warfare',
    label: 'Naval Warfare',
    icon: '🛡️',
    description: 'Tactics, strategy, and weapons',
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: '📡',
    description: 'Signals, codes, and radio',
  },
  {
    id: 'general-science',
    label: 'General Science',
    icon: '🔬',
    description: 'Physics, chemistry, and biology',
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    icon: '📐',
    description: 'Arithmetic, algebra, and geometry',
  },
  {
    id: 'english',
    label: 'English',
    icon: '📖',
    description: 'Grammar, vocabulary, and comprehension',
  },
  {
    id: 'current-affairs',
    label: 'Current Affairs',
    icon: '🌏',
    description: 'India and world events',
  },
];

// ─── Motivational quotes ──────────────────────────────────────────────────────

export const QUOTES = [
  {
    text: 'You are only entitled to the action, never to its fruits.',
    source: 'Bhagavad Gita',
  },
  {
    text: 'Arise, awake, and stop not till the goal is reached.',
    source: 'Swami Vivekananda',
  },
  {
    text: 'The more you sweat in peace, the less you bleed in war.',
    source: 'Norman Schwarzkopf',
  },
  {
    text: 'Strength does not come from physical capacity. It comes from an indomitable will.',
    source: 'Mahatma Gandhi',
  },
  {
    text: 'Do not pray for easy lives. Pray to be stronger men.',
    source: 'John F. Kennedy',
  },
  {
    text: 'It does not matter how slowly you go as long as you do not stop.',
    source: 'Confucius',
  },
  {
    text: 'Service to the nation is the highest form of courage.',
    source: 'Indian Navy',
  },
];

export const getRandomQuote = () =>
  QUOTES[Math.floor(Math.random() * QUOTES.length)];

// ─── Mock questions (used when backend is not available) ──────────────────────
// Replace with real API calls once backend is ready

export const MOCK_QUESTIONS: Record<string, Question[]> = {
  'naval-orientation': [
    {
      id: 1,
      text: 'What is the motto of the Indian Navy?',
      order: 1,
      topic: 'naval-orientation',
      difficulty: 'easy',
      options: [
        { id: 1, text: 'Sham No Varunah', emoji: '', isCorrect: true, order: 1 },
        { id: 2, text: 'Jai Hind', emoji: '', isCorrect: false, order: 2 },
        { id: 3, text: 'Service Before Self', emoji: '', isCorrect: false, order: 3 },
        { id: 4, text: 'Touch the Sky with Glory', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 2,
      text: 'INS Vikramaditya is a type of which vessel?',
      order: 2,
      topic: 'naval-orientation',
      difficulty: 'easy',
      options: [
        { id: 5, text: 'Submarine', emoji: '', isCorrect: false, order: 1 },
        { id: 6, text: 'Aircraft Carrier', emoji: '', isCorrect: true, order: 2 },
        { id: 7, text: 'Destroyer', emoji: '', isCorrect: false, order: 3 },
        { id: 8, text: 'Frigate', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 3,
      text: 'The Chief of Naval Staff holds the rank of:',
      order: 3,
      topic: 'naval-orientation',
      difficulty: 'medium',
      options: [
        { id: 9, text: 'Vice Admiral', emoji: '', isCorrect: false, order: 1 },
        { id: 10, text: 'Admiral of the Fleet', emoji: '', isCorrect: false, order: 2 },
        { id: 11, text: 'Admiral', emoji: '', isCorrect: true, order: 3 },
        { id: 12, text: 'Rear Admiral', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 4,
      text: 'Which day is celebrated as Navy Day in India?',
      order: 4,
      topic: 'naval-orientation',
      difficulty: 'easy',
      options: [
        { id: 13, text: 'August 15', emoji: '', isCorrect: false, order: 1 },
        { id: 14, text: 'December 4', emoji: '', isCorrect: true, order: 2 },
        { id: 15, text: 'January 26', emoji: '', isCorrect: false, order: 3 },
        { id: 16, text: 'October 8', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 5,
      text: 'Where is the headquarters of the Western Naval Command?',
      order: 5,
      topic: 'naval-orientation',
      difficulty: 'medium',
      options: [
        { id: 17, text: 'Chennai', emoji: '', isCorrect: false, order: 1 },
        { id: 18, text: 'Kochi', emoji: '', isCorrect: false, order: 2 },
        { id: 19, text: 'Visakhapatnam', emoji: '', isCorrect: false, order: 3 },
        { id: 20, text: 'Mumbai', emoji: '', isCorrect: true, order: 4 },
      ],
    },
    {
      id: 6,
      text: 'The Indian Navy was established in which year?',
      order: 6,
      topic: 'naval-orientation',
      difficulty: 'medium',
      options: [
        { id: 21, text: '1947', emoji: '', isCorrect: false, order: 1 },
        { id: 22, text: '1950', emoji: '', isCorrect: false, order: 2 },
        { id: 23, text: '1934', emoji: '', isCorrect: true, order: 3 },
        { id: 24, text: '1962', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 7,
      text: 'What does INS stand for?',
      order: 7,
      topic: 'naval-orientation',
      difficulty: 'easy',
      options: [
        { id: 25, text: 'Indian Naval Ship', emoji: '', isCorrect: true, order: 1 },
        { id: 26, text: 'India Navy Station', emoji: '', isCorrect: false, order: 2 },
        { id: 27, text: 'International Naval Ship', emoji: '', isCorrect: false, order: 3 },
        { id: 28, text: 'Indian Naval Service', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 8,
      text: 'Which colour uniform do Indian Naval officers wear for formal occasions?',
      order: 8,
      topic: 'naval-orientation',
      difficulty: 'easy',
      options: [
        { id: 29, text: 'Khaki', emoji: '', isCorrect: false, order: 1 },
        { id: 30, text: 'Olive Green', emoji: '', isCorrect: false, order: 2 },
        { id: 31, text: 'White', emoji: '', isCorrect: true, order: 3 },
        { id: 32, text: 'Blue', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 9,
      text: 'Operation Trident in 1971 was carried out by the Indian Navy against which country?',
      order: 9,
      topic: 'naval-orientation',
      difficulty: 'hard',
      options: [
        { id: 33, text: 'China', emoji: '', isCorrect: false, order: 1 },
        { id: 34, text: 'Sri Lanka', emoji: '', isCorrect: false, order: 2 },
        { id: 35, text: 'Pakistan', emoji: '', isCorrect: true, order: 3 },
        { id: 36, text: 'Bangladesh', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 10,
      text: 'Which is the first indigenously built aircraft carrier of India?',
      order: 10,
      topic: 'naval-orientation',
      difficulty: 'hard',
      options: [
        { id: 37, text: 'INS Vikrant (R11)', emoji: '', isCorrect: false, order: 1 },
        { id: 38, text: 'INS Vikramaditya', emoji: '', isCorrect: false, order: 2 },
        { id: 39, text: 'INS Vikrant (IAC-1)', emoji: '', isCorrect: true, order: 3 },
        { id: 40, text: 'INS Viraat', emoji: '', isCorrect: false, order: 4 },
      ],
    },
  ],
  'seamanship': [
    {
      id: 101,
      text: 'What knot is used to secure a rope to a post or ring?',
      order: 1,
      topic: 'seamanship',
      difficulty: 'easy',
      options: [
        { id: 101, text: 'Bowline', emoji: '', isCorrect: false, order: 1 },
        { id: 102, text: 'Clove Hitch', emoji: '', isCorrect: true, order: 2 },
        { id: 103, text: 'Sheet Bend', emoji: '', isCorrect: false, order: 3 },
        { id: 104, text: 'Reef Knot', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 102,
      text: 'The anchor used commonly in Indian Navy ships is:',
      order: 2,
      topic: 'seamanship',
      difficulty: 'medium',
      options: [
        { id: 105, text: 'Danforth Anchor', emoji: '', isCorrect: false, order: 1 },
        { id: 106, text: 'Mushroom Anchor', emoji: '', isCorrect: false, order: 2 },
        { id: 107, text: 'Bower Anchor', emoji: '', isCorrect: true, order: 3 },
        { id: 108, text: 'Kedge Anchor', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 103,
      text: 'What is a "fathom" equal to?',
      order: 3,
      topic: 'seamanship',
      difficulty: 'easy',
      options: [
        { id: 109, text: '3 feet', emoji: '', isCorrect: false, order: 1 },
        { id: 110, text: '4 feet', emoji: '', isCorrect: false, order: 2 },
        { id: 111, text: '6 feet', emoji: '', isCorrect: true, order: 3 },
        { id: 112, text: '8 feet', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 104,
      text: 'The port side of a ship is which direction?',
      order: 4,
      topic: 'seamanship',
      difficulty: 'easy',
      options: [
        { id: 113, text: 'Right when facing forward', emoji: '', isCorrect: false, order: 1 },
        { id: 114, text: 'Left when facing forward', emoji: '', isCorrect: true, order: 2 },
        { id: 115, text: 'Towards the bow', emoji: '', isCorrect: false, order: 3 },
        { id: 116, text: 'Towards the stern', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 105,
      text: 'What is the term for the front of a ship?',
      order: 5,
      topic: 'seamanship',
      difficulty: 'easy',
      options: [
        { id: 117, text: 'Stern', emoji: '', isCorrect: false, order: 1 },
        { id: 118, text: 'Keel', emoji: '', isCorrect: false, order: 2 },
        { id: 119, text: 'Bow', emoji: '', isCorrect: true, order: 3 },
        { id: 120, text: 'Hull', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 106,
      text: 'A "knot" as a unit of speed equals:',
      order: 6,
      topic: 'seamanship',
      difficulty: 'medium',
      options: [
        { id: 121, text: '1 mile per hour', emoji: '', isCorrect: false, order: 1 },
        { id: 122, text: '1 nautical mile per hour', emoji: '', isCorrect: true, order: 2 },
        { id: 123, text: '1 km per hour', emoji: '', isCorrect: false, order: 3 },
        { id: 124, text: '1.5 km per hour', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 107,
      text: 'What is the purpose of a sea anchor?',
      order: 7,
      topic: 'seamanship',
      difficulty: 'medium',
      options: [
        { id: 125, text: 'To stop the ship permanently', emoji: '', isCorrect: false, order: 1 },
        { id: 126, text: 'To slow the ship and keep bow into wind/waves', emoji: '', isCorrect: true, order: 2 },
        { id: 127, text: 'To mark a position', emoji: '', isCorrect: false, order: 3 },
        { id: 128, text: 'To attach to a dock', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 108,
      text: 'Which instrument measures water depth?',
      order: 8,
      topic: 'seamanship',
      difficulty: 'medium',
      options: [
        { id: 129, text: 'Barometer', emoji: '', isCorrect: false, order: 1 },
        { id: 130, text: 'Sextant', emoji: '', isCorrect: false, order: 2 },
        { id: 131, text: 'Echo Sounder', emoji: '', isCorrect: true, order: 3 },
        { id: 132, text: 'Compass', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 109,
      text: 'The highest point of a ship\'s mast is called:',
      order: 9,
      topic: 'seamanship',
      difficulty: 'hard',
      options: [
        { id: 133, text: 'Crow\'s Nest', emoji: '', isCorrect: false, order: 1 },
        { id: 134, text: 'Truck', emoji: '', isCorrect: true, order: 2 },
        { id: 135, text: 'Top', emoji: '', isCorrect: false, order: 3 },
        { id: 136, text: 'Yardarm', emoji: '', isCorrect: false, order: 4 },
      ],
    },
    {
      id: 110,
      text: 'Greenwich Meridian is at which longitude?',
      order: 10,
      topic: 'seamanship',
      difficulty: 'easy',
      options: [
        { id: 137, text: '90° East', emoji: '', isCorrect: false, order: 1 },
        { id: 138, text: '180°', emoji: '', isCorrect: false, order: 2 },
        { id: 139, text: '0°', emoji: '', isCorrect: true, order: 3 },
        { id: 140, text: '45° West', emoji: '', isCorrect: false, order: 4 },
      ],
    },
  ],
};

// Fill remaining subjects with placeholder questions
const makeGenericQuestions = (topic: string, count = 10): Question[] =>
  Array.from({ length: count }, (_, i) => ({
    id: 1000 + i,
    text: `Sample question ${i + 1} for ${topic}. This will be replaced with real questions from the backend.`,
    order: i + 1,
    topic,
    difficulty: (['easy', 'medium', 'hard'] as const)[i % 3],
    options: [
      { id: 4000 + i * 4, text: 'Option A', emoji: '', isCorrect: i % 4 === 0, order: 1 },
      { id: 4001 + i * 4, text: 'Option B', emoji: '', isCorrect: i % 4 === 1, order: 2 },
      { id: 4002 + i * 4, text: 'Option C', emoji: '', isCorrect: i % 4 === 2, order: 3 },
      { id: 4003 + i * 4, text: 'Option D', emoji: '', isCorrect: i % 4 === 3, order: 4 },
    ],
  }));

['naval-warfare', 'communication', 'general-science', 'mathematics', 'english', 'current-affairs'].forEach(
  (topic) => {
    MOCK_QUESTIONS[topic] = makeGenericQuestions(topic);
  }
);

export const getQuestionsForSubject = (
  subjectId: string,
  count: number,
  difficulty: string
): Question[] => {
  const all = MOCK_QUESTIONS[subjectId] ?? [];
  const filtered =
    difficulty === 'all' ? all : all.filter((q) => q.difficulty === difficulty);
  const pool = filtered.length >= count ? filtered : all; // fallback to all if not enough filtered
  // Shuffle and take count
  return [...pool].sort(() => Math.random() - 0.5).slice(0, count);
};
