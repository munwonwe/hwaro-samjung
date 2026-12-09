import {menu} from './data'
import {validGuests} from './model'

export function readEstimate(raw: string | null) {
  const order = new Map<string, number>()
  let guests = 2
  if (!raw) return {order, guests}

  try {
    const saved: unknown = JSON.parse(raw)
    if (!saved || typeof saved !== 'object') return {order, guests}
    if ('guests' in saved && typeof saved.guests === 'number' && validGuests(saved.guests)) {
      guests = saved.guests
    }
    if ('items' in saved && Array.isArray(saved.items)) {
      for (const entry of saved.items) {
        if (!Array.isArray(entry)) continue
        const [id, quantity] = entry
        if (menu.some(item => item.id === id) && Number.isInteger(quantity) && quantity >= 1 && quantity <= 99) {
          order.set(id, quantity)
        }
      }
    }
  } catch {
    // A discarded or malformed draft must not prevent a new estimate.
  }
  return {order, guests}
}
