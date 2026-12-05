import React from 'react';
import { Composition, Still } from 'remotion';
import { SortingLabIntro } from './SortingLabIntro';
import { Thumbnail } from './components/Thumbnail';
import { FPS, HEIGHT, TOTAL_DURATION_FRAMES, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SortingLabIntro"
        component={SortingLabIntro}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Still
        id="SortingLabThumbnail"
        component={Thumbnail}
        width={1280}
        height={720}
      />
    </>
  );
};
