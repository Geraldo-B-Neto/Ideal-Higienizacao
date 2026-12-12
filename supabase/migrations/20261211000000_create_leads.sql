-- Pedidos de orçamento enviados pelo site.
-- Aplicar: SQL Editor do Supabase (colar e rodar) ou `supabase db push` com a CLI.

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 120),
  phone       text not null check (phone ~ '^[0-9]{10,13}$'),
  service     text check (char_length(service) <= 60),
  message     text check (char_length(message) <= 1000),
  source      text not null default 'site' check (char_length(source) <= 60),
  status      text not null default 'novo' check (status in ('novo', 'em_contato', 'fechado', 'perdido'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- RLS: visitantes (chave publishable) só podem INSERIR.
-- Ler, editar e apagar fica para o painel do Supabase / usuários autenticados da equipe.
alter table public.leads enable row level security;

revoke all on public.leads from anon, authenticated;
grant insert (name, phone, service, message, source) on public.leads to anon, authenticated;

drop policy if exists "Visitantes podem enviar orçamento" on public.leads;
create policy "Visitantes podem enviar orçamento"
  on public.leads
  for insert
  to anon, authenticated
  with check (status = 'novo');
