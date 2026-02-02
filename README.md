# React JS Boilerplate with Supabase

## Relevant Folders to consider

```
./src
├── App.jsx
├── index.css
└── main.jsx
```

## Steps to get started

### Requirements

- `node`
- `npm`

### Running Local Development Setup

#### React

```bash
npm install # For installing pre-req packages found in package.json

npm run dev
```

#### Supabase

```bash
npm install @supabase/supabase-js
```

1. Create a new project by logging in into SupaBase
2. Create a new SQL with SQL Editor

```sql
create table if not exists public.todos (
  id uuid primary key default uuid_generate_v4(),
  text text not null,
  created_at timestamp with time zone default now()
);
```

3. Disable RLS (Row Level Security)
4. Create a new policy

```sql
create policy "Public access for todos"
on public.todos
for all
using (true)
with check (true);
```

5. Copy URL from Data API under `Project Settings`
6. Paste it in `line 6` in `App.jsx`
7. Copy `anon` key from API Keys under Legacy Anon
8. Paste in in `line 7` in `App.jsx`

> Visit http://localhost:5173
> Check for updated data in Table Editor under SupaBase dashboard
