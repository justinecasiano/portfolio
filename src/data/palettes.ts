export type AeroPaletteId =
  | 'aqua'
  | 'aurora'
  | 'coral'
  | 'emerald'
  | 'sakura'
  | 'cobalt';

export interface AeroPaletteConfig {
  id: AeroPaletteId;
  name: string;
  tagline: string;
  swatch: [string, string, string];
  themeColorLight: string;
  themeColorDark: string;
  cursor: {
    mid: string;
    edge: string;
    tip: string;
    hoverBorder: string;
    glow: string;
  };
  svg: {
    stop1: string;
    stop2: string;
    stop3: string;
    halo: string;
    orbStroke: string;
    orb2Tint: string;
  };
  three: {
    lightSlab: string;
    darkSlab: string;
    lightRim: string;
    darkRim: string;
    lightDrop1: string;
    darkDrop1: string;
    lightDrop2: string;
    darkDrop2: string;
    jewel: string;
    lightA: string;
    lightB: string;
    barsLight: [string, string, string, string];
    barsDark: [string, string, string, string];
    code: {
      dots: [string, string, string];
      darkBg0: string;
      darkBg1: string;
      lightBg1: string;
      darkBorder: string;
      lightBorder: string;
      darkDivider: string;
      lightDivider: string;
      darkBadgeBg: string;
      lightBadgeBg: string;
      darkBadgeText: string;
      lightBadgeText: string;
      darkOutBg: string;
      lightOutBg: string;
      darkSyntax: { kw: string; fn: string; str: string; plain: string; comment: string; out: string };
      lightSyntax: { kw: string; fn: string; str: string; plain: string; comment: string; out: string };
    };
  };
}

