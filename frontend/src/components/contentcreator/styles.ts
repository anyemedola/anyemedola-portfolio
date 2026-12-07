import { styled } from '@mui/material/styles';
import Link from 'next/link';
import Image from 'next/image';
import { tokens } from '@/theme/theme';
import { SectionInner } from '@/components/ui/sectioninner/styles';
import { Eyebrow as BaseEyebrow, SectionTitle as BaseSectionTitle } from '@/components/ui/sectionheader/styles';
import { ButtonPrimary, ButtonGhost, ButtonPrimaryLink } from '@/components/ui/button/styles';

export const TEAL = tokens.gold;
export const INK = tokens.goldDeep;
export const SAGE = tokens.goldLight;
export const BLOSSOM = tokens.rose;
export const CARD_ICON_COLOR = tokens.warmBrownLight;

const FONT_HEADING = "'Bodoni Moda', var(--font-bodoni), serif";
const FONT_BODY = "'Hanken Grotesk', var(--font-hanken), sans-serif";
const FONT_SCRIPT = "var(--font-script), 'Pinyon Script', cursive";

/* ───────────────────────── top bar ───────────────────────── */

export const TopBar = styled('div')({
  position: 'sticky',
  top: 0,
  zIndex: 100,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '14px 40px',
  background: 'rgba(251,237,238,.82)',
  backdropFilter: 'blur(14px)',
  borderBottom: `1px solid ${tokens.border}`,
  gap: 12,
  flexWrap: 'wrap',
  '@media (max-width: 900px)': { padding: '14px 22px' },
});

export const BackLink = styled(Link)({
  fontFamily: FONT_BODY,
  fontSize: 14,
  fontWeight: 600,
  color: tokens.gold,
  textDecoration: 'none',
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  transition: 'color .2s',
  '&:hover': { color: tokens.roseDeep },
});

/* ───────────────────────── page root ───────────────────────── */

export const PageRoot = styled('div')({
  background: tokens.cream,
  overflow: 'hidden',
});

/* ───────────────────────── shared section header ───────────────────────── */

export const Inner = styled(SectionInner)({});

export const Eyebrow = styled(BaseEyebrow)({
  color: tokens.gold,
});

export const SectionTitle = BaseSectionTitle;

export const SectionHeaderBlock = styled('div')({
  marginBottom: 40,
});

export const SectionHeaderRow = styled('div')({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 20,
  flexWrap: 'wrap',
  marginBottom: 40,
  '& > div': { marginBottom: 0 },
});

export const MediaKitLink = ButtonPrimaryLink;

/* ───────────────────────── hero ───────────────────────── */

export const HeroHeader = styled('header')({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 'calc(100dvh - 70px)',
  background: tokens.gradientCream,
  scrollMarginTop: 70,
});

export const HeroInner = styled('div')({
  flex: 1,
  display: 'flex',
  width: '100%',
});

export const HeroCard = styled('div')({
  position: 'relative',
  flex: 1,
  width: '100%',
  minHeight: 520,
  display: 'flex',
  alignItems: 'center',
  background: tokens.cream,
  overflow: 'hidden',
  '@media (max-width: 900px)': { flexDirection: 'column', alignItems: 'stretch', minHeight: 0 },
});

export const HeroRibbon = styled('svg')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
  '& path': { stroke: tokens.goldLight, strokeWidth: 52, strokeLinecap: 'round', opacity: 0.55 },
  filter: 'blur(1.5px)',
});

export const HeroBrand = styled('div')({
  position: 'relative',
  zIndex: 1,
  width: '48%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  padding: '56px 24px',
  '@media (max-width: 900px)': { width: '100%', padding: '48px 22px 8px' },
});

export const HeroLogo = styled('h1')({
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  lineHeight: 1,
  color: tokens.roseDeep,
  fontFamily: FONT_HEADING,
  fontWeight: 400,
});

export const HeroLogoFirst = styled('span')({
  fontSize: 'clamp(88px, 11vw, 160px)',
  letterSpacing: '-0.01em',
  textTransform: 'uppercase',
  lineHeight: 0.9,
  marginRight: '0.35em',
});

export const HeroLogoLast = styled('span')({
  fontSize: 'clamp(84px, 10.5vw, 152px)',
  lineHeight: 0.9,
  marginTop: '-0.12em',
  marginLeft: '0.5em',
  letterSpacing: '-0.01em',
  color: tokens.ink,
});

export const HeroLogoInitial = styled('span')({
  fontFamily: FONT_SCRIPT,
  fontSize: '1.15em',
  marginRight: '-0.08em',
});

export const HeroTagline = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 'clamp(15px, 1.4vw, 19px)',
  fontWeight: 500,
  color: tokens.roseDeep,
  opacity: 0.8,
  marginTop: 18,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
});

export const HeroTaglineStar = styled('span')({
  fontSize: '0.95em',
});

