-- profiles must not be readable by anon (RLS already blocks rows, but revoke the
-- table grant so it isn't exposed in the GraphQL schema pre-sign-in).
revoke all on public.profiles from anon;

-- handle_new_user is a trigger function; it should not be a public RPC endpoint.
-- The trigger still fires (runs as table owner); only direct RPC calls are removed.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
