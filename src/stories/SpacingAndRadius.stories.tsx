import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = { title: 'Foundations/Spacing & Radius', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const spacings = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72];
const radii = ['sm', 'md', 'lg', 'xl', 'full'];

export const Spacing: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {spacings.map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <code style={{ width: 160, fontFamily: 'ui-monospace, monospace', fontSize: 12, color: 'var(--gray-600)' }}>
            --spacing-{s}
          </code>
          <div style={{ height: 16, width: `var(--spacing-${s})`, background: 'var(--violet-400)', borderRadius: 3 }} />
          <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>{s}px</span>
        </div>
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {radii.map((r) => (
        <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <div
            style={{
              width: 96,
              height: 96,
              background: 'var(--violet-100)',
              border: '2px solid var(--violet-400)',
              borderRadius: `var(--radius-${r})`,
            }}
          />
          <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: 'var(--gray-700)' }}>
            --radius-{r}
          </code>
        </div>
      ))}
    </div>
  ),
};
