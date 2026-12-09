/**
 * Design tokens copied 1:1 from the approved Ilays canvas
 * (claude.ai artifact "Ilays — brand & app design").
 */
export const C = {
  night: '#0A1F44',
  blue: '#4189DD',
  blueText: '#1B5FB8',
  blueShadow: '#2A69B5',
  gold: '#FFC857',
  goldSoft: '#FFF1CC',
  goldInk: '#7A4B00',
  goldNum: '#C99A2E',
  ink: '#14213D',
  body: '#3D4659',
  muted: '#5B6478',
  inactive: '#6B7280',
  dim: '#A3ACBD',
  canvas: '#F2F3F7',
  surface: '#FFFFFF',
  fill: '#E4E8EF',
  seg: '#E3E5EB',
  hairline: '#E3E6EC',
  separator: '#E8EAEF',
  chevron: '#B4B9C4',
  ringSeen: '#D5DBE5',
  tabBar: 'rgba(249,250,252,0.96)',
  tabBorder: '#DADDE4',
  heroSub: '#DCE6F5',
  nightSoft: '#C9D6EA',
  nightMuted: '#9FB2D0',
} as const;

/** Reader night theme (canvas "Night" option). */
export const NightReader = {
  bg: '#0A1F44',
  ink: '#F4F7FC',
  dim: '#5E7397',
  mid: '#9FB2D0',
  bar: 'rgba(16,40,84,0.96)',
  line: '#1E3A6B',
  card: '#13305F',
  hi: 'rgba(255,200,87,0.16)',
  seg: '#1E3A6B',
  segOn: '#2F5E96',
  link: '#8EC1FF',
} as const;

export const DayReader = {
  bg: '#FFFFFF',
  ink: C.ink,
  dim: C.dim,
  mid: C.muted,
  bar: 'rgba(249,250,252,0.96)',
  line: C.hairline,
  card: C.canvas,
  hi: C.goldSoft,
  seg: C.seg,
  segOn: '#FFFFFF',
  link: C.blueText,
} as const;

export type ReaderTheme = { [K in keyof typeof DayReader]: string };

export const F = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  heavy: 'Inter_800ExtraBold',
} as const;

/** Reader text sizes for A− / A / A+. */
export const READER_SIZES = [22, 26, 30] as const;

export const STAR_PATH =
  'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z';
