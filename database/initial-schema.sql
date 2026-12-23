begin;

-- NTA Campus
-- Initial database schema
-- Version 0.2.0

create table public.profiles (
  id uuid primary key
    references auth.users(id) on delete cascade,
  display_name text not null,
  student_number text unique,
  preferred_language text not null default 'da',
  timezone text not null default 'Europe/Copenhagen',
  created_at timestamptz not null default now()
);

create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  version integer not null default 1,
  total_lessons integer not null
    check (total_lessons > 0),
  total_chapters integer not null
    check (total_chapters > 0),
  accredited boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null
    references public.programmes(id),
  code text not null,
  title text not null,
  description text,
  position integer not null
    check (position > 0),
  unique (programme_id, code),
  unique (programme_id, position)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null
    references public.modules(id),
  code text not null unique,
  title text not null,
  reading_assignment text not null,
  duration_minutes integer not null default 45
    check (duration_minutes > 0),
  position integer not null
    check (position > 0),
  objectives jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (module_id, position)
);

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.profiles(id) on delete cascade,
  programme_id uuid not null
    references public.programmes(id),
  status text not null default 'active'
    check (
      status in (
        'active',
        'paused',
        'completed',
        'withdrawn'
      )
    ),
  enrolled_at timestamptz not null default now(),
  unique (user_id, programme_id)
);

create table public.lesson_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.profiles(id) on delete cascade,
  lesson_id uuid not null
    references public.lessons(id),
  current_step integer not null default 1
    check (current_step between 1 and 6),
  status text not null default 'in_progress'
    check (
      status in (
        'in_progress',
        'paused',
        'completed'
      )
    ),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (id, user_id)
);

create table public.lesson_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  user_id uuid not null,
  role text not null
    check (role in ('user', 'assistant')),
  content text not null
    check (char_length(content) between 1 and 30000),
  step integer not null
    check (step between 1 and 6),
  created_at timestamptz not null default now(),
  foreign key (session_id, user_id)
    references public.lesson_sessions(id, user_id)
    on delete cascade
);

create table public.grades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.profiles(id) on delete cascade,
  lesson_id uuid not null
    references public.lessons(id),
  grade smallint not null
    check (grade in (-3, 0, 2, 4, 7, 10, 12)),
  points numeric(8,2) not null
    check (points >= 0),
  max_points numeric(8,2) not null
    check (max_points > 0),
  source text not null
    check (source in ('ai', 'manual', 'import')),
  feedback text,
  created_at timestamptz not null default now(),
  check (points <= max_points)
);

-- Indexes

create index lesson_sessions_user_idx
  on public.lesson_sessions(user_id);

create index lesson_messages_session_idx
  on public.lesson_messages(session_id, created_at);

create index grades_user_idx
  on public.grades(user_id);

create index enrollments_user_idx
  on public.enrollments(user_id);

-- Row Level Security

alter table public.profiles enable row level security;
alter table public.programmes enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_sessions enable row level security;
alter table public.lesson_messages enable row level security;
alter table public.grades enable row level security;

-- Remove broad default privileges.

revoke all on
  public.profiles,
  public.programmes,
  public.modules,
  public.lessons,
  public.enrollments,
  public.lesson_sessions,
  public.lesson_messages,
  public.grades
from anon, authenticated;

-- Authenticated read access.

grant select on
  public.profiles,
  public.programmes,
  public.modules,
  public.lessons,
  public.enrollments,
  public.lesson_sessions,
  public.lesson_messages,
  public.grades
to authenticated;

-- Personal data is accessible only by its owner.

create policy profiles_read_own
on public.profiles
for select to authenticated
using ((select auth.uid()) = id);

create policy enrollments_read_own
on public.enrollments
for select to authenticated
using ((select auth.uid()) = user_id);

create policy sessions_read_own
on public.lesson_sessions
for select to authenticated
using ((select auth.uid()) = user_id);

create policy messages_read_own
on public.lesson_messages
for select to authenticated
using ((select auth.uid()) = user_id);

create policy grades_read_own
on public.grades
for select to authenticated
using ((select auth.uid()) = user_id);

-- Shared curriculum content.

create policy programmes_read
on public.programmes
for select to authenticated
using (true);

create policy modules_read
on public.modules
for select to authenticated
using (true);

create policy lessons_read
on public.lessons
for select to authenticated
using (true);

-- Writes remain restricted to future validated
-- server-side operations.
-- Students cannot directly assign their own grades.

-- Generic curriculum seed

insert into public.programmes (
  code,
  title,
  total_lessons,
  total_chapters,
  accredited
)
values (
  'BT-2026/27',
  'Årskursus i bibelkundskab og kristen teologi',
  365,
  1189,
  false
);

insert into public.modules (
  programme_id,
  code,
  title,
  position
)
select
  id,
  'M01',
  'Bibelens fundament',
  1
from public.programmes
where code = 'BT-2026/27';

insert into public.lessons (
  module_id,
  code,
  title,
  reading_assignment,
  position
)
select
  id,
  'BT-M01-L01',
  'I begyndelsen skabte Gud',
  'Første Mosebog 1–3',
  1
from public.modules
where code = 'M01';

insert into public.lessons (
  module_id,
  code,
  title,
  reading_assignment,
  position
)
select
  id,
  'BT-M01-L02',
  'Kain, Abel og Noas ark',
  'Første Mosebog 4–7',
  2
from public.modules
where code = 'M01';

commit;
