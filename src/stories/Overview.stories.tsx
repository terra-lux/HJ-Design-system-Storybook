import { Fragment, type CSSProperties, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';

/**
 * A single "system at a glance" page that renders every foundation and
 * component together — the view Storybook's per-story sidebar can't give you.
 * Doubles as the portfolio screenshot for the design-system case.
 */
const meta: Meta = {
  title: 'Overview',
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const grays = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((s) => `gray-${s}`);
const violets = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((s) => `violet-${s}`);
const typeStyles = [
  'caption-regular', 'caption-medium', 'caption-bold',
  'paragraph-14-regular', 'paragraph-14-medium', 'paragraph-14-bold',
  'paragraph-16-regular', 'paragraph-16-medium', 'paragraph-16-bold',
];
const spacings = [4, 8, 12, 16, 24, 32, 48, 64];
const radii = ['sm', 'md', 'lg', 'xl', 'full'];
const semantic = [
  'color-system-color-primary',
  'color-system-color-text-primary',
  'color-system-color-text-secondary',
  'color-system-color-background-gray',
  'color-system-color-background-violet',
  'color-system-color-error',
];

const wrap: CSSProperties = {
  fontFamily: 'var(--font-family-base)', color: 'var(--gray-900)',
  padding: 48, maxWidth: 1160, margin: '0 auto',
};
const sectionTitle: CSSProperties = {
  font: '700 13px/1 var(--font-family-base)', letterSpacing: 1,
  textTransform: 'uppercase', color: '#979797', margin: '0 0 18px',
};
const card: CSSProperties = {
  border: '1px solid var(--gray-300)', borderRadius: 'var(--radius-lg)',
  padding: 28, marginBottom: 24,
};
const mono: CSSProperties = { fontFamily: 'ui-monospace, monospace', fontSize: 11, color: '#979797' };

function Sw({ name, big, label }: { name: string; big?: boolean; label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: big ? 118 : 64 }}>
      <div style={{ height: big ? 56 : 40, borderRadius: 8, background: `var(--${name})`, border: '1px solid var(--gray-200)' }} />
      <code style={{ ...mono, fontSize: 10 }}>{label ?? name}</code>
    </div>
  );
}

function BtnCell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <span style={{ fontSize: 12, fontWeight: 500, color: '#979797' }}>{label}</span>
      {children}
    </div>
  );
}

export const AllInOne: Story = {
  name: '전체 보기',
  render: () => (
    <div style={wrap}>
      <header style={{ marginBottom: 44 }}>
        <h1 style={{ font: '700 34px/1.2 var(--font-family-base)', margin: '0 0 8px' }}>HJ Design System</h1>
        <p style={{ margin: 0, color: 'var(--gray-600)', fontSize: 16 }}>
          Figma tokens → Style Dictionary → React · system at a glance
        </p>
      </header>

      <section style={card}>
        <h2 style={sectionTitle}>Color · Primitives</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
          {grays.map((n) => <Sw key={n} name={n} />)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          {violets.map((n) => <Sw key={n} name={n} />)}
          <Sw name="red-500" />
        </div>
        <h2 style={sectionTitle}>Color · Semantic</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {semantic.map((n) => <Sw key={n} name={n} big label={n.replace('color-system-', '')} />)}
        </div>
      </section>

      <section style={card}>
        <h2 style={sectionTitle}>Typography</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {typeStyles.map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
              <code style={{ ...mono, width: 200 }}>{s}</code>
              <span className={`text-${s}`}>다람쥐 헌 쳇바퀴에 타고파 · Ag 123</span>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <section style={{ ...card, marginBottom: 0 }}>
          <h2 style={sectionTitle}>Spacing</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {spacings.map((s) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <code style={{ ...mono, width: 110 }}>spacing-{s}</code>
                <div style={{ height: 14, width: `var(--spacing-${s})`, background: 'var(--violet-400)', borderRadius: 3 }} />
                <span style={{ fontSize: 11, color: '#979797' }}>{s}px</span>
              </div>
            ))}
          </div>
        </section>
        <section style={{ ...card, marginBottom: 0 }}>
          <h2 style={sectionTitle}>Radius</h2>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {radii.map((r) => (
              <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                <div style={{ width: 64, height: 64, background: 'var(--violet-100)', border: '2px solid var(--violet-400)', borderRadius: `var(--radius-${r})` }} />
                <code style={{ ...mono, fontSize: 10 }}>radius-{r}</code>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section style={card}>
        <h2 style={sectionTitle}>Components · Button</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 20, alignItems: 'end' }}>
          {(['solid', 'text'] as const).map((v) => (
            <Fragment key={v}>
              <BtnCell label={`${v} · default`}><Button variant={v}>버튼명</Button></BtnCell>
              <BtnCell label={`${v} · hovered`}><Button variant={v} className="hj-force-hovered">버튼명</Button></BtnCell>
              <BtnCell label={`${v} · pressed`}><Button variant={v} className="hj-force-pressed">버튼명</Button></BtnCell>
              <BtnCell label={`${v} · disabled`}><Button variant={v} disabled>버튼명</Button></BtnCell>
            </Fragment>
          ))}
        </div>
      </section>

      <section style={{ ...card, background: 'var(--violet-50)', borderColor: 'var(--violet-200)', marginBottom: 0 }}>
        <h2 style={{ ...sectionTitle, color: 'var(--violet-600)' }}>Coverage — 정직한 구축 현황</h2>
        <div style={{ display: 'flex', gap: 56, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-700)', marginBottom: 10 }}>✅ Built</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--gray-700)', fontSize: 14, lineHeight: 1.8 }}>
              <li>Color tokens (Primitives · Semantic)</li>
              <li>Typography scale</li>
              <li>Spacing · Radius</li>
              <li>Button (solid · text)</li>
            </ul>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#979797', marginBottom: 10 }}>⬜ Planned</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: '#979797', fontSize: 14, lineHeight: 1.8 }}>
              <li>TextField · Select · ListItem</li>
              <li>AppBar · BottomNavigation</li>
              <li>Heading type scale (16px+)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  ),
};
