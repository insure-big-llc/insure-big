-- RAG index schema (spec 0007). Run once in the Supabase SQL editor.
-- The ingest workflow writes chunks; the search sub workflow queries them.
-- A full rebuild writes new chunks with a new run_id, then deletes every other
-- run_id, so the index never sits empty between builds.

create extension if not exists vector;

-- One row per rebuild, for the swap and the error log.
create table if not exists ingest_runs (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'running' check (status in ('running', 'done', 'failed')),
  page_count integer,
  chunk_count integer,
  error text
);

-- One row per chunk. The embedding is a 1536 number fingerprint from
-- text-embedding-3-small.
create table if not exists chunks (
  id uuid primary key default gen_random_uuid(),
  source_url text not null,
  page_title text not null,
  section_heading text,
  chunk_text text not null,
  embedding vector(1536) not null,
  chunk_index integer not null default 0,
  run_id uuid not null references ingest_runs(id)
);

-- Lookups: chunks by page (for citations) and by run (for the swap).
create index if not exists chunks_source_url_idx on chunks (source_url);
create index if not exists chunks_run_id_idx on chunks (run_id);

-- Cosine similarity search. The <=> operator is cosine distance, so
-- 1 - cosine distance is cosine similarity (higher is more relevant).
create index if not exists chunks_embedding_idx on chunks using hnsw (embedding vector_cosine_ops);

-- The search used by the chat brain: top matches above a relevance floor.
create or replace function match_chunks(
  query_embedding vector(1536),
  match_count int default 5,
  match_threshold float default 0.7
)
returns table (
  id uuid,
  source_url text,
  page_title text,
  section_heading text,
  chunk_text text,
  similarity float
)
language sql stable
as $$
  select
    c.id,
    c.source_url,
    c.page_title,
    c.section_heading,
    c.chunk_text,
    1 - (c.embedding <=> query_embedding) as similarity
  from chunks c
  where 1 - (c.embedding <=> query_embedding) > match_threshold
  order by c.embedding <=> query_embedding
  limit match_count;
$$;
