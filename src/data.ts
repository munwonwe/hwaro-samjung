export type Copy = readonly [string, string]
export const pair = (ko: string, en: string): Copy => [ko, en]
export const brand = {name: pair('화로삼중', 'Hwaro Samjung'), version: '1.0', visit: pair('오픈 예정 · 위치와 운영 시간은 추후 안내합니다.', 'Opening planned. Location and hours will be announced.'), slogan: 'THREE MINDS. ONE FIRE.'}
export const categories = [
  pair('전체', 'All'), pair('대표 고기', 'Grill'), pair('세트 메뉴', 'Sets'), pair('시그니처 사이드', 'Sides'),
  pair('식사 메뉴', 'Meals'), pair('음료', 'Drinks'), pair('디저트', 'Desserts'),
]
export const artworkSource = 'OpenAI ImageGen'
const descriptions = {
  pork: pair('숯불 위에서 익혀 고소함을 살립니다.', 'Finished over charcoal for a rich, toasted finish.'),
  beef: pair('강한 불에 겉을 익히고 육즙을 살린 구성입니다.', 'Seared over high heat for a caramelized crust and juicy center.'),
  set: pair('여럿이 나누기 좋게 구성한 그릴 메뉴입니다.', 'A selection from the grill designed for sharing.'),
  side: pair('그릴 요리 곁에 더하는 따뜻한 풍미입니다.', 'A flavorful companion to the charcoal grill.'),
  drink: pair('숯불 요리 사이에 곁들이기 좋은 한 잔입니다.', 'A refreshing pour between bites from the grill.'),
  dessert: pair('식탁을 부드럽게 마무리하는 디저트입니다.', 'A gentle finish to the meal.'),
}
function item(id: string, name: Copy, price: number, category: number, image: string, summary: Copy, description: Copy, unit: Copy, allergens: Copy, recommended = false, signature = false, spicy = false) {
  return {id, name, price, category, image, imageSource: image ? artworkSource : null, summary, description, unit, allergens, recommended, signature, spicy}
}
const plate = pair('1접시', '1 plate')
const glass = pair('1잔', '1 glass')
const soy = pair('대두, 밀 가능', 'May contain soy and wheat')
const dairy = pair('우유 가능', 'May contain milk')
const unknown = pair('레시피 확정 후 안내', 'Pending final recipe')
export const menu = [
  item('belly', pair('화로삼중 숙성 꽃삼겹', 'Aged Pork Belly'), 17000, 1, 'belly', pair('겹겹이 고소한 지방과 탄력 있는 식감', 'Silky fat and springy layers'), descriptions.pork, plate, unknown, true),
  item('neck', pair('프리미엄 숯불 목살', 'Charcoal Pork Neck'), 17000, 1, 'neck', pair('도톰하게 썬 목살과 직화 향', 'Thick-cut pork with a wood-fired aroma'), descriptions.pork, plate, unknown, true),
  item('marinated', pair('특양념 직화 갈비', 'Marinated Fire-Grilled Ribs'), 22000, 1, 'marinated', pair('달큰한 양념에 직화의 풍미', 'Sweet marinade and open-flame char'), descriptions.beef, plate, soy),
  item('short-rib', pair('특선 꽃갈비살', 'Marbled Short Rib'), 28000, 1, 'ribs', pair('마블링이 풍성한 꽃갈비살', 'Richly marbled short rib'), descriptions.beef, plate, unknown),
  item('steak', pair('화심 버터 스테이크', 'Fire Heart Steak'), 34000, 1, 'steak', pair('숯불 스테이크와 된장 허브 버터', 'Charcoal steak with doenjang herb butter'), descriptions.beef, plate, pair('우유, 대두 가능', 'May contain milk and soy'), true, true),
  item('waterfall', pair('숯향 육즙 폭포 갈비', 'Charcoal Juicy Short Rib'), 29000, 1, 'waterfall', pair('테이블에서 커팅하는 두툼한 갈비', 'Thick short rib carved tableside'), descriptions.beef, plate, unknown, false, true),
  item('duet', pair('둘이서 화로 세트', 'Hwaro for Two'), 49000, 2, 'neck', pair('꽃삼겹 · 목살 · 사이드', 'Pork belly, pork neck and side'), descriptions.set, pair('2인', 'For two'), soy),
  item('mixed', pair('삼중 화로 모둠구이', 'Samjung Mixed Grill'), 69000, 2, 'grill', pair('꽃삼겹 · 목살 · 갈비', 'Pork belly, pork neck and ribs'), descriptions.set, pair('3인', 'For three'), soy),
  item('triple', pair('삼화삼미 시그니처 코스', 'Triple Fire Experience'), 89000, 2, 'steak', pair('세 가지 고기 · 세 가지 그릴링 · 세 가지 소스', 'Three cuts, three techniques, three sauces'), descriptions.set, pair('3인', 'For three'), pair('대두, 우유 가능', 'May contain soy and milk'), true, true),
  item('platter', pair('프리미엄 화로 플래터', 'Premium Hwaro Platter'), 119000, 2, 'platter', pair('스테이크 · 꽃갈비살 · 모둠 사이드', 'Steak, short rib and assorted sides'), descriptions.set, pair('4인', 'For four'), soy),
  item('eggs', pair('불향 트러플 계란찜', 'Smoky Truffle Steamed Egg'), 9000, 3, 'sides', pair('포슬한 계란찜과 트러플 향', 'Cloud-soft egg with truffle aroma'), descriptions.side, plate, pair('달걀 가능', 'May contain egg'), true),
  item('noodles', pair('깻잎 페스토 비빔면', 'Perilla Pesto Noodles'), 10000, 3, 'noodles', pair('깻잎의 향을 담은 비빔면', 'Noodles dressed in aromatic perilla pesto'), descriptions.side, plate, pair('밀, 견과류 가능', 'May contain wheat and nuts')),
  item('nurungji', pair('미나리 크림 누룽지', 'Water Parsley Cream Rice Crisp'), 11000, 3, 'nurungji', pair('미나리 크림과 바삭한 누룽지', 'Water parsley cream and crisp rice'), descriptions.side, plate, dairy),
  item('fried-rice', pair('직화 김치 버터볶음밥', 'Fire-Seared Kimchi Butter Rice'), 9000, 3, 'fried-rice', pair('직화 김치와 버터의 조합', 'Fire-seared kimchi and butter'), descriptions.side, plate, dairy, false, false, true),
  item('risotto', pair('청양 된장 리소토', 'Green Chili Doenjang Risotto'), 12000, 3, 'risotto', pair('된장과 청양고추의 감칠맛', 'Savory doenjang and green chili'), descriptions.side, plate, soy, false, false, true),
  item('potato', pair('숯불 마늘 치즈 감자', 'Charcoal Garlic Cheese Potatoes'), 8000, 3, 'potato', pair('마늘과 치즈를 더한 숯불 감자', 'Charred potatoes with garlic and cheese'), descriptions.side, plate, dairy),
  item('stew', pair('화로 된장찌개', 'Hwaro Doenjang Stew'), 7000, 4, 'stew', pair('구수한 된장으로 끓인 찌개', 'Earthy fermented soybean stew'), descriptions.side, plate, soy),
  item('chilled', pair('시원한 김치말이국수', 'Chilled Kimchi Noodles'), 7000, 4, 'chilled', pair('새콤하고 차가운 김치 국물', 'Tart chilled kimchi broth'), descriptions.side, plate, soy),
  item('soup', pair('소고기 된장술밥', 'Beef Doenjang Soup Rice'), 9000, 4, 'soup', pair('소고기와 된장을 넣은 든든한 술밥', 'Hearty beef and doenjang rice soup'), descriptions.side, plate, soy),
  item('rice', pair('공깃밥', 'Steamed Rice'), 2000, 4, 'rice', pair('따뜻하게 지은 밥', 'Freshly steamed rice'), descriptions.side, plate, unknown),
  item('highball', pair('화로 유자 하이볼', 'Hwaro Yuja Highball'), 9000, 5, 'cocktail', pair('유자가 산뜻한 하이볼', 'A bright citrus highball'), descriptions.drink, glass, unknown),
  item('omija', pair('오미자 스파클링', 'Sparkling Omija'), 6000, 5, 'omija', pair('오미자의 새콤한 탄산', 'Tart and sparkling magnolia berry'), descriptions.drink, glass, unknown),
  item('mojito', pair('무알코올 유자 모히토', 'Alcohol-Free Yuja Mojito'), 7000, 5, 'cocktail', pair('유자와 민트가 상쾌한 무알코올 음료', 'A zero-proof yuja and mint cooler'), descriptions.drink, glass, unknown),
  item('liquor', pair('전통주', 'Korean Traditional Liquor'), 12000, 5, 'liquor', pair('그릴에 곁들이는 전통주', 'A traditional Korean pour for the grill'), descriptions.drink, glass, unknown),
  item('soda', pair('탄산음료', 'Soft Drink'), 3000, 5, '', pair('시원한 탄산음료', 'Chilled carbonated soft drink'), descriptions.drink, glass, unknown),
  item('pineapple', pair('숯불 캐러멜 구운 파인애플', 'Charcoal Caramel Pineapple'), 7000, 6, 'dessert', pair('숯불에 구워 단맛을 살린 파인애플', 'Charcoal-grilled pineapple with caramel'), descriptions.dessert, plate, unknown),
  item('ice-cream', pair('흑임자 크림 아이스크림', 'Black Sesame Ice Cream'), 6000, 6, 'ice-cream', pair('고소한 흑임자와 부드러운 크림', 'Nutty black sesame and smooth cream'), descriptions.dessert, plate, dairy),
]
export type MenuItem = typeof menu[number]
export const sauces = [
  {name: pair('흑화염 · 숯향 소금', 'Heukhwayeom · Charcoal Salt'), text: pair('깔끔한 짠맛과 은은한 숯향. 꽃삼겹의 고소함을 끌어냅니다.', 'A clean salinity and quiet smoke that make pork belly shine.'), color: '#57504a'},
  {name: pair('청화장 · 청양 유자장', 'Cheonghwajang · Chili Yuja'), text: pair('유자의 산미와 청양고추의 매콤함이 목살의 풍미를 깨웁니다.', 'Yuja acidity and green chili brighten the richness of pork neck.'), color: '#677244'},
  {name: pair('황화장 · 된장 허브 소스', 'Hwanghwajang · Doenjang Herb'), text: pair('된장의 감칠맛과 허브의 향이 꽃갈비살과 스테이크에 어울립니다.', 'Doenjang and herbs lend a savory finish to short rib and steak.'), color: '#ac782f'},
]
export const cuts = [
  {name: pair('꽃삼겹', 'Pork belly'), animal: 0, x: 58, y: 65, texture: pair('부드럽고 탄력 있음', 'Tender and springy'), flavor: pair('달큰하고 고소함', 'Sweet and nutty'), fat: pair('살과 지방이 층을 이룸', 'Distinct alternating layers'), sauce: 0, side: 'eggs'},
  {name: pair('목살', 'Pork neck'), animal: 0, x: 28, y: 39, texture: pair('탄탄하고 촉촉함', 'Firm and juicy'), flavor: pair('담백하고 진한 육향', 'Clean, deep pork flavor'), fat: pair('사이사이 가는 지방', 'Fine marbling'), sauce: 1, side: 'noodles'},
  {name: pair('꽃갈비살', 'Short rib'), animal: 1, x: 51, y: 55, texture: pair('부드럽고 씹는 맛이 있음', 'Tender with a pleasant chew'), flavor: pair('풍부한 육향', 'Deep beef flavor'), fat: pair('섬세한 마블링', 'Delicate marbling'), sauce: 2, side: 'nurungji'},
  {name: pair('등심', 'Strip loin'), animal: 1, x: 67, y: 29, texture: pair('단단하고 결이 고움', 'Firm and finely grained'), flavor: pair('선명한 고기 풍미', 'Distinct beef flavor'), fat: pair('등 쪽 지방층', 'Outer fat cap'), sauce: 2, side: 'potato'},
]
export const founders = [
  {name: pair('문원위', 'Wonwi Mun'), role: 'CIO', title: pair('최고정보책임자', 'Chief Information Officer'), initials: 'MW', photo: '', functions: [pair('정보전략', 'Information strategy'), pair('디지털 혁신', 'Digital innovation'), pair('고객 경험 시스템', 'Guest experience systems'), pair('경영정보 및 데이터', 'Business intelligence and data')], quote: pair('좋은 식당은 맛뿐만 아니라 고객이 경험하는 모든 과정에서 완성된다고 생각합니다. 기술과 정보, 사람을 연결하여 화로삼중만의 특별하고 편안한 경험을 만들어 가겠습니다.', 'A good restaurant takes shape in every part of the guest experience. We will connect technology, information and people to create a dining experience that feels special and comfortable.')},
  {name: pair('송인섭', 'Inseop Song'), role: 'CTO', title: pair('최고기술책임자', 'Chief Technology Officer'), initials: 'SI', photo: '', functions: [pair('그릴링 기술', 'Grilling techniques'), pair('품질관리', 'Quality management'), pair('운영 시스템', 'Operating systems'), pair('프로세스 개선', 'Process improvement')], quote: pair('최고의 맛은 작은 기본을 지키는 것에서 시작됩니다. 식재료부터 그릴링, 서비스 운영까지 모든 과정의 완성도를 높여 신뢰할 수 있는 브랜드를 만들어 가겠습니다.', 'Great flavor begins with getting the basics right. We will earn trust by refining every step, from ingredients and grilling to service.')},
  {name: pair('안재호', 'Jaeho An'), role: 'CCO', title: pair('최고크리에이티브책임자', 'Chief Creative Officer'), initials: 'AJ', photo: '', functions: [pair('브랜드 디자인', 'Brand design'), pair('메뉴 콘셉트', 'Menu concepts'), pair('콘텐츠 및 마케팅', 'Content and marketing'), pair('공간 경험', 'Spatial experience')], quote: pair('화로삼중에서의 시간이 단순한 식사를 넘어 하나의 좋은 기억으로 남기를 바랍니다. 우리만의 감성과 창의적인 아이디어를 통해 특별한 식탁을 만들어 가겠습니다.', 'I hope time at Hwaro Samjung becomes a fond memory. We will bring our own sensibility and ideas to the table.')},
]
export const gallery = [
  ['steak', 'FOOD', pair('숯불 스테이크', 'Charcoal steak')], ['grill', 'GRILL', pair('숯불과 불씨', 'Charcoal and embers')],
  ['dining', 'SPACE', pair('메인 다이닝', 'Main dining room')], ['ribs', 'FOOD', pair('꽃갈비살', 'Short rib')],
  ['sides', 'SIDE', pair('시그니처 사이드', 'Signature sides')], ['sauces', 'DETAIL', pair('삼색화장', 'Three signature sauces')],
  ['private', 'SPACE', pair('프라이빗 룸', 'Private dining room')], ['bar', 'SPACE', pair('바와 웨이팅 라운지', 'Bar and waiting lounge')],
  ['belly', 'FOOD', pair('꽃삼겹', 'Pork belly')], ['cocktail', 'DETAIL', pair('유자 하이볼', 'Yuja highball')],
  ['dessert', 'SIDE', pair('구운 파인애플', 'Grilled pineapple')], ['neck', 'FOOD', pair('숯불 목살', 'Charcoal pork neck')],
  ['booth', 'SPACE', pair('다이닝 부스', 'Dining booth')], ['station', 'SPACE', pair('오픈 그릴 스테이션', 'Open grill station')],
  ['grill', 'SPACE', pair('숯불 화로 공간', 'Charcoal hearth')], ['detail', 'DETAIL', pair('황동 화로 디테일', 'Brass hearth detail')],
] as const
export const concept = pair('콘셉트 이미지', 'Concept imagery')
export const demo = pair('본 예약은 데모 체험이며 실제 매장에 예약되지 않습니다.', 'This reservation is a demo and does not book a real table.')
