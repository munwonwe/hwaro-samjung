import {demo, pair} from './data'
import {localDate, times} from './model'
import {pageUrl} from './site'

export const bookingSteps = [
  pair('인원 및 날짜', 'Party and date'),
  pair('방문 시간', 'Time'),
  pair('좌석 유형', 'Seating'),
  pair('사전 메뉴', 'Menu estimate'),
  pair('예약 내용 확인', 'Review'),
]
export const seats = [
  {id:'dining', image:'dining-portrait', name:pair('메인 다이닝', 'Main dining'), description:pair('화로를 가까이에서 즐기는 열린 홀', 'An open dining room close to the hearth')},
  {id:'private', image:'private', name:pair('프라이빗 룸', 'Private room'), description:pair('차분한 모임을 위한 독립 공간', 'An enclosed table for quieter gatherings')},
  {id:'booth', image:'booth', name:pair('다이닝 부스', 'Dining booth'), description:pair('대화를 나누기 좋은 아늑한 소파 좌석', 'Sheltered banquette seating for conversation')},
]
export const occasions = [pair('일상 식사','Dinner'),pair('기념일','Celebration'),pair('모임','Gathering')]

export function bookingMarkup(lang: 0 | 1, asset: (path: string) => string) {
  const w = (ko: string, en: string) => lang ? en : ko
  const step = (index: number, body: string) => `<fieldset class="wizard-step" data-step="${index}"${index ? ' hidden' : ''}>
    <legend tabindex="-1">${bookingSteps[index][lang]}</legend>${body}</fieldset>`
  return `<div class="shell booking-layout">
    <aside class="booking-intro">
      <p class="eyebrow">RESERVATION DEMO</p>
      <h2>${w('식탁을 준비합니다.','Let’s set the table.')}</h2>
      <p>${demo[lang]}</p>
      <p>${w('이름과 연락처는 받지 않으며 결제가 발생하지 않습니다.','No names, contact information or payments are collected.')}</p>
    </aside>
    <form id="reservation-form" method="dialog" novalidate>
      <ol class="booking-steps" aria-label="${w('예약 진행 단계','Reservation progress')}">
        ${bookingSteps.map(([ko,en],i) => `<li data-progress="${i}"${i ? '' : ' aria-current="step"'}><span>${i+1}</span><b>${w(ko,en)}</b></li>`).join('')}
      </ol>
      ${step(0,`<div class="form-grid">
        <label>${w('방문 인원','Guests')}<input type="number" name="guests" min="1" max="12" step="1" value="2" required></label>
        <label>${w('방문 날짜','Date')}<input type="date" name="date" min="${localDate()}" required></label>
      </div>`)}
      ${step(1,`<p>${w('표시된 시간은 체험용입니다.','These time slots are for demonstration.')}</p>
        <div class="booking-times">${times.map(time => `<label><input type="radio" name="time" value="${time}" required><span>${time}</span></label>`).join('')}</div>`)}
      ${step(2,`<p>${w('좌석은 콘셉트이며 실제 이용 가능 여부를 표시하지 않습니다.','Seating options are concepts. Live availability is not shown.')}</p>
        <div class="booking-seats">${seats.map(({id,image,name,description}) => `<label><input type="radio" name="table" value="${id}" required>
          <span><img src="${asset('images/' + image + '.webp')}" alt="" width="356" height="240" loading="lazy"><b>${name[lang]}</b><small>${description[lang]}</small></span>
        </label>`).join('')}</div>
        <label>${w('방문 목적','Occasion')}<select name="occasion">${occasions.map((occasion,i) => `<option value="${i}">${occasion[lang]}</option>`).join('')}</select></label>`)}
      ${step(3,`<p>${w('계산기에서 담은 메뉴와 찜 목록을 가져왔습니다. 메뉴를 선택하지 않고 다음으로 넘어갈 수 있습니다.','Your estimate and favorites are available here. You can continue without choosing a dish.')}</p>
        <label for="booking-menu">${w('메뉴 선택','Choose a menu item')}</label><div class="field-row"><select id="booking-menu"></select><button type="button" class="button" data-action="booking-add">${w('추가','Add')}</button></div>
        <div id="order-lines"></div><div id="order-total" aria-live="polite"></div>
        <a class="text-link" href="${pageUrl('menu')}#estimate">${w('메뉴 계산기에서 편집','Edit in the menu calculator')} ↗</a>`)}
      ${step(4,`<div id="booking-review"></div><p>${demo[lang]}</p>`)}
      <p id="reservation-status" role="alert"></p>
      <div class="wizard-actions">
        <button type="button" class="button" data-action="booking-back" hidden>${w('이전','Back')}</button>
        <button type="submit" class="button primary" id="booking-next">${w('다음','Continue')} →</button>
      </div>
    </form>
  </div>`
}
