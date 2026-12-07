-- Run once in Supabase → SQL Editor. Also enable: Authentication → Sign In / Providers → "Allow anonymous sign-ins".
create table if not exists saves(user_id uuid primary key references auth.users on delete cascade, data jsonb not null, updated_at timestamptz default now());
create table if not exists leaderboard(user_id uuid primary key references auth.users on delete cascade, name text not null check (char_length(name)<=20), money bigint default 0, cats int default 0, cafes int default 0, updated_at timestamptz default now());
alter table saves enable row level security;
alter table leaderboard enable row level security;
create policy "own save" on saves for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "lb read" on leaderboard for select using (true);
create policy "lb insert" on leaderboard for insert with check (auth.uid()=user_id);
create policy "lb update" on leaderboard for update using (auth.uid()=user_id) with check (auth.uid()=user_id);
