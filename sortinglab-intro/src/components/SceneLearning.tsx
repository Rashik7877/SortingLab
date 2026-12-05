import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { GridBackdrop } from './BrandMark';

const BUBBLE_BARS = [82, 34, 68, 22, 92, 48, 58, 98];
const SORTED_BARS = [...BUBBLE_BARS].sort((a, b) => a - b);

const MERGE_CODE_LINES = [
  { num: '01', text: 'function mergeSort(arr) {' },
  { num: '02', text: '  if (arr.length <= 1) return arr;' },
  { num: '03', text: '  const mid = Math.floor(arr.length / 2);' },
  { num: '04', text: '  return merge(mergeSort(left), mergeSort(right));' },
  { num: '05', text: '}' },
];

export const SceneLearning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..85): Bubble Sort bars -> Phase 2 (85..175): Merge Sort sorted glow
  const isMergePhase = frame >= 82;
  const sortProgress = interpolate(frame, [16, 138], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const codeCardSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  const quizBadgeSpring = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const beat1Opacity = interpolate(frame, [6, 20, 102, 114], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beat2Spring = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  const exitOpacity = interpolate(frame, [196, 210], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barW = 46;
  const barGap = 14;
  const totalW = BUBBLE_BARS.length * barW + (BUBBLE_BARS.length - 1) * barGap;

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
      <GridBackdrop opacity={0.07} />

      {/* Center Bento Showcase: Visualizer Card + Code & Assessment Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'stretch',
          gap: 36,
          width: 1520,
          marginBottom: 56,
        }}
      >
        {/* Left: Bars sorting & transitioning Bubble -> Merge */}
        <div
          style={{
            flex: 1.15,
            height: 440,
            backgroundColor: COLORS.charcoal,
            border: `1.5px solid ${sortProgress > 0.94 ? COLORS.yellow : 'rgba(255,255,255,0.1)'}`,
            borderRadius: 24,
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: sortProgress > 0.94 ? `0 0 55px ${COLORS.yellowSoft}` : '0 24px 60px rgba(0,0,0,0.55)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  padding: '6px 14px',
                  borderRadius: 8,
                  backgroundColor: COLORS.yellowSoft,
                  color: COLORS.yellow,
                  border: `1px solid ${COLORS.yellow}`,
                }}
              >
                {isMergePhase ? 'MERGE SORT · O(n log n)' : 'BUBBLE SORT · O(n²)'}
              </span>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: sortProgress > 0.94 ? COLORS.yellow : COLORS.grey }}>
              {sortProgress > 0.94 ? 'SORTED ✓' : 'EXECUTING...'}
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              height: 280,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            {BUBBLE_BARS.map((val, idx) => {
              const sIdx = SORTED_BARS.indexOf(val);
              const x0 = idx * (barW + barGap) - totalW / 2 + barW / 2;
              const x1 = sIdx * (barW + barGap) - totalW / 2 + barW / 2;
              const curX = interpolate(sortProgress, [0, 1], [x0, x1]);
              const isSorted = sortProgress > 0.93;
              const isHighlighted = !isSorted && (idx === Math.floor(frame / 14) % 8);

              return (
                <div
                  key={val}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    width: barW,
                    height: (val / 100) * 245,
                    borderRadius: '10px 10px 4px 4px',
                    backgroundColor: isSorted
                      ? COLORS.yellow
                      : isHighlighted
                        ? COLORS.yellow
                        : '#2B2B2B',
                    transform: `translateX(${curX}px)`,
                    boxShadow: isSorted ? `0 0 28px ${COLORS.yellowGlow}` : 'none',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Code Snippet + Quiz Verification */}
        <div
          style={{
            flex: 0.95,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
            opacity: codeCardSpring,
            transform: `translateY(${interpolate(codeCardSpring, [0, 1], [28, 0])}px)`,
          }}
        >
          {/* Code Card */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.charcoal,
              border: '1.5px solid rgba(255,255,255,0.1)',
              borderRadius: 24,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.yellow }}>
                JavaScript · Reference
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.grey }}>
                Java · C · C++ · Python · JS
              </span>
            </div>

            {MERGE_CODE_LINES.map((line, i) => {
              const lineReveal = interpolate(frame, [28 + i * 8, 40 + i * 8], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={line.num}
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    lineHeight: 1.75,
                    color: i === 3 ? COLORS.yellow : COLORS.white,
                    opacity: lineReveal,
                    whiteSpace: 'pre',
                  }}
                >
                  <span style={{ color: COLORS.muted, marginRight: 16 }}>{line.num}</span>
                  {line.text}
                </div>
              );
            })}
          </div>

          {/* Quiz Check Pill Card */}
          <div
            style={{
              backgroundColor: COLORS.charcoal,
              border: `1.5px solid rgba(52, 211, 153, 0.55)`,
              borderRadius: 20,
              padding: '22px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: quizBadgeSpring,
              transform: `scale(${interpolate(quizBadgeSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: COLORS.white }}>
                Test Your Sorting Skills
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.grey, marginTop: 4 }}>
                Worst-case complexity of Merge Sort: O(n log n)
              </div>
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.bg,
                backgroundColor: COLORS.green,
                padding: '10px 18px',
                borderRadius: 999,
              }}
            >
              ✓ Correct
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Headlines */}
      <div style={{ position: 'relative', zIndex: 1, height: 92, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <h2
          style={{
            position: 'absolute',
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '-0.025em',
            opacity: beat1Opacity,
            margin: 0,
            textAlign: 'center',
          }}
        >
          From <span style={{ color: COLORS.yellow }}>Understanding</span> to Implementation.
        </h2>

        <h2
          style={{
            position: 'absolute',
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: '-0.025em',
            opacity: beat2Spring,
            transform: `translateY(${interpolate(beat2Spring, [0, 1], [24, 0])}px)`,
            margin: 0,
            textAlign: 'center',
          }}
        >
          Built for <span style={{ color: COLORS.yellow }}>Students</span>. Designed for Learning.
        </h2>
      </div>
    </div>
  );
};
