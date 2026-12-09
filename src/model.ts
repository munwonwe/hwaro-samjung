import { menu, menuCategory } from './data'

export function filterMenu(category: number, query: string, mode: string, favorites: ReadonlySet<string>) {
  const search = query.trim().toLocaleLowerCase()
  return menu.filter(item => (!category || item.category === category || (category === menuCategory.signature && item.signature))
    && item.name.some(name => name.toLocaleLowerCase().includes(search))
    && (mode !== 'recommended' || item.recommended)
    && (mode !== 'favorites' || favorites.has(item.id)))
}

export function calculate(order: ReadonlyMap<string, number>, guests: number) {
  const total = menu.reduce((sum, item) => sum + item.price * (order.get(item.id) ?? 0), 0)
  return {total, perGuest: validGuests(guests) ? Math.round(total / guests) : null}
}

export function validGuests(guests: number) {
  return Number.isInteger(guests) && guests >= 1 && guests <= 12
}

export function localDate(now = new Date()) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, '0')).join('-')
}

export function formatWon(value: number, lang: number) {
  return lang ? '₩' + value.toLocaleString('en-US') : value.toLocaleString('ko-KR') + '원'
}

export const times = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30']
