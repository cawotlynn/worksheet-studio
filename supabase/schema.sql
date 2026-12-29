-- Lesson & Worksheet Studio: run once in Supabase > SQL Editor, for a new project.
-- Already have the table? Run migrations/002_syllabus_update.sql instead.
--
-- Each visitor signs in anonymously (no login form), so every row has an owner
-- and people can only see and delete their own worksheets.
-- Also turn on: Authentication > Sign In / Providers > Allow anonymous sign-ins.

create table public.worksheets (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title          text not null check (char_length(title) between 1 and 300),
  subject        text not null check (subject in (
                   'Mathematics', 'Additional Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology',
                   'English', 'Bahasa Melayu', 'Mandarin', 'Geography', 'History')),
  grade          text not null check (grade ~ '^(Primary [1-6]|Form [1-5])$'),
  topic          text not null check (char_length(topic) between 1 and 1000),
  difficulty     text not null check (difficulty in ('Easy', 'Medium', 'Challenge')),
  question_count smallint not null check (question_count between 1 and 30),
  source         text not null default 'generated' check (source in ('generated', 'sample')),
  -- The full worksheet JSON, plus settings: { language, topics }.
  content        jsonb not null check (jsonb_typeof(content -> 'questions') is not distinct from 'array'),
  created_at     timestamptz not null default now()
);

-- Library list: my worksheets, newest first, optionally for one subject.
create index worksheets_user_created_idx on public.worksheets (user_id, created_at desc);
create index worksheets_user_subject_idx on public.worksheets (user_id, subject, created_at desc);

alter table public.worksheets enable row level security;

revoke all on public.worksheets from anon, authenticated;
grant select, insert, delete on public.worksheets to authenticated;

create policy "Read own worksheets" on public.worksheets
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Save own worksheets" on public.worksheets
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Delete own worksheets" on public.worksheets
  for delete to authenticated using ((select auth.uid()) = user_id);
