# Ideal Higienização de Estofados

Site em **React + Vite** (JavaScript e CSS puro), com conteúdo no **Sanity** e pedidos de orçamento no **Supabase**.

## Rodar

```bash
npm install
npm run dev          # site em http://localhost:5173
npm run studio       # Sanity Studio em http://localhost:3333 (antes: cd studio && npm install)
```

As variáveis ficam em `.env.local` (modelo em `.env.example`).

## Estrutura

```
src/
  content/fallback.js     conteúdo local (usado enquanto o Sanity estiver vazio)
  content/queries.js      query GROQ única do site
  content/ContentContext  busca no Sanity e mescla com o conteúdo local
  lib/supabase.js         cliente Supabase
  services/leads.js       createLead() → tabela leads
  components/  pages/     interface
  styles/style.css        todo o CSS
studio/                   Sanity Studio (schemas em studio/schemaTypes)
supabase/migrations/      SQL da tabela leads (com RLS)
public/assets/            fotos locais
```

## Sanity

1. Libere o site no CORS do projeto: em sanity.io/manage → API → CORS origins, adicione
   `http://localhost:5173` e o domínio de produção (sem "Allow credentials").
2. Conteúdo inicial: `npm run studio:seed` gera `studio/seed/seed.json`; depois, em `studio/`,
   faça login (`npx sanity login`) e rode `npm run seed`. Rode o seed **uma vez só**: cada execução
   cria serviços, depoimentos e dicas novos.
3. Envie as fotos pelo Studio. Campo vazio no Sanity = o site usa o valor local.

## Supabase

1. Rode `supabase/migrations/20261211000000_create_leads.sql` no SQL Editor do projeto.
2. Use `createLead({ name, phone, service, message, source })` de `src/services/leads.js` num formulário.
   Visitantes só conseguem **inserir**; os pedidos aparecem no Table Editor.

## Deploy

É um SPA: configure o host para responder `index.html` em qualquer rota
(ex.: Vercel/Netlify "rewrite all to /index.html"), senão `/servicos/tapetes` dá 404 ao recarregar.
