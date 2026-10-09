-- 1. Agregar columna role a profiles
alter table public.profiles
  add column if not exists role text not null default 'user'
  check (role in ('user', 'admin', 'staff'));

-- 2. Actualizar politicas RLS
drop policy if exists "Users can view their own profile" on public.profiles;
drop policy if exists "Admins can view all profiles" on public.profiles;
drop policy if exists "Admins can update all profiles" on public.profiles;

-- Usuarios ven su propio perfil
create policy "Users can view their own profile"
  on public.profiles for select to authenticated
  using (auth.uid() = id);

-- Admins ven todos los perfiles
create policy "Admins can view all profiles"
  on public.profiles for select to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Admins pueden actualizar cualquier perfil
create policy "Admins can update all profiles"
  on public.profiles for update to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- 3. Funcion helper para verificar si el usuario actual es admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;