export const HeroHandles = styled('div')({
  display: 'flex',
  gap: 10,
  flexWrap: 'wrap',
  justifyContent: 'center',
  fontFamily: FONT_BODY,
  fontSize: 15,
  fontWeight: 700,
  color: tokens.gold,
  margin: '22px 0 24px',
});

export const HeroCta = styled('div')({
  display: 'flex',
  gap: 12,
  flexWrap: 'wrap',
  justifyContent: 'center',
});

export const HeroCtaPrimary = ButtonPrimary;
export const HeroCtaGhost = ButtonGhost;

export const HeroCutout = styled(Image)({
  position: 'absolute',
  right: 0,
  bottom: 0,
  height: '94%',
  width: 'auto',
  maxWidth: '58%',
  objectFit: 'contain',
  objectPosition: 'right bottom',
  '@media (max-width: 900px)': { position: 'relative', height: 'auto', width: '100%', maxWidth: 420, alignSelf: 'flex-end', marginTop: 8 },
});

/* ───────────────────────── niche page ───────────────────────── */

export const NicheHero = styled('section')({
  background: tokens.gradientDark,
  textAlign: 'center',
  padding: '24px 0 8px',
});

export const NicheHeroTitle = styled('h1')({
  fontFamily: FONT_HEADING,
  fontWeight: 500,
  fontSize: 'clamp(40px, 6vw, 72px)',
  letterSpacing: '.04em',
  textTransform: 'uppercase',
  lineHeight: 1.05,
  color: tokens.cream,
  margin: '0 0 14px',
});

export const NicheHeroDesc = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 17,
  lineHeight: 1.6,
  color: tokens.roseMid,
  margin: '0 auto 32px',
  maxWidth: 520,
});

export const NicheTabs = styled('nav')({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: 8,
});

export const NicheTab = styled(Link, { shouldForwardProp: (p) => p !== '$active' })<{ $active: boolean }>(({ $active }) => ({
  fontFamily: FONT_BODY,
  fontSize: 13.5,
  fontWeight: 600,
  padding: '7px 14px',
  borderRadius: 999,
  textDecoration: 'none',
  border: `1px solid ${$active ? tokens.rose : 'rgba(251,237,238,0.25)'}`,
  background: $active ? tokens.rose : 'transparent',
  color: $active ? tokens.ink : tokens.cream,
  transition: 'background .2s, color .2s',
  '&:hover': { background: $active ? tokens.rose : 'rgba(251,237,238,0.12)' },
}));

export const NicheEmpty = styled('p')({
  fontFamily: FONT_HEADING,
  fontStyle: 'italic',
  fontSize: 'clamp(22px, 3vw, 30px)',
  color: tokens.roseDeep,
  textAlign: 'center',
  margin: '24px 0',
});

export const NicheCtaRow = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  marginTop: 48,
});

/* ───────────────────────── stats ───────────────────────── */

export const StatsSection = styled('section')({
  background: tokens.cream,
  textAlign: 'center',
  scrollMarginTop: 70,
});

export const StatsEyebrow = styled(BaseEyebrow)({
  color: tokens.gold,
  textAlign: 'center',
});

export const StatsTitle = styled(BaseSectionTitle)({
  textAlign: 'center',
  marginBottom: 44,
});

export const StatsGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 20,
  '@media (max-width: 900px)': { gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 },
});

export const StatItem = styled('div')({
  background: tokens.creamLight,
  border: `1px solid ${tokens.borderLight}`,
  borderRadius: 18,
  padding: '34px 16px 30px',
  boxShadow: '0 14px 30px rgba(18,59,55,0.06)',
  '@media (max-width: 600px)': { padding: '26px 10px 22px' },
});

export const StatNum = styled('div')({
  fontFamily: FONT_HEADING,
  fontWeight: 900,
  fontSize: 'clamp(36px, 4.4vw, 54px)',
  color: tokens.roseDeep,
  lineHeight: 1,
});

export const StatLabel = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 14,
  fontWeight: 600,
  color: tokens.warmBrownMid,
  marginTop: 10,
});

/* ───────────────────────── viral videos ───────────────────────── */

export const ViralMonth = styled('div')({
  marginTop: 28,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 24,
  flexWrap: 'wrap',
  textAlign: 'left',
  background: tokens.gradientDark,
  color: tokens.cream,
  borderRadius: 22,
  padding: '30px 36px',
  boxShadow: '0 20px 44px rgba(18,59,55,0.2)',
  '@media (max-width: 600px)': { padding: '26px 22px' },
});

export const ViralMonthNum = styled('div')({
  fontFamily: FONT_HEADING,
  fontWeight: 900,
  fontSize: 'clamp(44px, 6vw, 72px)',
  lineHeight: 1,
  color: tokens.rose,
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
});

export const ViralGrowth = styled('span')({
  fontFamily: FONT_BODY,
  fontSize: 14,
  fontWeight: 700,
  color: tokens.ink,
  background: tokens.goldLight,
  borderRadius: 999,
  padding: '4px 10px',
  marginTop: 6,
});

