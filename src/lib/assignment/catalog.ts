import 'server-only';

import type { CharacterId, GuildId } from '@/types/tournament';

export type CatalogCharacter = {
  id: CharacterId;
  guildId: GuildId;
  guildName: string;
  name: string;
  description: string;
  artifact: string;
  questTitle: string;
  questDescription: string;
  questConditions: string;
  imagePath: string;
};

/**
 * Server-only catalog used by the local development store.
 * Production assignment reads the same data from Supabase seed rows.
 */
export const CHARACTER_CATALOG: readonly CatalogCharacter[] = [
  {
    id: 'sun-elf',
    guildId: 'golden-sun',
    guildName: 'Золотое Солнце',
    name: 'Солнечный эльф',
    description:
      'Хранитель рассветных рощ. Он слышит, как золотой свет шепчет листьям древние имена, и зовёт путников вспомнить язык живой природы.',
    artifact: 'Эльфийские уши',
    questTitle: 'Зов природы',
    questDescription:
      'Лес узнаёт своих по голосу зверей. Если двое путников ответят на зов, солнечная тропа откроется сама.',
    questConditions:
      'Уговори двух разных участников изобразить двух разных животных.',
    imagePath: 'characters/sun-elf.svg',
  },
  {
    id: 'moon-elf',
    guildId: 'silver-moon',
    guildName: 'Серебряная Луна',
    name: 'Лунный эльф',
    description:
      'Странник серебряных троп. Его взгляд холоден, как иней, и точен, как звёздный час, а мудрость прячется за тихой улыбкой.',
    artifact: 'Эльфийские уши',
    questTitle: 'Признание мудрости',
    questDescription:
      'Лунный свет не спорит — он ждёт, пока чужие уста сами назовут истину. Одно верное слово стоит целого совета.',
    questConditions:
      'Добейся, чтобы участник другой гильдии назвал тебя мудрым или умным.',
    imagePath: 'characters/moon-elf.svg',
  },
  {
    id: 'jester',
    guildId: 'golden-sun',
    guildName: 'Золотое Солнце',
    name: 'Придворный шут',
    description:
      'Хранитель колокольчиков и дерзких шуток. Он знает: смех открывает двери крепче любого ключа и смягчает даже королевский гнев.',
    artifact: 'Колпак и воротник',
    questTitle: 'Сила смеха',
    questDescription:
      'Когда три сердца смеются в один миг, двор забывает чины, а шутка становится законом праздника.',
    questConditions: 'Рассмеши трёх участников одновременно.',
    imagePath: 'characters/jester.svg',
  },
  {
    id: 'monarch',
    guildId: 'golden-sun',
    guildName: 'Золотое Солнце',
    name: 'Властелин короны',
    description:
      'Носитель солнечного венца. Он несёт бремя величия легко, будто плащ, сотканный из полуденных лучей.',
    artifact: 'Корона',
    questTitle: 'Королевские почести',
    questDescription:
      'Корона сияет ярче, когда её признают не герольды, а живые голоса двора.',
    questConditions:
      'Добейся, чтобы два участника обратились к тебе «Ваше Величество».',
    imagePath: 'characters/monarch.svg',
  },
  {
    id: 'throne-keeper',
    guildId: 'silver-moon',
    guildName: 'Серебряная Луна',
    name: 'Хранитель престола',
    description:
      'Страж пустого трона. Он стоит, когда зал молчит, и помнит каждую клятву, данную под сводами замка.',
    artifact: 'Корона',
    questTitle: 'Королевский тост',
    questDescription:
      'Престол слышит не слова указа, а звон кубков. Верный тост поднимает верных.',
    questConditions:
      'Произнеси тост, после которого трое участников поднимут кубки.',
    imagePath: 'characters/throne-keeper.svg',
  },
  {
    id: 'mage',
    guildId: 'silver-moon',
    guildName: 'Серебряная Луна',
    name: 'Верховный маг',
    description:
      'Читающий узоры в дыму свечей. Он знает слова, от которых дрожат каменные своды, и ищет учеников среди праздничного шума.',
    artifact: 'Фиолетовая мантия',
    questTitle: 'Сила заклинания',
    questDescription:
      'Заклинание живо, пока его повторяют. Два голоса, сказавшие одно и то же, уже меняют воздух зала.',
    questConditions:
      'Придумай заклинание и уговори двух участников повторить его.',
    imagePath: 'characters/mage.svg',
  },
  {
    id: 'assassin',
    guildId: 'silver-moon',
    guildName: 'Серебряная Луна',
    name: 'Ассасин',
    description:
      'Тень праздничного факела. Он проходит сквозь шум почти незамеченным, пока чужие уста сами не произнесут опасное слово.',
    artifact: 'Бутафорский кинжал',
    questTitle: 'Кодовое слово',
    questDescription:
      'Клинок молчит. Сила убийцы — в чужом голосе, который сам выдаст тайный знак.',
    questConditions:
      'Добейся, чтобы два разных участника произнесли слово «убийца», не произнося его первым.',
    imagePath: 'characters/assassin.svg',
  },
  {
    id: 'alchemist',
    guildId: 'golden-sun',
    guildName: 'Золотое Солнце',
    name: 'Алхимик',
    description:
      'Искатель искры в каждом кубке. Он смешивает свет и пепел, веря, что бессмертие начинается с общего глотка.',
    artifact: 'Колпак и колбочки',
    questTitle: 'Эликсир бессмертия',
    questDescription:
      'Формула проста: три согласных сердца и любой напиток. Остальное довершит праздничная ночь.',
    questConditions:
      'Найди трёх участников, готовых выпить вместе с тобой за бессмертие. Напиток может быть любым.',
    imagePath: 'characters/alchemist.svg',
  },
];
