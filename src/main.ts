import "@fontsource-variable/cormorant-garamond";
import './style.css'
import {artworkSource, categories, concept, cuts, demo, founders, gallery, menu, pairings, sauces, type MenuItem} from './data'
import {calculate, filterMenu, localDate, validGuests} from './model'
import {asset, html, img, views} from './ui'
import {readEstimate} from './estimate-state'
import {pageTitle, pageUrl, type Page} from './site'
import {bookingSteps, occasions, seats} from './reservation'

const app = document.querySelector<HTMLDivElement>('#app')!
const page = app.dataset.page as Page
const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const read = (area: 'localStorage' | 'sessionStorage', key: string) => {
  try { return window[area].getItem(key) } catch { return null }
}
const write = (area: 'localStorage' | 'sessionStorage', key: string, value: string) => {
  try { window[area].setItem(key,value) } catch { /* optional persistence */ }
}
const storedLanguage = (): 0 | 1 => read('localStorage','hwaro-lang') === 'en' ? 1 : 0
const storedFavorites = () => {
  const ids = (read('localStorage','hwaro-favorites') ?? '').split(',')
  return new Set(menu.filter(item => ids.includes(item.id)).map(item => item.id))
}
const storedEstimate = () => readEstimate(read('sessionStorage','hwaro-estimate'))
let lang = storedLanguage()
let view = views(lang)
let favorites = storedFavorites()
let {order, guests} = storedEstimate()
const bookingKey = 'hwaro-booking'

function readBooking(): {step: number, fields: Record<string, string>} {
  try {
    const draft = JSON.parse(read('sessionStorage',bookingKey) ?? 'null')
    const step = Number.isInteger(draft?.step) && draft.step >= 0 && draft.step < bookingSteps.length ? draft.step : 0
    const fields = draft?.fields && typeof draft.fields === 'object' ? draft.fields : {}
    return {step, fields}
  } catch {
    return {step:0, fields:{}}
  }
}

const draft = page === 'reservation' ? readBooking() : {step:0, fields:{}}
let bookingStep = draft.step
let bookingFields = draft.fields

function saveEstimate() {
  write('sessionStorage','hwaro-estimate',JSON.stringify({items:[...order], guests}))
}
let category = 0
let query = ''
let mode = 'all'
let galleryCategory = 0
let galleryIndex = 0
let animal = 0
let cutIndex = 0
let revealObserver: IntersectionObserver | undefined
let introTimer: number | undefined
let lightboxStart: number | undefined
let dialogTrigger: HTMLElement | null = null
let lightbox = false
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const update = (id: string, markup: string) => { byId(id).innerHTML = markup }
const dialog = () => byId<HTMLDialogElement>('detail')
const itemById = (id: string) => menu.find(item => item.id === id)
const modeKeys = ['all','recommended','favorites']
const galleryKeys = ['', 'FOOD', 'GRILL', 'SIDE', 'SPACE', 'DETAIL']
const activeGallery = () => gallery.filter(([,category]) => !galleryCategory || category === galleryKeys[galleryCategory])

