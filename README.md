# Lesson & Worksheet Studio

Creates printable worksheets with answer keys for tutors teaching Malaysian students, from Primary 1 to Form 5. Worksheets can be in English, Chinese or both, and can target what a particular student finds hard. Built for weekly volunteer sessions with Ajar-Ajar Malaysia.

## Run it

```bash
npm install
npm run dev
```

It starts in **demo mode**, which returns prepared worksheets. To have worksheets written for any topic, copy `.env.example` to `.env.local`, add a `GEMINI_API_KEY` from Google AI Studio, and restart.

To turn on the library:

1. In Supabase, run `supabase/schema.sql` in the SQL Editor. If you already have the table, run `supabase/migrations/002_syllabus_update.sql` instead.
2. Turn on Authentication > Sign In / Providers > Allow anonymous sign-ins.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to `.env.local` and restart.

| Command | What it does |
| --- | --- |
| `npm test` | Tests the API, demo samples, refining, syllabus and library search |
| `npm run build` | Type-checks and builds for production |

## How it works

```
api/generate.ts        Writes a worksheet, or returns a sample in demo mode
api/refine.ts          Makes one requested change to a worksheet
api/status.ts          Says whether the site is live or in demo mode
server/gemini.ts       Prompt, model call, output validation, one retry
server/samples/        Prepared bilingual worksheets for demo mode
shared/syllabus.ts     Subjects and topics for each level
shared/worksheet.ts    Zod schemas and types used by both browser and server
src/components/        Form, printable sheet, loading and empty states
src/lib/library.ts     Save, list, open and delete worksheets in Supabase
supabase/schema.sql    worksheets table with row level security
```

- **One schema.** The Zod schema in `shared/worksheet.ts` produces the TypeScript types, the JSON Schema sent to the model, and the check on its reply.
- **Model output is not trusted.** Replies must have the right number of questions, and multiple choice answers must match an option. A bad reply is retried once, then reported as an error. The facts are not verified, so tutors should read the answer key before class.
- **Two languages, one worksheet.** Bilingual worksheets carry a translation beside each piece of text. English, Bahasa Melayu and Mandarin worksheets keep their questions in the language being taught.
- **Student notes are not kept.** They are sent to the model with the request, and are never printed or saved.
- **The API key stays on the server.** It is only read inside the Vercel function.
- **Each visitor has a private library.** The first save creates an anonymous Supabase account, and row level security limits every query to its owner. The trade-off is that a library belongs to one browser: clearing site data loses access to it.
- **Printing uses CSS.** `@media print` leaves only the sheet, sized for A4, and follows the answer key toggle.

## Syllabus

Topics follow KSSR (2017 revision) and KSSM. Kurikulum Persekolahan 2027 starts with Year 1 and Form 1 in January 2027, so those two levels will need new topic lists in `shared/syllabus.ts`.

## Deploy

Import the repository in Vercel and add `GEMINI_API_KEY` under Environment Variables, or leave it out for demo mode. Add the two `VITE_SUPABASE_*` variables to include the library. Vite reads them at build time, so redeploy after changing them.
