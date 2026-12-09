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

Vite와 TypeScript로 빌드하는 단일 페이지입니다. 작은 런타임과 독립 배포를 위해 DOM API와 CSS를 선택했습니다. 내비게이션은 URL 해시, 팝업은 네이티브 dialog를 사용합니다. 문구는 한·영 쌍으로 관리하며 언어 변경 시 입력값을 보존합니다.

메뉴 탐색과 찜은 동일한 메뉴 ID를 사용합니다. 견적은 메뉴 ID와 수량을 보관하고 `calculate`에서 메뉴 가격을 읽습니다. 예약에 담으면 견적의 선택 항목을 복사합니다. 유효한 날짜·시간·인원으로 제출하면 선택 내용을 팝업에 렌더링합니다. 주문과 예약은 서버 통신 없이 현재 페이지의 메모리에서만 처리합니다.

GitHub Pages는 Vite의 `dist/`를 저장소 하위 경로에 배포합니다. Vite, 공개 자산과 브라우저 테스트는 `src/site.ts`의 `/hwaro-samjung/` 경로를 사용합니다.

기본 한국어 콘텐츠를 Vite 빌드 시 HTML에 포함해 브라우저가 첫 화면 이미지와 글꼴을 일찍 읽도록 구성했습니다. 한글 가변 글꼴은 현재 문구에 쓰이는 글자로 서브셋했습니다. 새 한글 문구의 전용 글꼴이 필요하면 FontTools와 Brotli를 설치한 환경에서 `python scripts/subset-fonts.py NotoSansKR.ttf NotoSerifKR.ttf`를 실행합니다. 원본은 Google Fonts의 [Noto Sans KR](https://github.com/google/fonts/tree/main/ofl/notosanskr)과 [Noto Serif KR](https://github.com/google/fonts/tree/main/ofl/notoserifkr)입니다.
