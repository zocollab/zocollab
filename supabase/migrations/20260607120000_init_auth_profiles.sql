-- profiles: one row per auth user, created automatically on signup
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'creator' check (role in ('creator','brand')),
  phone text,
  display_name text,
  instagram_handle text,
  avatar_url text,
  category text,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Owner-scoped RLS (TO authenticated + ownership predicate)
create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
-- No INSERT policy for users: rows are created by the trigger below.

-- New public tables are no longer auto-exposed to the Data API -> grant explicitly
grant select, update on public.profiles to authenticated;

-- Auto-create a profile when an auth user is created; seed role from signup metadata
create function public.handle_new_user()
  returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, role, phone)
  values (new.id, coalesce(new.raw_user_meta_data->>'role','creator'), new.phone);
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- keep updated_at fresh (moddatetime extension is available)
create extension if not exists moddatetime schema extensions;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function extensions.moddatetime(updated_at);
