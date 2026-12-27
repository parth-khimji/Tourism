create table admin_account (
  id integer primary key check (id = 1),
  username text not null unique,
  password_salt text not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table admin_sessions (
  token_hash text primary key,
  admin_id integer not null references admin_account(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index admin_sessions_expires_idx on admin_sessions(expires_at);

create table admin_login_limits (
  id integer primary key check (id = 1),
  attempts integer not null default 0,
  window_start timestamptz not null default now()
);

insert into admin_login_limits (id) values (1);
