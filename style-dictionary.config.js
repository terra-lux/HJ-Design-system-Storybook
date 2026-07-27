import StyleDictionary from 'style-dictionary';

/**
 * HJ Design System — token build config.
 *
 * Reads the platform-agnostic token JSON in /tokens and emits CSS custom
 * properties in src/styles/tokens.css. This is the "design → code" bridge:
 * the JSON is the single source of truth (exported from Figma variables),
 * and every platform (CSS here, but could also be iOS/Android/JS) is
 * generated from it so values never drift.
 *
 * Run with:  npm run tokens
 */

// Keep Figma's px values 1:1 instead of the default rem conversion, so the
// generated CSS matches the Figma spec exactly (easier to verify, and fine
// for a fixed-viewport financial app).
StyleDictionary.registerTransform({
  name: 'size/px',
  type: 'value',
  filter: (token) => token.type === 'dimension',
  transform: (token) => `${token.value}px`,
});

export default {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      // Explicit transform list (not the built-in "css" group) so we can
      // swap in size/px above instead of size/rem.
      transforms: ['attribute/cti', 'name/kebab', 'color/css', 'size/px', 'fontFamily/css'],
      buildPath: 'src/styles/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            // Emit semantic tokens as var(--primitive) references instead of
            // baking in the hex — this preserves the 2-tier architecture
            // (Primitives → Semantic) in the output, so theming stays in one place.
            outputReferences: true,
          },
        },
      ],
    },
  },
};
