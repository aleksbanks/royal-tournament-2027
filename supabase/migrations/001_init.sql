-- Королевский турнир 2027
-- Таблицы, ограничения, RLS, атомарное назначение персонажа и seed-данные.

create extension if not exists pgcrypto;

create table if not exists public.guilds (
  id text primary key,
  name text not null
);

create table if not exists public.characters (
  id text primary key,
  guild_id text not null references public.guilds (id),
  name text not null,
  description text not null,
  artifact text not null,
  quest_title text not null,
  quest_description text not null,
  quest_conditions text not null,
  image_path text
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  character_id text not null unique references public.characters (id),
  session_token_hash text not null unique,
  created_at timestamptz not null default now(),
  constraint players_name_not_blank check (length(trim(name)) > 0),
  constraint players_name_length check (char_length(name) <= 40)
);

create index if not exists players_character_id_idx on public.players (character_id);
create index if not exists characters_guild_id_idx on public.characters (guild_id);

alter table public.guilds enable row level security;
alter table public.characters enable row level security;
alter table public.players enable row level security;

revoke all on table public.guilds from anon, authenticated, public;
revoke all on table public.characters from anon, authenticated, public;
revoke all on table public.players from anon, authenticated, public;

grant select, insert, update, delete on table public.guilds to service_role;
grant select, insert, update, delete on table public.characters to service_role;
grant select, insert, update, delete on table public.players to service_role;