export const AERO_PALETTES: Record<AeroPaletteId, AeroPaletteConfig> = {
  aqua: {
    id: 'aqua',
    name: 'Sky & Meadow',
    tagline: 'Classic Vista cyan, aqua & lime',
    swatch: ['#00b0ff', '#00e6be', '#52e63a'],
    themeColorLight: '#F2FAFF',
    themeColorDark: '#04121F',
    cursor: {
      mid: '#8EEAFF',
      edge: '#12D6FF',
      tip: '#00E6BE',
      hoverBorder: '#00F5CC',
      glow: 'rgba(0, 230, 190, 0.85)',
    },
    svg: {
      stop1: '#00b0ff',
      stop2: '#00e6be',
      stop3: '#52e63a',
      halo: '#00e6be',
      orbStroke: '#00d8ff',
      orb2Tint: '#d8ffff',
    },
    three: {
      lightSlab: '#28beff',
      darkSlab: '#5ce6ff',
      lightRim: '#008cff',
      darkRim: '#2ee6ff',
      lightDrop1: '#00b4ff',
      darkDrop1: '#46e8ff',
      lightDrop2: '#00d4aa',
      darkDrop2: '#46f2cc',
      jewel: '#42e636',
      lightA: '#00c8ff',
      lightB: '#00e6be',
      barsLight: ['#0068e0', '#008eb8', '#00a688', '#1ea826'],
      barsDark: ['#3ce2ff', '#28eaf2', '#29f8ca', '#78ff5c'],
      code: {
        dots: ['#00b0ff', '#00e6be', '#4ce638'],
        darkBg0: 'rgba(6, 28, 48, 0.78)',
        darkBg1: 'rgba(5, 36, 44, 0.72)',
        lightBg1: 'rgba(222, 249, 255, 0.78)',
        darkBorder: 'rgba(82, 232, 255, 0.4)',
        lightBorder: 'rgba(0, 152, 238, 0.36)',
        darkDivider: 'rgba(82, 232, 255, 0.24)',
        lightDivider: 'rgba(0, 146, 224, 0.22)',
        darkBadgeBg: 'rgba(0, 220, 255, 0.18)',
        lightBadgeBg: 'rgba(0, 168, 255, 0.14)',
        darkBadgeText: '#6cf0ff',
        lightBadgeText: '#0068d0',
        darkOutBg: 'rgba(0, 230, 190, 0.16)',
        lightOutBg: 'rgba(0, 210, 170, 0.16)',
        darkSyntax: { kw: '#58dcff', fn: '#46f5d0', str: '#90ff70', plain: '#eaf8ff', comment: '#7aa6c4', out: '#30f8ce' },
        lightSyntax: { kw: '#005ed0', fn: '#007a94', str: '#067a56', plain: '#072034', comment: '#486e8a', out: '#006e52' },
      },
    },
  },

  aurora: {
    id: 'aurora',
    name: 'Aurora Prism',
    tagline: 'Sapphire, glass orchid & glacier mint',
    swatch: ['#3b82f6', '#a855f7', '#2dd4bf'],
    themeColorLight: '#F6F4FF',
    themeColorDark: '#0A0B1E',
    cursor: {
      mid: '#C7B8FF',
      edge: '#9B6BFF',
      tip: '#2DD4BF',
      hoverBorder: '#5EEAD4',
      glow: 'rgba(168, 85, 247, 0.85)',
    },
    svg: {
      stop1: '#3b82f6',
      stop2: '#a855f7',
      stop3: '#2dd4bf',
      halo: '#a855f7',
      orbStroke: '#818cf8',
      orb2Tint: '#e9d5ff',
    },
    three: {
      lightSlab: '#7c6bff',
      darkSlab: '#a78bfa',
      lightRim: '#4f46e5',
      darkRim: '#c084fc',
      lightDrop1: '#7c3aed',
      darkDrop1: '#c084fc',
      lightDrop2: '#14b8a6',
      darkDrop2: '#5eead4',
      jewel: '#2dd4bf',
      lightA: '#8b5cf6',
      lightB: '#2dd4bf',
      barsLight: ['#4338ca', '#7c3aed', '#0d9488', '#0284c7'],
      barsDark: ['#818cf8', '#c084fc', '#5eead4', '#38bdf8'],
      code: {
        dots: ['#3b82f6', '#a855f7', '#2dd4bf'],
        darkBg0: 'rgba(18, 16, 46, 0.8)',
        darkBg1: 'rgba(14, 30, 44, 0.74)',
        lightBg1: 'rgba(237, 233, 255, 0.8)',
        darkBorder: 'rgba(167, 139, 250, 0.42)',
        lightBorder: 'rgba(124, 58, 237, 0.34)',
        darkDivider: 'rgba(167, 139, 250, 0.24)',
        lightDivider: 'rgba(124, 58, 237, 0.2)',
        darkBadgeBg: 'rgba(168, 85, 247, 0.22)',
        lightBadgeBg: 'rgba(124, 58, 237, 0.13)',
        darkBadgeText: '#d8b4fe',
        lightBadgeText: '#6d28d9',
        darkOutBg: 'rgba(45, 212, 191, 0.16)',
        lightOutBg: 'rgba(20, 184, 166, 0.14)',
        darkSyntax: { kw: '#c084fc', fn: '#5eead4', str: '#7dd3fc', plain: '#f3f0ff', comment: '#938ec0', out: '#5eead4' },
        lightSyntax: { kw: '#6d28d9', fn: '#0f766e', str: '#1d4ed8', plain: '#191333', comment: '#5c5580', out: '#0f766e' },
      },
    },
  },

  coral: {
    id: 'coral',
    name: 'Sunset Citrus',
    tagline: 'Glossy tangerine, coral rose & gold',
    swatch: ['#ff6b35', '#ff4d8d', '#ffb830'],
    themeColorLight: '#FFF7F2',
    themeColorDark: '#190C0B',
    cursor: {
      mid: '#FFD1B8',
      edge: '#FF6B35',
      tip: '#FFB830',
      hoverBorder: '#FF9E66',
      glow: 'rgba(255, 107, 53, 0.85)',
    },
    svg: {
      stop1: '#ff6b35',
      stop2: '#ff4d8d',
      stop3: '#ffb830',
      halo: '#ff6b35',
      orbStroke: '#ff8a4c',
      orb2Tint: '#ffe4c4',
    },
    three: {
      lightSlab: '#ff7849',
      darkSlab: '#ff9666',
      lightRim: '#e11d48',
      darkRim: '#fb7185',
      lightDrop1: '#ff5e3a',
      darkDrop1: '#ff8f66',
      lightDrop2: '#f59e0b',
      darkDrop2: '#fcd34d',
      jewel: '#ffb830',
      lightA: '#ff6b35',
      lightB: '#ff4d8d',
      barsLight: ['#dc2626', '#ea580c', '#db2777', '#d97706'],
      barsDark: ['#ff8a65', '#ff6b9d', '#fcd34d', '#fb923c'],
      code: {
        dots: ['#ff6b35', '#ff4d8d', '#ffb830'],
        darkBg0: 'rgba(42, 18, 18, 0.8)',
        darkBg1: 'rgba(44, 24, 14, 0.74)',
        lightBg1: 'rgba(255, 236, 224, 0.8)',
        darkBorder: 'rgba(255, 138, 101, 0.42)',
        lightBorder: 'rgba(234, 88, 12, 0.34)',
        darkDivider: 'rgba(255, 138, 101, 0.24)',
        lightDivider: 'rgba(234, 88, 12, 0.2)',
        darkBadgeBg: 'rgba(255, 107, 53, 0.22)',
        lightBadgeBg: 'rgba(234, 88, 12, 0.13)',
        darkBadgeText: '#ffb396',
        lightBadgeText: '#c2410c',
        darkOutBg: 'rgba(255, 184, 48, 0.16)',
        lightOutBg: 'rgba(245, 158, 11, 0.15)',
        darkSyntax: { kw: '#ff8a65', fn: '#ff7eb6', str: '#fcd34d', plain: '#fff5f0', comment: '#b88e84', out: '#fcd34d' },
        lightSyntax: { kw: '#c2410c', fn: '#be185d', str: '#b45309', plain: '#2d120c', comment: '#85584e', out: '#b45309' },
      },
    },
  },

  emerald: {
    id: 'emerald',
    name: 'Botanical Dew',
    tagline: 'Eco-Aero emerald, spring mist & lime',
    swatch: ['#10b981', '#22d3ee', '#84cc16'],
    themeColorLight: '#F1FCF6',
    themeColorDark: '#051610',
    cursor: {
      mid: '#A7F3D0',
      edge: '#10B981',
      tip: '#84CC16',
      hoverBorder: '#34D399',
      glow: 'rgba(16, 185, 129, 0.85)',
    },
    svg: {
      stop1: '#10b981',
      stop2: '#22d3ee',
      stop3: '#84cc16',
      halo: '#10b981',
      orbStroke: '#34d399',
      orb2Tint: '#d9f99d',
    },
    three: {
      lightSlab: '#14c98e',
      darkSlab: '#4ade80',
      lightRim: '#059669',
      darkRim: '#34d399',
      lightDrop1: '#10b981',
      darkDrop1: '#34d399',
      lightDrop2: '#84cc16',
      darkDrop2: '#bef264',
      jewel: '#84cc16',
      lightA: '#10b981',
      lightB: '#84cc16',
      barsLight: ['#047857', '#0891b2', '#4d7c0f', '#0d9488'],
      barsDark: ['#34d399', '#22d3ee', '#a3e635', '#5eead4'],
      code: {
        dots: ['#10b981', '#22d3ee', '#84cc16'],
        darkBg0: 'rgba(8, 36, 26, 0.8)',
        darkBg1: 'rgba(8, 38, 36, 0.74)',
        lightBg1: 'rgba(220, 252, 236, 0.8)',
        darkBorder: 'rgba(52, 211, 153, 0.42)',
        lightBorder: 'rgba(5, 150, 105, 0.34)',
        darkDivider: 'rgba(52, 211, 153, 0.24)',
        lightDivider: 'rgba(5, 150, 105, 0.2)',
        darkBadgeBg: 'rgba(16, 185, 129, 0.22)',
        lightBadgeBg: 'rgba(16, 185, 129, 0.14)',
        darkBadgeText: '#6ee7b7',
        lightBadgeText: '#047857',
        darkOutBg: 'rgba(132, 204, 22, 0.16)',
        lightOutBg: 'rgba(132, 204, 22, 0.15)',
        darkSyntax: { kw: '#34d399', fn: '#22d3ee', str: '#bef264', plain: '#ecfdf5', comment: '#73a895', out: '#a3e635' },
        lightSyntax: { kw: '#047857', fn: '#0e7490', str: '#4d7c0f', plain: '#07241a', comment: '#487364', out: '#3f6212' },
      },
    },
  },

  sakura: {
    id: 'sakura',
    name: 'Sakura Glass',
    tagline: 'Blossom rose, soft iris & clear sky',
    swatch: ['#f43f8e', '#8b5cf6', '#38bdf8'],
    themeColorLight: '#FFF4F9',
    themeColorDark: '#160A15',
    cursor: {
      mid: '#FBCFE8',
      edge: '#F43F8E',
      tip: '#38BDF8',
      hoverBorder: '#F472B6',
      glow: 'rgba(244, 63, 142, 0.82)',
    },
    svg: {
      stop1: '#f43f8e',
      stop2: '#8b5cf6',
      stop3: '#38bdf8',
      halo: '#f43f8e',
      orbStroke: '#f472b6',
      orb2Tint: '#e0f2fe',
    },
    three: {
      lightSlab: '#f46ca8',
      darkSlab: '#f472b6',
      lightRim: '#db2777',
      darkRim: '#f9a8d4',
      lightDrop1: '#ec4899',
      darkDrop1: '#f472b6',
      lightDrop2: '#38bdf8',
      darkDrop2: '#7dd3fc',
      jewel: '#38bdf8',
      lightA: '#f43f8e',
      lightB: '#38bdf8',
      barsLight: ['#be185d', '#7c3aed', '#0284c7', '#db2777'],
      barsDark: ['#f472b6', '#c084fc', '#38bdf8', '#fb7185'],
      code: {
        dots: ['#f43f8e', '#8b5cf6', '#38bdf8'],
        darkBg0: 'rgba(40, 14, 36, 0.8)',
        darkBg1: 'rgba(24, 18, 46, 0.74)',
        lightBg1: 'rgba(253, 232, 245, 0.8)',
        darkBorder: 'rgba(244, 114, 182, 0.42)',
        lightBorder: 'rgba(219, 39, 119, 0.34)',
        darkDivider: 'rgba(244, 114, 182, 0.24)',
        lightDivider: 'rgba(219, 39, 119, 0.2)',
        darkBadgeBg: 'rgba(244, 63, 142, 0.22)',
        lightBadgeBg: 'rgba(219, 39, 119, 0.13)',
        darkBadgeText: '#f9a8d4',
        lightBadgeText: '#be185d',
        darkOutBg: 'rgba(56, 189, 248, 0.16)',
        lightOutBg: 'rgba(14, 165, 233, 0.14)',
        darkSyntax: { kw: '#f472b6', fn: '#c084fc', str: '#7dd3fc', plain: '#fdf2f8', comment: '#b584a8', out: '#7dd3fc' },
        lightSyntax: { kw: '#be185d', fn: '#6d28d9', str: '#0369a1', plain: '#2e0f25', comment: '#7d5270', out: '#0369a1' },
      },
    },
  },

  cobalt: {
    id: 'cobalt',
    name: 'Glacier Sapphire',
    tagline: 'Electric cobalt, glacier cyan & indigo',
    swatch: ['#2563eb', '#06b6d4', '#6366f1'],
    themeColorLight: '#F2F6FF',
    themeColorDark: '#060E1E',
    cursor: {
      mid: '#BFDBFE',
      edge: '#3B82F6',
      tip: '#06B6D4',
      hoverBorder: '#38BDF8',
      glow: 'rgba(59, 130, 246, 0.85)',
    },
    svg: {
      stop1: '#2563eb',
      stop2: '#06b6d4',
      stop3: '#6366f1',
      halo: '#3b82f6',
      orbStroke: '#38bdf8',
      orb2Tint: '#e0e7ff',
    },
    three: {
      lightSlab: '#3b82f6',
      darkSlab: '#60a5fa',
      lightRim: '#1d4ed8',
      darkRim: '#38bdf8',
      lightDrop1: '#2563eb',
      darkDrop1: '#60a5fa',
      lightDrop2: '#06b6d4',
      darkDrop2: '#22d3ee',
      jewel: '#38bdf8',
      lightA: '#3b82f6',
      lightB: '#06b6d4',
      barsLight: ['#1d4ed8', '#0284c7', '#4338ca', '#0891b2'],
      barsDark: ['#60a5fa', '#22d3ee', '#818cf8', '#38bdf8'],
      code: {
        dots: ['#2563eb', '#06b6d4', '#6366f1'],
        darkBg0: 'rgba(10, 22, 48, 0.8)',
        darkBg1: 'rgba(8, 30, 52, 0.74)',
        lightBg1: 'rgba(224, 238, 255, 0.8)',
        darkBorder: 'rgba(96, 165, 250, 0.42)',
        lightBorder: 'rgba(37, 99, 235, 0.34)',
        darkDivider: 'rgba(96, 165, 250, 0.24)',
        lightDivider: 'rgba(37, 99, 235, 0.2)',
        darkBadgeBg: 'rgba(59, 130, 246, 0.22)',
        lightBadgeBg: 'rgba(37, 99, 235, 0.13)',
        darkBadgeText: '#93c5fd',
        lightBadgeText: '#1d4ed8',
        darkOutBg: 'rgba(6, 182, 212, 0.16)',
        lightOutBg: 'rgba(6, 182, 212, 0.14)',
        darkSyntax: { kw: '#60a5fa', fn: '#22d3ee', str: '#a5b4fc', plain: '#eff6ff', comment: '#7d98c4', out: '#38bdf8' },
        lightSyntax: { kw: '#1d4ed8', fn: '#0e7490', str: '#4338ca', plain: '#0a1936', comment: '#4e6794', out: '#0e7490' },
      },
    },
  },
};

export const AERO_PALETTE_LIST: AeroPaletteConfig[] = [
  AERO_PALETTES.aqua,
  AERO_PALETTES.aurora,
  AERO_PALETTES.coral,
  AERO_PALETTES.emerald,
  AERO_PALETTES.sakura,
  AERO_PALETTES.cobalt,
];

export function isAeroPaletteId(value: string | null): value is AeroPaletteId {
  return Boolean(value && value in AERO_PALETTES);
}
