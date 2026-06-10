import type { CSSProperties, HTMLAttributes } from 'react';

interface ModelViewerElement extends HTMLAttributes<HTMLElement> {
  src?: string;
  alt?: string;
  autoplay?: boolean;
  'animation-name'?: string;
  'camera-controls'?: boolean;
  'touch-action'?: string;
  'interaction-prompt'?: string;
  'shadow-intensity'?: string;
  'shadow-softness'?: string;
  exposure?: string;
  'environment-image'?: string;
  'camera-orbit'?: string;
  'field-of-view'?: string;
  style?: CSSProperties & { '--poster-color'?: string };
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': ModelViewerElement;
    }
  }
}

export {};
