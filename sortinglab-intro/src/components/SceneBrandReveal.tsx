import React from 'react';
import { Easing, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { BrandMarkS, BrowserFrame, GridBackdrop } from './BrandMark';

export const SceneBrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part A (frames 0..64): Logo mark build + impact
  const markSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  // Impact shockwave ring at frame 18
  const ringProgress = interpolate(frame, [16, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Whip transition at frame 56..70 into live homepage recording
  const whipProgress = interpolate(frame, [54, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.7, 0, 0.2, 1),
  });

  const introTranslateX = interpolate(whipProgress, [0, 1], [0, -1920]);
  const siteTranslateX = interpolate(whipProgress, [0, 1], [1920, 0]);

  // Slow push-in on real homepage hero (frames 64..180)
  const heroPushScale = interpolate(frame, [64, 180], [0.96, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeSpring = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 17, stiffness: 160 },
  });

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <GridBackdrop opacity={0.07} />

      {/* PART A: Yellow "S" Mark & "Introducing SORTINGLAB" */}
      {whipProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateX(${introTranslateX}px)`,
          }}
        >
          {/* Impact shockwave */}
          <div
            style={{
              position: 'absolute',
              width: 220,
              height: 220,
              borderRadius: 48,
              border: `3px solid ${COLORS.yellow}`,
              transform: `scale(${interpolate(ringProgress, [0, 1], [0.8, 3.2])})`,
              opacity: interpolate(ringProgress, [0, 0.2, 1], [0, 0.85, 0]),
            }}
          />

          <BrandMarkS size={156} progress={markSpring} glow />

          <div
            style={{
              marginTop: 34,
              textAlign: 'center',
              opacity: titleSpring,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: COLORS.yellow,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              Introducing
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 88,
                fontWeight: 700,
                color: COLORS.white,
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              SORTING<span style={{ color: COLORS.yellow }}>LAB</span>
            </div>
          </div>
        </div>
      )}

      {/* PART B: Live Homepage Capture with Push-in + Editorial Labels */}
      {whipProgress > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateX(${siteTranslateX}px)`,
          }}
        >
          <BrowserFrame
            url="https://sortinglab.in"
            label="LIVE PLATFORM"
            scale={heroPushScale}
          >
            <OffthreadVideo
              src={staticFile('clips/01-homepage-hero.webm')}
              startFrom={60}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
          </BrowserFrame>

          {/* Bottom floating editorial caption bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 44,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              backgroundColor: 'rgba(15, 15, 15, 0.94)',
              border: `1.5px solid rgba(251, 227, 17, 0.55)`,
              borderRadius: 16,
              padding: '14px 28px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              opacity: badgeSpring,
              transform: `translateY(${interpolate(badgeSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            <BrandMarkS size={42} glow={false} />
            <div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.white,
                  lineHeight: 1.15,
                }}
              >
                Your Interactive Sorting Learning Platform
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  color: COLORS.yellow,
                  marginTop: 2,
                }}
              >
                sortinglab.in · 12 Algorithms · Free &amp; Open
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
