import {pair} from './data'

export const principles = [
  ['grill', pair('불을 이해하다.', 'Understand the fire.'), pair('숯의 열과 재료의 결을 읽어 가장 맛있는 순간에 멈춥니다.', 'Read the heat and the grain, then stop at the moment that tastes best.')],
  ['belly', pair('맛을 설계하다.', 'Build the flavor.'), pair('고기마다 다른 온도와 소스를 만나도록 한 점 한 점 설계합니다.', 'Each cut meets its own heat and its own sauce.')],
  ['dining', pair('사람을 연결하다.', 'Bring people together.'), pair('서로의 이야기에 집중할 수 있도록 불 앞의 수고를 덜어드립니다.', 'We take care of the grill so you can stay with the conversation.')],
] as const
export const courses = [
  ['順火', 'belly-premium', pair('순화', 'Sunhwa'), pair('숙성 꽃삼겹', 'Aged pork belly'), pair('숯불 그릴링', 'Charcoal grilling'), pair('첫 점은 그대로, 다음 점은 숯향 소금을 살짝 찍어 지방의 단맛을 비교해 보세요.', 'Try the first bite plain, then add a pinch of charcoal salt to bring out the sweet rendered fat.')],
  ['深火', 'neck-premium', pair('심화', 'Simhwa'), pair('프리미엄 목살', 'Premium pork neck'), pair('직화 시어링과 간접열 마무리', 'Direct sear, indirect finish'), pair('목살 한쪽에 청양 유자장을 조금 얹어 육즙 뒤에 오는 산미를 느껴보세요.', 'Try a little chili yuja on one edge of the pork neck and let the acidity follow the savory juices.')],
  ['精火', 'ribs-premium', pair('정화', 'Jeonghwa'), pair('특선 꽃갈비살', 'Marbled short rib'), pair('숯불과 된장 허브 버터', 'Charcoal and doenjang herb butter'), pair('따뜻할 때 버터를 가볍게 입혀 꽃갈비살의 깊은 풍미로 코스를 마무리합니다.', 'Coat the warm short rib lightly in herb butter for a deeply savory last bite.')],
] as const
export const steps = [
  pair('고기 선택', 'Selection'), pair('저온 숙성', 'Cool aging'), pair('숯불 직화', 'Charcoal grilling'),
  pair('플레이팅', 'Plating'), pair('고객의 식탁', 'Your table'),
]
export const advantages = [
  [pair('저온 숙성', 'Cool aging'), pair('고기마다 다른 결에 맞춰 숙성의 방향을 잡습니다.', 'The character of each cut guides the aging approach.')],
  [pair('숯불 직화', 'Live charcoal'), pair('숯의 향과 열을 조절해 겉과 속의 대비를 살립니다.', 'Controlled charcoal heat makes the contrast between crust and center.')],
  [pair('테이블 그릴링', 'Tableside grilling'), pair('대화에 집중할 수 있도록 굽는 과정을 도와드리는 서비스입니다.', 'Tableside assistance makes room for conversation.')],
  [pair('세 가지 소스', 'Three sauces'), pair('숯향 소금, 청양 유자장, 된장 허브 소스를 고기마다 짝짓습니다.', 'Charcoal salt, chili yuja and doenjang herb sauce have a cut of their own.')],
  [pair('요리형 사이드', 'Sides with character'), pair('그릴과 어울리면서 한 접시로도 즐거운 요리를 제안합니다.', 'Sides hold their own as dishes and complement the grill.')],
  [pair('편안한 프리미엄', 'Considered hospitality'), pair('친구, 연인, 가족, 동료 모두 편히 머물도록 공간을 구상했습니다.', 'A warm room for friends, couples, families and colleagues.')],
] as const
export const spaces = [
  ['dining-portrait', pair('메인 다이닝', 'Main dining'), pair('화로를 중심으로 펼쳐지는 따뜻한 테이블.', 'Warm tables set around the hearth.')],
  ['private', pair('프라이빗 룸', 'Private room'), pair('조용한 대화를 위한 독립 공간.', 'A dedicated room for quieter conversations.')],
  ['grill', pair('숯불 그릴링 공간', 'Charcoal grill'), pair('숯의 열기와 그릴링의 리듬이 살아 있는 곳.', 'A close look at the rhythm of the fire.')],
  ['bar', pair('바와 웨이팅 라운지', 'Bar & lounge'), pair('식사의 시작을 한 잔과 함께.', 'Begin the evening with a drink.')],
] as const
export const faq = [
  [pair('직원이 직접 고기를 구워주나요?', 'Does someone grill at the table?'), pair('테이블에서 직원이 고기를 구워드리는 서비스를 구상했습니다.', 'The concept includes tableside grilling by the team.')],
  [pair('대표 메뉴는 무엇인가요?', 'What is the signature menu?'), pair('삼화삼미는 세 가지 고기와 그릴링 방식, 소스를 엮은 3인 코스입니다.', 'Triple Fire is a three-person course with three cuts, methods and sauces.')],
  [pair('단체 식사도 가능한가요?', 'Can groups dine together?'), pair('프라이빗 룸을 구상하고 있습니다. 예약 체험에서 최대 12인까지 선택할 수 있습니다.', 'A private room is planned. The demo supports parties up to twelve.')],
  [pair('어린이와 함께 방문할 수 있나요?', 'Are children welcome?'), pair('가족 식사를 고려한 콘셉트입니다. 실제 시설 및 이용 안내는 오픈 시 확정합니다.', 'The concept welcomes families. Facilities and policies will be confirmed at opening.')],
  [pair('예약은 어떻게 하나요?', 'How do I make a reservation?'), pair('예약 체험은 브라우저에서만 실행되며 실제 예약은 아직 받지 않습니다.', 'The reservation demo runs locally in your browser. Live bookings are unavailable.')],
  [pair('메뉴의 알레르기 정보를 확인할 수 있나요?', 'Can I check allergens?'), pair('상세 화면의 재료 표시는 콘셉트 참고용입니다. 실제 레시피와 알레르기 안내는 확정되지 않았습니다.', 'Ingredient notes are conceptual. Recipes and verified allergen information are pending.')],
] as const