export const ViralMonthLabel = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 15,
  fontWeight: 600,
  marginTop: 8,
  color: tokens.roseMid,
});

export const ViralMonthSide = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  fontFamily: FONT_BODY,
  fontSize: 15,
  color: tokens.cream,
  '& strong': { fontFamily: FONT_HEADING, fontSize: 24, fontWeight: 900, color: tokens.rose, marginRight: 6 },
});

export const ViralHeader = styled('div')({
  marginTop: 64,
  marginBottom: 28,
  '& > *': { textAlign: 'center' },
});

export const ViralTitle = styled('h3')({
  fontFamily: FONT_HEADING,
  fontWeight: 500,
  fontStyle: 'italic',
  fontSize: 'clamp(30px, 4vw, 44px)',
  color: tokens.roseDeep,
  margin: 0,
});

export const ViralGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 22,
  maxWidth: 900,
  margin: '0 auto',
  textAlign: 'left',
  '@media (max-width: 1000px)': {
    display: 'flex',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    margin: '0 -22px',
    padding: '4px 22px 18px',
    '& > *': { flex: '0 0 230px', scrollSnapAlign: 'start' },
  },
});

export const ViralCard = styled('article')({
  background: '#fff',
  border: `1px solid ${tokens.borderLight}`,
  borderRadius: 18,
  overflow: 'hidden',
  boxShadow: '0 14px 30px rgba(18,59,55,0.08)',
  display: 'flex',
  flexDirection: 'column',
});

export const ViralThumb = styled('div')({
  position: 'relative',
  aspectRatio: '4 / 5',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(12,41,38,0.85) 100%)',
  },
});

export const ViralPlatform = styled('span')({
  position: 'absolute',
  top: 10,
  left: 10,
  zIndex: 1,
  fontFamily: FONT_BODY,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '.04em',
  color: tokens.ink,
  background: 'rgba(255,255,255,0.9)',
  borderRadius: 999,
  padding: '4px 10px',
});

export const ViralViews = styled('div')({
  position: 'absolute',
  left: 14,
  bottom: 12,
  zIndex: 1,
  color: '#fff',
  fontFamily: FONT_BODY,
  '& strong': { display: 'block', fontFamily: FONT_HEADING, fontWeight: 900, fontSize: 34, lineHeight: 1 },
  '& span': { fontSize: 12, fontWeight: 600, opacity: 0.9 },
});

export const ViralBody = styled('div')({
  padding: '14px 14px 16px',
});

export const ViralCaption = styled('p')({
  fontFamily: FONT_HEADING,
  fontStyle: 'italic',
  fontSize: 14.5,
  lineHeight: 1.35,
  color: tokens.ink,
  margin: '0 0 12px',
});

export const ViralMetrics = styled('ul')({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 5,
  fontFamily: FONT_BODY,
  fontSize: 13,
  color: tokens.warmBrownMid,
  '& strong': { color: tokens.roseDeep, fontWeight: 800 },
});

/* ───────────────────────── about ───────────────────────── */

export const AboutSection = styled('section')({
  background: tokens.cream,
  scrollMarginTop: 70,
});

export const AboutTitle = styled('h2')({
  fontFamily: FONT_HEADING,
  fontWeight: 500,
  fontStyle: 'italic',
  fontSize: 'clamp(40px, 5.5vw, 64px)',
  lineHeight: 1.05,
  color: tokens.roseDeep,
  textAlign: 'center',
  margin: '0 0 36px',
});

export const AboutBoard = styled('div')({
  display: 'grid',
  gridTemplateColumns: '1fr minmax(240px, 340px) 1fr',
  gap: 36,
  alignItems: 'center',
  '@media (max-width: 900px)': {
    gridTemplateColumns: '1fr 1fr',
    gap: 24,
    '& > :nth-of-type(2)': { gridColumn: '1 / -1', gridRow: 1, justifySelf: 'center', width: 'min(300px, 80%)' },
  },
  '@media (max-width: 520px)': { gridTemplateColumns: '1fr' },
});

export const AboutNotes = styled('div', { shouldForwardProp: (p) => p !== '$side' })<{ $side: 'left' | 'right' }>(({ $side }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 44,
  textAlign: $side === 'left' ? 'right' : 'left',
  '@media (max-width: 900px)': { gap: 28, textAlign: 'center' },
}));

export const AboutNote = styled('div', { shouldForwardProp: (p) => p !== '$side' })<{ $side: 'left' | 'right' }>(({ $side }) => ({
  position: 'relative',
  maxWidth: 260,
  marginLeft: $side === 'left' ? 'auto' : 0,
  '&:nth-of-type(2)': { [$side === 'left' ? 'marginRight' : 'marginLeft']: 28 },
  '@media (max-width: 900px)': { margin: '0 auto !important' },
}));

export const AboutNoteText = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 15,
  lineHeight: 1.5,
  color: tokens.warmBrown,
  margin: 0,
  '& strong': { fontWeight: 800, color: tokens.ink },
});

