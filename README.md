# bot-company-site

"AI 직원으로 운영하는 1인 회사" 소개 한 페이지 (미리보기, noindex).

- Astryx 0.7.19 + React 19 + Vite, 정적 빌드
- `npm install --include=dev && npm run build` → `dist/`
- 내용은 `src/data.js`, 히어로 이미지·아바타 자리는 `HERO_IMAGE`, `AVATARS`
- 이미지 파일은 저장소가 아니라 GitHub 릴리스 파일(`site-assets-20261207b`)로 두고, 배포 워크플로가 내려받아 sha256을 검증한 뒤 `public/`에 풉니다.

## 이미지 출처

사이트 이미지는 MiniMax 이미지 생성 도구(API)로 2026-12-07경 생성한 AI 이미지입니다. 상업 사용 가능 여부는 확인 못 함(확인 중)입니다.
