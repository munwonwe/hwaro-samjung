export const siteBase = '/hwaro-samjung/'
export const siteOrigin = 'https://munwonwe.github.io'
export const release = '1.1.0'

export const pages = {
  home: {slug: '', label: ['홈','Home'], image: 'hero', description: ['세 사람이 완성한 하나의 불맛.', 'Three minds. One fire.']},
  greeting: {slug: 'greeting', label: ['인사말','Greetings'], image: 'private', description: ['화로를 함께 만든 세 사람과 각자의 역할을 소개합니다.', 'Meet the three co-founders and the roles they bring to the hearth.']},
  brand: {slug: 'brand', label: ['브랜드 소개','Our brand'], image: 'dining-portrait', description: ['세 사람, 하나의 화로. 화로삼중의 시작과 원칙을 만나보세요.', 'Three minds, one hearth. Discover our story and principles.']},
  signature: {slug: 'signature', label: ['시그니처','Signature'], image: 'signature-course', description: ['세 가지 고기, 세 가지 그릴링, 세 가지 소스.', 'Three cuts, three grilling styles, three sauces.']},
  menu: {slug: 'menu', label: ['메뉴','Menu'], image: 'platter', description: ['숯불 요리부터 디저트까지, 화로삼중의 메뉴를 살펴보세요.', 'Explore the menu, from charcoal grilling to dessert.']},
  store: {slug: 'store', label: ['매장 소개','Dining room'], image: 'dining', description: ['화로를 중심으로 설계한 다이닝 공간을 둘러보세요.', 'Discover dining spaces designed around the hearth.']},
  reservation: {slug: 'reservation', label: ['예약','Reservation'], image: 'booth', description: ['방문 인원과 시간을 선택해 예약을 체험해 보세요.', 'Choose a time and party size to try the reservation demo.']},
} as const

export type Page = keyof typeof pages
export const navigation = ['greeting','brand','signature','menu','store','reservation'] as const
export const pageUrl = (page: Page) => siteBase + (pages[page].slug ? pages[page].slug + '/' : '')

export function pageTitle(page: Page, lang: 0 | 1) {
  const brand = lang ? 'Hwaro Samjung' : '화로삼중'
  return page === 'home'
    ? (lang ? 'Hwaro Samjung | Premium Charcoal Dining' : '화로삼중 | HWARO SAMJUNG')
    : pages[page].label[lang] + ' | ' + brand
}
