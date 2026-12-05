import React from 'react';
import { Sequence } from 'remotion';
import { SCENES } from './theme';
import { SceneHook } from './components/SceneHook';
import { SceneProblem } from './components/SceneProblem';
import { SceneBrandReveal } from './components/SceneBrandReveal';
import { SceneFeatures } from './components/SceneFeatures';
import { SceneLearning } from './components/SceneLearning';
import { SceneEndCard } from './components/SceneEndCard';

export const SortingLabIntro: React.FC = () => {
  return (
    <div style={{ flex: 1, width: '100%', height: '100%', backgroundColor: '#090909' }}>
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <SceneHook />
      </Sequence>

      <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.duration}>
        <SceneProblem />
      </Sequence>

      <Sequence from={SCENES.reveal.from} durationInFrames={SCENES.reveal.duration}>
        <SceneBrandReveal />
      </Sequence>

      <Sequence from={SCENES.features.from} durationInFrames={SCENES.features.duration}>
        <SceneFeatures />
      </Sequence>

      <Sequence from={SCENES.learning.from} durationInFrames={SCENES.learning.duration}>
        <SceneLearning />
      </Sequence>

      <Sequence from={SCENES.endCard.from} durationInFrames={SCENES.endCard.duration}>
        <SceneEndCard />
      </Sequence>
    </div>
  );
};