export const AboutStar = styled('span', { shouldForwardProp: (p) => p !== '$side' })<{ $side: 'left' | 'right' }>(({ $side }) => ({
  position: 'absolute',
  top: -22,
  [$side === 'left' ? 'right' : 'left']: -6,
  fontSize: 18,
  color: tokens.rose,
  '@media (max-width: 900px)': { display: 'none' },
}));

export const AboutArrow = styled('svg', { shouldForwardProp: (p) => p !== '$side' })<{ $side: 'left' | 'right' }>(({ $side }) => ({
  position: 'absolute',
  top: '50%',
  width: 46,
  height: 22,
  color: tokens.rose,
  ...($side === 'left'
    ? { right: -54, transform: 'translateY(-50%)' }
    : { left: -54, transform: 'translateY(-50%) scaleX(-1)' }),
  '@media (max-width: 900px)': { display: 'none' },
}));

export const AboutPhotoWrap = styled('div')({
  position: 'relative',
  height: 480,
  '@media (max-width: 900px)': { height: 420 },
});

export const AboutArch = styled('div')({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: '78%',
  borderRadius: '999px 999px 22px 22px',
  boxShadow: '0 24px 50px rgba(18,59,55,0.18)',
});

export const AboutCutout = styled(Image)({
  objectFit: 'contain',
  objectPosition: 'center bottom',
  borderRadius: '0 0 22px 22px',
});

/* ───────────────────────── niches ───────────────────────── */

export const NichesSection = styled('section')({
  background: tokens.gradientDark,
  padding: '8px 0 16px',
  textAlign: 'center',
  scrollMarginTop: 70,
});

export const NichesEyebrow = styled(BaseEyebrow)({
  color: tokens.rose,
  textAlign: 'center',
});

export const NichesTitle = styled('h2')({
  fontFamily: FONT_HEADING,
  fontWeight: 500,
  fontSize: 'clamp(40px, 5.5vw, 64px)',
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: tokens.cream,
  margin: '0 0 40px',
});

export const NichesFolders = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '30px 18px',
  maxWidth: 960,
  margin: '0 auto',
  '@media (max-width: 900px)': { gridTemplateColumns: 'repeat(2, 1fr)', gap: '28px 14px' },
});

export const NicheFolder = styled(Link)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 108,
  padding: '30px 14px 24px',
  textDecoration: 'none',
  textAlign: 'center',
  transition: 'transform .25s ease, box-shadow .25s ease',
  '&:hover, &:focus-visible': { transform: 'translateY(-6px) rotate(-1deg)', boxShadow: '0 16px 28px rgba(0,0,0,0.28)' },
  background: `linear-gradient(180deg, ${tokens.roseMid}, ${tokens.cream})`,
  borderRadius: '0 12px 12px 12px',
  fontFamily: FONT_BODY,
  fontSize: 19,
  fontWeight: 600,
  color: tokens.ink,
  boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -14,
    left: 0,
    width: '45%',
    height: 16,
    background: tokens.rose,
    borderRadius: '10px 14px 0 0',
  },
  '@media (max-width: 520px)': { fontSize: 16, minHeight: 92 },
});

/* ───────────────────────── process ───────────────────────── */

export const ProcessSection = styled('section')({
  background: tokens.creamLight,
  padding: '72px 0',
  scrollMarginTop: 70,
});

export const ProcessTitle = styled(BaseSectionTitle)({
  fontSize: 'clamp(36px, 5vw, 56px)',
});

export const ProcessTitleItalic = styled('span')({
  fontStyle: 'italic',
  fontWeight: 500,
  color: tokens.roseDeep,
});

export const ProcessLead = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 16,
  lineHeight: 1.6,
  color: tokens.ink,
  maxWidth: 560,
  margin: '0 0 48px',
});

export const ProcessGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 20,
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr', gap: 16 },
});

export const ProcessCard = styled('div')({
  background: tokens.cream,
  borderRadius: 22,
  padding: '28px 24px 32px',
  boxShadow: '0 16px 36px rgba(18,59,55,0.1)',
});

export const ProcessNumber = styled('div')({
  fontFamily: FONT_HEADING,
  fontStyle: 'italic',
  fontWeight: 500,
  fontSize: 26,
  color: tokens.rose,
  marginBottom: 20,
});

export const ProcessIconWrap = styled('div')({
  width: 44,
  height: 44,
  borderRadius: '50%',
  background: 'rgba(239,168,172,0.18)',
  color: tokens.gold,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 20,
});

export const ProcessCardTitle = styled('h3')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 21,
  lineHeight: 1.15,
  color: tokens.ink,
  margin: '0 0 10px',
});

export const ProcessCardDesc = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 14,
  lineHeight: 1.55,
  color: tokens.warmBrown,
  margin: 0,
});

/* ───────────────────────── scripts ───────────────────────── */

export const ScriptsSection = styled('section')({
  background: tokens.cream,
  padding: '72px 0',
  scrollMarginTop: 70,
});

