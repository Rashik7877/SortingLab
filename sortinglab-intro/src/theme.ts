import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const spaceGrotesk = loadSpaceGrotesk('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const jetBrainsMono = loadJetBrainsMono('normal', {
  weights: ['400', '500', '700'],
  subsets: ['latin'],
});

export const FONT_DISPLAY = spaceGrotesk.fontFamily;
export const FONT_MONO = jetBrainsMono.fontFamily;

export const COLORS = {
  bg: '#090909',
  charcoal: '#151515',
  surface: '#1D1D1D',
  border: 'rgba(255, 255, 255, 0.10)',
  yellow: '#FBE311',
  yellowSoft: 'rgba(251, 227, 17, 0.14)',
  yellowGlow: 'rgba(251, 227, 17, 0.35)',
  white: '#FFFFFF',
  grey: '#8A8A8A',
  muted: '#525252',
  green: '#34D399',
  blue: '#4F75FF',
} as const;

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_DURATION_FRAMES = 1260; // 42 seconds @ 30 fps

export const SCENES = {
  hook: { from: 0, duration: 150 },         // 0:00 - 0:05
  problem: { from: 150, duration: 150 },   // 0:05 - 0:10
  reveal: { from: 300, duration: 180 },    // 0:10 - 0:16
  features: { from: 480, duration: 330 },  // 0:16 - 0:27
  learning: { from: 810, duration: 210 },  // 0:27 - 0:34
  endCard: { from: 1020, duration: 240 },  // 0:34 - 0:42
} as const;
