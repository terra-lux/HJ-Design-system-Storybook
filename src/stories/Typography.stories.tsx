import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = { title: 'Foundations/Typography', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const styles = [
  'caption-regular', 'caption-medium', 'caption-bold',
  'paragraph-14-regular', 'paragraph-14-medium', 'paragraph-14-bold',
  'paragraph-16-regular', 'paragraph-16-medium', 'paragraph-16-bold',
];

export const Scale: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {styles.map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
          <code style={{ width: 220, fontFamily: 'ui-monospace, monospace', fontSize: 12, color: 'var(--gray-600)' }}>
            .text-{s}
          </code>
          <span className={`text-${s}`}>다람쥐 헌 쳇바퀴에 타고파 · The quick brown fox</span>
        </div>
      ))}
    </div>
  ),
};
