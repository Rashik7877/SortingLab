import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { BrandMarkS, GridBackdrop } from './BrandMark';

export const SceneEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Yellow outer border frame stroke draw-in
  const frameDraw = interpolate(frame, [16, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const taglineSpring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const urlSpring = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const rectW = 1660;
  const rectH = 840;
  const perimeter = 2 * (rectW + rectH);

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <GridBackdrop opacity={0.07} />

      {/* Yellow line frame drawing in */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <rect
          x={(1920 - rectW) / 2}
          y={(1080 - rectH) / 2}
          width={rectW}
          height={rectH}
          rx={28}
          fill="none"
          stroke={COLORS.yellow}
          strokeWidth={3}
          strokeDasharray={perimeter}
          strokeDashoffset={perimeter * (1 - frameDraw)}
          opacity={0.85}
        />
      </svg>

      {/* Logo + Wordmark */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          opacity: logoSpring,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.85, 1])})`,
          marginBottom: 28,
        }}
      >
        <BrandMarkS size={116} progress={logoSpring} glow />
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 96,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '-0.035em',
            lineHeight: 1,
          }}
        >
          SORTING<span style={{ color: COLORS.yellow }}>LAB</span>
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 44,
          fontWeight: 600,
          color: COLORS.grey,
          letterSpacing: '-0.015em',
          marginBottom: 46,
          opacity: taglineSpring,
          transform: `translateY(${interpolate(taglineSpring, [0, 1], [20, 0])}px)`,
        }}
      >
        Visualize. <span style={{ color: COLORS.white }}>Learn.</span> Master.
      </div>

      {/* Large URL Display */}
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 58,
          fontWeight: 700,
          color: COLORS.bg,
          backgroundColor: COLORS.yellow,
          padding: '18px 54px',
          borderRadius: 18,
          letterSpacing: '-0.02em',
          boxShadow: `0 18px 60px ${COLORS.yellowGlow}`,
          opacity: urlSpring,
          transform: `scale(${interpolate(urlSpring, [0, 1], [0.9, 1])})`,
          marginBottom: 34,
        }}
      >
        sortinglab.in
      </div>

      {/* Call to Action */}
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 32,
          fontWeight: 600,
          color: COLORS.white,
          letterSpacing: '0.02em',
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [16, 0])}px)`,
        }}
      >
        Start Learning Today.
      </div>
    </div>
  );
};
