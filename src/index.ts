import {createElement} from 'react';
import {Composition, registerRoot} from 'remotion';
import {KineticText} from './KineticText';

const RemotionRoot = () =>
  createElement(Composition, {
    id: 'KineticText',
    component: KineticText,
    durationInFrames: 798,
    fps: 30,
    width: 1080,
    height: 1920,
  });

registerRoot(RemotionRoot);
