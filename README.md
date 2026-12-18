<img src="fe/src/assets/ship.png" align="right" width="110" alt="Naval ship">

# AINSC 2026

**A quiz app for Naval NCC cadets preparing for the All India Nau Sainik Camp.**

A cadet can practise a subject like Seamanship, see the correct answer after each attempt, and review every mistake before trying again. The question bank lives in PostgreSQL, so adding a subject takes a CSV import and no changes to the React app.

[Run locally](#run-locally) · [How it works](#how-it-works) · [Try the API](#try-the-api)

## A practice session

1. Pick a published subject, choose **Easy**, **Medium**, **Hard** or **All Levels**, and request **10, 20 or 50** questions.
2. Choose an answer. The app locks the choice and highlights the correct option immediately.
3. Review the score and compare each missed answer with the correct one. Retry with the same settings and shuffled questions and options.

## How it works

**Frontend** · React, TypeScript, Vite and Tailwind CSS<br>
**Backend** · Node.js, TypeScript, Zod and Vercel Functions<br>
**Data** · PostgreSQL and Prisma, with support for Supabase

| Stage | Implementation |
| --- | --- |
| Publish a subject | The [CSV importer](be/src/scripts/import-quiz-from-csv.ts) validates each row. Its Prisma path replaces the quiz, questions and options in one transaction, so a failed write rolls back the import. |
| Load a session | The [catalog](be/src/modules/quiz/quiz.repo.ts) lists published, non-archived quizzes. The [question query](be/src/modules/question/questions.repo.ts) filters by category and difficulty, then limits the result in PostgreSQL. |
| Shuffle answers | The [API client](fe/src/services/api.ts) uses Fisher–Yates to shuffle both questions and options. The [quiz screen](fe/src/screens/QuizScreen.tsx) tracks choices by ID, so moving an option does not change which answer is correct. |
| Review mistakes | The [results screen](fe/src/screens/ResultScreen.tsx) calculates the percentage and shows the selected and correct answers from the current session. |

Two design choices matter for practice. The server returns the newest matching questions first, so a retry can change the order while keeping the same set. The browser receives the answer key for immediate feedback, which makes this flow suitable for self-study. A graded exam would need to keep the key on the server.

The [local Node server](be/src/dev-server.ts) and [Vercel handlers](api) share the same backend services. A separate [submission service](be/src/modules/quiz/quiz.service.ts) supports saving attempts. The current [React flow](fe/src/App.tsx) keeps results in memory, so refreshing clears the session.

## Run locally

Use Node.js 22 LTS, npm and an empty PostgreSQL development database.

```bash
git clone https://github.com/VasuS609/AINSC.git
cd AINSC
cp .env.example .env
```

In the root `.env`, set `DATABASE_URL` and `DIRECT_URL` to your database connection string. For Supabase, use the pooled and direct connections respectively. Leave `VITE_API_URL` empty to use the Vite proxy. The default Prisma import needs no Supabase API keys.

```bash
npm install
npm --prefix fe install
npm --prefix be install
(cd be && npx prisma db push)
```

### Load a sample quiz

Save this as `sample.csv` in the repository root. Keep one subject per file. The first row’s `category_id` becomes the quiz slug used to fetch questions.

```csv
category_id,question,option_a,option_b,option_c,option_d,correct-option,difficulty
seamanship,What is the front of a ship called?,Stern,Bow,Port,Starboard,B,EASY
seamanship,Which side is port when facing the bow?,Left,Right,Forward,Aft,A,EASY
```

> [!WARNING]
> Importing replaces the existing quiz and questions for the matching slug. Use a fresh development database for this example.

```bash
npm --prefix be run import:quiz -- ../sample.csv
npm run dev
```

Open [localhost:5173](http://localhost:5173), choose **Seamanship → Easy → 10**, and answer both questions. The count is an upper limit. With this sample, one correct answer gives **50%**.

## Try the API

With the local server running, the first request lists subjects and the second returns the two sample questions with their options.

```bash
curl http://localhost:3000/api/quiz/subjects
curl "http://localhost:3000/api/questions?topic=seamanship&difficulty=easy&count=10"
```
