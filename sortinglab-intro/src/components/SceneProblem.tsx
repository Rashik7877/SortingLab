import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { GridBackdrop } from './BrandMark';

const BARS_INITIAL = [74, 28, 92, 40, 62, 18, 84, 52, 98, 34];
const BARS_SORTED = [...BARS_INITIAL].sort((a, b) => a - b);

const CODE_FRAGMENTS = [
  'for (let i = 0; i < n - 1; i++)',
  'if (arr[j] > arr[j + 1]) swap(j, j + 1);',
  'O(n log n)  // divide & conquer',
  'partition(arr, low, high)',
];

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bars morph gradually toward sorted order across scene
  const sortProgress = interpolate(frame, [28, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.8, 0.25, 1),
  });

  // Two-beat text crossfade
  const line1Opacity = interpolate(frame, [4, 18, 72, 86], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2Spring = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const exitOpacity = interpolate(frame, [138, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barWidth = 56;
  const barGap = 18;
  const totalWidth = BARS_INITIAL.length * barWidth + (BARS_INITIAL.length - 1) * barGap;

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
        opacity: exitOpacity,
      }}
    >
      <GridBackdrop opacity={0.06} />

      {/* Blurred background code fragments */}
      {CODE_FRAGMENTS.map((line, i) => {
        const driftX = interpolate(frame, [0, 150], [i % 2 === 0 ? -40 : 40, i % 2 === 0 ? 40 : -40]);
        const positions = [
          { top: 150, left: 130 },
          { top: 240, right: 120 },
          { bottom: 180, left: 160 },
          { bottom: 240, right: 150 },
        ][i];

        return (
          <div
            key={line}
            style={{
              position: 'absolute',
              ...positions,
              fontFamily: FONT_MONO,
              fontSize: 22,
              color: COLORS.grey,
              opacity: 0.24,
              filter: 'blur(3px)',
              transform: `translateX(${driftX}px)`,
              whiteSpace: 'nowrap',
            }}
          >
            {line}
          </div>
        );
      })}

      {/* Center sorting bars card */}
      <div
        style={{
          width: totalWidth + 120,
          height: 360,
          backgroundColor: COLORS.charcoal,
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 24,
          padding: '40px 60px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          position: 'relative',
          marginBottom: 56,
          boxShadow: '0 28px 70px rgba(0,0,0,0.6)',
        }}
      >
        {BARS_INITIAL.map((val, idx) => {
          const sortedIdx = BARS_SORTED.indexOf(val);
          const xStart = idx * (barWidth + barGap) - totalWidth / 2 + barWidth / 2;
          const xEnd = sortedIdx * (barWidth + barGap) - totalWidth / 2 + barWidth / 2;
          const curX = interpolate(sortProgress, [0, 1], [xStart, xEnd]);

          // Highlight currently active pair moving across
          const activeIndex = Math.floor(interpolate(frame, [28, 128], [0, 9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          const isActive = Math.abs(idx - activeIndex) <= 1 && sortProgress > 0.05 && sortProgress < 0.96;
          const isDone = sortProgress >= 0.96;

          const barHeight = (val / 100) * 240;

          return (
            <div
              key={val}
              style={{
                position: 'absolute',
                bottom: 42,
                width: barWidth,
                height: barHeight,
                borderRadius: '10px 10px 4px 4px',
                backgroundColor: isDone
                  ? COLORS.yellow
                  : isActive
                    ? COLORS.yellow
                    : '#2B2B2B',
                border: `1.5px solid ${isDone || isActive ? COLORS.yellow : 'rgba(255,255,255,0.12)'}`,
                transform: `translateX(${curX}px)`,
                boxShadow: isDone || isActive ? `0 0 24px ${COLORS.yellowGlow}` : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Beat 1 & Beat 2 Headlines */}
      <div style={{ position: 'relative', height: 96, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <h2
          style={{
            position: 'absolute',
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '-0.025em',
            opacity: line1Opacity,
            margin: 0,
            textAlign: 'center',
          }}
        >
          Learning DSA shouldn&apos;t be complicated.
        </h2>

        <h2
          style={{
            position: 'absolute',
            fontFamily: FONT_DISPLAY,
            fontSize: 64,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '-0.03em',
            opacity: line2Spring,
            transform: `translateY(${interpolate(line2Spring, [0, 1], [24, 0])}px)`,
            margin: 0,
            textAlign: 'center',
          }}
        >
          <span style={{ color: COLORS.yellow }}>See it.</span> Understand it.{' '}
          <span style={{ color: COLORS.yellow }}>Master it.</span>
        </h2>
      </div>
    </div>
  );
};
