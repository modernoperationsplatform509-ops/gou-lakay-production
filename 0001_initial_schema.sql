-- Gou Lakay Production: première structure de données.
-- Les politiques RLS restent fermées par défaut; ne pas exposer de données avant
-- d'avoir ajouté et testé des politiques précises par rôle et par utilisateur.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  preferred_language text not null default 'fr' check (preferred_language in ('fr','ht','en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin','orders','products_stock','finance','content','partners')),
  created_at timestamptz not null default now(),
  unique(user_id, role)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_fr text not null,
  name_ht text,
  name_en text,
  description_fr text,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  format_label text not null,
  price_htg numeric(12,2),
  price_usd numeric(12,2),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.ambassadors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  ambassador_code text unique not null,
  status text not null default 'pending' check (status in ('pending','active','suspended','closed')),
  country text,
  department text,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_reference text unique not null,
  customer_name text not null,
  customer_phone text not null,
  currency text not null check (currency in ('HTG','USD')),
  status text not null default 'received' check (status in ('received','verification','confirmed','preparing','shipped','out_for_delivery','delivered','cancelled')),
  payment_status text not null default 'unverified' check (payment_status in ('unverified','partial','paid','refunded')),
  ambassador_code text references public.ambassadors(ambassador_code),
  subtotal numeric(12,2) not null default 0,
  delivery_fee numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  variant_id uuid not null references public.product_variants(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0)
);

create table if not exists public.commission_rules (
  id uuid primary key default gen_random_uuid(),
  ambassador_id uuid references public.ambassadors(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  rate_percent numeric(5,2) not null check (rate_percent >= 0 and rate_percent <= 100),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.commissions (
  id uuid primary key default gen_random_uuid(),
  ambassador_id uuid not null references public.ambassadors(id),
  order_id uuid not null references public.orders(id),
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null check (currency in ('HTG','USD')),
  status text not null default 'pending' check (status in ('pending','validated','paid','reversed')),
  created_at timestamptz not null default now(),
  unique(ambassador_id, order_id)
);

create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  reason text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.admin_roles enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.ambassadors enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.commission_rules enable row level security;
alter table public.commissions enable row level security;
alter table public.audit_log enable row level security;

-- Important: aucune politique permissive n'est créée dans cette première migration.
-- Les accès resteront bloqués jusqu'à l'ajout de politiques validées et testées.
