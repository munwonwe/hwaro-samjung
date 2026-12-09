export type Copy = readonly [string, string]
export const pair = (ko: string, en: string): Copy => [ko, en]
export const brand = {name: pair('화로삼중', 'Hwaro Samjung'), visit: pair('오픈 예정 · 위치와 운영 시간은 추후 안내합니다.', 'Opening planned. Location and hours will be announced.'), slogan: 'THREE MINDS. ONE FIRE.'}
export const menuCategory = {signature:1, pork:2, beef:3, sets:4, sides:5, meals:6, drinks:7, desserts:8} as const
export const categories = [
  pair('전체', 'All'), pair('화로삼중 시그니처', 'Hwaro signatures'), pair('숙성 돼지고기', 'Aged pork'),
  pair('프리미엄 소고기', 'Premium beef'), pair('세트 및 코스', 'Sets and courses'),
  pair('시그니처 사이드', 'Signature sides'), pair('식사류', 'Meals'), pair('주류 및 음료', 'Drinks'), pair('디저트', 'Desserts'),
]
export const artworkSource = 'OpenAI ImageGen'
function item(id: string, name: Copy, price: number, category: number, image: string, summary: Copy, description: Copy, unit: Copy, allergens: Copy, recommended = false, signature = false, spicy = false) {
  return {id, name, price, category, image, imageSource: image ? artworkSource : null, summary, description, unit, allergens, recommended, signature, spicy}
}
const soy = pair('대두, 밀 가능', 'May contain soy and wheat')
const dairy = pair('우유 가능', 'May contain milk')
const unknown = pair('레시피 확정 후 안내', 'Pending final recipe')
export const menu = [
  item(
    'belly', pair('화로삼중 숙성 꽃삼겹', 'Aged Pork Belly'), 17000, menuCategory.pork, 'belly-premium',
    pair('겹겹이 고소한 지방과 탄력 있는 식감', 'Silky fat and springy layers'),
    pair(
      '겹겹의 지방이 녹아들도록 숯불 가장자리에서 천천히 익힌 뒤, 불 가까이에서 겉을 바삭하게 마무리합니다.',
      'The layers of fat render slowly at the edge of the charcoal before a final crisping over the fire.'
    ),
    pair('150g · 1인 기준', '150 g · one serving'), unknown, true,
  ),
  item(
    'neck', pair('프리미엄 숯불 목살', 'Charcoal Pork Neck'), 17000, menuCategory.pork, 'neck-premium',
    pair('도톰하게 썬 목살과 직화 향', 'Thick-cut pork with a wood-fired aroma'),
    pair(
      '도톰하게 썬 목살을 직화로 시어링한 뒤 간접열로 익혀 중심의 육즙을 살립니다.',
      'Thick chops are seared directly, then finished over indirect heat to keep the center juicy.'
    ),
    pair('150g · 1인 기준', '150 g · one serving'), unknown, true,
  ),
  item(
    'marinated', pair('특양념 직화 갈비', 'Marinated Fire-Grilled Ribs'), 22000, menuCategory.beef, 'marinated',
    pair('달큰한 양념에 직화의 풍미', 'Sweet marinade and open-flame char'),
    pair(
      '배와 간장으로 맛을 낸 소갈비를 숯불에 구워 달큰한 양념 가장자리를 살짝 그을립니다.',
      'Beef ribs are marinated with pear and soy, then grilled until the edges caramelize.'
    ),
    pair('160g · 1인 기준', '160 g · one serving'), soy,
  ),
  item(
    'short-rib', pair('특선 꽃갈비살', 'Marbled Short Rib'), 28000, menuCategory.beef, 'ribs-premium',
    pair('마블링이 풍성한 꽃갈비살', 'Richly marbled short rib'),
    pair(
      '결 사이에 지방이 촘촘한 꽃갈비살을 센 숯불에 짧게 구워 부드러운 지방과 짙은 육향을 살립니다.',
      'Finely marbled boneless short rib meets hot charcoal briefly for tender fat and concentrated beef flavor.'
    ),
    pair('150g · 1인 기준', '150 g · one serving'), unknown,
  ),
  item(
    'steak', pair('화심 버터 스테이크', 'Fire Heart Steak'), 34000, menuCategory.signature, 'steak-premium',
    pair('숯불 스테이크와 된장 허브 버터', 'Charcoal steak with doenjang herb butter'),
    pair(
      '숯불에 구운 스테이크 위에 된장과 허브를 섞은 버터를 녹여 소스처럼 입힙니다.',
      'Doenjang and herb compound butter melts over a charcoal-seared steak and dresses each slice.'
    ),
    pair('180g · 1인 기준', '180 g · one serving'), pair('우유, 대두 가능', 'May contain milk and soy'), true, true,
  ),
  item(
    'waterfall', pair('숯향 육즙 폭포 갈비', 'Charcoal Juicy Short Rib'), 29000, menuCategory.signature, 'waterfall',
    pair('테이블에서 커팅하는 두툼한 갈비', 'Thick short rib carved tableside'),
    pair(
      '두툼한 갈비를 숯불에 구워 잠시 쉬게 한 뒤, 테이블에서 결을 가로질러 자릅니다.',
      'Thick short rib is charcoal-grilled, rested and carved across the grain at the table.'
    ),
    pair('170g · 1인 기준', '170 g · one serving'), unknown, false, true,
  ),
  item(
    'duet', pair('둘이서 화로 세트', 'Hwaro for Two'), 49000, menuCategory.sets, 'duet',
    pair('꽃삼겹 · 목살 · 사이드', 'Pork belly, pork neck and side'),
    pair(
      '꽃삼겹과 목살을 각각 180g씩 담고 트러플 계란찜 한 접시를 곁들입니다. 돼지고기의 두 가지 식감을 비교하기 좋은 구성입니다.',
      'A two-cut pork set with 180 g each of belly and neck, served with one truffle steamed egg.'
    ),
    pair('고기 360g · 2인 권장', '360 g meat · serves two'), soy,
  ),
  item(
    'mixed', pair('삼중 화로 모둠구이', 'Samjung Mixed Grill'), 69000, menuCategory.sets, 'mixed',
    pair('꽃삼겹 · 목살 · 갈비', 'Pork belly, pork neck and ribs'),
    pair(
      '꽃삼겹, 목살, 꽃갈비살을 각각 180g씩 제공하고 미나리 크림 누룽지 한 접시를 함께 냅니다.',
      'A selection of belly, pork neck and beef short rib, 180 g each, with one water parsley cream rice crisp.'
    ),
    pair('고기 540g · 3인 권장', '540 g meat · serves three'), soy,
  ),
  item(
    'triple', pair('삼화삼미 시그니처 코스', 'Triple Fire Experience'), 89000, menuCategory.sets, 'triple',
    pair('세 가지 고기 · 세 가지 그릴링 · 세 가지 소스', 'Three cuts, three techniques, three sauces'),
    pair(
      '꽃삼겹, 목살, 꽃갈비살을 각각 150g씩 순서대로 내고, 각 코스의 소스 한 종과 계란찜·깻잎 비빔면을 한 접시씩 곁들입니다.',
      'Three 150 g courses of pork belly, pork neck and beef short rib, each with its own sauce, plus one steamed egg and one perilla noodle side.'
    ),
    pair('고기 450g · 3인 권장', '450 g meat · serves three'), pair('대두, 우유 가능', 'May contain soy and milk'), true, true,
  ),
  item(
    'platter', pair('프리미엄 화로 플래터', 'Premium Hwaro Platter'), 119000, menuCategory.sets, 'platter-premium',
    pair('스테이크 · 꽃갈비살 · 모둠 사이드', 'Steak, short rib and assorted sides'),
    pair(
      '스테이크 180g 두 접시와 꽃갈비살 150g 두 접시를 큰 접시에 담고 마늘 치즈 감자와 깻잎 비빔면을 한 접시씩 곁들입니다.',
      'Two 180 g steaks and two 150 g portions of short rib are plated together, with one garlic cheese potato and one perilla noodle side.'
    ),
    pair('고기 660g · 4인 권장', '660 g meat · serves four'), soy,
  ),
  item(
    'eggs', pair('불향 트러플 계란찜', 'Smoky Truffle Steamed Egg'), 9000, menuCategory.sides, 'eggs',
    pair('포슬한 계란찜과 트러플 향', 'Cloud-soft egg with truffle aroma'),
    pair(
      '뚝배기에서 포슬하게 부풀린 계란에 트러플 오일을 소량 더해 숯불 요리 사이에 부드럽게 곁들일 수 있습니다.',
      'Fluffy egg steamed in earthenware, with a few drops of truffle oil for a gentle side between grilled courses.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), pair('달걀 가능', 'May contain egg'), true,
  ),
  item(
    'noodles', pair('깻잎 페스토 비빔면', 'Perilla Pesto Noodles'), 10000, menuCategory.sides, 'noodles',
    pair('깻잎의 향을 담은 비빔면', 'Noodles dressed in aromatic perilla pesto'),
    pair(
      '깻잎과 견과를 간 페스토에 면을 버무려, 고기 사이에 신선한 향과 가벼운 씹는 맛을 더합니다.',
      'Perilla and nut pesto coats the noodles, bringing a fresh herbal lift between cuts.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), pair('밀, 견과류 가능', 'May contain wheat and nuts'),
  ),
  item(
    'nurungji', pair('미나리 크림 누룽지', 'Water Parsley Cream Rice Crisp'), 11000, menuCategory.sides, 'nurungji',
    pair('미나리 크림과 바삭한 누룽지', 'Water parsley cream and crisp rice'),
    pair(
      '바삭하게 구운 누룽지에 미나리 크림을 곁들여 구수한 쌀과 풋풋한 허브 향을 함께 냅니다.',
      'Golden rice crisps meet water parsley cream, balancing toasted grain with a fresh green finish.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), dairy,
  ),
  item(
    'fried-rice', pair('직화 김치 버터볶음밥', 'Fire-Seared Kimchi Butter Rice'), 9000, menuCategory.sides, 'fried-rice',
    pair('직화 김치와 버터의 조합', 'Fire-seared kimchi and butter'),
    pair(
      '센 불에서 김치를 먼저 볶은 뒤 밥과 버터를 넣어, 새콤함과 고소한 끝맛을 남깁니다.',
      'Kimchi is seared first, then folded through rice with butter for a tart, nutty finish.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), dairy, false, false, true,
  ),
  item(
    'risotto', pair('청양 된장 리소토', 'Green Chili Doenjang Risotto'), 12000, menuCategory.sides, 'risotto',
    pair('된장과 청양고추의 감칠맛', 'Savory doenjang and green chili'),
    pair(
      '된장 육수에 쌀을 익혀 감칠맛을 끌어내고, 잘게 썬 청양고추로 후미에 열기를 더합니다.',
      'Rice is cooked in a doenjang broth for depth, with chopped green chilies for a late kick.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), soy, false, false, true,
  ),
  item(
    'potato', pair('숯불 마늘 치즈 감자', 'Charcoal Garlic Cheese Potatoes'), 8000, menuCategory.sides, 'potato',
    pair('마늘과 치즈를 더한 숯불 감자', 'Charred potatoes with garlic and cheese'),
    pair(
      '감자를 숯불에 구운 뒤 구운 마늘과 치즈를 얹어 껍질의 바삭함을 살립니다.',
      'Charcoal-roasted potatoes are topped with roasted garlic and cheese, keeping the skins crisp.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), dairy,
  ),
  item(
    'stew', pair('화로 된장찌개', 'Hwaro Doenjang Stew'), 7000, menuCategory.meals, 'stew',
    pair('구수한 된장으로 끓인 찌개', 'Earthy fermented soybean stew'),
    pair(
      '된장 국물에 두부와 제철 채소를 넣어 뚝배기에서 끓입니다. 숯불 고기 뒤에 곁들이기 좋습니다.',
      'Tofu and seasonal vegetables simmer in a doenjang broth served in earthenware.'
    ),
    pair('1뚝배기', '1 earthenware pot'), soy,
  ),
  item(
    'chilled', pair('시원한 김치말이국수', 'Chilled Kimchi Noodles'), 7000, menuCategory.meals, 'chilled',
    pair('새콤하고 차가운 김치 국물', 'Tart chilled kimchi broth'),
    pair(
      '차갑게 식힌 김치 국물에 가는 면을 말아, 매콤하고 산뜻하게 식사를 마무리합니다.',
      'Fine noodles sit in icy kimchi broth for a bright, tangy finish to the grill.'
    ),
    pair('1그릇', '1 bowl'), soy,
  ),
  item(
    'soup', pair('소고기 된장술밥', 'Beef Doenjang Soup Rice'), 9000, menuCategory.meals, 'soup',
    pair('소고기와 된장을 넣은 든든한 술밥', 'Hearty beef and doenjang rice soup'),
    pair(
      '구수한 된장 국물에 밥과 소고기를 함께 끓여 국물과 밥을 한 그릇으로 냅니다.',
      'Rice and beef simmer together in a savory doenjang broth for a one-pot meal.'
    ),
    pair('1뚝배기', '1 earthenware pot'), soy,
  ),
  item(
    'rice', pair('공깃밥', 'Steamed Rice'), 2000, menuCategory.meals, 'rice',
    pair('따뜻하게 지은 밥', 'Freshly steamed rice'),
    pair(
      '따뜻하게 지은 흰쌀밥입니다. 숯불 고기나 된장찌개와 함께 담백하게 곁들입니다.',
      'Warm steamed white rice, a simple accompaniment to charcoal-grilled meat or doenjang stew.'
    ),
    pair('1공기', '1 bowl'), unknown,
  ),
  item(
    'highball', pair('화로 유자 하이볼', 'Hwaro Yuja Highball'), 9000, menuCategory.drinks, 'cocktail',
    pair('유자가 산뜻한 하이볼', 'A bright citrus highball'),
    pair(
      '위스키와 유자, 탄산수를 더해 숯불 고기의 기름진 여운을 산뜻하게 정리합니다.',
      'Whisky, yuja and soda cut through the richness of charcoal-grilled meats.'
    ),
    pair('1잔 · 주류', '1 glass · alcoholic'), unknown,
  ),
  item(
    'omija', pair('오미자 스파클링', 'Sparkling Omija'), 6000, menuCategory.drinks, 'omija',
    pair('오미자의 새콤한 탄산', 'Tart and sparkling magnolia berry'),
    pair(
      '오미자에 탄산수를 넣어 붉은 과실의 산미와 가벼운 떫은맛을 살립니다.',
      'Omija and soda highlight the red berry’s acidity and faint tannic finish.'
    ),
    pair('1잔 · 무알코올', '1 glass · alcohol-free'), unknown,
  ),
  item(
    'mojito', pair('무알코올 유자 모히토', 'Alcohol-Free Yuja Mojito'), 7000, menuCategory.drinks, 'mojito',
    pair('유자와 민트가 상쾌한 무알코올 음료', 'A zero-proof yuja and mint cooler'),
    pair(
      '유자와 민트를 가볍게 으깨 탄산수와 얼음을 채웁니다. 상쾌한 허브 향으로 소스의 매운맛을 식혀줍니다.',
      'Muddled yuja and mint are topped with ice and soda for a cooling herbal lift alongside spicy sauces.'
    ),
    pair('1잔 · 무알코올', '1 glass · alcohol-free'), unknown,
  ),
  item(
    'liquor', pair('전통주', 'Korean Traditional Liquor'), 12000, menuCategory.drinks, 'liquor',
    pair('그릴에 곁들이는 전통주', 'A traditional Korean pour for the grill'),
    pair(
      '쌀을 빚은 술의 부드러운 곡물 향을 즐기는 한 잔입니다. 술의 종류는 운영 시 확정합니다.',
      'A rice-based Korean pour with a soft grain character. The specific selection is a concept.'
    ),
    pair('1잔 · 주류', '1 glass · alcoholic'), unknown,
  ),
  item(
    'soda', pair('탄산음료', 'Soft Drink'), 3000, menuCategory.drinks, 'soda',
    pair('시원한 탄산음료', 'Chilled carbonated soft drink'),
    pair(
      '얼음을 채운 잔에 차갑게 내는 탄산음료로, 식사 중 가볍게 곁들이기 좋습니다.',
      'A chilled soft drink served over ice, suited to any point in the meal.'
    ),
    pair('1잔 · 무알코올', '1 glass · alcohol-free'), unknown,
  ),
  item(
    'pineapple', pair('숯불 캐러멜 구운 파인애플', 'Charcoal Caramel Pineapple'), 7000, menuCategory.desserts, 'dessert',
    pair('숯불에 구워 단맛을 살린 파인애플', 'Charcoal-grilled pineapple with caramel'),
    pair(
      '숯불에서 파인애플의 단맛을 모으고 캐러멜을 얇게 입혀 한 스쿱의 아이스크림과 곁들입니다.',
      'Charcoal concentrates the pineapple’s sweetness. A thin caramel glaze and a scoop of ice cream finish the plate.'
    ),
    pair('1접시 · 1–2인', '1 dish · serves 1–2'), dairy,
  ),
  item(
    'ice-cream', pair('흑임자 크림 아이스크림', 'Black Sesame Ice Cream'), 6000, menuCategory.desserts, 'ice-cream',
    pair('고소한 흑임자와 부드러운 크림', 'Nutty black sesame and smooth cream'),
    pair(
      '볶은 검은깨를 크림에 넣어 부드럽게 얼려, 고소하고 짙은 향으로 식사를 마무리합니다.',
      'Toasted black sesame is churned with cream for a smooth, gently nutty end to the meal.'
    ),
    pair('1스쿱', '1 scoop'), dairy,
  ),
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
  ['steak-premium', 'FOOD', pair('숯불 스테이크', 'Charcoal steak')], ['grill', 'GRILL', pair('숯불과 불씨', 'Charcoal and embers')],
  ['dining', 'SPACE', pair('메인 다이닝', 'Main dining room')], ['ribs-premium', 'FOOD', pair('꽃갈비살', 'Short rib')],
  ['sides', 'SIDE', pair('시그니처 사이드', 'Signature sides')], ['sauces', 'DETAIL', pair('삼색화장', 'Three signature sauces')],
  ['private', 'SPACE', pair('프라이빗 룸', 'Private dining room')], ['bar', 'SPACE', pair('바와 웨이팅 라운지', 'Bar and waiting lounge')],
  ['belly-premium', 'FOOD', pair('꽃삼겹', 'Pork belly')], ['cocktail', 'DETAIL', pair('유자 하이볼', 'Yuja highball')],
  ['dessert', 'SIDE', pair('구운 파인애플', 'Grilled pineapple')], ['neck-premium', 'FOOD', pair('숯불 목살', 'Charcoal pork neck')],
  ['booth', 'SPACE', pair('다이닝 부스', 'Dining booth')], ['station', 'SPACE', pair('오픈 그릴 스테이션', 'Open grill station')],
  ['grill', 'SPACE', pair('숯불 화로 공간', 'Charcoal hearth')], ['detail', 'DETAIL', pair('황동 화로 디테일', 'Brass hearth detail')],
] as const
export const concept = pair('콘셉트 이미지', 'Concept imagery')
export const demo = pair('본 예약은 데모 체험이며 실제 매장에 예약되지 않습니다.', 'This reservation is a demo and does not book a real table.')

export const pairings: Record<string, {sauce: number, side: string, drink: string}> = {
  belly:{sauce:0,side:'eggs',drink:'omija'}, neck:{sauce:1,side:'noodles',drink:'mojito'},
  marinated:{sauce:1,side:'nurungji',drink:'omija'}, 'short-rib':{sauce:2,side:'potato',drink:'highball'},
  steak:{sauce:2,side:'potato',drink:'liquor'}, waterfall:{sauce:0,side:'noodles',drink:'highball'},
  duet:{sauce:0,side:'noodles',drink:'mojito'}, mixed:{sauce:1,side:'eggs',drink:'omija'},
  triple:{sauce:0,side:'eggs',drink:'omija'}, platter:{sauce:2,side:'nurungji',drink:'highball'},
}
