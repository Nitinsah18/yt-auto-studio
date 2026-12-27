import type { PaletteKey } from './types';

export interface ThemePalette {
  name: string;
  bg: string;
  bgAlt: string;
  surface: string;
  surfaceBorder: string;
  primary: string;
  secondary: string;
  accent: string;
  glowPrimary: string;
  glowSecondary: string;
  text: string;
  textMuted: string;
  danger: string;
  success: string;
}

export const PALETTES: Record<PaletteKey, ThemePalette> = {
  cyan: {
    name: 'Cyber Cyan',
    bg: '#050914',
    bgAlt: '#0A1228',
    surface: 'rgba(13, 24, 52, 0.78)',
    surfaceBorder: 'rgba(56, 189, 248, 0.28)',
    primary: '#38BDF8',
    secondary: '#818CF8',
    accent: '#2DD4BF',
    glowPrimary: 'rgba(56, 189, 248, 0.22)',
    glowSecondary: 'rgba(129, 140, 248, 0.18)',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    danger: '#FB7185',
    success: '#34D399',
  },
  violet: {
    name: 'Quantum Violet',
    bg: '#070514',
    bgAlt: '#130D2E',
    surface: 'rgba(23, 15, 54, 0.78)',
    surfaceBorder: 'rgba(167, 139, 250, 0.30)',
    primary: '#A78BFA',
    secondary: '#F472B6',
    accent: '#38BDF8',
    glowPrimary: 'rgba(167, 139, 250, 0.24)',
    glowSecondary: 'rgba(244, 114, 182, 0.18)',
    text: '#F8FAFC',
    textMuted: '#A5B4FC',
    danger: '#FB7185',
    success: '#34D399',
  },
  emerald: {
    name: 'Signal Emerald',
    bg: '#040E0C',
    bgAlt: '#0A201B',
    surface: 'rgba(11, 36, 30, 0.78)',
    surfaceBorder: 'rgba(52, 211, 153, 0.28)',
    primary: '#34D399',
    secondary: '#22D3EE',
    accent: '#A3E635',
    glowPrimary: 'rgba(52, 211, 153, 0.22)',
    glowSecondary: 'rgba(34, 211, 238, 0.18)',
    text: '#F0FDF4',
    textMuted: '#99B8AF',
    danger: '#FB7185',
    success: '#4ADE80',
  },
  amber: {
    name: 'Solar Amber',
    bg: '#0E0905',
    bgAlt: '#21150A',
    surface: 'rgba(36, 23, 12, 0.80)',
    surfaceBorder: 'rgba(251, 191, 36, 0.30)',
    primary: '#FBBF24',
    secondary: '#FB923C',
    accent: '#38BDF8',
    glowPrimary: 'rgba(251, 191, 36, 0.22)',
    glowSecondary: 'rgba(251, 146, 60, 0.18)',
    text: '#FFFBEB',
    textMuted: '#C7B8A1',
    danger: '#FB7185',
    success: '#34D399',
  },
  rose: {
    name: 'Laser Rose',
    bg: '#0E050A',
    bgAlt: '#220C18',
    surface: 'rgba(40, 14, 28, 0.78)',
    surfaceBorder: 'rgba(251, 113, 133, 0.30)',
    primary: '#FB7185',
    secondary: '#C084FC',
    accent: '#38BDF8',
    glowPrimary: 'rgba(251, 113, 133, 0.22)',
    glowSecondary: 'rgba(192, 132, 252, 0.18)',
    text: '#FFF1F2',
    textMuted: '#C4A1AC',
    danger: '#F43F5E',
    success: '#34D399',
  },
};

export const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', 'Liberation Sans', 'DejaVu Sans', system-ui, sans-serif";

export const FONT_MONO =
  "'JetBrains Mono', 'Fira Code', 'Cascadia Mono', 'DejaVu Sans Mono', ui-monospace, monospace";
