# 화로삼중 v1.2 · Premium Edition

가상의 숯불 다이닝 브랜드를 위한 독립 콘셉트 사이트입니다. 한국어와 영어를 지원하며, 예약·주문 데모는 브라우저 안에서 실행됩니다.

## 실행 및 검증

Node.js 24와 npm을 사용합니다. 아래 명령은 이 저장소의 루트에서 실행합니다.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
npx playwright install chromium
npm run test:browser
```

기존 Chromium을 쓰려면 `CHROMIUM_PATH=/usr/bin/chromium npm run test:browser`를 실행합니다. 브라우저 테스트는 `npm run build`로 만든 배포본을 Pages와 동일한 하위 경로에 두고 실행합니다.

## 페이지 구성

홈, 인사말(`greeting/`), 브랜드 소개(`brand/`), 시그니처(`signature/`), 메뉴(`menu/`), 매장 소개(`store/`), 예약(`reservation/`)은 각각 독립 HTML로 빌드됩니다. 공통 헤더가 현재 페이지를 표시합니다. 언어와 찜은 브라우저에, 주문 견적과 5단계 예약의 날짜·시간·좌석 선택은 같은 탭의 세션에 저장됩니다. 이름, 전화번호, 결제 정보는 받지 않습니다.

## 주요 기능

삼화삼미 시그니처 코스, 브랜드 스토리, 27종 메뉴와 검색·필터·상세·찜, 부위 및 소스 가이드, 공동 창립자와 조직도, 콘셉트 공간 및 갤러리, 예상 금액 계산과 예약 체험, FAQ 및 방문 안내를 포함합니다. 찜과 언어 선택은 로컬 저장소, 인트로 표시 기록은 세션 저장소에 남습니다.

## 유지보수

- `src/data.ts`의 `menu` 배열에서 가격, 제공 단위, 메뉴 정보와 이미지 파일명을 수정합니다. 이미지 파일명에는 확장자를 생략합니다.
- `src/data.ts`의 `founders` 배열에서 이름, 인삿말, 직책, 역할과 사진을 관리합니다. 공식 사진과 사용 권한을 확보하면 최적화한 WebP를 `public/images/`에 두고 `photo` 값을 입력합니다.
- 영업 상태와 방문 안내는 `src/data.ts`의 `brand`, 섹션 소개와 FAQ는 `src/content.ts`에서 관리합니다.

## 배포

GitHub Pages 원본은 GitHub Actions입니다. **Build and deploy Hwaro Samjung**은 PR에서 검사·빌드·브라우저 테스트를 수행합니다. `main`에 푸시하거나 변경사항을 병합하면 같은 검증을 통과한 뒤 `dist/`를 자동 배포합니다. 배포 후 공개 URL에서 7개 페이지, 메뉴 및 예약 흐름을 검사합니다. `main`에서 수동 실행도 가능합니다. 배포 경로는 `https://munwonwe.github.io/hwaro-samjung/`입니다. 가상 브랜드의 검색 노출을 막는 `noindex` 설정을 유지합니다.

공개 배포본을 직접 검증하려면 `HWARO_TEST_ORIGIN=https://munwonwe.github.io npx playwright test`를 실행합니다.

## 문서

- [v1.2 디자인 검토](docs/V1.2_DESIGN_REVIEW.md) · [최초 디자인 조사](docs/DESIGN_RESEARCH.md)
- [이미지 출처](docs/IMAGE_CREDITS.md)
- [아키텍처](docs/ARCHITECTURE.md)
- [테스트 결과](docs/TEST_REPORT.md)
- [변경 이력](CHANGELOG.md)
