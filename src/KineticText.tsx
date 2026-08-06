import type {CSSProperties} from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const WORDS = [
  {text: 'People', accent: false},
  {text: 'THINK', accent: true},
  {text: 'that', accent: false},
] as const;

const containerStyle: CSSProperties = {
  alignItems: 'center',
  backgroundColor: '#ffffff',
  display: 'flex',
  fontFamily: 'Arial, Helvetica, sans-serif',
  justifyContent: 'center',
};

const phraseStyle: CSSProperties = {
  alignItems: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: 22,
  padding: '0 80px',
  textAlign: 'center',
  width: '100%',
};

type AnimatedWordProps = {
  accent: boolean;
  index: number;
  text: string;
};

const AnimatedWord: React.FC<AnimatedWordProps> = ({accent, index, text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const delay = index * 15;
  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      mass: 0.8,
      stiffness: 120,
    },
  });
  const opacity = interpolate(progress, [0, 0.35, 1], [0, 1, 1]);
  const translateY = interpolate(progress, [0, 1], [100, 0]);
  const scale = interpolate(progress, [0, 1], [0.72, 1]);

  return (
    <span
      style={{
        color: accent ? '#378ADD' : '#1a1a2e',
        fontSize: accent ? 180 : 132,
        fontWeight: accent ? 900 : 700,
        letterSpacing: accent ? -5 : -2,
        lineHeight: 0.95,
        opacity,
        textTransform: accent ? 'uppercase' : 'none',
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: 'center',
      }}
    >
      {text}
    </span>
  );
};

export const KineticText: React.FC = () => {
  return (
    <AbsoluteFill style={containerStyle}>
      <div style={phraseStyle}>
        {WORDS.map((word, index) => (
          <AnimatedWord
            accent={word.accent}
            index={index}
            key={word.text}
            text={word.text}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
