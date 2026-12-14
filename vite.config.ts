import { formatTimer } from '@eywaria-libs/time-utils';
import { defineConfig } from 'vite';

// The page is written when the site is built: the private library's output and the build's variable are in the
// HTML itself, so a plain HTTP read of the address shows both. A secret is never written: only whether the build had it.
export default defineConfig({
  plugins: [
    {
      name: 'linked-library-output',
      transformIndexHtml: (html) =>
        html
          .replace('%TIMER%', formatTimer(3725))
          .replace('%GREETING%', process.env.DEMO_GREETING ?? '(no DEMO_GREETING set)')
          .replace('%SECRET_SET%', process.env.DEMO_SECRET ? 'yes' : 'no'),
    },
  ],
});