function renderMenu() {
  const {w, categoryButtons, controls, menuRow} = view
  update('category-filter', categoryButtons(category))
  update('mode-filter', controls('mode',[w('전체 메뉴','Full menu'),w('추천 메뉴','Recommended'),w('찜한 메뉴','Favorites')],modeKeys.indexOf(mode)))
  const items = filterMenu(category,query,mode,favorites)
  byId('menu-count').textContent = w(`${items.length}개 메뉴`,`${items.length} items`)
  const groups = categories.slice(1).map((name,index) => {
    const sectionItems = category ? (category === index + 1 ? items : []) : items.filter(item => item.category === index + 1)
    return sectionItems.length ? `<section class="menu-group"><h3>${view.t(name)}</h3><div class="menu-items">${sectionItems.map(item => menuRow(item,favorites.has(item.id))).join('')}</div></section>` : ''
  })
  update('menu-list',items.length ? groups.join('') : `<p>${w('조건에 맞는 메뉴가 없습니다.','No items match these filters.')}</p>`)
}
function renderOrder() {
  const {w,t,money} = view
  const party = page === 'reservation' ? Number(bookingField('guests').value) : guests
  const {total,perGuest} = calculate(order,party)
  const count = Array.from(order.values()).reduce((sum,quantity) => sum + quantity,0)
  const indicator = byId('estimate-count')
  if (indicator) indicator.textContent = count ? ' · ' + w(count + '개',count + ' items') : ''
  update('order-lines',menu.filter(item => order.has(item.id)).map(item => `<div class="order-row"><strong>${t(item.name)}</strong><div><button class="icon-button" data-action="minus" data-id="${item.id}" aria-label="${t(item.name)} ${w('수량 감소','decrease quantity')}">−</button><span>${order.get(item.id)}</span><button class="icon-button" data-action="add" data-id="${item.id}" aria-label="${t(item.name)} ${w('수량 증가','increase quantity')}">+</button><button class="icon-button" data-action="remove" data-id="${item.id}" aria-label="${t(item.name)} ${w('삭제','remove')}">×</button></div></div>`).join('') || `<p>${w('메뉴를 추가하면 여기에 표시됩니다.','Add menu items to see them here.')}</p>`)
  update('order-total',`<p><span>${w('예상 합계','Estimated total')}</span><strong>${money(total)}</strong></p><p><span>${w('1인당 예상 금액','Per guest')}</span><strong>${perGuest === null ? '—' : money(perGuest)}</strong></p>`)
}
const bookingForm = () => byId<HTMLFormElement>('reservation-form')
const bookingField = (name: string) => bookingForm().elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | RadioNodeList

function saveBooking() {
  bookingFields = Object.fromEntries([...new FormData(bookingForm())].map(([key,value]) => [key,String(value)]))
  write('sessionStorage',bookingKey,JSON.stringify({step:bookingStep, fields:bookingFields}))
}

function renderBookingOptions() {
  const {t,w} = view
  const option = (item: MenuItem) => `<option value="${item.id}">${t(item.name)} · ${view.money(item.price)}</option>`
  const saved = menu.filter(item => favorites.has(item.id))
  update('booking-menu', `<option value="">${w('메뉴 선택','Select a dish')}</option>`
    + (saved.length ? `<optgroup label="${w('찜한 메뉴','Favorites')}">${saved.map(option).join('')}</optgroup>` : '')
    + `<optgroup label="${w('전체 메뉴','Full menu')}">${menu.filter(item => !favorites.has(item.id)).map(option).join('')}</optgroup>`)
}

function bookingSummary() {
  const {w,t,money} = view
  const seat = seats.find(option => option.id === bookingField('table').value)
  const occasion = occasions[Number(bookingField('occasion').value)]
  const party = Number(bookingField('guests').value)
  const {total,perGuest} = calculate(order,party)
  const rows = [
    [w('방문 날짜','Date'),bookingField('date').value],
    [w('방문 시간','Time'),bookingField('time').value],
    [w('방문 인원','Guests'),String(party)],
    [w('좌석 유형','Seating'),seat ? t(seat.name) : ''],
    [w('방문 목적','Occasion'),occasion ? t(occasion) : ''],
    [w('선택 메뉴','Selected dishes'),menu.filter(item => order.has(item.id)).map(item => t(item.name)+' × '+order.get(item.id)).join(', ') || w('선택 없음','None')],
    [w('예상 합계','Estimated total'),money(total)],
    [w('1인당 예상 금액','Per guest'),perGuest === null ? '—' : money(perGuest)],
  ]
  return `<dl class="booking-summary">${rows.map(([label,value]) => `<div><dt>${label}</dt><dd>${html(value)}</dd></div>`).join('')}</dl>`
}

function invalidBookingStep(through: number) {
  for (let index = 0; index <= through; index++) {
    const fields = bookingForm().querySelectorAll<HTMLInputElement>(`[data-step="${index}"] input`)
    if ([...fields].some(field => !field.validity.valid)) return index
  }
  return -1
}

