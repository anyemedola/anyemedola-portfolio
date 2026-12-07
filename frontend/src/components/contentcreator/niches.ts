// Videos are either an index into contentCreator.videos.items in the translations
// (the original reels) or a UGC clip whose title is the on-screen hook, kept as-is.
export const VIDEO_SOURCES = [
  '/ibla_passeio.mp4', '/kiko.mp4', '/receita.mp4', '/portuguese.mp4',
  '/airlearn.mp4', '/a_sciarria.mp4', '/birthday_unboxing.mp4', '/hair_routine.mp4',
];

export interface UgcVideo { src: string; title: string; meta?: string }
export type NicheVideo = number | UgcVideo;

const ugc = (slug: string, title: string, meta?: string): UgcVideo => ({ src: `/ugc/${slug}.mp4`, title, meta });

export const NICHES = [
  {
    slug: 'lifestyle',
    videos: [
      ugc('filmes-natalinos', 'Filmes natalinos 2026: o que assistir, quando e onde'),
      ugc('sexta-feira-pos-expediente', 'É sexta-feira pós expediente'),
      ugc('morning-730', '7:30 AM'),
      ugc('vlog-day', 'Vlog day'),
      ugc('both-grow-a-beard', 'Us every night: we both grow a beard'),
      6,
    ],
  },
  {
    slug: 'beauty-fashion',
    videos: [
      ugc('estrid-razor-review', 'Honest Estrid razor review', 'Estrid'),
      ugc('sheglam-unboxing', 'Unboxing Sheglam', 'Sheglam'),
      ugc('goodiebox-unboxing', 'Unboxing Goodiebox', 'Goodiebox'),
      ugc('bad-hair-day', 'Bad hair day'),
      ugc('on-me-outfit', 'On me'),
      1,
      7,
    ],
  },
  {
    slug: 'travel',
    videos: [
      ugc('offroad-vulcao', 'Off-road em um vulcão ativo', 'Sicília'),
      ugc('pass-as-local-italy', 'How to pass as a local in Italy'),
      ugc('volare-chicago', 'Perché andare in terapia quando puoi volare a Chicago per 58 euro?'),
      ugc('best-life-night-out', 'Living my best life'),
      0,
    ],
  },
  {
    slug: 'food-drinks',
    videos: [
      ugc('parmigiana-brasileira', 'Brazilian parmigiana in Italy'),
      ugc('guarana', 'My favorite Guaraná', 'Guaraná Antarctica'),
      ugc('sushi-night', 'Sushizinho e coquinha zero'),
      2,
      5,
    ],
  },
  {
    slug: 'tech',
    videos: [
      ugc('claude-ai-clients', 'Use Claude to build an AI system that finds your clients', 'Claude'),
      ugc('vibe-coding-vs-no-code', 'Vibe coding vs. no-code'),
      ugc('kabo-viral', 'Quest’app ti dice se il tuo video può diventare virale', 'Kabo'),
      ugc('padlo-post-match', 'Post-match review', 'Padlo'),
      ugc('sleep-cycle', 'Sleep Cycle is the best sleep app', 'Sleep Cycle'),
      4,
    ],
  },
  {
    slug: 'education',
    videos: [
      ugc('medicina', 'Non posso credere che quelli di medicina studino così'),
      ugc('straight-as', 'Straight A’s, go away'),
      ugc('studiare-gossip', 'Non sapevo di poter studiare ascoltando gossip'),
      ugc('palavras-italiano', 'Palavras em italiano que não fazem sentido'),
      ugc('expressao-italiana', 'Existe uma expressão italiana que o mundo inteiro deveria adotar'),
      4,
      3,
    ],
  },
  {
    slug: 'finance',
    videos: [
      ugc('trend-iq', 'Your future wife is not on clubs. She’s on Trend IQ', 'Trend IQ'),
      ugc('trading-day-1', 'Day 1 of trading until I afford my own house'),
      ugc('memecoin', 'Memecoin is a scam?'),
      ugc('remote-jobs-30-hour', '2 remote jobs paying $30+ per hour'),
      ugc('amazon-hiring', 'Amazon now hiring: $17–$55/hr'),
    ],
  },
  {
    slug: 'talking-heads',
    videos: [
      ugc('oracao-marido', 'Quando me perguntam a oração que fiz pra conseguir meu marido'),
      ugc('fulano-falou-mal', '“Fulano falou mal de você”'),
      ugc('nicknames-italian-boyfriend', 'Cute Brazilian nicknames for your Italian boyfriend'),
      ugc('sibling-borrow-money', 'When your sibling clowns your “little videos” but then needs to borrow money'),
      ugc('responder-mensagem', 'Quando eu decidi responder aquela mensagem'),
      3,
    ],
  },
] as const satisfies readonly { slug: string; videos: readonly NicheVideo[] }[];

export type NicheSlug = (typeof NICHES)[number]['slug'];

export function getNiche(slug: string) {
  return NICHES.find((n) => n.slug === slug);
}
