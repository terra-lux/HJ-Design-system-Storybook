import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: { children: '버튼명' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'text'] },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Solid: Story = { args: { variant: 'solid' } };
export const Text: Story = { args: { variant: 'text' } };
export const Disabled: Story = { args: { variant: 'solid', disabled: true } };

/**
 * The full status matrix from Figma. `default` and `disabled` are real props;
 * `hovered`/`pressed` are shown here with forced helper classes, but at runtime
 * they come from :hover / :active — hover the buttons above to see the real thing.
 */
export const AllStates: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const cell: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' };
    const label: React.CSSProperties = {
      fontFamily: 'var(--font-family-base)',
      fontSize: 12,
      fontWeight: 500,
      color: 'var(--color-system-color-text-secondary)',
    };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 24, alignItems: 'end' }}>
        {(['solid', 'text'] as const).map((v) => (
          <Fragment key={v}>
            <div style={cell}><span style={label}>{v} · default</span><Button variant={v}>버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · hovered</span><Button variant={v} className="hj-force-hovered">버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · pressed</span><Button variant={v} className="hj-force-pressed">버튼명</Button></div>
            <div style={cell}><span style={label}>{v} · disabled</span><Button variant={v} disabled>버튼명</Button></div>
          </Fragment>
        ))}
      </div>
    );
  },
};
