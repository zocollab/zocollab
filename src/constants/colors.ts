// src/constants/colors.ts
// Onboarding/auth palette sampled from Figma (file ldj0ZBAEj5JMTmbmc6i5nK).
export const Colors = {
  primary: '#0065FF',

  // Full-screen background: a radial blue glow (upper area) fading to near-black.
  bgBase: '#04070D',
  glow: ['#2F74E0', '#16407C', '#0A1B33', '#04070D'] as const, // core -> edge
  // Blue pill button gradient.
  buttonGradient: ['#2A86FF', '#0065FF'] as const,

  // Surfaces.
  card: '#10151E',
  cardBorder: 'rgba(255,255,255,0.08)',
  inputBg: '#0E141D',
  inputBorder: 'rgba(255,255,255,0.10)',

  // Role card accents.
  creatorAccent: '#7C5CFF',
  brandAccent: '#FF4D6D',

  // Text.
  textPrimary: '#FFFFFF',
  textMuted: '#8A94A6',
  textFaint: '#5A6577',
} as const;
