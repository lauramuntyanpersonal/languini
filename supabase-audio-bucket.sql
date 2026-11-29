-- Public storage bucket for pronunciation audio clips.
-- The Edge Function writes clips here with the service key; anyone can read them by address.
-- Safe to run more than once.
insert into storage.buckets (id, name, public)
values ('pronunciations', 'pronunciations', true)
on conflict (id) do nothing;
