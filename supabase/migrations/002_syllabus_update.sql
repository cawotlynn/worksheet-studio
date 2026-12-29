-- Run once in Supabase > SQL Editor if you created the table before the
-- syllabus update. New projects only need schema.sql.
-- Keeps every saved worksheet. "Secondary 1-5" is renamed to "Form 1-5".

begin;

alter table public.worksheets
  drop constraint if exists worksheets_subject_check,
  drop constraint if exists worksheets_grade_check,
  drop constraint if exists worksheets_topic_check,
  drop constraint if exists worksheets_question_count_check;

update public.worksheets
  set grade = replace(grade, 'Secondary', 'Form')
  where grade like 'Secondary %';

alter table public.worksheets
  add constraint worksheets_subject_check check (subject in (
    'Mathematics', 'Additional Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology',
    'English', 'Bahasa Melayu', 'Mandarin', 'Geography', 'History')),
  add constraint worksheets_grade_check check (grade ~ '^(Primary [1-6]|Form [1-5])$'),
  add constraint worksheets_topic_check check (char_length(topic) between 1 and 1000),
  add constraint worksheets_question_count_check check (question_count between 1 and 30);

commit;
