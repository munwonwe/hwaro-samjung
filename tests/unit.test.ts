import {describe, expect, it} from 'vitest'
import {menu, menuCategory, pairings} from '../src/data'
import {readEstimate} from '../src/estimate-state'
import {calculate, filterMenu, formatWon, localDate, validGuests} from '../src/model'

describe('menu and estimate', () => {
  it('defines 27 uniquely identified menu items with positive prices', () => {
    expect(menu).toHaveLength(27)
    expect(new Set(menu.map(item => item.id)).size).toBe(27)
    expect(menu.every(item => item.price > 0 && item.image)).toBe(true)
    expect(new Set(menu.map(item => item.image)).size).toBe(menu.length)
    expect(new Set(menu.map(item => item.description[0])).size).toBe(menu.length)
    const ids = new Set(menu.map(item => item.id))
    expect(Object.values(pairings).every(({side,drink}) => ids.has(side) && ids.has(drink))).toBe(true)
  })
  it('combines category, bilingual query and favorites', () => {
    expect(filterMenu(menuCategory.pork,' Pork Belly ','favorites',new Set(['belly'])).map(item => item.id)).toEqual(['belly'])
    expect(filterMenu(menuCategory.sets,'꽃삼겹','all',new Set())).toEqual([])
    expect(filterMenu(menuCategory.signature,'triple','all',new Set()).map(item => item.id)).toEqual(['triple'])
    expect(filterMenu(menuCategory.sets,'triple','all',new Set()).map(item => item.id)).toEqual(['triple'])
    expect(filterMenu(0,'꽃삼겹','recommended',new Set()).map(item => item.id)).toEqual(['belly'])
  })
  it('calculates the requested 49,000 won estimate and per-guest amount', () => {
    expect(calculate(new Map([['belly',2],['eggs',1],['soda',2]]),2)).toEqual({total:49000,perGuest:24500})
    expect(calculate(new Map([['belly',1]]),0).perGuest).toBeNull()
    expect(formatWon(49000,0)).toBe('49,000원')
    expect(formatWon(49000,1)).toBe('₩49,000')
  })
  it('restores an estimate while rejecting malformed state and unavailable items', () => {
    expect(readEstimate('invalid')).toEqual({order:new Map(),guests:2})
    const stored = JSON.stringify({guests:3,items:[['belly',2],['gone',1],['eggs',100],['soda',0.5]]})
    expect(readEstimate(stored)).toEqual({order:new Map([['belly',2]]),guests:3})
  })
  it('validates guest counts and formats a local date', () => {
    expect([0,1,12,13,1.5,NaN].map(validGuests)).toEqual([false,true,true,false,false,false])
    expect(localDate(new Date(2026,0,4))).toBe('2026-01-04')
  })
})