function renderBookingStep(focus = false) {
  const {w} = view
  const form = bookingForm()
  for (const step of form.querySelectorAll<HTMLElement>('[data-step]')) {
    step.hidden = Number(step.dataset.step) !== bookingStep
  }
  for (const step of form.querySelectorAll<HTMLElement>('[data-progress]')) {
    if (Number(step.dataset.progress) === bookingStep) step.setAttribute('aria-current','step')
    else step.removeAttribute('aria-current')
  }
  form.querySelector<HTMLButtonElement>('[data-action="booking-back"]')!.hidden = !bookingStep
  const last = bookingStep === bookingSteps.length - 1
  byId('booking-next').textContent = last ? w('예약 체험 완료 ↗','Complete demo ↗') : w('다음 →','Continue →')
  byId('reservation-status').textContent = ''
  if (last) update('booking-review',bookingSummary())
  if (focus) {
    const active = form.querySelector<HTMLElement>('[data-step]:not([hidden]) legend')
    active?.focus({preventScroll:true})
    form.scrollIntoView({block:'start'})
  }
}

function initBooking() {
  const field = bookingField('date') as HTMLInputElement
  field.min = localDate()
  bookingField('guests').value = String(validGuests(guests) ? guests : 2)
  for (const key of ['guests','date','time','table','occasion']) {
    const value = bookingFields[key]
    if (typeof value === 'string') bookingField(key).value = value
  }
  const invalid = invalidBookingStep(bookingStep - 1)
  if (invalid >= 0) bookingStep = invalid
  renderBookingOptions()
  renderOrder()
  renderBookingStep()
}
function renderGallery() {
  update('gallery-filter',view.galleryButtons(galleryCategory))
  update('gallery-grid',view.galleryGrid(activeGallery()))
}
function renderCut() {
  const {w,t,controls} = view
  update('animal-filter',controls('animal',[w('돼지고기','Pork'),w('소고기','Beef')],animal))
  const path = animal
    ? 'M33 31 14 26 19 39 8 47 12 63 31 62 44 78 44 105 57 105 63 82 107 82 120 105 132 105 127 71 137 52 151 59 150 45 139 41 123 26 58 25 43 32 42 16 35 18Z'
    : 'M17 48 5 49 6 66 27 70 41 83 42 102 57 102 58 83 109 83 122 102 135 102 130 78 142 64 143 48 137 35 118 23 63 23 42 29 32 19 25 25 29 39Z'
  update('animal-diagram',`<div class="diagram"><svg viewBox="0 0 158 116" role="img" aria-label="${w('부위 개념도','Illustrated cut map')}"><path d="${path}" fill="#33231b" stroke="#c7a16a" stroke-width="1.4"/></svg>${cuts.map((cut,index) => cut.animal === animal ? `<button data-action="cut" data-id="${index}" aria-label="${t(cut.name)}" aria-pressed="${index === cutIndex}" style="left:${cut.x}%;top:${cut.y}%">${t(cut.name)}</button>` : '').join('')}</div>`)
  const cut = cuts[cutIndex]
  const labels = [[w('식감','Texture'),t(cut.texture)],[w('풍미','Flavor'),t(cut.flavor)],[w('지방','Fat'),t(cut.fat)],[w('추천 소스','Sauce'),t(sauces[cut.sauce].name)],[w('추천 사이드','Side'),t(itemById(cut.side)!.name)]]
  update('cut-details',`<p class="eyebrow">${cut.name[1]}</p><h3>${t(cut.name)}</h3><dl>${labels.map(([label,value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`)
}
function renderSauce() {
  const select = byId<HTMLSelectElement>('sauce-select')
  const sauce = sauces[Math.min(Number(select.value),2)]
  byId('sauce-result').textContent = view.w('추천 조합: ','Recommended pairing: ') + view.t(sauce.name)
}
function renderPage(usePrerendered = false) {
  const sauceChoice = byId<HTMLSelectElement>('sauce-select')?.value
  document.documentElement.lang = lang ? 'en' : 'ko'
  document.title = pageTitle(page, lang)
  if (!usePrerendered || lang) app.innerHTML = view.page(page)

  if (page === 'menu') {
    byId<HTMLInputElement>('menu-search').value = query
    byId<HTMLInputElement>('guest-count').value = Number.isFinite(guests) ? String(guests) : ''
    renderMenu()
    renderOrder()
    renderCut()
  }
  if (page === 'signature') {
    if (sauceChoice) byId<HTMLSelectElement>('sauce-select').value = sauceChoice
    renderSauce()
  }
  if (page === 'store') renderGallery()
  if (page === 'reservation') initBooking()
  observe()
}
function observe() {
  revealObserver?.disconnect()
  if (!reduced.matches) {
    revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        revealObserver?.unobserve(entry.target)
      }
    },{threshold:0.08})
    for (const target of document.querySelectorAll('.feature, .courses, .founders, .spaces')) revealObserver.observe(target)
  }
  onScroll()
}
function onScroll() {
  document.querySelector('.top')?.classList.toggle('scrolled',scrollY > 28)
  if (page === 'home' && !reduced.matches && scrollY < innerHeight) byId('home').style.setProperty('--scroll',String(scrollY * .14) + 'px')
}

