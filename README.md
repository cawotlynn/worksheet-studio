# Lesson & Worksheet Studio

Printable, syllabus-based worksheets with answer keys for Malaysian tutors, in English, 中文 or both.

**[Try the live demo](https://worksheet-studio-six.vercel.app)** (no sign-up needed)

![React](https://img.shields.io/badge/React_19-1E1B4B?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?logo=tailwindcss&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase-1C1C1C?logo=supabase&logoColor=3FCF8E)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
[![MIT licence](https://img.shields.io/badge/licence-MIT-7C6FF6)](LICENSE)

![Create screen with the worksheet form and three starter cards](docs/screenshots/hero.png)

I volunteer as a tutor with Ajar-Ajar Malaysia, and built this to make weekly lesson prep faster.

## Features

- **Malaysian syllabus:** KSSR and KSSM topics for Primary 1–6 and Form 1–5, across 11 subjects. Pick up to 8 topics, add your own, and choose 1–30 questions.
- **Three language modes:** English, 中文, or bilingual with the translation under each line. Bahasa Melayu worksheets offer BM, 中文 and BM + 中文.
- **Clean PDF export:** prints to A4 in black and grey, with or without the answer key.
- **Made for one student:** describe what a student finds hard, or tap a common weakness. Notes are never printed or saved.
- **Refine bar:** ask for a change such as "Make Q3 harder", and undo it if you don't like it.
- **Private library:** save, search, filter, reopen and delete worksheets without creating an account.

| Bilingual worksheet with answer key | Saved library |
| --- | --- |
| ![Bilingual fractions worksheet showing answers and explanations in English and Chinese](docs/screenshots/bilingual-worksheet.png) | ![Library listing four saved worksheets with subject badges](docs/screenshots/library.png) |

## AI Live and Demo Mode

The live site runs in **AI Live** mode: Gemini writes each worksheet, usually in 20–40 seconds. The API key is stored as a server-side secret and is never sent to the browser.

Without `GEMINI_API_KEY`, the app runs in **Demo Mode**. It uses bilingual samples written in advance, one for each subject. Samples can't follow custom topics or student notes, and the app says so when that happens.

Automated tests cover the Gemini integration using simulated model replies.

## Run it locally

Requires Node.js 22.12 or later.

```bash
git clone https://github.com/cawotlynn/worksheet-studio.git
cd worksheet-studio
npm install
npm run dev
```

That is enough for Demo Mode. For the library or AI generation, copy `.env.example` to `.env.local`, fill in what you need, and restart:

| Variable | Needed for | Notes |
| --- | --- | --- |
| `GEMINI_API_KEY` | AI generation | Server only. Never add a `VITE_` prefix. |
| `GEMINI_MODEL` | Optional | Overrides the default model. |
| `VITE_SUPABASE_URL` | Library | Safe in the browser. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Library | Safe in the browser. Never use the secret or `service_role` key. |

To set up Supabase:

1. Run one file in the SQL Editor:
   - **New project:** [`supabase/schema.sql`](supabase/schema.sql)
   - **Table from an earlier version:** [`supabase/migrations/002_syllabus_update.sql`](supabase/migrations/002_syllabus_update.sql)
2. Turn on **Authentication > Sign In / Providers > Allow anonymous sign-ins**.

Run `npm test` for the tests and `npm run build` for a type-checked production build.

## How it works

```
src/                   React app: form, printable sheet and library
api/                   Vercel functions: generate, refine and status
server/                Gemini prompts, reply checks and demo samples
shared/                Syllabus and Zod schemas used by both sides
supabase/              Table, row level security and migration
```

- **One schema:** a single Zod schema produces the TypeScript types, the JSON Schema sent to Gemini, and the check on its reply.
- **Checked replies:** the question count must be right and each multiple choice answer must match an option. A bad reply is retried once, then reported as an error.
- **Private by default:** the first save creates an anonymous Supabase user, and row level security limits every query to its owner. The trade-off is that clearing browser data loses access to that library.

## Curriculum disclaimer

This is an independent project, not affiliated with the Ministry of Education. Check topic lists against official textbooks, and read AI-written answers before class.

Topics follow KSSR and KSSM. Kurikulum Persekolahan 2027 replaces them in stages, starting with Year 1 and Form 1 in January 2027, so those two levels will need new lists in [`shared/syllabus.ts`](shared/syllabus.ts).

## Licence

[MIT](LICENSE)
