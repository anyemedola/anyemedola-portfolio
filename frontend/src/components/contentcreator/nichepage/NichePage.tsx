'use client';

import { useTranslation } from 'react-i18next';
import LemonCursor from '@/components/ui/cursor/lemonCursor';
import LangToggle from '@/components/ui/langtoggle/LangToggle';
import Footer from '@/components/layout/Footer/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import VideoGallery from '../videogallery/VideoGallery';
import { NICHES, VIDEO_SOURCES, getNiche } from '../niches';
import * as S from '../styles';

interface NicheItem { label: string; desc: string }
interface D {
  niches: {
    items: Record<string, NicheItem>;
    page: { back: string; eyebrow: string; empty: string; cta: string };
  };
  videos: { items: { title: string; meta: string }[] };
}

export default function NichePage({ slug }: { slug: string }) {
  const { i18n } = useTranslation();
  const d: D = ((i18n.getResourceBundle(i18n.language, 'translations') ??
                 i18n.getResourceBundle('en', 'translations'))?.contentCreator) as D;
  const ref = useScrollReveal([slug]);
  const niche = getNiche(slug);

  if (!d || !niche) return null;

  const item = d.niches.items[slug];
  const videos = niche.videos.map((v) =>
    typeof v === 'number'
      ? { ...d.videos.items[v], src: VIDEO_SOURCES[v] }
      : { src: v.src, title: v.title, meta: v.meta ?? '' });

  return (
    <>
      <LemonCursor />

      <S.TopBar>
        <S.BackLink href="/content-creator#cc-niches">← {d.niches.page.back}</S.BackLink>
        <LangToggle />
      </S.TopBar>

      <S.PageRoot ref={ref}>
        <S.NicheHero aria-labelledby="niche-heading">
          <S.Inner>
            <S.NichesEyebrow className="reveal">{d.niches.page.eyebrow}</S.NichesEyebrow>
            <S.NicheHeroTitle className="reveal" id="niche-heading">{item.label}</S.NicheHeroTitle>
            <S.NicheHeroDesc className="reveal">{item.desc}</S.NicheHeroDesc>
            <S.NicheTabs className="reveal" aria-label={d.niches.page.eyebrow}>
              {NICHES.map(({ slug: s }) => (
                <S.NicheTab key={s} href={`/content-creator/${s}`} $active={s === slug} aria-current={s === slug ? 'page' : undefined}>
                  {d.niches.items[s].label}
                </S.NicheTab>
              ))}
            </S.NicheTabs>
          </S.Inner>
        </S.NicheHero>

        <S.VideosSection aria-label={item.label}>
          <S.Inner>
            {videos.length > 0 ? (
              <VideoGallery videos={videos} />
            ) : (
              <S.NicheEmpty className="reveal">{d.niches.page.empty}</S.NicheEmpty>
            )}
            <S.NicheCtaRow className="reveal">
              <S.MediaKitLink href="/content-creator#creator-form">{d.niches.page.cta}</S.MediaKitLink>
            </S.NicheCtaRow>
          </S.Inner>
        </S.VideosSection>
      </S.PageRoot>

      <Footer variant="creator" />
    </>
  );
}
