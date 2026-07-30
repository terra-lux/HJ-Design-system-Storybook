import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = { title: 'Foundations/Colors', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

function Swatch({ name, label }: { name: string; label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 120 }}>
      <div
        style={{
          height: 64,
          borderRadius: 10,
          background: `var(--${name})`,
          border: '1px solid var(--gray-300)',
        }}
      />
      <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: 'var(--gray-700)' }}>
        {label ?? name}
      </code>
    </div>
  );
}

function Row({ title, names, strip }: { title: string; names: string[]; strip?: string }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h3 style={{ font: '700 16px/1.4 var(--font-family-base)', margin: '0 0 16px' }}>{title}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {names.map((n) => <Swatch key={n} name={n} label={strip ? n.replace(strip, '') : n} />)}
      </div>
    </section>
  );
}

const grays = Array.from({ length: 11 }, (_, i) => `gray-${[0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900][i]}`);
const violets = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((s) => `violet-${s}`);

export const Primitives: Story = {
  render: () => (
    <div style={{ padding: 32 }}>
      <Row title="gray" names={grays} />
      <Row title="violet" names={violets} />
      <Row title="red" names={['red-500']} />
    </div>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div style={{ padding: 32 }}>
      <Row
        strip="color-system-"
        title="color-system / color"
        names={[
          'color-system-color-primary',
          'color-system-color-text-primary',
          'color-system-color-text-secondary',
          'color-system-color-background-gray',
          'color-system-color-background-violet',
          'color-system-color-error',
        ]}
      />
      <Row
        strip="color-system-"
        title="color-system / solid-button"
        names={[
          'color-system-solid-button-bg-default',
          'color-system-solid-button-bg-hovered',
          'color-system-solid-button-bg-pressed',
          'color-system-solid-button-bg-disabled',
          'color-system-solid-button-text-default',
          'color-system-solid-button-text-disabled',
        ]}
      />
      <Row
        strip="color-system-"
        title="color-system / text-button"
        names={[
          'color-system-text-button-bg-default',
          'color-system-text-button-bg-hovered',
          'color-system-text-button-bg-pressed',
          'color-system-text-button-text-default',
          'color-system-text-button-text-disabled',
        ]}
      />
    </div>
  ),
};
