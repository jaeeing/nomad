# ⛺ 노마드코리아

대한민국 디지털 노마드를 위한 도시 랭킹 & 커뮤니티 플랫폼

> 국내 도시별 생활비, 인터넷 속도, 코워킹 환경을 한눈에 비교할 수 있는 서비스

---

## 기술 스택

| 항목 | 버전 |
|------|------|
| Next.js | 16.1.6 (App Router) |
| React | 19 |
| TypeScript | 5 |
| Tailwind CSS | 4 |
| shadcn/ui | latest |

---

## 시작하기

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 빌드
pnpm build
```

개발 서버는 [http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

---

## 프로젝트 구조

```
nomad/
├── app/
│   ├── globals.css        # 전역 스타일, shadcn CSS 변수 (네이처 테마)
│   ├── layout.tsx         # 루트 레이아웃 (Header, Footer 포함)
│   ├── page.tsx           # 홈 페이지
│   ├── login/
│   │   └── page.tsx       # 로그인 페이지
│   └── register/
│       └── page.tsx       # 회원가입 페이지
├── components/
│   ├── layout/
│   │   ├── header.tsx     # 고정 상단 네비게이션
│   │   ├── mobile-menu.tsx # 모바일 햄버거 메뉴
│   │   └── footer.tsx     # 하단 푸터
│   ├── sections/
│   │   ├── hero-section.tsx           # 히어로 + 검색창
│   │   ├── stats-bar.tsx              # 실시간 스탯 (도시/리뷰/노마드 수)
│   │   ├── filter-bar.tsx             # 필터 & 정렬 바
│   │   ├── city-card-grid.tsx         # 도시 카드 그리드
│   │   ├── city-card.tsx              # 개별 도시 카드 (호버 뷰 포함)
│   │   ├── side-widgets.tsx           # 사이드 위젯 패널
│   │   ├── seasonal-recommendation.tsx # 계절별 추천 섹션
│   │   ├── city-compare-cta.tsx       # 도시 비교 CTA
│   │   └── community-cta.tsx          # 커뮤니티 가입 배너
│   └── ui/                # shadcn 컴포넌트
└── lib/
    └── utils.ts           # cn() 유틸리티
```

---

## 페이지 섹션 구성

홈페이지는 PRD F-01 ~ F-10 기준으로 다음 섹션으로 구성됩니다.

| ID | 섹션 | 컴포넌트 | 렌더링 |
|----|------|---------|--------|
| F-01 | 헤더 / 네비게이션 | `header.tsx`, `mobile-menu.tsx` | Server / Client |
| F-02 | 히어로 섹션 | `hero-section.tsx` | Server |
| F-03 | 실시간 스탯 바 | `stats-bar.tsx` | Server |
| F-04 | 필터 & 정렬 바 | `filter-bar.tsx` | Client |
| F-05 | 도시 카드 그리드 | `city-card-grid.tsx`, `city-card.tsx` | Server / Client |
| F-06 | 사이드 위젯 패널 | `side-widgets.tsx` | Server |
| F-07 | 계절별 추천 | `seasonal-recommendation.tsx` | Server |
| F-08 | 도시 비교 CTA | `city-compare-cta.tsx` | Client |
| F-09 | 커뮤니티 가입 배너 | `community-cta.tsx` | Server |
| F-10 | 푸터 | `footer.tsx` | Server |
| F-11 | 로그인 페이지 | `app/login/page.tsx` | Server |
| F-12 | 회원가입 페이지 | `app/register/page.tsx` | Server |

---

## 컴포넌트 설계 원칙

- **Server Component 우선** — 인터랙션이 필요한 컴포넌트에만 `"use client"` 적용
- **Client Component 범위 최소화** — 필터 바, 도시 카드, 비교 CTA, 모바일 메뉴만 Client
- **shadcn/ui** — Button, Input, Badge, Card, Select, Checkbox, Avatar, Progress, Tabs, Separator, Label 사용
- **반응형** — 모바일(1열) / 태블릿(2열) / 데스크탑(3열) 그리드

---

## 디자인 테마

**네이처(Nature) 테마** 적용 중

| 항목 | 값 |
|------|----|
| 배경 | `#faf7f0` (따뜻한 크림) |
| 주요 색상 | `#4a7c59` (포레스트 그린) |
| 텍스트 | `#2d3a2e` (딥 포레스트) |
| 보조 색상 | `#c4714a` (테라코타) |
| 보더 | `#d4c5a9` |

---

## 현재 상태 (UI Only)

기능 구현 없이 **UI 마크업만** 작성된 상태입니다.

- 목 데이터로 도시 카드 렌더링
- 필터/정렬은 상태만 존재하며 실제 필터링 미구현
- 검색, 북마크, 좋아요/싫어요 등 API 연동 미구현
- `/cities`, `/ranking`, `/community` 등 하위 페이지 미구현
- 로그인 / 회원가입 페이지 UI 완료, 실제 인증 미구현

---

## 향후 구현 예정

- [ ] 도시 상세 페이지 (`/cities/[slug]`)
- [ ] 필터/정렬 실제 동작 연동
- [ ] 기상청 API 날씨 연동
- [ ] 카카오맵 지도뷰
- [x] 회원가입 / 로그인 UI (`/login`, `/register`)
- [ ] 북마크, 좋아요 기능
- [ ] 도시 비교 페이지 (v2)
- [ ] 커뮤니티 (채팅, 밋업, 리뷰)
