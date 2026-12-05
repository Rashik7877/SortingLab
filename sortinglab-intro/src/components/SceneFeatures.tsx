import React from 'react';
import {
  Easing,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONT_DISPLAY, FONT_MONO } from '../theme';
import { BrowserFrame, GridBackdrop, KineticPill } from './BrandMark';

interface FeatureClip {
  id: string;
  file: string;
  url: string;
  tag: string;
  headline: string;
  subline: string;
  duration: number;
  startFrom?: number;
  playbackRate?: number;
  zoomFrom?: number;
  zoomTo?: number;
}

// 8 real site clips totaling 330 frames (0:16 -> 0:27 = 11.0s @ 30fps)
const CLIPS: FeatureClip[] = [
  {
    id: '01',
    file: 'clips/02-bubble-visualizer.webm',
    url: 'sortinglab.in/algorithms/bubble-sort/',
    tag: 'STEP-BY-STEP',
    headline: 'Visualize Every Step',
    subline: 'Manual Next / Prev control',
    duration: 42,
    startFrom: 300,
    playbackRate: 3.0,
    zoomFrom: 0.97,
    zoomTo: 1.02,
  },
  {
    id: '02',
    file: 'clips/03-step-explanation.webm',
    url: 'sortinglab.in/algorithms/bubble-sort/',
    tag: 'LIVE REASONING',
    headline: 'Understand Every Swap',
    subline: 'Step explanation panel',
    duration: 41,
    startFrom: 210,
    playbackRate: 2.2,
    zoomFrom: 1.0,
    zoomTo: 1.04,
  },
  {
    id: '03',
    file: 'clips/04-natureview-quicksort.webm',
    url: 'sortinglab.in/algorithms/quick-sort/',
    tag: 'NATUREVIEW',
    headline: 'Learn Through NatureView',
    subline: 'Visual animal avatars',
    duration: 42,
    startFrom: 270,
    playbackRate: 2.5,
    zoomFrom: 0.98,
    zoomTo: 1.03,
  },
  {
    id: '04',
    file: 'clips/05-algorithms-grid.webm',
    url: 'sortinglab.in/algorithms/',
    tag: '12 ALGORITHMS',
    headline: 'Bubble to Radix & Tim Sort',
    subline: 'Complete interactive library',
    duration: 41,
    startFrom: 110,
    playbackRate: 2.0,
    zoomFrom: 0.96,
    zoomTo: 1.01,
  },
  {
    id: '05',
    file: 'clips/06-code-tabs.webm',
    url: 'sortinglab.in/algorithms/merge-sort/',
    tag: '5 LANGUAGES',
    headline: 'Java, C, C++, Python & JS',
    subline: 'One-click verified code',
    duration: 41,
    startFrom: 215,
    playbackRate: 1.9,
    zoomFrom: 0.98,
    zoomTo: 1.03,
  },
  {
    id: '06',
    file: 'clips/07-complexity-matrix.webm',
    url: 'sortinglab.in/compare/all-sorting-algorithms/',
    tag: 'BIG-O ANALYSIS',
    headline: 'Compare Complexities',
    subline: 'Time, space & stability matrix',
    duration: 41,
    startFrom: 105,
    playbackRate: 2.0,
    zoomFrom: 0.96,
    zoomTo: 1.02,
  },
  {
    id: '07',
    file: 'clips/08-quiz-assessment.webm',
    url: 'sortinglab.in/#assessment-section',
    tag: 'ASSESSMENT',
    headline: 'Test Your Knowledge',
    subline: '10-question skill checks',
    duration: 41,
    startFrom: 345,
    playbackRate: 2.2,
    zoomFrom: 0.98,
    zoomTo: 1.03,
  },
  {
    id: '08',
    file: 'clips/09-compare-lab.webm',
    url: 'sortinglab.in/compare/',
    tag: 'BENCHMARK LAB',
    headline: 'Compare Algorithms',
    subline: 'Side-by-side execution',
    duration: 41,
    startFrom: 165,
    playbackRate: 2.4,
    zoomFrom: 0.97,
    zoomTo: 1.03,
  },
];

const FeatureClipCard: React.FC<{ clip: FeatureClip; index: number }> = ({ clip, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Crisp 6-frame whip slide in
  const enter = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const slideX = interpolate(enter, [0, 1], [index % 2 === 0 ? 110 : -110, 0]);
  const scale = interpolate(frame, [0, clip.duration], [clip.zoomFrom ?? 0.97, clip.zoomTo ?? 1.02]);

  const progressBar = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BrowserFrame
        url={clip.url}
        label={`${clip.id} / 08`}
        scale={scale}
        translateX={slideX}
        opacity={enter}
      >
        <OffthreadVideo
          src={staticFile(clip.file)}
          startFrom={clip.startFrom ?? 0}
          playbackRate={clip.playbackRate ?? 1}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </BrowserFrame>

      {/* Top-left editorial pill */}
      <div style={{ position: 'absolute', top: 40, left: 86 }}>
        <KineticPill text={clip.headline} subtext={clip.subline} delay={2} />
      </div>

      {/* Bottom progress segmented indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(15, 15, 15, 0.9)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 999,
          padding: '10px 20px',
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            color: COLORS.yellow,
            letterSpacing: '0.1em',
            marginRight: 6,
          }}
        >
          {clip.tag}
        </span>
        {CLIPS.map((c, idx) => {
          const active = idx === index;
          const passed = idx < index;
          return (
            <div
              key={c.id}
              style={{
                width: active ? 34 * Math.max(0.4, progressBar) : 14,
                height: 6,
                borderRadius: 99,
                backgroundColor: active
                  ? COLORS.yellow
                  : passed
                    ? 'rgba(251, 227, 17, 0.45)'
                    : 'rgba(255, 255, 255, 0.16)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export const SceneFeatures: React.FC = () => {
  let offset = 0;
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
      <GridBackdrop opacity={0.06} />
      {CLIPS.map((clip, idx) => {
        const from = offset;
        offset += clip.duration;
        return (
          <Sequence key={clip.id} from={from} durationInFrames={clip.duration}>
            <FeatureClipCard clip={clip} index={idx} />
          </Sequence>
        );
      })}
    </div>
  );
};
