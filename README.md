
# HJ Design System

Figma 디자인 토큰을 **코드로 변환 → React 컴포넌트로 구현 → Storybook으로 배포**하는 전체 파이프라인 예제입니다.

```
Figma Variables ──(export)──▶ tokens/*.json ──(Style Dictionary)──▶ src/styles/tokens.css
                                                                          │
                                          React 컴포넌트가 CSS 변수 참조 ◀─┘
                                                                          │
                                                          Storybook 카탈로그로 배포
```

## 배포링크
https://terra-lux.github.io/HJ-Design-system-Storybook/
http://hj-design-system-storybook.vercel.app/


## 왜 이런 구조인가

- **tokens/*.json 이 Single Source of Truth** — Figma 변수에서 나온 값. 색상 hex, 간격 px 등이 여기 한 곳에 있습니다.
- **2단계(Primitives → Semantic)** — `primitives.json`은 실제 값(`violet/400 = #6451fd`), `semantic.json`은 용도(`solid-button/bg/default → {violet.400}`). 컴포넌트는 항상 semantic만 참조하므로, 브랜드 색을 바꾸면 primitive 한 줄만 고치면 전부 반영됩니다.
- **Style Dictionary 가 코드로 변환** — 같은 JSON에서 CSS/iOS/Android 등 어떤 플랫폼 코드든 생성 가능. 여기선 CSS 변수만 생성합니다.

## 실행 방법

> **필요 조건: Node.js 18+** 

```bash
npm install        # 의존성 설치
npm run tokens     # tokens/*.json → src/styles/tokens.css 재생성
npm run storybook  # http://localhost:6006 에서 카탈로그 열기
```

`npm run build-storybook` 은 `storybook-static/` 에 정적 사이트를 빌드합니다 — 이걸 Vercel·Netlify·GitHub Pages 에 올리면 공유 가능한 URL이 됩니다.

## 폴더 구조

```
tokens/                     디자인 토큰 (JSON, source of truth)
  primitives.json           gray / violet / red 원시 색상
  semantic.json             color-system/* 의미 토큰 (primitives 참조)
  spacing.json  radius.json  typography.json
style-dictionary.config.js  토큰 → CSS 변환 설정
src/
  styles/
    tokens.css              ← 생성물. 직접 수정 금지, npm run tokens 로 재생성
    typography.css          토큰 기반 타이포 유틸 클래스
    global.css              폰트 import + 리셋 + 위 파일들 묶음
  components/Button/         Button.tsx / Button.css / Button.stories.tsx
  stories/                   Foundations 토큰 카탈로그 (색상/타이포/스페이싱)
.storybook/                  Storybook 설정
```

## 개발자는 이 디자인시스템을 어떻게 "연결"하나

1. **토큰 소비** — 컴포넌트 CSS가 `var(--color-system-solid-button-bg-default)` 처럼 semantic 변수를 참조합니다. 값을 직접 쓰지 않습니다.
2. **상태(state) 매핑** — 이 부분이 디자인 ↔ 코드의 핵심 차이입니다:
   - Figma는 `status = default / hovered / pressed / disabled` 4개를 **모두 변형(variant)** 으로 그려둡니다.
   - 코드에서는 `default`(기본)와 `disabled`(prop)만 실제 API이고, `hovered`/`pressed`는 브라우저가 `:hover` / `:active` 로 처리합니다. → 같은 토큰을 쓰되, **적용 시점을 사람이 아니라 런타임이 결정**합니다. (`Button.css` 참고)
3. **variant = props** — Figma의 `solid-button` / `text-button` 컴포넌트 세트가 `<Button variant="solid" />` 로 매핑됩니다.

## AI 프로토타이핑과의 연결 (다음 단계)

핵심: **잘 구조화된 토큰·컴포넌트 = AI가 규칙대로 화면을 만들 수 있는 제약(constraints)**.
AI에게 "아무 파란색"이 아니라 `color-system/color/primary` 를, 임의의 버튼이 아니라 `<Button variant="solid">` 를 쓰게 하면, 제멋대로가 아니라 **디자인시스템에 맞는** 프로토타입을 생성합니다. 이 저장소의 tokens + 컴포넌트가 바로 그 제약 역할을 합니다. (예: 금융앱 화면 프로토타입)

## 제작방식
이 프로젝트는 Claude Code + Figma MCP를 활용한 AI 협업 워크플로우로 구축했습니다.
토큰 구조 설계와 상태 매핑 의사결정은 직접 진행하고, 반복적인 구현은 AI에 위임하는 분업을 실험한 결과물입니다.

## 스크린샷
<img width="1520" height="846" alt="image" src="https://github.com/user-attachments/assets/74b338f3-fc97-4427-bed5-e032dde298ea" />
