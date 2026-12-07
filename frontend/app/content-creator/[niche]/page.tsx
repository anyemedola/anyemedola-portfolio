import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NichePage from '@/components/contentcreator/nichepage/NichePage';
import { NICHES, getNiche } from '@/components/contentcreator/niches';
import translations from '@/components/translator-i18n/i18n/locales/en/translations.json';

const BASE_URL = 'https://anyemedola.com.br';

export const dynamicParams = false;

export function generateStaticParams() {
  return NICHES.map(({ slug }) => ({ niche: slug }));
}

interface Props {
  params: Promise<{ niche: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { niche } = await params;
  const item = (translations.contentCreator.niches.items as Record<string, { label: string; desc: string }>)[niche];
  if (!item) return {};
  const title = `${item.label.replace(/^./, (c) => c.toUpperCase())} — Content Creator`;
  return {
    title,
    description: item.desc,
    alternates: { canonical: `${BASE_URL}/content-creator/${niche}` },
  };
}

export default async function NicheRoute({ params }: Props) {
  const { niche } = await params;
  if (!getNiche(niche)) notFound();
  return <NichePage slug={niche} />;
}
