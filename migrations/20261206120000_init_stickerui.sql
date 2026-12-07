-- StickerUI Initial PostgreSQL Schema for AWS Amplify (Gen 3)
-- Uses bigint identity primary keys, text owner_id with auth.uid() default,
-- strict Row Level Security, and SECURITY DEFINER RPCs with set search_path = ''.

-- 1. Shareable & Remixable Sticker Kits
create table if not exists public.sticker_kits (
  id bigint generated always as identity primary key,
  slug text not null unique,
  owner_id text not null default auth.uid(),
  creator_name text not null default '',
  title text not null,
  description text not null default '',
  tags text[] not null default '{}'::text[],
  stickers jsonb not null default '[]'::jsonb,
  remix_count integer not null default 0,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sticker_kits_slug_format check (slug ~ '^[a-z0-9][a-z0-9-]{2,79}$'),
  constraint sticker_kits_title_len check (char_length(trim(title)) between 1 and 100),
  constraint sticker_kits_desc_len check (char_length(description) <= 400),
  constraint sticker_kits_stickers_array check (jsonb_typeof(stickers) = 'array' and jsonb_array_length(stickers) between 1 and 60),
  constraint sticker_kits_remix_nonneg check (remix_count >= 0)
);

-- 2. Shareable Interactive Sticker Canvases
create table if not exists public.sticker_canvases (
  id bigint generated always as identity primary key,
  slug text not null unique,
  owner_id text not null default auth.uid(),
  creator_name text not null default '',
  title text not null,
  template text not null default 'blank',
  background text not null default '#ffffff',
  items jsonb not null default '[]'::jsonb,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sticker_canvases_slug_format check (slug ~ '^[a-z0-9][a-z0-9-]{2,79}$'),
  constraint sticker_canvases_title_len check (char_length(trim(title)) between 1 and 100),
  constraint sticker_canvases_template_valid check (
    template in (
      'portfolio',
      'changelog',
      'readme',
      'portfolio-hero',
      'changelog-card',
      'readme-header',
      'blank'
    )
  ),
  constraint sticker_canvases_bg_hex check (background ~ '^#[0-9a-fA-F]{6}$'),
  constraint sticker_canvases_items_array check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 40)
);

-- 3. Aggregate Anonymous Copy Telemetry per Sticker
create table if not exists public.sticker_stats (
  sticker_id text primary key,
  copy_count integer not null default 0,
  tsx_copies integer not null default 0,
  svg_copies integer not null default 0,
  html_copies integer not null default 0,
  updated_at timestamptz not null default now(),
  constraint sticker_stats_id_len check (char_length(trim(sticker_id)) between 1 and 80)
);

-- Indexes on owner_id, slug, created_at desc, and remix_count desc
create index if not exists idx_sticker_kits_owner_id on public.sticker_kits (owner_id);
create index if not exists idx_sticker_kits_slug on public.sticker_kits (slug);
create index if not exists idx_sticker_kits_created_at_desc on public.sticker_kits (created_at desc);
create index if not exists idx_sticker_kits_remix_count_desc on public.sticker_kits (remix_count desc);

create index if not exists idx_sticker_canvases_owner_id on public.sticker_canvases (owner_id);
create index if not exists idx_sticker_canvases_slug on public.sticker_canvases (slug);
create index if not exists idx_sticker_canvases_created_at_desc on public.sticker_canvases (created_at desc);

create index if not exists idx_sticker_stats_copy_count_desc on public.sticker_stats (copy_count desc);

-- Enable Row-Level Security on all 3 tables
alter table public.sticker_kits enable row level security;
alter table public.sticker_canvases enable row level security;
alter table public.sticker_stats enable row level security;

-- Base table grants
grant select on public.sticker_kits to anon, authenticated;
grant insert, update, delete on public.sticker_kits to authenticated;

grant select on public.sticker_canvases to anon, authenticated;
grant insert, update, delete on public.sticker_canvases to authenticated;

revoke insert, update, delete on public.sticker_stats from anon, authenticated;
grant select on public.sticker_stats to anon, authenticated;

