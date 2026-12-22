-- ============================================================================
-- Fiable — Espace entreprise v1 (à exécuter dans Supabase > SQL Editor)
-- Date : 2026-12-22
-- Contenu :
--   1. Colonne review_replies.kind : 'direct' (sous l'avis) ou 'public'
--      (affichée en tête du profil public)
--   2. Fonction RPC set_company_editor : enregistre les modifications du mode
--      éditeur (nom, secteur, ville, description, photo de profil, couverture)
-- Script idempotent : peut être relancé sans erreur.
-- ============================================================================

-- 1) Type de réponse ---------------------------------------------------------
alter table public.review_replies
  add column if not exists kind text not null default 'direct';

alter table public.review_replies
  drop constraint if exists review_replies_kind_check;

alter table public.review_replies
  add constraint review_replies_kind_check
  check (kind in ('direct', 'public'));

comment on column public.review_replies.kind is
  'direct = réponse affichée sous l’avis ; public = avis + réponse affichés en tête du profil public.';

-- Les réponses existantes (le cas échéant) restent des réponses directes.
update public.review_replies set kind = 'direct' where kind is null;


-- 2) Enregistrement du mode éditeur -----------------------------------------
create or replace function public.set_company_editor(
  p_company uuid,
  p_name text,
  p_sector text,
  p_city text,
  p_desc text,
  p_avatar text default null,
  p_cover text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_name text := btrim(coalesce(p_name, ''));
  v_sector text := btrim(coalesce(p_sector, ''));
  v_city text := btrim(coalesce(p_city, ''));
  v_desc text := btrim(coalesce(p_desc, ''));
  v_row public.companies%rowtype;
begin
  if v_uid is null then
    raise exception 'Connexion requise pour modifier votre entreprise.' using errcode = '42501';
  end if;

  if p_company is null then
    raise exception 'Entreprise introuvable.' using errcode = 'P0002';
  end if;

  if char_length(v_name) < 2 or char_length(v_name) > 60 then
    raise exception 'Le nom de l’entreprise doit contenir entre 2 et 60 caractères.';
  end if;

  if char_length(v_sector) < 2 or char_length(v_sector) > 30 then
    raise exception 'Le secteur d’activité doit contenir entre 2 et 30 caractères.';
  end if;

  if char_length(v_city) < 2 or char_length(v_city) > 30 then
    raise exception 'La ville doit contenir entre 2 et 30 caractères.';
  end if;

  if char_length(v_desc) > 280 then
    raise exception 'La description ne doit pas dépasser 280 caractères.';
  end if;

  if p_avatar is not null
     and (char_length(btrim(p_avatar)) = 0 or p_avatar !~* '^https://') then
    raise exception 'URL de photo de profil invalide.';
  end if;

  if p_cover is not null
     and (char_length(btrim(p_cover)) = 0 or p_cover !~* '^https://') then
    raise exception 'URL de photo de couverture invalide.';
  end if;

  update public.companies
     set name = v_name,
         sector = v_sector,
         city = v_city,
         description = nullif(v_desc, ''),
         avatar_url = coalesce(p_avatar, avatar_url),
         cover_url = coalesce(p_cover, cover_url)
   where id = p_company
     and owner_id = v_uid
  returning * into v_row;

  if not found then
    raise exception 'Vous ne pouvez modifier que votre propre entreprise.' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'ok', true,
    'id', v_row.id,
    'name', v_row.name,
    'sector', v_row.sector,
    'city', v_row.city,
    'description', v_row.description,
    'avatar_url', v_row.avatar_url,
    'cover_url', v_row.cover_url
  );
end;
$$;

revoke all on function public.set_company_editor(uuid, text, text, text, text, text, text) from public;
revoke all on function public.set_company_editor(uuid, text, text, text, text, text, text) from anon;
grant execute on function public.set_company_editor(uuid, text, text, text, text, text, text) to authenticated;

-- Recharge le cache du schéma PostgREST pour rendre la RPC immédiatement disponible.
notify pgrst, 'reload schema';