create or replace function public.assign_character(
  p_player_name text,
  p_session_token_hash text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_trimmed_name text;
  v_existing jsonb;
  v_total integer;
  v_sun_count integer;
  v_moon_count integer;
  v_guild_id text;
  v_character_id text;
  v_player_id uuid;
  v_result jsonb;
begin
  v_trimmed_name := trim(both from coalesce(p_player_name, ''));

  if length(v_trimmed_name) = 0 then
    raise exception 'invalid_name';
  end if;

  if char_length(v_trimmed_name) > 40 then
    raise exception 'invalid_name';
  end if;

  if p_session_token_hash is null or length(p_session_token_hash) < 32 then
    raise exception 'invalid_session';
  end if;

  select jsonb_build_object(
    'player_id', p.id,
    'player_name', p.name,
    'character_id', c.id,
    'character_name', c.name,
    'description', c.description,
    'artifact', c.artifact,
    'quest_title', c.quest_title,
    'quest_description', c.quest_description,
    'quest_conditions', c.quest_conditions,
    'image_path', c.image_path,
    'guild_id', g.id,
    'guild_name', g.name,
    'already_assigned', true
  )
  into v_existing
  from public.players p
  join public.characters c on c.id = p.character_id
  join public.guilds g on g.id = c.guild_id
  where p.session_token_hash = p_session_token_hash;

  if v_existing is not null then
    return v_existing;
  end if;

  perform pg_advisory_xact_lock(87236401);

  select jsonb_build_object(
    'player_id', p.id,
    'player_name', p.name,
    'character_id', c.id,
    'character_name', c.name,
    'description', c.description,
    'artifact', c.artifact,
    'quest_title', c.quest_title,
    'quest_description', c.quest_description,
    'quest_conditions', c.quest_conditions,
    'image_path', c.image_path,
    'guild_id', g.id,
    'guild_name', g.name,
    'already_assigned', true
  )
  into v_existing
  from public.players p
  join public.characters c on c.id = p.character_id
  join public.guilds g on g.id = c.guild_id
  where p.session_token_hash = p_session_token_hash;

  if v_existing is not null then
    return v_existing;
  end if;

  select count(*) into v_total from public.players;

  if v_total >= 8 then
    raise exception 'tournament_full';
  end if;

  select count(*)
  into v_sun_count
  from public.players p
  join public.characters c on c.id = p.character_id
  where c.guild_id = 'golden-sun';

  select count(*)
  into v_moon_count
  from public.players p
  join public.characters c on c.id = p.character_id
  where c.guild_id = 'silver-moon';

  if v_sun_count >= 4 and v_moon_count >= 4 then
    raise exception 'tournament_full';
  end if;

  if v_sun_count < v_moon_count and v_sun_count < 4 then
    v_guild_id := 'golden-sun';
  elsif v_moon_count < v_sun_count and v_moon_count < 4 then
    v_guild_id := 'silver-moon';
  elsif v_sun_count < 4 and v_moon_count < 4 then
    v_guild_id := case when random() < 0.5 then 'golden-sun' else 'silver-moon' end;
  elsif v_sun_count < 4 then
    v_guild_id := 'golden-sun';
  else
    v_guild_id := 'silver-moon';
  end if;

  select c.id
  into v_character_id
  from public.characters c
  where c.guild_id = v_guild_id
    and not exists (
      select 1
      from public.players p
      where p.character_id = c.id
    )
  order by random()
  limit 1;

  if v_character_id is null then
    raise exception 'no_free_character';
  end if;

  insert into public.players (name, character_id, session_token_hash)
  values (v_trimmed_name, v_character_id, p_session_token_hash)
  returning id into v_player_id;

  select jsonb_build_object(
    'player_id', p.id,
    'player_name', p.name,
    'character_id', c.id,
    'character_name', c.name,
    'description', c.description,
    'artifact', c.artifact,
    'quest_title', c.quest_title,
    'quest_description', c.quest_description,
    'quest_conditions', c.quest_conditions,
    'image_path', c.image_path,
    'guild_id', g.id,
    'guild_name', g.name,
    'already_assigned', false
  )
  into v_result
  from public.players p
  join public.characters c on c.id = p.character_id
  join public.guilds g on g.id = c.guild_id
  where p.id = v_player_id;

  return v_result;
end;
$$;

revoke all on function public.assign_character(text, text) from public, anon, authenticated;
grant execute on function public.assign_character(text, text) to service_role;

insert into public.guilds (id, name)
values
  ('golden-sun', 'Золотое Солнце'),
  ('silver-moon', 'Серебряная Луна')
on conflict (id) do update
set name = excluded.name;

insert into public.characters (
  id,
  guild_id,
  name,
  description,
  artifact,
  quest_title,
  quest_description,
  quest_conditions,
  image_path
)
values
  (
    'sun-elf',
    'golden-sun',
    'Солнечный эльф',
    'Хранитель рассветных рощ. Он слышит, как золотой свет шепчет листьям древние имена, и зовёт путников вспомнить язык живой природы.',
    'Эльфийские уши',
    'Зов природы',
    'Лес узнаёт своих по голосу зверей. Если двое путников ответят на зов, солнечная тропа откроется сама.',
    'Уговори двух разных участников изобразить двух разных животных.',
    'characters/sun-elf.svg'
  ),
  (
    'moon-elf',
    'silver-moon',
    'Лунный эльф',
    'Странник серебряных троп. Его взгляд холоден, как иней, и точен, как звёздный час, а мудрость прячется за тихой улыбкой.',
    'Эльфийские уши',
    'Признание мудрости',
    'Лунный свет не спорит — он ждёт, пока чужие уста сами назовут истину. Одно верное слово стоит целого совета.',
    'Добейся, чтобы участник другой гильдии назвал тебя мудрым или умным.',
    'characters/moon-elf.svg'
  ),
  (
    'jester',
    'golden-sun',
    'Придворный шут',
    'Хранитель колокольчиков и дерзких шуток. Он знает: смех открывает двери крепче любого ключа и смягчает даже королевский гнев.',
    'Колпак и воротник',
    'Сила смеха',
    'Когда три сердца смеются в один миг, двор забывает чины, а шутка становится законом праздника.',
    'Рассмеши трёх участников одновременно.',
    'characters/jester.svg'
  ),
  (
    'monarch',
    'golden-sun',
    'Властелин короны',
    'Носитель солнечного венца. Он несёт бремя величия легко, будто плащ, сотканный из полуденных лучей.',
    'Корона',
    'Королевские почести',
    'Корона сияет ярче, когда её признают не герольды, а живые голоса двора.',
    'Добейся, чтобы два участника обратились к тебе «Ваше Величество».',
    'characters/monarch.svg'
  ),
  (
    'throne-keeper',
    'silver-moon',
    'Хранитель престола',
    'Страж пустого трона. Он стоит, когда зал молчит, и помнит каждую клятву, данную под сводами замка.',
    'Корона',
    'Королевский тост',
    'Престол слышит не слова указа, а звон кубков. Верный тост поднимает верных.',
    'Произнеси тост, после которого трое участников поднимут кубки.',
    'characters/throne-keeper.svg'
  ),
  (
    'mage',
    'silver-moon',
    'Верховный маг',
    'Читающий узоры в дыму свечей. Он знает слова, от которых дрожат каменные своды, и ищет учеников среди праздничного шума.',
    'Фиолетовая мантия',
    'Сила заклинания',
    'Заклинание живо, пока его повторяют. Два голоса, сказавшие одно и то же, уже меняют воздух зала.',
    'Придумай заклинание и уговори двух участников повторить его.',
    'characters/mage.svg'
  ),
  (
    'assassin',
    'silver-moon',
    'Ассасин',
    'Тень праздничного факела. Он проходит сквозь шум почти незамеченным, пока чужие уста сами не произнесут опасное слово.',
    'Бутафорский кинжал',
    'Кодовое слово',
    'Клинок молчит. Сила убийцы — в чужом голосе, который сам выдаст тайный знак.',
    'Добейся, чтобы два разных участника произнесли слово «убийца», не произнося его первым.',
    'characters/assassin.svg'
  ),
  (
    'alchemist',
    'golden-sun',
    'Алхимик',
    'Искатель искры в каждом кубке. Он смешивает свет и пепел, веря, что бессмертие начинается с общего глотка.',
    'Колпак и колбочки',
    'Эликсир бессмертия',
    'Формула проста: три согласных сердца и любой напиток. Остальное довершит праздничная ночь.',
    'Найди трёх участников, готовых выпить вместе с тобой за бессмертие. Напиток может быть любым.',
    'characters/alchemist.svg'
  )
on conflict (id) do update
set
  guild_id = excluded.guild_id,
  name = excluded.name,
  description = excluded.description,
  artifact = excluded.artifact,
  quest_title = excluded.quest_title,
  quest_description = excluded.quest_description,
  quest_conditions = excluded.quest_conditions,
  image_path = excluded.image_path;