-- RLS Policies: sticker_kits
drop policy if exists "Public kits are readable by everyone" on public.sticker_kits;
create policy "Public kits are readable by everyone"
  on public.sticker_kits
  for select
  to anon, authenticated
  using (is_public = true or (select auth.uid()) = owner_id);

drop policy if exists "Authenticated users can create their own kits" on public.sticker_kits;
create policy "Authenticated users can create their own kits"
  on public.sticker_kits
  for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can update their own kits" on public.sticker_kits;
create policy "Owners can update their own kits"
  on public.sticker_kits
  for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can delete their own kits" on public.sticker_kits;
create policy "Owners can delete their own kits"
  on public.sticker_kits
  for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

-- RLS Policies: sticker_canvases
drop policy if exists "Public canvases are readable by everyone" on public.sticker_canvases;
create policy "Public canvases are readable by everyone"
  on public.sticker_canvases
  for select
  to anon, authenticated
  using (is_public = true or (select auth.uid()) = owner_id);

drop policy if exists "Authenticated users can create their own canvases" on public.sticker_canvases;
create policy "Authenticated users can create their own canvases"
  on public.sticker_canvases
  for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can update their own canvases" on public.sticker_canvases;
create policy "Owners can update their own canvases"
  on public.sticker_canvases
  for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can delete their own canvases" on public.sticker_canvases;
create policy "Owners can delete their own canvases"
  on public.sticker_canvases
  for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

-- RLS Policies: sticker_stats (read-only directly; writes exclusively via RPC)
drop policy if exists "Sticker stats are publicly readable" on public.sticker_stats;
create policy "Sticker stats are publicly readable"
  on public.sticker_stats
  for select
  to anon, authenticated
  using (true);

-- SECURITY DEFINER RPC: Increment aggregate sticker copy telemetry safely
create or replace function public.record_sticker_copy(
  p_sticker_id text,
  p_format text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id text := trim(coalesce(p_sticker_id, ''));
  v_fmt text := lower(trim(coalesce(p_format, '')));
begin
  if char_length(v_id) < 1 or char_length(v_id) > 80 then
    raise exception 'Invalid sticker_id';
  end if;

  if v_fmt not in ('tsx', 'svg', 'html') then
    raise exception 'Invalid export format';
  end if;

  insert into public.sticker_stats (
    sticker_id,
    copy_count,
    tsx_copies,
    svg_copies,
    html_copies,
    updated_at
  )
  values (
    v_id,
    1,
    case when v_fmt = 'tsx' then 1 else 0 end,
    case when v_fmt = 'svg' then 1 else 0 end,
    case when v_fmt = 'html' then 1 else 0 end,
    now()
  )
  on conflict (sticker_id) do update
  set
    copy_count = public.sticker_stats.copy_count + 1,
    tsx_copies = public.sticker_stats.tsx_copies + (case when v_fmt = 'tsx' then 1 else 0 end),
    svg_copies = public.sticker_stats.svg_copies + (case when v_fmt = 'svg' then 1 else 0 end),
    html_copies = public.sticker_stats.html_copies + (case when v_fmt = 'html' then 1 else 0 end),
    updated_at = now();
end;
$$;

revoke all on function public.record_sticker_copy(text, text) from public;
grant execute on function public.record_sticker_copy(text, text) to anon, authenticated;

-- SECURITY DEFINER RPC: Increment kit remix counter safely
create or replace function public.increment_kit_remix(
  p_slug text
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_slug text := trim(coalesce(p_slug, ''));
  v_next integer;
begin
  if char_length(v_slug) < 3 or char_length(v_slug) > 80 then
    return 0;
  end if;

  update public.sticker_kits
  set
    remix_count = remix_count + 1,
    updated_at = now()
  where slug = v_slug
    and is_public = true
  returning remix_count into v_next;

  return coalesce(v_next, 0);
end;
$$;

revoke all on function public.increment_kit_remix(text) from public;
grant execute on function public.increment_kit_remix(text) to anon, authenticated;