export const ScriptsHeader = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: 32,
  marginBottom: 48,
  '@media (max-width: 900px)': { flexDirection: 'column', gap: 20 },
});

export const ScriptsTitle = styled(BaseSectionTitle)({
  fontSize: 'clamp(34px, 4.4vw, 50px)',
  maxWidth: 460,
  margin: 0,
});

export const ScriptsTitleItalic = styled('span')({
  fontStyle: 'italic',
  fontWeight: 500,
  color: tokens.rose,
  display: 'block',
});

export const ScriptsLead = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 16,
  lineHeight: 1.6,
  color: tokens.warmBrown,
  maxWidth: 440,
  margin: 0,
});

export const ScriptsGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 22,
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr', gap: 16 },
});

export const ScriptCard = styled('div')({
  background: tokens.creamLight,
  borderRadius: 22,
  border: `1px solid ${tokens.borderLight}`,
  padding: '24px 24px 20px',
});

export const ScriptCardHeader = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 18,
});

export const ScriptTag = styled('span')({
  fontFamily: FONT_BODY,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '.1em',
  textTransform: 'uppercase',
  color: tokens.roseDeep,
  background: tokens.roseMid,
  padding: '6px 12px',
  borderRadius: 999,
});

export const ScriptIcon = styled('div')({
  color: tokens.rose,
  display: 'flex',
});

export const ScriptCardTitle = styled('h3')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 21,
  lineHeight: 1.2,
  color: tokens.ink,
  margin: '0 0 10px',
});

export const ScriptQuote = styled('p')({
  fontFamily: FONT_HEADING,
  fontStyle: 'italic',
  fontSize: 14.5,
  lineHeight: 1.45,
  color: tokens.roseDeep,
  margin: 0,
});

export const ScriptDivider = styled('div')({
  height: 1,
  background: tokens.borderLight,
  margin: '18px 0',
});

export const ScriptList = styled('ul')({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
});

export const ScriptListItem = styled('li')({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 9,
  fontFamily: FONT_BODY,
  fontSize: 13.5,
  lineHeight: 1.45,
  color: tokens.warmBrown,
});

export const ScriptDot = styled('span')({
  width: 5,
  height: 5,
  borderRadius: '50%',
  background: tokens.rose,
  flexShrink: 0,
  marginTop: 6,
});

export const ScriptConclusion = styled('p')({
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 13.5,
  lineHeight: 1.5,
  color: tokens.ink,
  margin: '18px 0 0',
});

export const ScriptMetaRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: 10,
  marginTop: 20,
  paddingTop: 16,
  borderTop: `1px solid ${tokens.borderLight}`,
});

export const ScriptMetaText = styled('span')({
  fontFamily: FONT_BODY,
  fontSize: 10.5,
  fontWeight: 700,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: tokens.warmBrownLight,
});

/* blog cta banner */

export const ScriptsBlogBanner = styled('div')({
  marginTop: 36,
  background: tokens.gradientDark,
  borderRadius: 28,
  padding: '48px 40px',
  display: 'grid',
  gridTemplateColumns: '1.3fr 1fr',
  gap: 32,
  alignItems: 'center',
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr', padding: '32px 24px' },
});

export const ScriptsBlogTag = styled('span')({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  background: 'rgba(255,255,255,0.12)',
  color: '#fff',
  fontFamily: FONT_BODY,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '.1em',
  textTransform: 'uppercase',
  padding: '6px 14px',
  borderRadius: 999,
  marginBottom: 18,
});

export const ScriptsBlogTitle = styled('h3')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 'clamp(26px, 3vw, 34px)',
  lineHeight: 1.1,
  color: '#fff',
  margin: '0 0 14px',
});

export const ScriptsBlogDesc = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 15,
  lineHeight: 1.6,
  color: 'rgba(255,255,255,0.75)',
  maxWidth: 440,
  margin: '0 0 24px',
});

export const ScriptsBlogCta = styled('a')({
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 14.5,
  padding: '13px 24px',
  borderRadius: 999,
  border: 'none',
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  width: 'fit-content',
  background: tokens.rose,
  color: tokens.goldDeep,
  transition: 'transform .2s ease',
  '&:hover': { transform: 'translateY(-2px)' },
});

export const ScriptsChipsGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 14,
});

export const ScriptsChip = styled('div')({
  background: '#fff',
  borderRadius: 16,
  padding: '16px 18px',
});

export const ScriptsChipTitle = styled('div')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 15,
  color: tokens.ink,
  marginBottom: 4,
});

export const ScriptsChipDesc = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 12.5,
  color: tokens.warmBrownMid,
});

/* ───────────────────────── carousel ───────────────────────── */

export const CarouselSection = styled('section')({
  background: tokens.creamLight,
  overflow: 'hidden',
  scrollMarginTop: 70,
});

