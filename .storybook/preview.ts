import type { Preview } from '@storybook/react';
// Global token variables, typography, and font — loaded once for every story.
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Foundations', ['Colors', 'Typography', 'Spacing & Radius'], 'Components'],
      },
    },
  },
};

export default preview;
