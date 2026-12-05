import React from 'react';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { BrandMarkS, GridBackdrop } from './BrandMark';

// 1280x720 YouTube Thumbnail matching the Production Plan spec
export const Thumbnail: React.FC = () => {
  const bars = [
    { label: 'S', height: 180 },
    { label: 'O', height: 275 },
    { label: 'R', height: 375 },
    { label: 'T', height: 485 },
  ];

  return (
    <div
      style={{
        width: 1280,
        height: 720,
        backgroundColor: COLORS.bg,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '64px 76px',
        overflow: 'hidden',
      }}
    >
      <GridBackdrop opacity={0.09} />

      {/* Outer subtle accent line */}
      <div
        style={{
          position: 'absolute',
          inset: 22,
          borderRadius: 22,
          border: '2px solid rgba(251, 227, 17, 0.35)',
          pointerEvents: 'none',
        }}
      />

      {/* Left copy block */}
      <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 620 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <BrandMarkS size={64} glow={false} />
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: '-0.03em',
            }}
          >
            SORTINGLAB
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 82,
            fontWeight: 700,
            color: COLORS.yellow,
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
          }}
        >
          See Every Step
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            color: COLORS.grey,
            marginTop: 8,
          }}
        >
          sortinglab.in
        </div>
      </div>

      {/* Right rising staircase yellow "SORT" bars */}
      <div
        style={{
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 20,
          height: 500,
          paddingRight: 12,
        }}
      >
        {bars.map((bar) => (
          <div
            key={bar.label}
            style={{
              width: 108,
              height: bar.height,
              backgroundColor: COLORS.yellow,
              borderRadius: '16px 16px 6px 6px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingBottom: 22,
              boxShadow: `0 0 42px ${COLORS.yellowGlow}`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 700,
                color: COLORS.bg,
                lineHeight: 1,
              }}
            >
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
