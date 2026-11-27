export type AeroBackdropId =
  | 'triad'
  | 'horizon'
  | 'aurora-ribbon'
  | 'center-halo'
  | 'split-duotone'
  | 'top-canopy'
  | 'bubble-bokeh';

export interface AeroBackdropConfig {
  id: AeroBackdropId;
  name: string;
  tagline: string;
  /** Miniature CSS gradient preview rendered live with active palette variables */
  previewBackground: string;
}

export const AERO_BACKDROPS: Record<AeroBackdropId, AeroBackdropConfig> = {
  triad: {
    id: 'triad',
    name: 'Classic Drift',
    tagline: '3-corner balanced Aero radial washes',
    previewBackground: [
      'radial-gradient(68% 68% at 16% 18%, var(--aero-1) 0%, transparent 72%)',
      'radial-gradient(64% 68% at 86% 48%, var(--aero-2) 0%, transparent 72%)',
      'radial-gradient(66% 64% at 34% 92%, var(--aero-3) 0%, transparent 74%)',
    ].join(', '),
  },
  horizon: {
    id: 'horizon',
    name: 'Sky Horizon',
    tagline: 'Upper sky dome with glowing lower horizon',
    previewBackground: [
      'radial-gradient(120% 72% at 50% 0%, var(--aero-1) 0%, var(--aero-2) 48%, transparent 78%)',
      'radial-gradient(110% 56% at 50% 100%, var(--aero-3) 0%, transparent 76%)',
    ].join(', '),
  },
  'aurora-ribbon': {
    id: 'aurora-ribbon',
    name: 'Aurora Ribbons',
    tagline: 'Sweeping diagonal iridescent light bands',
    previewBackground: [
      'linear-gradient(132deg, transparent 8%, var(--aero-1) 30%, var(--aero-2) 52%, var(--aero-3) 72%, transparent 92%)',
    ].join(', '),
  },
  'center-halo': {
    id: 'center-halo',
    name: 'Center Prism',
    tagline: 'Focal studio spotlight radiating outward',
    previewBackground: [
      'radial-gradient(76% 76% at 50% 48%, var(--aero-2) 0%, var(--aero-1) 46%, var(--aero-3) 74%, transparent 100%)',
    ].join(', '),
  },
  'split-duotone': {
    id: 'split-duotone',
    name: 'Split Wash',
    tagline: 'Editorial left-to-right dual glass glow',
    previewBackground: [
      'radial-gradient(72% 96% at 0% 45%, var(--aero-1) 0%, transparent 74%)',
      'radial-gradient(72% 96% at 100% 55%, var(--aero-3) 0%, var(--aero-2) 42%, transparent 76%)',
    ].join(', '),
  },
  'top-canopy': {
    id: 'top-canopy',
    name: 'Sunlit Canopy',
    tagline: 'Soft overhead skylight cascade, ultra-clean body',
    previewBackground: [
      'radial-gradient(110% 82% at 50% -10%, var(--aero-1) 0%, var(--aero-2) 44%, var(--aero-3) 68%, transparent 88%)',
    ].join(', '),
  },
  'bubble-bokeh': {
    id: 'bubble-bokeh',
    name: 'Aero Bokeh',
    tagline: 'Translucent glass water spheres around edges',
    previewBackground: [
      'radial-gradient(circle 10px at 22% 32%, var(--aero-1) 0%, transparent 100%)',
      'radial-gradient(circle 12px at 78% 28%, var(--aero-2) 0%, transparent 100%)',
      'radial-gradient(circle 9px at 66% 78%, var(--aero-3) 0%, transparent 100%)',
      'radial-gradient(circle 7px at 28% 82%, var(--aero-2) 0%, transparent 100%)',
    ].join(', '),
  },
};

export const AERO_BACKDROP_LIST: AeroBackdropConfig[] = [
  AERO_BACKDROPS.triad,
  AERO_BACKDROPS.horizon,
  AERO_BACKDROPS['aurora-ribbon'],
  AERO_BACKDROPS['center-halo'],
  AERO_BACKDROPS['split-duotone'],
  AERO_BACKDROPS['top-canopy'],
  AERO_BACKDROPS['bubble-bokeh'],
];

export function isAeroBackdropId(value: string | null): value is AeroBackdropId {
  return Boolean(value && value in AERO_BACKDROPS);
}
