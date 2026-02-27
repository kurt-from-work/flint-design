/**
 * Style Dictionary v4 configuration for Flint Design System
 *
 * Reads W3C DTCG token files from tokens/ and generates:
 * - CSS custom properties (src/styles/generated/tokens.css)
 *
 * Run: npx style-dictionary build --config sd.config.mjs
 *
 * Note: Dark mode values stored in $extensions.mode.dark are
 * preserved in the token files but not yet auto-generated as
 * separate CSS output. The existing globals.css handles light/dark
 * via :root/.dark selectors. This pipeline is ready to take over
 * when you want a single source of truth.
 */
export default {
  source: ['tokens/**/*.tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/generated/',
      prefix: 'flint',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          },
        },
      ],
    },
  },
};
