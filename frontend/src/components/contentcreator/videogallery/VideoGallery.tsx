'use client';

import { useEffect, useState } from 'react';
import { useAutoplayVideo } from '@/hooks/useAutoplayVideo';
import * as S from '../styles';

export interface GalleryVideo { src: string; title: string; meta: string; }

function VideoCard({ src, title, meta, onOpen }: GalleryVideo & { onOpen: () => void }) {
  const ref = useAutoplayVideo<HTMLDivElement>();

  if (!src) {
    return (
      <S.VideoFigure className="reveal">
        <S.VideoThumbWrap>
          <S.Placeholder>
            <S.PlaceholderLabel>{title}</S.PlaceholderLabel>
          </S.Placeholder>
        </S.VideoThumbWrap>
        <S.VideoCaption>{title}</S.VideoCaption>
        <S.VideoMeta>{meta}</S.VideoMeta>
      </S.VideoFigure>
    );
  }

  return (
    <S.VideoFigure className="reveal">
      <S.VideoThumbWrap
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={`Play ${title} with sound`}
        onClick={onOpen}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      >
        <S.VideoEl src={src} muted loop playsInline preload="metadata" aria-hidden="true" />
        <S.PlayButtonWrap aria-hidden="true">
          <S.PlayButton>🔇</S.PlayButton>
        </S.PlayButtonWrap>
      </S.VideoThumbWrap>
      <S.VideoCaption>{title}</S.VideoCaption>
      <S.VideoMeta>{meta}</S.VideoMeta>
    </S.VideoFigure>
  );
}

export default function VideoGallery({ videos }: { videos: GalleryVideo[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);

  const current = active !== null ? videos[active] : null;

  return (
    <>
      <S.VideosGrid>
        {videos.map((video, i) => (
          <VideoCard key={`${video.src}-${i}`} {...video} onOpen={() => setActive(i)} />
        ))}
      </S.VideosGrid>

      {current && (
        <S.LightboxOverlay onClick={() => setActive(null)}>
          <S.LightboxContent onClick={(e) => e.stopPropagation()}>
            <S.LightboxClose type="button" aria-label="Close video" onClick={() => setActive(null)}>✕</S.LightboxClose>
            <S.LightboxVideo key={current.src} src={current.src} controls autoPlay playsInline />
            <S.LightboxCaption>{current.title}</S.LightboxCaption>
            <S.LightboxMeta>{current.meta}</S.LightboxMeta>
          </S.LightboxContent>
        </S.LightboxOverlay>
      )}
    </>
  );
}
