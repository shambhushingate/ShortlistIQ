-- ShortlistIQ core schema for Insforge PostgreSQL

create table if not exists jobs (
  id text primary key,
  title text not null,
  description text not null,
  skills_required text[] not null default '{}',
  experience_level text not null,
  applicants integer not null default 0,
  status text not null default 'Open'
);

create table if not exists candidates (
  id text primary key,
  name text not null,
  email text not null unique,
  role text not null,
  skills text[] not null default '{}',
  experience_years integer not null default 0,
  match_score integer not null default 0,
  status text not null default 'Applied',
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}'
);

create table if not exists applications (
  id text primary key,
  candidate_id text not null references candidates(id),
  job_id text not null references jobs(id),
  stage text not null default 'Applied',
  updated_at date not null default current_date
);

insert into jobs (id, title, description, skills_required, experience_level, applicants, status)
values
  ('j1', 'Senior Frontend Engineer', 'Build performant React dashboards and design systems.', '{React,TypeScript,Tailwind,Testing}', 'Senior', 42, 'Open'),
  ('j2', 'AI Product Manager', 'Lead AI-assisted hiring workflows and experimentation.', '{Product,LLMs,Analytics}', 'Mid-Senior', 25, 'Open')
on conflict (id) do nothing;

insert into candidates (id, name, email, role, skills, experience_years, match_score, status, strengths, weaknesses)
values
  ('c1', 'Aisha Khan', 'aisha@example.com', 'Senior Frontend Engineer', '{React,TypeScript,Tailwind,Jest}', 6, 91, 'Shortlisted', '{"Strong UI architecture","Performance optimization"}', '{"Limited backend depth"}'),
  ('c2', 'Rahul Verma', 'rahul@example.com', 'AI Product Manager', '{Roadmapping,Prompting,SQL,Experimentation}', 5, 84, 'Interview', '{"Data-driven PM","Cross-functional communication"}', '{"Hands-on coding limited"}')
on conflict (id) do nothing;
