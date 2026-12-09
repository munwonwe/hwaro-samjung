# 아키텍처

```text
hwaro-samjung/
  index.html          정적 HTML과 메타데이터
  src/
    data.ts          메뉴, 브랜드, 창립자, 부위, 소스, 갤러리
    content.ts       섹션 텍스트와 번역
    model.ts         메뉴 검색, 날짜·인원 검증, 금액 계산
    ui.ts            페이지와 컴포넌트 마크업
    main.ts          이벤트 처리, 브라우저 상태, 모달·내비게이션
    style.css        디자인 토큰, 반응형 레이아웃
  public/            최적화 이미지, SVG, 폰트 라이선스
  tests/             모델 단위 테스트, Pages 하위 경로 브라우저 테스트
  docs/              디자인, 출처, 검증 기록
```

Vite와 TypeScript로 빌드하는 멀티페이지 사이트입니다. 루트 HTML을 공통 템플릿으로 사용하며, Vite에서 각 경로의 `index.html`에 한국어 마크업을 렌더링합니다. `src/site.ts`가 경로와 제목을 정의하고 `src/ui.ts`가 공통 헤더·푸터와 페이지별 콘텐츠를 조합합니다. 페이지 이동은 기본 링크를 사용하므로 브라우저의 방문 기록과 새로고침을 지원합니다. 팝업은 네이티브 dialog를 사용합니다.

메뉴 탐색과 찜은 동일한 메뉴 ID를 사용합니다. 견적은 메뉴 ID와 수량을 보관하고 `calculate`에서 메뉴 가격을 읽습니다. 예약에 담으면 독립 예약 페이지로 이동하고 같은 탭의 견적을 읽습니다. 유효한 날짜·시간·인원으로 제출하면 선택 내용을 팝업에 렌더링합니다. 언어와 찜은 localStorage에, 메뉴 ID·수량·견적 인원은 sessionStorage에 보존합니다. 예약 날짜·인원·시간·좌석·방문 목적과 단계는 같은 탭의 sessionStorage에 저장합니다. 이름, 전화번호, 결제 정보 등 개인정보를 입력하는 항목은 없습니다.

GitHub Pages는 Vite의 `dist/`를 저장소 하위 경로에 배포합니다. Vite, 공개 자산과 브라우저 테스트는 `src/site.ts`의 `/hwaro-samjung/` 경로를 사용합니다.

기본 한국어 콘텐츠를 Vite 빌드 시 HTML에 포함해 브라우저가 첫 화면 이미지와 글꼴을 일찍 읽도록 구성했습니다. 한글 가변 글꼴은 현재 문구에 쓰이는 글자로 서브셋했습니다. 새 한글 문구의 전용 글꼴이 필요하면 FontTools와 Brotli를 설치한 환경에서 `python scripts/subset-fonts.py NotoSansKR.ttf NotoSerifKR.ttf`를 실행합니다. 원본은 Google Fonts의 [Noto Sans KR](https://github.com/google/fonts/tree/main/ofl/notosanskr)과 [Noto Serif KR](https://github.com/google/fonts/tree/main/ofl/notoserifkr)입니다.

예약 마크업과 좌석·단계 정의는 `src/reservation.ts`에 있습니다. 폼은 각 단계의 필수 값을 검증한 뒤 이동하며, 이전 단계의 값을 보존합니다. 메뉴와 예약은 기존 견적 저장소를 공유합니다.
