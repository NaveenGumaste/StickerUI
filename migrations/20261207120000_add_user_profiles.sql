-- StickerUI Creator Profiles Migration for AWS Amplify (Gen 3) PostgreSQL
-- Stores public-safe creator profile metadata, 3D avatar selection, interests,
-- and verified external links (.com website, GitHub, Medium) with strict RLS.

create table if not exists public.user_profiles (
  owner_id text primary key default auth.uid(),
  handle text not null unique,
  avatar_id text not null default 'milo',
  full_name text not null default '',
  role_title text not null default '',
  bio text not null default '',
  age integer,
  gender text not null default '',
  pronouns text not null default '',
  location text not null default '',
  hobbies text[] not null default '{}'::text[],
  skills text[] not null default '{}'::text[],
  favorite_tools text[] not null default '{}'::text[],
  website_url text not null default '',
  github_url text not null default '',
  medium_url text not null default '',
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_profiles_handle_format check (handle ~ '^[a-z0-9][a-z0-9-]{2,31}$'),
  constraint user_profiles_avatar_id_valid check (
    avatar_id in (
      'milo', 'clara', 'leo', 'priya',
      'soren', 'amara', 'kenji', 'sofia',
      'theo', 'zara', 'mateo', 'hana',
      'arthur', 'nadia', 'devon', 'elena',
      'rohan', 'chloe', 'sam', 'mei'
    )
  ),
  constraint user_profiles_full_name_len check (char_length(full_name) <= 80),
  constraint user_profiles_role_len check (char_length(role_title) <= 80),
  constraint user_profiles_bio_len check (char_length(bio) <= 240),
  constraint user_profiles_age_range check (age is null or (age >= 13 and age <= 120)),
  constraint user_profiles_gender_len check (char_length(gender) <= 40),
  constraint user_profiles_pronouns_len check (char_length(pronouns) <= 32),
  constraint user_profiles_location_len check (char_length(location) <= 80),
  constraint user_profiles_hobbies_cap check (coalesce(array_length(hobbies, 1), 0) <= 12),
  constraint user_profiles_skills_cap check (coalesce(array_length(skills, 1), 0) <= 12),
  constraint user_profiles_tools_cap check (coalesce(array_length(favorite_tools, 1), 0) <= 12),
  constraint user_profiles_website_com check (
    website_url = ''
    or (
      char_length(website_url) <= 200
      and website_url ~* '^https://([a-z0-9-]+\.)+com([/?#].*)?$'
    )
  ),
  constraint user_profiles_github_url check (
    github_url = ''
    or (
      char_length(github_url) <= 120
      and github_url ~* '^https://github\.com/[a-z0-9][a-z0-9-]{0,38}/?$'
    )
  ),
  constraint user_profiles_medium_url check (
    medium_url = ''
    or (
      char_length(medium_url) <= 160
      and medium_url ~* '^https://([a-z0-9-]+\.)?medium\.com(/.*)?$'
    )
  )
);

create index if not exists idx_user_profiles_handle on public.user_profiles (handle);
create index if not exists idx_user_profiles_public_updated on public.user_profiles (is_public, updated_at desc);

alter table public.user_profiles enable row level security;

grant select on public.user_profiles to anon, authenticated;
grant insert, update, delete on public.user_profiles to authenticated;

drop policy if exists "Public profiles are readable by everyone" on public.user_profiles;
create policy "Public profiles are readable by everyone"
  on public.user_profiles
  for select
  to anon, authenticated
  using (is_public = true or (select auth.uid()) = owner_id);

drop policy if exists "Authenticated users can create their own profile" on public.user_profiles;
create policy "Authenticated users can create their own profile"
  on public.user_profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can update their own profile" on public.user_profiles;
create policy "Owners can update their own profile"
  on public.user_profiles
  for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can delete their own profile" on public.user_profiles;
create policy "Owners can delete their own profile"
  on public.user_profiles
  for delete
  to authenticated
  using ((select auth.uid()) = owner_id);