export const CarouselRow = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  padding: '24px 0 10px',
  gap: 0,
  '@media (max-width: 900px)': {
    justifyContent: 'flex-start',
    flexWrap: 'nowrap',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    WebkitOverflowScrolling: 'touch',
    gap: 16,
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': { display: 'none' },
    '& > div': {
      marginLeft: '0 !important',
      transform: 'none !important',
      width: 'min(78vw, 320px) !important',
      scrollSnapAlign: 'start',
    },
  },
});

export const FanCard = styled('div', {
  shouldForwardProp: (prop) => prop !== '$offset' && prop !== '$rotate' && prop !== '$translateY' && prop !== '$z',
})<{ $offset: boolean; $rotate: number; $translateY: number; $z: number }>(({ $offset, $rotate, $translateY, $z }) => ({
  position: 'relative',
  width: 200,
  flexShrink: 0,
  marginLeft: $offset ? -28 : 0,
  transform: `rotate(${$rotate}deg) translateY(${$translateY}px)`,
  zIndex: $z,
  transition: 'transform .3s ease, z-index 0s',
  '&:hover': { transform: 'translateY(-14px) rotate(0deg)', zIndex: 50 },
}));

export const PostCard = styled('div')({
  background: '#fff',
  borderRadius: 18,
  overflow: 'hidden',
  boxShadow: '0 22px 44px rgba(18,59,55,0.2)',
  border: '1px solid rgba(18,59,55,0.06)',
});

export const PostHeaderRow = styled('div')({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '9px 11px',
});

export const PostDot = styled('div', {
  shouldForwardProp: (prop) => prop !== 'dotColor',
})<{ dotColor: string }>(({ dotColor }) => ({
  width: 20,
  height: 20,
  borderRadius: '50%',
  background: dotColor,
  flexShrink: 0,
}));

export const PostHeaderBar = styled('div')({
  flex: 1,
  height: 6,
  borderRadius: 3,
  background: tokens.borderLight,
});

export const PostMoreDots = styled('div')({
  fontSize: 12,
  color: tokens.warmBrownLight,
  letterSpacing: 1,
});

export const PostPhotoWrap = styled('div')({
  position: 'relative',
  aspectRatio: '4/5',
  background: tokens.creamLight,
  cursor: 'pointer',
});

export const PostPhotoLayer = styled('div', {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active: boolean }>(({ $active }) => ({
  position: 'absolute',
  inset: 0,
  opacity: $active ? 1 : 0,
  transition: 'opacity .2s ease',
}));

export const PostPageDots = styled('div')({
  position: 'absolute',
  top: 8,
  left: 0,
  right: 0,
  zIndex: 2,
  display: 'flex',
  justifyContent: 'center',
  gap: 4,
  pointerEvents: 'none',
});

export const PostPageDot = styled('span', {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active: boolean }>(({ $active }) => ({
  width: 5,
  height: 5,
  borderRadius: '50%',
  background: $active ? '#fff' : 'rgba(255,255,255,0.45)',
  transition: 'background .2s ease',
}));

export const PostScrim = styled('div')({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.4) 100%)',
  pointerEvents: 'none',
});

export const PostHandle = styled('div')({
  position: 'absolute',
  top: 9,
  left: 9,
  background: tokens.goldDeep,
  color: '#fff',
  fontFamily: FONT_BODY,
  fontSize: 9.5,
  fontWeight: 700,
  letterSpacing: '0.03em',
  padding: '4px 9px',
  borderRadius: 999,
});

export const PostCaption = styled('div')({
  position: 'absolute',
  left: 9,
  bottom: 12,
  right: 9,
  fontFamily: FONT_HEADING,
  fontWeight: 900,
  textTransform: 'uppercase',
  fontSize: 20,
  lineHeight: 0.98,
  color: '#fff',
  textShadow: '0 2px 12px rgba(0,0,0,0.35)',
});

export const PostFooter = styled('div')({
  padding: '11px 11px 8px',
});

export const PostPin = styled('div', {
  shouldForwardProp: (prop) => prop !== 'pinBg',
})<{ pinBg: string }>(({ pinBg }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  fontFamily: FONT_BODY,
  fontSize: 10.5,
  fontWeight: 700,
  color: tokens.goldDeep,
  background: pinBg,
  padding: '4px 9px',
  borderRadius: 999,
  marginBottom: 7,
}));

export const PostDesc = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 11,
  lineHeight: 1.5,
  color: tokens.warmBrownMid,
  margin: 0,
});

export const CardIconsRow = styled('div')({
  padding: '2px 11px 11px',
});

export const IconRow = styled('div')({
  display: 'flex',
  gap: 11,
  color: CARD_ICON_COLOR,
});

/* ───────────────────────── videos (reels) ───────────────────────── */

export const VideosSection = styled('section')({
  background: tokens.cream,
});

export const VideosGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 18,
  '@media (max-width: 900px)': {
    display: 'flex',
    flexWrap: 'nowrap',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    WebkitOverflowScrolling: 'touch',
    gap: 16,
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': { display: 'none' },
    '& > figure': {
      flexShrink: 0,
      width: 'min(58vw, 220px)',
      scrollSnapAlign: 'start',
    },
  },
});

