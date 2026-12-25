declare module '@cloudflare/pages-plugin-vercel-og/api' {
  import type { ReactElement } from 'react';

  export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
  export type FontStyle = 'normal' | 'italic';

  export type FontOptions = {
    name: string;
    data: ArrayBuffer;
    weight?: FontWeight;
    style?: FontStyle;
  };

  export type ImageResponseOptions = ResponseInit & {
    width?: number;
    height?: number;
    fonts?: FontOptions[];
    debug?: boolean;
  };

  export class ImageResponse extends Response {
    constructor(element: ReactElement, options?: ImageResponseOptions);
  }
}
