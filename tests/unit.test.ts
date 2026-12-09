import {describe, expect, it} from 'vitest'
import {menu} from '../src/data'
import {calculate, filterMenu, formatWon, localDate, validGuests} from '../src/model'

describe('menu and estimate', () => {
  it('defines 27 uniquely identified menu items with positive prices', () => {
    expect(menu).toHaveLength(27)
    expect(new Set(menu.map(item => item.id)).size).toBe(27)
    expect(menu.every(item => item.price > 0)).toBe(true)
  })
  it('combines category, bilingual query and favorites', () => {
    expect(filterMenu(1,' Pork Belly ','favorites',new Set(['belly'])).map(item => item.id)).toEqual(['belly'])
    expect(filterMenu(2,'꽃삼겹','all',new Set())).toEqual([])
    expect(filterMenu(0,'꽃삼겹','recommended',new Set()).map(item => item.id)).toEqual(['belly'])
  })
  it('calculates the requested 49,000 won estimate and per-guest amount', () => {
    expect(calculate(new Map([['belly',2],['eggs',1],['soda',2]]),2)).toEqual({total:49000,perGuest:24500})
    expect(calculate(new Map([['belly',1]]),0).perGuest).toBeNull()
    expect(formatWon(49000,0)).toBe('49,000원')
    expect(formatWon(49000,1)).toBe('₩49,000')
  })
  it('validates guest counts and formats a local date', () => {
    expect([0,1,12,13,1.5,NaN].map(validGuests)).toEqual([false,true,true,false,false,false])
    expect(localDate(new Date(2026,0,4))).toBe('2026-01-04')
  })
})
