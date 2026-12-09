# 이미지 및 폰트 출처

모든 음식·공간 이미지는 이 사이트를 위해 OpenAI ImageGen으로 제작한 콘셉트입니다. 생성 이미지에 외부 사진 원본 페이지, 개별 사진가, 스톡 라이선스는 없습니다. 사용 조건은 OpenAI 이용 약관을 따릅니다. Pexels 및 Unsplash 라이선스 페이지는 접속할 수 없었으며 해당 사이트의 사진을 포함하지 않았습니다. [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/)

| 파일 (`public/images/`) | 사용처 |
| --- | --- |
| hero.webp, hero-mobile.webp | 첫 화면, Open Graph. 같은 원본의 데스크톱 및 모바일 구도 |
| signature-course.webp, dining-portrait.webp | 시그니처와 브랜드 섹션의 대형 이미지 |
| booth.webp, detail.webp, station.webp | 공간·디테일 갤러리 |
| rice.webp, omija.webp, liquor.webp | 식사와 음료 상세 |
| belly.webp, neck.webp, ribs.webp, steak.webp | 메뉴, 삼화삼미, 부위별 음식 콘셉트, 갤러리 |
| grill.webp, dining.webp, private.webp, bar.webp | 브랜드, 그릴링, 공간 소개, 갤러리 |
| sauces.webp, sides.webp, cocktail.webp, dessert.webp | 소스, 메뉴, 갤러리 |
| marinated.webp, waterfall.webp, platter.webp | 갈비 메뉴 2종과 프리미엄 플래터 |
| noodles.webp, nurungji.webp, fried-rice.webp, risotto.webp, potato.webp | 사이드 상세 |
| stew.webp, chilled.webp, soup.webp, ice-cream.webp | 식사 및 디저트 상세 |
| placeholder.svg | 사진 미확보 메뉴 및 이미지 로딩 실패 시 사용하는 프로젝트 자체 제작 그래픽 |

Hero 원본은 1536×1024입니다. 보조 이미지는 생성한 이미지 시트를 크롭하고 WebP로 압축했습니다. 개별 사진이 없는 메뉴는 해당 메뉴의 콘셉트와 맞는 공용 이미지 또는 브랜드 심볼을 사용합니다. 로고 5종, favicon, 돼지·소 개념도는 프로젝트 코드에서 제작했습니다.

Cormorant Garamond는 Fontsource에서 제공됩니다. 두 Noto 가변 폰트는 Google Fonts 원본을 프로젝트의 사용 글자로 서브셋했습니다. SIL Open Font License 전문은 `public/fonts/licenses/`에 있습니다. 원본과 생성 방법은 개발 문서에 기록했습니다.

이 클라우드 환경에서 OpenAI 이용 약관 주소의 HTTPS 접속은 프록시 403으로 차단됐습니다. 출처는 사용한 생성 도구로 확인했으며, 최신 공개 이용 조건은 배포 전 연결 가능한 환경에서 검토할 항목입니다.

## v1.2 전용 이미지

OpenAI ImageGen으로 각 장면을 별도로 생성했습니다. 아래 WebP는 최대 1,220px 원본과 224px 메뉴판 썸네일로 압축했습니다. 삼화삼미 대표 사진은 세 코스의 고기와 소스에 초점을 맞췄으며, 코스에 포함된 계란찜과 면은 메뉴에서 각각 확인할 수 있습니다. 기존 공간과 기타 메뉴의 콘셉트 원본은 함께 보존했습니다.

| 파일 | 용도 |
| --- | --- |
| `triple.webp` | 삼화삼미 코스 3종 및 소스, 홈·시그니처 |
| `duet.webp`, `mixed.webp`, `platter-premium.webp` | 2인 화로 세트, 3인 모둠구이, 4인 플래터 |
| `belly-premium.webp`, `neck-premium.webp`, `ribs-premium.webp` | 꽃삼겹, 목살, 꽃갈비살 및 코스별 사진 |
| `steak-premium.webp`, `eggs.webp` | 화심 버터 스테이크, 트러플 계란찜 |
| `mojito.webp`, `soda.webp` | 무알코올 유자 모히토, 탄산음료 |
| 각 파일의 `-thumb.webp` 변형 | 27종 메뉴판에서 쓰는 작은 미리보기 |
