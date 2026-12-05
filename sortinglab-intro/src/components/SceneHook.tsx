import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { GridBackdrop } from './BrandMark';

const INITIAL_NUMS = [64, 21, 89, 12, 47, 35, 78, 9];
const SORTED_NUMS = [...INITIAL_NUMS].sort((a, b) => a - b);

// Initial scattered offsets around center
const SCATTER_OFFSETS = [
  { x: -520, y: -180, rot: -14 },
  { x: 310, y: -230, rot: 11 },
  { x: -160, y: 150, rot: -8 },
  { x: 540, y: 120, rot: 16 },
  { x: -410, y: 180, rot: -11 },
  { x: 140, y: -150, rot: 9 },
  { x: 460, y: -60, rot: -12 },
  { x: -610, y: -30, rot: 13 },
];

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snap progress: 0 -> 1 between frames 24 and 92
  const snapProgress = interpolate(frame, [24, 88], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Text fade-in & rise
  const textSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 18, stiffness: 140 },
  });
  const textY = interpolate(textSpring, [0, 1], [32, 0]);

  // Subtle exit fade on last 10 frames
  const exitOpacity = interpolate(frame, [138, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardWidth = 112;
  const gap = 20;
  const totalWidth = SORTED_NUMS.length * cardWidth + (SORTED_NUMS.length - 1) * gap;
  const startX = -totalWidth / 2 + cardWidth / 2;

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
        opacity: exitOpacity,
      }}
    >
      <GridBackdrop opacity={0.07} />

      {/* Top micro-tag */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          fontFamily: FONT_MONO,
          fontSize: 16,
          color: COLORS.grey,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          opacity: interpolate(frame, [6, 20], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        UNSORTED → ORDERED
      </div>

      {/* Number tiles stage */}
      <div
        style={{
          position: 'relative',
          width: 1200,
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 42,
        }}
      >
        {INITIAL_NUMS.map((num, idx) => {
          const appear = spring({
            frame: Math.max(0, frame - idx * 2),
            fps,
            config: { damping: 14, stiffness: 180 },
          });

          const sortedIndex = SORTED_NUMS.indexOf(num);
          const targetX = startX + sortedIndex * (cardWidth + gap);
          const scatter = SCATTER_OFFSETS[idx];

          // Glitch tick jitter right before locking
          const tickActive = frame >= 24 && frame <= 82;
          const jitterY = tickActive ? Math.sin((frame + idx * 5) * 1.9) * 4 * (1 - snapProgress) : 0;

          const curX = interpolate(snapProgress, [0, 1], [scatter.x, targetX]);
          const curY = interpolate(snapProgress, [0, 1], [scatter.y, 0]) + jitterY;
          const curRot = interpolate(snapProgress, [0, 1], [scatter.rot, 0]);

          const locked = snapProgress > 0.94;
          const lockPulse = locked
            ? interpolate(frame, [84 + sortedIndex * 2, 92 + sortedIndex * 2, 108 + sortedIndex * 2], [1, 1.09, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 1;

          return (
            <div
              key={num}
              style={{
                position: 'absolute',
                width: cardWidth,
                height: cardWidth,
                borderRadius: 18,
                backgroundColor: locked ? COLORS.yellow : COLORS.charcoal,
                border: `2px solid ${locked ? COLORS.yellow : 'rgba(251, 227, 17, 0.55)'}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translate(${curX}px, ${curY}px) rotate(${curRot}deg) scale(${appear * lockPulse})`,
                boxShadow: locked
                  ? `0 14px 40px ${COLORS.yellowGlow}`
                  : '0 12px 30px rgba(0, 0, 0, 0.55)',
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 40,
                  fontWeight: 700,
                  color: locked ? COLORS.bg : COLORS.yellow,
                  lineHeight: 1,
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  color: locked ? 'rgba(9,9,9,0.65)' : COLORS.grey,
                  marginTop: 6,
                }}
              >
                [{sortedIndex}]
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Hook Headline */}
      <h1
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 66,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: 'center',
          maxWidth: 1220,
          lineHeight: 1.12,
          letterSpacing: '-0.03em',
          transform: `translateY(${textY}px)`,
          opacity: textSpring,
          margin: 0,
        }}
      >
        Ever wondered how sorting algorithms{' '}
        <span style={{ color: COLORS.yellow }}>actually work</span>?
      </h1>
    </div>
  );
};