export const VideoFigure = styled('figure')({
  margin: 0,
});

export const VideoThumbWrap = styled('div')({
  position: 'relative',
  aspectRatio: '9/16',
  borderRadius: 18,
  overflow: 'hidden',
  background: tokens.creamLight,
  cursor: 'pointer',
  transition: 'transform .3s ease, box-shadow .3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 20px 40px -20px rgba(18,59,55,.35)',
  },
});

export const VideoEl = styled('video')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const PlayButtonWrap = styled('div')({
  position: 'absolute',
  right: 10,
  bottom: 10,
  display: 'flex',
});

export const PlayButton = styled('span')({
  width: 32,
  height: 32,
  borderRadius: '50%',
  background: 'rgba(0,0,0,0.45)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 14,
  color: '#fff',
  backdropFilter: 'blur(2px)',
});

export const VideoCaption = styled('figcaption')({
  fontFamily: FONT_BODY,
  fontSize: 14,
  fontWeight: 700,
  color: tokens.ink,
  marginTop: 10,
});

export const VideoMeta = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 12,
  color: tokens.warmBrownLight,
});

/* ───────────────────────── video lightbox ───────────────────────── */

const fadeIn = {
  from: { opacity: 0 },
  to: { opacity: 1 },
};

export const LightboxOverlay = styled('div')({
  position: 'fixed',
  inset: 0,
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 24,
  background: 'rgba(18,59,55,0.92)',
  backdropFilter: 'blur(6px)',
  animation: 'cc-lightbox-fade .25s ease',
  '@keyframes cc-lightbox-fade': fadeIn,
});

export const LightboxContent = styled('div')({
  position: 'relative',
  width: 'min(92vw, 420px)',
});

export const LightboxVideo = styled('video')({
  display: 'block',
  width: '100%',
  maxHeight: '86vh',
  borderRadius: 18,
  boxShadow: '0 30px 70px rgba(0,0,0,0.5)',
  background: '#000',
});

export const LightboxCaption = styled('figcaption')({
  fontFamily: FONT_BODY,
  fontSize: 14,
  fontWeight: 700,
  color: '#fff',
  marginTop: 14,
  textAlign: 'center',
});

export const LightboxMeta = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 12,
  color: 'rgba(255,255,255,0.7)',
  textAlign: 'center',
  marginTop: 4,
});

export const LightboxClose = styled('button')({
  position: 'absolute',
  top: -18,
  right: -18,
  width: 40,
  height: 40,
  borderRadius: '50%',
  border: 'none',
  cursor: 'pointer',
  background: '#fff',
  color: tokens.ink,
  fontSize: 18,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
  transition: 'transform .2s ease',
  '&:hover': { transform: 'scale(1.08)' },
  '@media (max-width: 480px)': { top: -14, right: 0 },
});

/* ───────────────────────── placeholder slot ───────────────────────── */

export const Placeholder = styled('div')({
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: tokens.gradientCream,
});

export const PlaceholderLabel = styled('span')({
  fontFamily: FONT_BODY,
  fontSize: 10.5,
  fontWeight: 700,
  color: tokens.warmBrownLight,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  textAlign: 'center',
  padding: '0 10px',
});

/* ───────────────────────── brand collaborations ───────────────────────── */

export const BrandsSection = styled('section')({
  background: tokens.creamLight,
  padding: '52px 0',
  scrollMarginTop: 70,
});

export const BrandsTitle = styled('h2')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 'clamp(30px, 3.5vw, 44px)',
  lineHeight: 1,
  letterSpacing: '-0.01em',
  color: tokens.ink,
  margin: '0 0 24px',
});

export const BrandLogos = styled('div')({
  display: 'flex',
  gap: 16,
  flexWrap: 'wrap',
});

export const BrandLogoSlot = styled('div')({
  width: 148,
  height: 64,
  borderRadius: 10,
  background: '#fff',
  border: `1px solid ${tokens.borderLight}`,
  padding: 12,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const BrandLogoImg = styled(Image)({
  width: 'auto',
  height: 'auto',
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'contain',
});

/* ───────────────────────── services & packages ───────────────────────── */

export const PackagesSection = styled('section')({
  background: tokens.gradientCream,
  padding: '72px 0',
  scrollMarginTop: 70,
});

export const PackagesHeader = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  gap: 32,
  marginBottom: 56,
  '@media (max-width: 900px)': { flexDirection: 'column', alignItems: 'flex-start', gap: 20 },
});

export const PackagesTitle = styled(BaseSectionTitle)({
  fontSize: 'clamp(40px, 5.5vw, 72px)',
  margin: 0,
});

export const PackagesTitleItalic = styled('span')({
  fontStyle: 'italic',
  fontWeight: 500,
  color: tokens.rose,
});

export const PackagesLead = styled('p')({
  fontFamily: FONT_BODY,
  fontSize: 17,
  lineHeight: 1.6,
  color: tokens.warmBrown,
  maxWidth: 420,
  textAlign: 'right',
  margin: 0,
  '@media (max-width: 900px)': { textAlign: 'left' },
});

