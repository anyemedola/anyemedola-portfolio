// Numbers copied from Instagram / TikTok insights screenshots (Dec 2026).
export type ViralMetric = 'likes' | 'saves' | 'shares' | 'reach' | 'viewers' | 'follows' | 'fullWatch';

export interface ViralVideo {
  id: string;
  img: string;
  platform: 'Instagram' | 'TikTok';
  caption: string;
  views: string;
  metrics: [ViralMetric, string][];
}

export const VIRAL_VIDEOS: ViralVideo[] = [
  {
    id: 'italy-we-say',
    img: '/viral/italy-we-say.webp',
    platform: 'Instagram',
    caption: 'In Italy we say…',
    views: '4.4M',
    metrics: [['reach', '2.6M'], ['likes', '149K'], ['saves', '13.6K'], ['follows', '1,172']],
  },
  {
    id: 'filmes-natalinos',
    img: '/viral/filmes-natalinos.webp',
    platform: 'Instagram',
    caption: 'Filmes natalinos 2026: o que assistir, quando e onde',
    views: '223.4K',
    metrics: [['viewers', '168.3K'], ['likes', '12.9K'], ['saves', '10.6K']],
  },
  {
    id: 'sexta-feira',
    img: '/viral/sexta-feira.webp',
    platform: 'Instagram',
    caption: 'É sexta-feira pós expediente',
    views: '99.2K',
    metrics: [['viewers', '75.9K'], ['likes', '7.4K'], ['saves', '434']],
  },
  {
    id: 'medicina',
    img: '/viral/medicina.webp',
    platform: 'TikTok',
    caption: 'Non posso credere che quelli di medicina studino così',
    views: '62.6K',
    metrics: [['likes', '5.5K'], ['shares', '1.5K'], ['saves', '1.1K']],
  },
  {
    id: 'ita-airways',
    img: '/viral/ita-airways.webp',
    platform: 'TikTok',
    caption: 'ITA Airways ma state scherzando???',
    views: '50.9K',
    metrics: [['likes', '1.3K'], ['shares', '542'], ['fullWatch', '37.9%']],
  },
  {
    id: 'voli-giappone',
    img: '/viral/voli-giappone.webp',
    platform: 'Instagram',
    caption: 'I prezzi dei voli per il Giappone sono assurdi',
    views: '25.3K',
    metrics: [['viewers', '18.9K'], ['saves', '374'], ['likes', '308']],
  },
];

export const LAST_30_DAYS = { views: '774.9K', growth: '+775%', viewers: '485.2K', reels: '661K' };