function showDialog(title: string, content: string, isLightbox = false) {
  const {w} = view
  const box = dialog()
  if (!box.open) dialogTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
  lightbox = isLightbox
  box.classList.toggle('lightbox',isLightbox)
  update('dialog-content',`<button class="icon-button close-dialog" data-action="close" aria-label="${w('닫기','Close')}">×</button><h2 id="dialog-heading">${title}</h2>${content}`)
  if (!box.open) box.showModal()
  box.querySelector<HTMLElement>('.close-dialog')?.focus()
}
function itemDetail(item: MenuItem) {
  const {t,w,money} = view
  const pairing = pairings[item.id]
  const pairingText = pairing ? `<p><strong>${w('추천 페어링','Suggested pairing')}</strong><br>${t(sauces[pairing.sauce].name)} · ${t(itemById(pairing.side)!.name)} · ${t(itemById(pairing.drink)!.name)}</p>` : ''
  showDialog(t(item.name),`<figure>${img(item.image,t(item.name))}${item.image ? `<figcaption>${t(concept)} · ${item.imageSource}</figcaption>` : ''}</figure><p>${t(item.summary)}. ${t(item.description)}</p><p><strong>${money(item.price)}</strong> · ${t(item.unit)}${item.spicy ? ' · '+w('매운맛','Spicy') : ''}</p>${pairingText}<p class="concept-note">${w('가격·중량·조리법은 콘셉트 기준입니다.','Price, portion and preparation are for this dining concept.')}</p><p>${w('알레르기 정보는 레시피 확정 전 참고 사항입니다.','Allergen notes are provisional.') } ${t(item.allergens)}</p><button class="button primary" data-action="add" data-id="${item.id}">${w('계산기에 추가','Add to estimate')}</button><p id="detail-feedback" role="status"></p>`)
}
function showGallery(index: number, focusAction?: string) {
  const list = activeGallery()
  galleryIndex = (index + list.length) % list.length
  const [file,,label] = list[galleryIndex]
  const {t,w} = view
  showDialog(t(label),`<figure>${img(file,t(label))}<figcaption>${t(concept)} · ${galleryIndex+1} / ${list.length}</figcaption></figure><div class="lightbox-actions"><button class="button" data-action="previous">← ${w('이전','Previous')}</button><button class="button" data-action="next">${w('다음','Next')} →</button></div>`,true)
  if (focusAction) dialog().querySelector<HTMLElement>('[data-action="'+focusAction+'"]')?.focus()
}
function founderDetail(index: number) {
  const {t,w} = view
  const person = founders[index]
  showDialog(t(person.name) + ' · ' + person.role,`<p>${t(person.title)}</p><ul>${person.functions.map(role => `<li>${t(role)}</li>`).join('')}</ul><p>“${t(person.quote)}”</p><small>${w('프로젝트용 창작 인삿말','Fictional greeting written for this project')}</small>`)
}
function changeOrder(id: string, delta: number) {
  const quantity = Math.max(0,Math.min(99,(order.get(id) ?? 0) + delta))
  if (!quantity) order.delete(id)
  else if (itemById(id)) order.set(id,quantity)
  saveEstimate()
  if (byId('order-lines')) renderOrder()
}
function submitReservation() {
  const {t,w} = view
  const invalid = invalidBookingStep(Math.min(bookingStep,2))
  if (invalid >= 0) {
    if (bookingStep !== invalid) {
      bookingStep = invalid
      renderBookingStep(true)
      saveBooking()
    }
    byId('reservation-status').textContent = w('이 단계의 필수 항목을 확인해 주세요.','Check the required choices for this step.')
    bookingForm().querySelector<HTMLInputElement>(`[data-step="${invalid}"] input:invalid`)?.reportValidity()
    return
  }
  if (bookingStep < bookingSteps.length - 1) {
    bookingStep++
    saveBooking()
    renderBookingStep(true)
    return
  }
  showDialog(w('예약 체험이 완료되었습니다.','Reservation demo complete.'),`<p>${t(demo)}</p>${bookingSummary()}`)
}

