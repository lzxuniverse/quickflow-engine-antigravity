import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

let fontPromise: Promise<void> | null = null;

export function ensureQuickFlowFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined') {
    return Promise.resolve();
  }
  if (!fontPromise) {
    fontPromise = (async () => {
      const styleId = 'quickflow-display-fonts';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          @font-face {
            font-family: 'QuickFlowDisplay';
            src: url('${staticFile('fonts/Tektur-Black.woff2')}') format('woff2');
            font-weight: 900;
            font-style: normal;
            font-display: block;
          }
        `;
        document.head.appendChild(style);
      }
      await document.fonts.load("900 48px 'QuickFlowDisplay'");
      await document.fonts.ready;
    })();
  }
  return fontPromise;
}

export function useQuickFlowFonts(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const handle = delayRender('Loading QuickFlowDisplay local font');
    ensureQuickFlowFontsLoaded()
      .then(() => {
        setReady(true);
        continueRender(handle);
      })
      .catch((err) => {
        console.error('Failed to load QuickFlowDisplay font:', err);
        continueRender(handle);
      });
  }, []);

  return ready;
}