export const PackagesGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 28,
  alignItems: 'start',
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr', gap: 20 },
});

export const PackageCard = styled('div', {
  shouldForwardProp: (prop) => prop !== '$featured',
})<{ $featured?: boolean }>(({ $featured }) => ({
  position: 'relative',
  padding: '40px 32px 32px',
  borderRadius: 28,
  background: $featured ? tokens.gradientDark : tokens.cream,
  color: $featured ? '#fff' : tokens.ink,
  boxShadow: $featured ? '0 30px 60px rgba(18,59,55,0.28)' : '0 16px 36px rgba(18,59,55,0.08)',
  marginTop: $featured ? -16 : 0,
  transition: 'transform .3s ease, box-shadow .3s ease',
  '&:hover': { transform: 'translateY(-6px)' },
}));

export const PackageBadge = styled('div')({
  position: 'absolute',
  top: -16,
  left: 32,
  background: tokens.rose,
  color: tokens.goldDeep,
  fontFamily: FONT_BODY,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '.12em',
  textTransform: 'uppercase',
  padding: '7px 14px',
  borderRadius: 999,
});

export const PackageLabel = styled('div')({
  fontFamily: FONT_BODY,
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '.16em',
  textTransform: 'uppercase',
  color: tokens.rose,
  marginBottom: 10,
});

export const PackageName = styled('h3')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 34,
  lineHeight: 1.05,
  letterSpacing: '-0.01em',
  margin: '0 0 8px',
});

export const PackageTagline = styled('p')({
  fontFamily: FONT_HEADING,
  fontStyle: 'italic',
  fontSize: 15.5,
  color: tokens.rose,
  margin: 0,
});

export const PackagePrice = styled('div')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 30,
  margin: '28px 0 0',
});

export const PackageDivider = styled('div', {
  shouldForwardProp: (prop) => prop !== '$featured',
})<{ $featured?: boolean }>(({ $featured }) => ({
  height: 1,
  background: $featured ? 'rgba(255,255,255,0.16)' : tokens.borderLight,
  margin: '26px 0 22px',
}));

export const PackageFeatures = styled('ul')({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 13,
  marginBottom: 32,
});

export const PackageFeatureItem = styled('li')({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 10,
  fontFamily: FONT_BODY,
  fontSize: 14.5,
  lineHeight: 1.4,
});

export const PackageDot = styled('span')({
  width: 6,
  height: 6,
  borderRadius: '50%',
  background: tokens.rose,
  flexShrink: 0,
  marginTop: 6,
});

export const PackageCta = styled('button', {
  shouldForwardProp: (prop) => prop !== '$featured',
})<{ $featured?: boolean }>(({ $featured }) => ({
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 14.5,
  width: '100%',
  border: 'none',
  cursor: 'pointer',
  borderRadius: 999,
  padding: '8px 8px 8px 22px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  background: $featured ? tokens.rose : tokens.gold,
  color: $featured ? tokens.goldDeep : '#fff',
  transition: 'transform .2s ease',
  '&:hover': { transform: 'translateY(-2px)' },
}));

export const PackageCtaIcon = styled('span', {
  shouldForwardProp: (prop) => prop !== '$featured',
})<{ $featured?: boolean }>(({ $featured }) => ({
  width: 32,
  height: 32,
  borderRadius: '50%',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 15,
  background: $featured ? 'rgba(18,59,55,0.12)' : 'rgba(255,255,255,0.18)',
}));

/* ───────────────────────── work-together form ───────────────────────── */

export const FormSection = styled('section')({
  background: tokens.cream,
  padding: '64px 40px',
  textAlign: 'center',
  '@media (max-width: 900px)': { padding: '48px 22px' },
});

export const FormTitle = styled('h2')({
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  fontSize: 'clamp(28px, 3.2vw, 38px)',
  lineHeight: 1,
  letterSpacing: '-0.01em',
  color: tokens.ink,
  margin: '0 0 24px',
});

export const FormFields = styled('form')({
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  maxWidth: 420,
  margin: '0 auto',
  textAlign: 'left',
});

const fieldBase = {
  fontFamily: FONT_BODY,
  fontSize: 14,
  color: tokens.ink,
  background: '#fff',
  border: `1px solid ${tokens.borderForm}`,
  borderRadius: 8,
  padding: '13px 15px',
  outline: 'none',
  transition: 'border-color .2s',
  '&::placeholder': { color: tokens.warmBrownLight },
  '&:focus': { borderColor: tokens.gold },
} as const;

export const FormInput = styled('input')(fieldBase);

export const FormTextarea = styled('textarea')({
  ...fieldBase,
  height: 90,
  resize: 'vertical',
  fontFamily: FONT_BODY,
});

export const FormSubmit = ButtonPrimary;

/* ───────────────────────── images ───────────────────────── */

export const CoverImage = styled(Image)({
  objectFit: 'cover',
});
