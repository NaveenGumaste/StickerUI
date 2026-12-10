-- Relax profile URL constraints to support http:// and https:// URLs across any valid TLD (.com, .in, .cv, .dev, etc.) and subpaths.

alter table public.user_profiles
  drop constraint if exists user_profiles_website_com,
  drop constraint if exists user_profiles_website_url,
  drop constraint if exists user_profiles_github_url,
  drop constraint if exists user_profiles_medium_url;

alter table public.user_profiles
  add constraint user_profiles_website_url check (
    website_url = ''
    or (
      char_length(website_url) <= 200
      and website_url ~* '^https?://([a-z0-9-]+\.)+(xn--[a-z0-9]{2,}|[a-z]{2,24})(:[0-9]{1,5})?([/?#].*)?$'
    )
  ),
  add constraint user_profiles_github_url check (
    github_url = ''
    or (
      char_length(github_url) <= 200
      and github_url ~* '^https?://([a-z0-9-]+\.)+(xn--[a-z0-9]{2,}|[a-z]{2,24})(:[0-9]{1,5})?([/?#].*)?$'
    )
  ),
  add constraint user_profiles_medium_url check (
    medium_url = ''
    or (
      char_length(medium_url) <= 200
      and medium_url ~* '^https?://([a-z0-9-]+\.)+(xn--[a-z0-9]{2,}|[a-z]{2,24})(:[0-9]{1,5})?([/?#].*)?$'
    )
  );
