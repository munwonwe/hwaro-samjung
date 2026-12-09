import {brand, categories, concept, cuts, demo, founders, gallery, menu, sauces, type Copy, type MenuItem} from './data'
import {advantages, courses, faq, principles, spaces, steps} from './content'
import {navigation, pages, pageUrl, release, siteBase, type Page} from './site'
import {formatWon, localDate, times} from './model'

export const html = (s: string) => s.replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char] ?? char))
export const asset = (path: string) => siteBase + path
export const img = (file: string, alt: string, css = '') => file ? `<img class="${css}" src="${asset('images/' + file + '.webp')}" alt="${html(alt)}" loading="lazy" decoding="async" width="356" height="356">` : `<img class="${css}" src="${asset('images/placeholder.svg')}" alt="" loading="lazy" width="640" height="400">`
export const generalDialog = () => '<dialog id="detail" aria-labelledby="dialog-heading"><div id="dialog-content"></div></dialog>'
export const logo = () => `<img src="${asset('icons/symbol.svg')}" alt="" width="46" height="46"><span><b>화로삼중</b><small>HWARO SAMJUNG</small></span>`
export function views(lang: 0 | 1) {
  const t = (p: Copy) => p[lang]
  const w = (ko: string, en: string) => lang ? en : ko
  const money = (value: number) => formatWon(value, lang)
  const controls = (name: string, list: readonly string[], active: string | number) => list.map((label, index) => `<button type="button" data-action="${name}" data-id="${index}" aria-pressed="${String(index) === String(active)}">${html(label)}</button>`).join('')
  const title = (eyebrow: string, ko: string, en: string, id = '') => `<p class="eyebrow">${eyebrow}</p><h2${id ? ` id="${id}"` : ''}>${w(ko,en)}</h2>`
  const options = (list: readonly Copy[]) => list.map((label, index) => `<option value="${index}">${t(label)}</option>`).join('')
  const allOptions = () => menu.map(item => `<option value="${item.id}">${t(item.name)}</option>`).join('')
  const photo = (file: string, alt: string) => `<figure>${img(file, alt)}<figcaption>${t(concept)}</figcaption></figure>`
  const reserve = w('예약 체험', 'Reservation demo')
  const order = w('예상 주문 금액', 'Order estimate')
  const section = (id: string, classes: string, content: string) => `<section id="${id}" class="${classes}">${content}</section>`
  const pageHero = (id: Exclude<Page, 'home'>) => {
    const {image, label, description} = pages[id]
    return `<section class="page-hero" aria-labelledby="page-title">
      <img class="page-hero-image" src="${asset('images/' + image + '.webp')}" alt="" fetchpriority="high">
      <div class="shell page-hero-content">
        <p class="eyebrow">HWARO SAMJUNG</p>
        <h1 id="page-title">${t(label)}</h1>
        <p>${t(description)}</p>
      </div>
    </section>`
  }
  const home = () => `      <section class="hero" id="home" aria-labelledby="hero-title">
        <picture><source media="(max-width:700px)" srcset="${asset('images/hero-mobile.webp')}"><img src="${asset('images/hero.webp')}" alt="${w('숯불 그릴 위에서 익는 두툼한 고기', 'Thick cuts searing on a charcoal grill')}" fetchpriority="high" width="1536" height="1024"></picture>
        <div class="embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="hero-inner">
          <p class="eyebrow hero-kicker"><span></span> PREMIUM KOREAN CHARCOAL DINING</p>
          <h1 id="hero-title">${w('세 사람이 완성한<br><em>하나의 불맛.</em>', 'Three minds.<br><em>One fire.</em>')}</h1>
          <p class="hero-english">${brand.slogan}</p>
          <p class="hero-description">${w('좋은 고기, 정성스러운 그릴링, 오래 기억될 식탁.', 'Exceptional cuts, thoughtful grilling, a table worth remembering.')}</p>
          <div class="hero-actions"><a class="button primary" href="${pageUrl('menu')}">${w('메뉴 둘러보기','Explore menu')} <span aria-hidden="true">↗</span></a><a class="button" href="${pageUrl('signature')}">${w('시그니처 경험','Signature experience')} <span aria-hidden="true">→</span></a><a class="hero-reserve" href="${pageUrl('reservation')}">${reserve}</a></div>
        </div>
        <div class="hero-bottom"><a href="#home-signature"><i></i> SCROLL TO EXPLORE</a><span>火爐三重 <b></b> ${t(concept)}</span></div>
      </section>
      <section class="band paper" id="home-signature">
        <div class="shell feature reverse">
          <div>
            ${title('TRIPLE FIRE EXPERIENCE','삼화삼미','Triple Fire Experience')}
            <p>${t(pages.signature.description)}</p>
            <a class="text-link" href="${pageUrl('signature')}">${w('시그니처 코스 보기','Discover the signature course')} ↗</a>
          </div>
          ${photo('signature-course',w('숯불 스테이크 콘셉트','Charcoal steak concept'))}
        </div>
      </section>
      <section class="band" id="home-values">
        <div class="shell">
          ${title('OUR PRINCIPLES','세 사람, 하나의 화로.','Three minds, one hearth.')}
          <div class="home-values">${principles.map(([,heading,text]) => `<article><h3>${t(heading)}</h3><p>${t(text)}</p></article>`).join('')}</div>
          <a class="text-link" href="${pageUrl('brand')}">${t(pages.brand.label)} ↗</a>
        </div>
      </section>
      <section class="band paper" id="home-links">
        <div class="shell feature">
          <div>
            ${title('THE DINING ROOM','불을 사이에 둔 공간.','A room around the fire.')}
            <p>${t(pages.store.description)}</p>
            <div class="hero-actions">
              <a class="button primary" href="${pageUrl('reservation')}">${reserve} ↗</a>
              <a class="button" href="${pageUrl('store')}">${t(pages.store.label)} →</a>
              <a class="text-link" href="${pageUrl('greeting')}">${w('공동 창립자 인사말','A welcome from the founders')} ↗</a>
            </div>
          </div>
          ${photo('dining',w('다이닝 공간 콘셉트','Dining room concept'))}
        </div>
      </section>`
  const sections = {
    brand: () => section('brand','band paper brand',`<div class="shell"><div class="feature"><div>${title('THE ORIGIN','세 사람, 하나의 화로.','Three minds, one hearth.')}<p>${w('세 친구는 한 식탁에서 시작했습니다. 한 사람은 불을, 한 사람은 맛을, 또 한 사람은 손님이 머무는 시간을 생각했습니다. 각자의 전문성이 만나는 곳에 화로삼중의 식탁이 놓입니다.', 'Three friends began at one table. One thought about the fire, another about flavor, and the third about how guests spend their time. Where their crafts meet, the Hwaro Samjung table takes shape.')}</p><a class="text-link" href="${pageUrl('greeting')}">${w('공동 창립자 소개','Meet the co-founders')} ↗</a></div>${photo('dining-portrait',w('따뜻한 조명의 다이닝 콘셉트','Dining room under warm lights'))}</div><div class="principles">${principles.map(([file,heading,text]) => `<article>${photo(file,t(heading))}<h3>${t(heading)}</h3><p>${t(text)}</p></article>`).join('')}</div></div>`),
    signature: () => section('signature','band signature',`<div class="shell"><div class="feature reverse"><div>${title('TRIPLE FIRE EXPERIENCE','삼화삼미<small> 三火三味</small>','Triple Fire Experience')}<p>${w('세 가지 고기, 세 가지 그릴링, 세 가지 소스. 숯불에서 시작해 세 가지 풍미로 이어지는 화로삼중의 시그니처 코스입니다.', 'Three cuts, three grilling styles, three sauces. Our signature course follows charcoal through three distinct flavors.')}</p><p class="signature-price">${w('3인 코스','For three')} <strong>${money(89000)}</strong></p><button class="button primary" data-action="detail" data-id="triple">${w('코스 상세보기','Explore the course')} ↗</button></div>${photo('signature-course',w('숯불 스테이크 콘셉트','Charcoal steak concept'))}</div><div class="courses">${courses.map(([symbol,file,name,cut,method],i) => `<article>${photo(file,t(cut))}<p class="eyebrow">${symbol}</p><h3>${t(name)} · ${t(cut)}</h3><p>${t(method)}<br>${t(sauces[i].name)}</p></article>`).join('')}</div><div class="inline-list">${menu.filter(item => item.signature && item.category === 1).map(item => `<button type="button" data-action="detail" data-id="${item.id}"><span>${t(item.name)}</span><span>${money(item.price)} ↗</span></button>`).join('')}</div></div>`),
    philosophy: () => section('philosophy','band paper',`<div class="shell feature"><div>${title('THE CRAFT','좋은 한 점이 식탁에 오르기까지.','From the cut to the table.')}<ol class="timeline">${steps.map(step => `<li>${t(step)}</li>`).join('')}</ol></div>${photo('grill',w('불씨가 타오르는 숯불 화로','Glowing charcoal hearth'))}</div>`),
    why: () => section('why','band',`<div class="shell">${title('WHY HWARO SAMJUNG','화로삼중이 식탁을 대하는 방식.','How we look after the table.')}<div class="advantages">${advantages.map(([heading,text]) => `<article><h3>${t(heading)}</h3><p>${t(text)}</p></article>`).join('')}</div></div>`),
    menu: () => section('menu','band paper',`<div class="shell">${title('THE MENU','화로의 메뉴','From the grill')}<div class="menu-intro"><p>${w('표시 가격은 데모용입니다.','Prices are for demonstration.')}</p><a class="text-link" href="#estimate">${order}<span id="estimate-count" aria-live="polite"></span> ↗</a></div><div class="menu-controls"><div id="category-filter" class="pills"></div><label for="menu-search">${w('메뉴 검색','Search menu')}</label><input id="menu-search" type="search" placeholder="${w('예: 꽃삼겹','e.g. pork belly')}"><div class="pills" id="mode-filter"></div></div><p id="menu-count" role="status"></p><div id="menu-list" class="menu-list"></div><div class="menu-footer"><button type="button" class="button" data-action="clear-favorites">${w('찜 목록 초기화','Clear favorites')}</button><a class="button primary" href="#estimate">${order} ↗</a></div></div>`),
    guide: () => section('guide','band',`<div class="shell feature"><div>${title('THE CUTS','고기 부위 가이드','A guide to the cuts')}<p>${w('부위의 대략적인 위치를 나타낸 개념도입니다.','The illustration shows approximate cut locations.')}</p><div class="pills" id="animal-filter"></div><div id="animal-diagram"></div></div><div id="cut-details" class="guide-details"></div></div>`),
    sauces: () => section('sauces','band paper',`<div class="shell feature reverse"><div>${title('THE THREE SAUCES','삼색화장','Three signature sauces')}<label for="sauce-select">${w('고기 선택','Choose a cut')}</label><select id="sauce-select">${options([cuts[0].name,cuts[1].name,cuts[2].name,menu[4].name])}</select><div id="sauce-result"></div><ul class="sauce-list">${sauces.map(sauce => `<li><i style="--sauce:${sauce.color}"></i><div><b>${t(sauce.name)}</b><p>${t(sauce.text)}</p></div></li>`).join('')}</ul></div>${photo('sauces', w('세 가지 시그니처 소스', 'Three signature sauces'))}</div>`),
    space: () => section('space','band space',`<div class="shell">${title('THE DINING ROOM','불을 사이에 둔 공간.','A room around the fire.')}<div class="spaces">${spaces.map(([file,heading,text]) => `<article>${photo(file,t(heading))}<h3>${t(heading)}</h3><p>${t(text)}</p></article>`).join('')}</div></div>`),
    team: () => section('team','band paper',`<div class="shell">${title('THE FOUNDERS','화로를 함께 만든 세 사람.','The three behind the hearth.')}<p>${w('공동 창립자의 인삿말은 프로젝트용으로 작성된 창작 문구입니다.','Co-founder greetings were written for this fictional project.')}</p><div class="founders">${founders.map((person,i) => `<article><button class="portrait" type="button" data-action="founder" data-id="${i}" aria-label="${person.photo ? '' : person.initials + ' · '}${t(person.name)} ${person.role}">${person.photo ? img(person.photo,t(person.name)) : `<span>${person.initials}</span>`}</button><p class="eyebrow">${person.role} · ${w('공동 창립자','Co-founder')}</p><h3>${t(person.name)}</h3><p>${t(person.title)}</p><blockquote>“${t(person.quote)}”</blockquote></article>`).join('')}</div></div>`),
    organization: () => section('organization','band paper org-band',`<div class="shell">${title('GOVERNANCE','조직도','Organization')}<div class="org-root">${w('화로삼중 공동 창립 및 경영위원회','Hwaro Samjung Co-founders & Management Committee')}</div><div class="org">${founders.map((person,i) => `<article><button data-action="founder" data-id="${i}">${person.role} · ${t(person.name)} ↗</button><ul>${person.functions.map(role => `<li>${t(role)}</li>`).join('')}</ul></article>`).join('')}</div></div>`),
    gallery: () => section('gallery','band',`<div class="shell">${title('AT THE HEARTH','화로의 장면들.','Scenes from the hearth.')}<p>${w('음식과 공간을 구상한 콘셉트 이미지입니다.','Concept imagery for the dishes and space.')}</p><div class="pills" id="gallery-filter"></div><div class="gallery" id="gallery-grid"></div></div>`),
    estimate: () => section('estimate','band paper',`<div class="shell feature utility"><div>${title('ORDER ESTIMATE','우리 식탁의 예상 금액','Plan your table')}<p>${w('선택한 메뉴를 기준으로 계산하는 데모입니다.','Build an estimate from your selections. This is a demo.')}</p><label for="estimate-menu">${w('메뉴 선택','Choose an item')}</label><div class="field-row"><select id="estimate-menu">${allOptions()}</select><button class="button primary" data-action="estimate-add">${w('추가','Add')}</button></div><label for="guest-count">${w('방문 인원','Guests')}</label><input id="guest-count" type="number" min="1" max="12" step="1" value="2"><div class="pills estimate-actions"><button data-action="recommend">${w('추천 메뉴 추가','Add recommendations')}</button><button data-action="order-reset">${w('전체 초기화','Clear estimate')}</button></div></div><div class="bill"><div id="order-lines"></div><div id="order-total" aria-live="polite"></div><button class="button primary" data-action="transfer">${w('예약 체험에 담기','Use in reservation demo')} ↗</button></div></div>`),
    reservation: () => section('reservation','band booking',`<div class="shell feature utility"><div>${title('RESERVATION DEMO','식탁을 준비합니다.','Let’s set the table.')}<p>${t(demo)}</p><p>${w('개인정보를 입력하지 마세요.','Please leave out personal information.')}</p></div><form id="reservation-form" method="dialog"><div class="form-grid">
      <label>${w('방문 날짜','Date')}<input type="date" name="date" min="${localDate()}" required></label>
      <label>${w('방문 시간','Time')}<select name="time" required><option value="">${w('시간 선택','Choose a time')}</option>${times.map(time => `<option>${time}</option>`).join('')}</select></label>
      <label>${w('방문 인원','Guests')}<input type="number" name="guests" min="1" max="12" step="1" value="2" required></label>
      <label>${w('테이블 유형','Table type')}<select name="table" required>${options(spaces.filter((_,i) => i !== 2).map(space => space[1]))}</select></label>
      <label>${w('방문 목적','Occasion')}<select name="occasion" required>${options([['일상 식사','Dinner'],['기념일','Celebration'],['모임','Gathering']])}</select></label>
      <label>${w('희망 메뉴','Preferred menu')}<select name="menu"><option value="">${w('선택 사항','Optional')}</option>${allOptions()}</select></label>
      </div><label>${w('기타 요청사항','Other requests')}<textarea name="notes" maxlength="300" rows="3"></textarea></label><p id="reservation-selection" aria-live="polite"></p><a class="text-link reservation-estimate-link" href="${pageUrl('menu')}#estimate">${order} ↗</a><button class="button primary" type="submit">${w('예약 체험 완료','Complete demo')} ↗</button><p id="reservation-status" role="status"></p></form></div>`),
    faq: () => section('faq','band paper',`<div class="shell feature utility"><div>${title('FAQ','자주 묻는 질문','Frequently asked questions')}</div><div>${faq.map(([question,answer]) => `<details><summary>${t(question)}</summary><p>${t(answer)}</p></details>`).join('')}</div></div>`),
    visit: () => section('visit','band',`<div class="shell feature"><div>${title('VISIT & CONTACT','방문 안내','Visit & contact')}<p>${t(brand.visit)}</p><p>${w('이 사이트는 가상의 외식 브랜드를 위한 콘셉트 프로젝트입니다.','A concept project for a fictional dining brand.')}</p></div><div class="map"><span aria-hidden="true">◎</span>${w('위치 미정','Location to be announced')}</div></div>`),
    storeInfo: () => section('store-info','band paper',`<div class="shell">
      ${title('GUEST INFORMATION','매장 이용 안내','Guest information')}
      <p>${t(brand.visit)}</p>
      <a class="text-link" href="${pageUrl('reservation')}">${reserve} ↗</a>
    </div>`),
  }
  const pageSections = {
    greeting: ['team','organization'],
    brand: ['brand','why'],
    signature: ['signature','philosophy','sauces'],
    menu: ['menu','guide','estimate'],
    store: ['space','gallery','storeInfo'],
    reservation: ['reservation','faq','visit'],
  } as const
  const page = (id: Page) => `
    <a class="skip" href="#main">${w('본문으로 이동', 'Skip to content')}</a>
    <header class="top"><div class="top-inner">
      <a class="logo" href="${pageUrl('home')}"${id === 'home' ? ' aria-current="page"' : ''} aria-label="화로삼중 HWARO SAMJUNG">${logo()}</a>
      <button id="nav-toggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="navigation">${w('탐색 메뉴', 'Navigation menu')} <span aria-hidden="true">☰</span></button>
      <nav id="navigation" aria-label="${w('주요 메뉴', 'Main navigation')}">${navigation.map(page => `<a href="${pageUrl(page)}"${id === page ? ' aria-current="page"' : ''}>${t(pages[page].label)}</a>`).join('')}</nav>
      <div class="header-actions"><div class="languages" aria-label="${w('언어', 'Language')}">${controls('lang', ['KR', 'EN'], lang)}</div>
      </div>
    </div></header>
    <main id="main" tabindex="-1">
      ${id === 'home' ? home() : pageHero(id) + pageSections[id].map(section => sections[section]()).join('')}
    </main>
    <footer><div class="shell foot"><a class="logo" href="${pageUrl('home')}">${logo()}</a><div><p>${brand.slogan}</p><p>${founders.map(person => t(person.name)+' '+person.role).join(' · ')}</p></div><div><a href="${pageUrl('menu')}">${w('메뉴','Menu')}</a><a href="${pageUrl('brand')}">${w('브랜드 소개','About')}</a><button data-action="credits">${w('이미지 출처','Image credits')}</button></div></div><div class="shell copyright"><span>Copyright © 2026 HWARO SAMJUNG</span><span>Concept Website · v${release.split('.').slice(0,2).join('.')}</span></div></footer>
    ${generalDialog()}`
  function menuRow(item: MenuItem, favorite: boolean) {
    return `<article class="menu-row"><button class="menu-entry" data-action="detail" data-id="${item.id}">${img(item.image,t(item.name))}<span><strong>${t(item.name)}</strong><small>${t(item.summary)}${item.signature ? ' · SIGNATURE' : ''}</small></span><b>${money(item.price)}</b></button><button class="icon-button" data-action="favorite" data-id="${item.id}" aria-label="${t(item.name)} ${w('찜하기','favorite')}" aria-pressed="${favorite}">${favorite ? '♥' : '♡'}</button><button class="icon-button" data-action="add" data-id="${item.id}" aria-label="${t(item.name)} ${w('계산기에 추가','add to estimate')}">+</button></article>`
  }
  const categoryButtons = (category: number) => controls('category',categories.map(t),category)
  const galleryButtons = (category: number) => controls('gallery-category',[w('전체','All'),'FOOD','GRILL','SIDE','SPACE','DETAIL'],category)
  const galleryGrid = (items: readonly (typeof gallery[number])[]) => items.map(([file,category,label],index) => `<button class="gallery-tile" data-action="lightbox" data-id="${index}">${img(file,t(label))}<span><small>${category}</small><b>${t(label)}</b></span></button>`).join('')
  const intro = () => `<dialog id="intro" aria-label="${w('브랜드 인트로','Brand introduction')}"><div class="intro-inner"><div class="intro-embers" aria-hidden="true"><i></i><i></i><i></i></div><img src="${asset('icons/logo.svg')}" alt="${t(brand.name)}" width="240" height="115"><p>${brand.slogan}</p><button class="button" data-action="skip-intro">${w('건너뛰기','Skip intro')}</button></div></dialog>`
  return {t, w, money, controls, page, menuRow, categoryButtons, galleryButtons, galleryGrid, intro, reserve, order}
}