function closeNav() {
  byId('navigation').classList.remove('open')
  byId('nav-toggle').setAttribute('aria-expanded','false')
}
function endIntro() {
  window.clearTimeout(introTimer)
  const intro = byId<HTMLDialogElement>('intro')
  if (!intro) return
  intro.close()
  intro.remove()
  write('sessionStorage','hwaro-intro','seen')
}
function restoreControl(action: string, id: string) {
  if (!/^[\w-]*$/.test(id)) return
  app.querySelector<HTMLElement>(`[data-action="${action}"][data-id="${id}"]`)?.focus({preventScroll:true})
}
renderPage(true)
if (page === 'home' && !reduced.matches && !read('sessionStorage','hwaro-intro')) {
  write('sessionStorage','hwaro-intro','seen')
  app.insertAdjacentHTML('beforeend',view.intro())
  const intro = byId<HTMLDialogElement>('intro')
  intro.showModal()
  intro.addEventListener('cancel',event => { event.preventDefault(); endIntro() })
  introTimer = window.setTimeout(endIntro,1300)
}

window.addEventListener('scroll',onScroll,{passive:true})
window.addEventListener('pageshow',event => {
  if (!event.persisted) return
  const previousGuests = guests
  const estimate = storedEstimate()
  order = estimate.order
  guests = estimate.guests
  favorites = storedFavorites()
  const restoredLang = storedLanguage()
  if (lang !== restoredLang) {
    lang = restoredLang
    view = views(lang)
    renderPage()
  } else if (page === 'menu') {
    byId<HTMLInputElement>('guest-count').value = String(guests)
    renderMenu()
    renderOrder()
  }
  if (page === 'reservation') {
    if (Number(bookingField('guests').value) === previousGuests && guests !== previousGuests) {
      bookingField('guests').value = String(guests)
      saveBooking()
    }
    renderBookingOptions()
    renderOrder()
    renderBookingStep()
  }
})
function usePlaceholder(image: HTMLImageElement) {
  if (!image.src.endsWith('/placeholder.svg')) {
    image.parentElement?.querySelectorAll('source').forEach(source => source.remove())
    image.src = asset('images/placeholder.svg')
  }
}
app.addEventListener('error',event => {
  if (event.target instanceof HTMLImageElement) usePlaceholder(event.target)
},true)
for (const image of app.querySelectorAll('img')) {
  if (image.getAttribute('src') && image.complete && !image.naturalWidth) usePlaceholder(image)
}
app.addEventListener('close',event => {
  if (event.target === dialog()) {
    lightbox = false
    dialogTrigger?.focus({preventScroll:true})
    dialogTrigger = null
  }
},true)
app.addEventListener('touchstart',event => {
  if (lightbox && dialog().contains(event.target as Node)) lightboxStart = event.changedTouches[0]?.clientX
},{passive:true})
app.addEventListener('touchend',event => {
  if (lightbox && lightboxStart !== undefined) {
    const difference = event.changedTouches[0].clientX - lightboxStart
    if (Math.abs(difference) > 50) showGallery(galleryIndex + (difference < 0 ? 1 : -1))
  }
  lightboxStart = undefined
},{passive:true})
app.addEventListener('keydown',event => {
  if (lightbox && ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault()
    showGallery(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1))
  } else if (event.key === 'Escape' && byId('navigation').classList.contains('open')) {
    closeNav()
    byId('nav-toggle').focus()
  }
})
app.addEventListener('submit',event => {
  if (event.target instanceof HTMLFormElement && event.target.id === 'reservation-form') {
    event.preventDefault()
    submitReservation()
  }
})
app.addEventListener('input',event => {
  const target = event.target
  if (target instanceof HTMLInputElement && target.id === 'menu-search') { query = target.value; renderMenu() }
  if (target instanceof HTMLInputElement && target.id === 'guest-count') { guests = target.valueAsNumber; saveEstimate(); renderOrder() }
  if (target instanceof HTMLElement && target.closest('#reservation-form')) {
    saveBooking()
    if ((target as HTMLInputElement).name === 'guests') renderOrder()
  }
  if (target instanceof HTMLSelectElement && target.id === 'sauce-select') renderSauce()
})
app.addEventListener('click',event => {
  const target = (event.target as HTMLElement).closest<HTMLElement>('button, a, dialog')
  if (!target) return
  if (target === dialog()) { if (event.target === target) dialog().close(); return }
  if (target.matches('#navigation a')) closeNav()
  if (target.id === 'nav-toggle') {
    const open = byId('navigation').classList.toggle('open')
    target.setAttribute('aria-expanded',String(open))
  }
  const {action,id = ''} = target.dataset
  const index = Number(id)
  switch (action) {
    case 'lang':
      if (index !== lang) {
        if (page === 'reservation') saveBooking()
        lang = index ? 1 : 0
        write('localStorage','hwaro-lang',lang ? 'en' : 'ko')
        view = views(lang)
        renderPage()
        restoreControl(action,id)
      }
      break
    case 'skip-intro': endIntro(); break
    case 'category': category = index; renderMenu(); restoreControl(action,id); break
    case 'mode': mode = modeKeys[index]; renderMenu(); restoreControl(action,id); break
    case 'favorite':
      if (!favorites.delete(id)) favorites.add(id)
      write('localStorage','hwaro-favorites',[...favorites].join(','))
      renderMenu()
      restoreControl(action,id)
      break
    case 'clear-favorites': favorites.clear(); write('localStorage','hwaro-favorites',''); renderMenu(); break
    case 'detail': {
      const item = itemById(id)
      if (item) itemDetail(item)
      break
    }
    case 'booking-add': {
      const field = byId<HTMLSelectElement>('booking-menu')
      if (field.value) changeOrder(field.value,1)
      break
    }
    case 'booking-back': bookingStep--; saveBooking(); renderBookingStep(true); break
    case 'estimate-add': changeOrder(byId<HTMLSelectElement>('estimate-menu').value,1); break
    case 'add':
      changeOrder(id,1)
      if (dialog().open) byId('detail-feedback').textContent = view.w('계산기에 추가했습니다.','Added to your estimate.')
      else if (!target.isConnected) byId('order-lines')?.querySelector<HTMLElement>(`[data-action="add"][data-id="${id}"]`)?.focus({preventScroll:true})
      break
    case 'minus': changeOrder(id,-1); restoreControl(action,id); break
    case 'remove': order.delete(id); saveEstimate(); renderOrder(); (byId('estimate-menu') ?? byId('booking-menu')).focus({preventScroll:true}); break
    case 'recommend':
      for (const item of menu.filter(item => item.recommended && item.id !== 'triple')) order.set(item.id,Math.min(99,(order.get(item.id) ?? 0)+1))
      saveEstimate()
      renderOrder()
      break
    case 'order-reset': order.clear(); saveEstimate(); renderOrder(); break
    case 'transfer': {
      if (validGuests(guests)) {
        const draft = readBooking()
        draft.fields.guests = String(guests)
        write('sessionStorage',bookingKey,JSON.stringify(draft))
      }
      location.assign(pageUrl('reservation'))
      break
    }
    case 'animal': animal = index; cutIndex = cuts.findIndex(cut => cut.animal === animal); renderCut(); restoreControl(action,id); break
    case 'cut': cutIndex = index; renderCut(); restoreControl(action,id); break
    case 'founder': founderDetail(index); break
    case 'gallery-category': galleryCategory = index; renderGallery(); restoreControl(action,id); break
    case 'lightbox': showGallery(index); break
    case 'previous': showGallery(galleryIndex-1,action); break
    case 'next': showGallery(galleryIndex+1,action); break
    case 'close': dialog().close(); break
    case 'credits': showDialog(view.w('이미지 출처','Image credits'),`<p>${artworkSource} · ${view.t(concept)}</p><a href="${asset('image-credits.html')}">${view.w('이미지 제작 및 사용 정보','Asset and usage details')}</a>`); break
  }
})
