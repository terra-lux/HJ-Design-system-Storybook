import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';

const meta: Meta = {
  title: 'Prototypes/금융앱 · 송금 화면',
  parameters: { layout: 'centered' },
};
export default meta;
type Story = StoryObj;

/**
 * 미구현 표시용 플레이스홀더.
 * 디자인시스템에 아직 없는 컴포넌트는 지어내지 않고 여기에 "무엇이 필요한지" 텍스트로만 남긴다.
 */
function Missing({ label, height = 56 }: { label: string; height?: number }) {
  return (
    <div
      style={{
        border: '1.5px dashed var(--gray-400)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--gray-100)',
        color: 'var(--gray-600)',
        minHeight: height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--spacing-12)',
        fontFamily: 'var(--font-family-base)',
        fontSize: 12,
        lineHeight: 1.45,
      }}
    >
      ⬚ {label}
    </div>
  );
}

export const 송금화면: Story = {
  name: '송금 확인 화면',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      {/* 폰 프레임 */}
      <div
        style={{
          width: 390,
          border: '1px solid var(--gray-300)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background: 'var(--color-system-color-background-gray)',
          fontFamily: 'var(--font-family-base)',
        }}
      >
        <Missing label="상태바 (StatusBar) — 미구현" height={28} />
        <Missing label="앱바: 뒤로가기 · 타이틀 (AppBar) — 미구현" height={48} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-20)', padding: 'var(--spacing-20)' }}>
          {/* 화면 타이틀 — 실제 타이포 토큰 사용 (구현됨) */}
          <div>
            <div className="text-paragraph-16-bold" style={{ color: 'var(--color-system-color-text-primary)' }}>
              송금하기
            </div>
            <div className="text-caption-regular" style={{ color: 'var(--gray-500)', marginTop: 4 }}>
              ※ 디자인시스템 최대 타이포는 16px — 화면 타이틀용 큰 스타일 미정의
            </div>
          </div>

          {/* 받는 사람 / 금액 입력 — 미구현 */}
          <Missing label="받는 사람 입력 (TextField) — 미구현" />
          <Missing label="금액 입력 (TextField, 숫자 키패드) — 미구현" height={72} />

          {/* 출금 계좌 선택 — 미구현 */}
          <Missing label="출금 계좌 선택 (Select / ListItem) — 미구현" />

          {/* 잔액 안내 — 실제 토큰만으로 표현 (텍스트, 구현됨) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              padding: 'var(--spacing-16)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-system-color-background-violet)',
            }}
          >
            <span className="text-caption-medium" style={{ color: 'var(--color-system-color-text-secondary)' }}>
              송금 후 예상 잔액
            </span>
            <span className="text-paragraph-16-bold" style={{ color: 'var(--color-system-color-primary)' }}>
              1,234,000원
            </span>
          </div>

          {/* 에러/주의 문구 — error 토큰 사용 (구현됨) */}
          <span className="text-caption-regular" style={{ color: 'var(--color-system-color-error)' }}>
            · 1회 송금 한도를 확인하세요.
          </span>

          {/* CTA — 실제 Button 컴포넌트 (구현됨) */}
          <div style={{ display: 'flex', gap: 'var(--spacing-8)' }}>
            <Button variant="text">취소</Button>
            <Button variant="solid">송금하기</Button>
          </div>
          <div className="text-caption-regular" style={{ color: 'var(--gray-500)' }}>
            ※ 화면 꽉 채우는 버튼은 fullWidth prop 미구현 — 현재는 콘텐츠 너비
          </div>
        </div>

        <Missing label="하단 탭바 (BottomNavigation) — 미구현" height={56} />
      </div>

      {/* 범례 */}
      <div style={{ width: 260, fontFamily: 'var(--font-family-base)', fontSize: 13, lineHeight: 1.6, color: 'var(--gray-700)' }}>
        <div className="text-paragraph-14-bold" style={{ color: 'var(--gray-900)', marginBottom: 8 }}>
          범례
        </div>
        <div style={{ marginBottom: 6 }}>
          <strong style={{ color: 'var(--color-system-color-primary)' }}>채워진 요소</strong> = 디자인시스템에 구현됨
          (Button · 색상 · 타이포 · 스페이싱 토큰)
        </div>
        <div style={{ marginBottom: 16 }}>
          <strong>⬚ 점선 박스</strong> = 미구현. 지어내지 않고 필요한 컴포넌트만 텍스트로 표기.
        </div>
        <div className="text-paragraph-14-bold" style={{ color: 'var(--gray-900)', marginBottom: 8 }}>
          채우려면 필요한 컴포넌트
        </div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>AppBar (뒤로가기 · 타이틀)</li>
          <li>TextField (텍스트 · 금액 입력)</li>
          <li>Select / ListItem (계좌 선택)</li>
          <li>BottomNavigation (하단 탭)</li>
          <li>Button: fullWidth 옵션</li>
          <li>Heading 타이포 스타일 (16px 초과)</li>
        </ul>
      </div>
    </div>
  ),
};
