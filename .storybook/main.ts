import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  // Allow requests coming through a Cloudflare quick tunnel (temporary sharing).
  // Vite blocks unknown hosts by default; this permits *.trycloudflare.com.
  async viteFinal(config) {
    config.server = config.server ?? {};
    config.server.allowedHosts = ['.trycloudflare.com'];
    return config;
  },
};

export default config;
