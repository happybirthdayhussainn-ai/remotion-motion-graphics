import type {CSSProperties, FC, PropsWithChildren} from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const NAVY = '#1a1a2e';
const BLUE = '#378ADD';
const GRAY = '#888780';

const sceneStyle: CSSProperties = {
  alignItems: 'center',
  backgroundColor: '#ffffff',
  display: 'flex',
  fontFamily: 'Arial, Helvetica, sans-serif',
  justifyContent: 'center',
  overflow: 'hidden',
  padding: '0 72px',
  textAlign: 'center',
};

const stackStyle: CSSProperties = {
  alignItems: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: 34,
  width: '100%',
};

const Scene: FC<PropsWithChildren> = ({children}) => (
  <AbsoluteFill style={sceneStyle}>{children}</AbsoluteFill>
);

const SceneOne: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = [
    {text: 'TIME', accent: false},
    {text: 'NAHI HAI?', accent: true},
  ];

  return (
    <Scene>
      <div style={stackStyle}>
        {words.map((word, index) => {
          const progress = spring({
            frame: frame - index * 14,
            fps,
            config: {damping: 12, mass: 0.8, stiffness: 130},
          });

          return (
            <div
              key={word.text}
              style={{
                color: word.accent ? BLUE : NAVY,
                fontSize: word.accent ? 184 : 136,
                fontWeight: word.accent ? 900 : 750,
                letterSpacing: word.accent ? -7 : -4,
                lineHeight: 0.95,
                opacity: interpolate(progress, [0, 0.3, 1], [0, 1, 1]),
                transform: `translateY(${interpolate(progress, [0, 1], [100, 0])}px) scale(${interpolate(progress, [0, 1], [0.7, 1])})`,
              }}
            >
              {word.text}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const SceneTwo: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: {damping: 8, mass: 0.7, stiffness: 180},
  });

  return (
    <Scene>
      <div
        style={{
          color: BLUE,
          fontSize: 180,
          fontWeight: 900,
          letterSpacing: -9,
          lineHeight: 0.9,
          opacity: interpolate(pop, [0, 0.25, 1], [0, 1, 1]),
          transform: `scale(${interpolate(pop, [0, 1], [0.35, 1])})`,
          whiteSpace: 'nowrap',
        }}
      >
        NAPKIN.AI
      </div>
    </Scene>
  );
};

const SceneThree: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const firstLine = spring({
    frame,
    fps,
    config: {damping: 13, mass: 0.8, stiffness: 120},
  });
  const strikeProgress = interpolate(frame, [24, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const secondLine = spring({
    frame: frame - 56,
    fps,
    config: {damping: 9, mass: 0.75, stiffness: 165},
  });

  return (
    <Scene>
      <div style={{...stackStyle, gap: 70}}>
        <div
          style={{
            color: GRAY,
            fontSize: 148,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 1,
            opacity: interpolate(firstLine, [0, 0.3, 1], [0, 1, 1]),
            position: 'relative',
            transform: `translateY(${interpolate(firstLine, [0, 1], [80, 0])}px)`,
          }}
        >
          1 GHANTA
          <div
            style={{
              backgroundColor: GRAY,
              height: 12,
              left: -10,
              position: 'absolute',
              right: -10,
              top: '48%',
              transform: `scaleX(${strikeProgress})`,
              transformOrigin: 'left center',
            }}
          />
        </div>

        <div
          style={{
            color: BLUE,
            fontSize: 190,
            fontWeight: 900,
            letterSpacing: -8,
            lineHeight: 0.95,
            opacity: interpolate(secondLine, [0, 0.25, 1], [0, 1, 1]),
            transform: `scale(${interpolate(secondLine, [0, 1], [0.25, 1])})`,
            whiteSpace: 'nowrap',
          }}
        >
          2 MINUTE
        </div>
      </div>
    </Scene>
  );
};

const SceneFour: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bounce = spring({
    frame,
    fps,
    config: {damping: 7, mass: 0.8, stiffness: 170},
  });
  const subline = spring({
    frame: frame - 18,
    fps,
    config: {damping: 14, stiffness: 110},
  });

  return (
    <Scene>
      <div style={stackStyle}>
        <div
          style={{
            color: BLUE,
            fontSize: 200,
            fontWeight: 900,
            letterSpacing: -9,
            lineHeight: 0.9,
            opacity: interpolate(bounce, [0, 0.2, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(bounce, [0, 1], [-220, 0])}px) scale(${interpolate(bounce, [0, 1], [0.75, 1])})`,
          }}
        >
          FOLLOW
        </div>
        <div
          style={{
            color: NAVY,
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -3,
            opacity: interpolate(subline, [0, 0.35, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(subline, [0, 1], [50, 0])}px)`,
          }}
        >
          for more
        </div>
      </div>
    </Scene>
  );
};

export const KineticText: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      <Sequence from={0} durationInFrames={91}>
        <SceneOne />
      </Sequence>
      <Sequence from={91} durationInFrames={150}>
        <SceneTwo />
      </Sequence>
      <Sequence from={241} durationInFrames={420}>
        <SceneThree />
      </Sequence>
      <Sequence from={661} durationInFrames={137}>
        <SceneFour />
      </Sequence>
    </AbsoluteFill>
  );
};
