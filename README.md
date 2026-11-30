# 금천위키 · gc-lab-92

업무와 일상을 조금 편하게 만드는 개인 작업실입니다. GPT Sites의 금천위키 디자인을 Astro 홈페이지에 반영했습니다. 남색 상단 검색창, 업무도구 사이드바, 초록색 강조색과 카드 목록을 사용하며 도구·메모 통합 검색과 업무 분류 필터를 제공합니다. 기존 브라우저 도구와 방명록은 독립 앱으로 유지합니다.

## 화면 수정

- `src/layouts/WikiPage.astro` — 상단 검색, 사이드바, 모바일 메뉴, 사이트 메타데이터
- `src/styles/wiki.css` — 위키 공통 스타일과 반응형 배치
- `src/components/WikiDirectory.astro` — 실제 등록된 도구와 공개 메모의 검색·분류
- `src/data/tools.ts` — 도구 이름, 상태, 연결 주소

검색어와 분류는 URL의 `q`, `category`에 저장됩니다. 검색 대상 메모는 `draft: false`인 콘텐츠입니다. 기존 `DesktopPage.astro`는 공통 위키 레이아웃으로 연결하므로 소개·기록·정책 페이지에도 같은 디자인이 적용됩니다. 출장여비·연가보상비·QR 도구는 공통 위키 스타일을 사용합니다. 금천한끼와 지문 점검 소스는 배포 대상 밖인 `archive/`에 보관합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 빌드는 `npm run build`로 생성합니다. 기존 도구와 방명록은 `public/`에서 가공 없이 그대로 배포되므로 기존 주소를 유지합니다.

## 주요 경로

- `/` — Astro 개인 홈페이지
- `/about/` — Astro 소개
- `/notes/` — Markdown 콘텐츠 컬렉션
- `/guestbook/` — 방명록
- `/changelog/` — 변경 기록
- `/tools/` — Astro 도구 목록 및 독립 정적 도구
- `/src/` — Astro 페이지, 컴포넌트, 레이아웃, 콘텐츠
- `/public/assets/` — 공통 스타일, 스크립트, 이미지
- `/public/tools/` — 독립 HTML·JavaScript 도구
- `/public/guestbook/` — 독립 HTML·JavaScript 방명록
- `/public/data/` — 브라우저가 읽는 공개 정적 데이터
- `/supabase/migrations/` — DB 변경 이력
- `/docs/` — 디자인·개발 문서

## 배포 주소

기본 배포 주소는 `https://nonbisa.com/`입니다. GitHub Pages의 프로젝트 주소는 사용자 도메인으로 연결되며, `SITE_URL` 환경변수로 별도의 배포 주소를 지정할 수 있습니다.
