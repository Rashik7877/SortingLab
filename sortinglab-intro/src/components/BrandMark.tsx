import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';

export const GridBackdrop: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: COLORS.bg,
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,${opacity}) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, transparent 25%, rgba(9, 9, 9, 0.92) 85%)',
        }}
      />
    </div>
  );
};

export const BrandMarkS: React.FC<{
  size?: number;
  progress?: number;
  glow?: boolean;
}> = ({ size = 120, progress = 1, glow = true }) => {
  const scale = interpolate(progress, [0, 1], [0.75, 1]);
  const radius = size * 0.22;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: COLORS.yellow,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        boxShadow: glow ? `0 0 60px ${COLORS.yellowGlow}` : 'none',
        position: 'relative',
      }}
    >
      <span
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: size * 0.62,
          fontWeight: 700,
          color: COLORS.bg,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          userSelect: 'none',
        }}
      >
        S
      </span>
    </div>
  );
};

export const BrowserFrame: React.FC<{
  children: React.ReactNode;
  url?: string;
  label?: string;
  scale?: number;
  translateX?: number;
  translateY?: number;
  opacity?: number;
}> = ({
  children,
  url = 'sortinglab.in',
  label,
  scale = 1,
  translateX = 0,
  translateY = 0,
  opacity = 1,
}) => {
  return (
    <div
      style={{
        width: 1504,
        height: 888,
        borderRadius: 18,
        overflow: 'hidden',
        backgroundColor: COLORS.charcoal,
        border: `1.5px solid rgba(255, 255, 255, 0.14)`,
        boxShadow: '0 36px 90px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(251, 227, 17, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
        opacity,
      }}
    >
      {/* Minimal browser chrome header (no fake site controls) */}
      <div
        style={{
          height: 42,
          backgroundColor: '#111111',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 130 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: '#3A3A3A' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: '#3A3A3A' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: '#3A3A3A' }} />
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            color: COLORS.grey,
            backgroundColor: '#191919',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 6,
            padding: '4px 18px',
          }}
        >
          {url}
        </div>
        <div style={{ minWidth: 130, textAlign: 'right', whiteSpace: 'nowrap' }}>
          {label ? (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: COLORS.yellow,
                letterSpacing: '0.06em',
              }}
            >
              {label}
            </span>
          ) : null}
        </div>
      </div>

      {/* Viewport */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden', backgroundColor: '#0e1017' }}>
        {children}
      </div>
    </div>
  );
};

export const KineticPill: React.FC<{
  text: string;
  subtext?: string;
  delay?: number;
}> = ({ text, subtext, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  const y = interpolate(enter, [0, 1], [-24, 0]);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        backgroundColor: 'rgba(21, 21, 21, 0.94)',
        border: `1.5px solid ${COLORS.yellow}`,
        borderRadius: 999,
        padding: '12px 24px',
        transform: `translateY(${y}px)`,
        opacity: enter,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 99,
          backgroundColor: COLORS.yellow,
          boxShadow: `0 0 12px ${COLORS.yellow}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 28,
          fontWeight: 700,
          color: COLORS.white,
          letterSpacing: '-0.02em',
        }}
      >
        {text}
      </span>
      {subtext ? (
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: COLORS.yellow,
            paddingLeft: 8,
            borderLeft: '1px solid rgba(255,255,255,0.16)',
          }}
        >
          {subtext}
        </span>
      ) : null}
    </div>
  );
};
