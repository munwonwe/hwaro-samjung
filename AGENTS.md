# 화로삼중 개발 지침

- 독립 저장소의 루트에서 작업합니다. 다른 체크아웃을 수정하지 않습니다.
- 한국어·영어 문구를 함께 유지합니다. 메뉴 가격 변경은 `src/data.ts`에 한 번만 반영합니다.
- 실제 예약, 연락처 수집, 결제, 추적 스크립트를 연결하기 전에 사용자에게 별도 요구사항을 받습니다.
- 메뉴와 공간 이미지는 콘셉트 시각 자료로 표시합니다. 새 자산의 제작자, 원본, 라이선스와 사용처를 `docs/IMAGE_CREDITS.md`에 기록합니다.
- `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:browser`로 검증합니다. `CHROMIUM_PATH`로 설치된 Chromium을 지정할 수 있습니다.
- GitHub Pages 하위 경로와 일치하도록 `src/site.ts`의 `/hwaro-samjung/`을 유지합니다. `main` 변경은 테스트 통과 후 자동 배포됩니다.
