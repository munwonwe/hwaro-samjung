import {expect, test} from '@playwright/test'
import {localDate} from '../src/model'

import {siteBase as path} from '../src/site'

test('plays and skips the intro once per session', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto(path)
  await expect(page.locator('#intro')).toBeVisible()
  await page.getByRole('button',{name:'건너뛰기'}).click()
  await expect(page.locator('#intro')).toHaveCount(0)
  await page.reload()
  await expect(page.locator('#intro')).toHaveCount(0)
  await expect(page.locator('h1')).toBeVisible()
})

test('navigates, translates, filters and remembers favorites', async ({page}) => {
  await page.goto(path)
  await page.locator('#navigation').getByRole('link',{name:'메뉴',exact:true}).click()
  await expect(page).toHaveURL(/#menu$/)
  await expect(page.locator('a[href="#menu"][aria-current="location"]')).toHaveCount(1)
  await page.getByRole('button',{name:'EN',exact:true}).click()
  await expect(page.locator('html')).toHaveAttribute('lang','en')
  await expect(page.getByRole('heading',{name:'Frequently asked questions'})).toBeAttached()
  await expect(page.locator('[name="date"]').locator('..')).toContainText('Date')
  await page.getByRole('button',{name:'Grill',exact:true}).click()
  await page.getByRole('searchbox',{name:'Search menu'}).fill('aged pork')
  await expect(page.locator('.menu-row')).toHaveCount(1)
  const item = page.locator('.menu-entry').first()
  await item.click()
  await expect(page.getByRole('dialog')).toContainText('Charcoal Salt')
  await page.keyboard.press('Escape')
  await expect(item).toBeFocused()
  await page.getByRole('button',{name:'Aged Pork Belly favorite'}).click()
  await page.reload()
  await page.getByRole('button',{name:'Favorites',exact:true}).click()
  await expect(page.locator('.menu-row')).toHaveCount(1)
  await expect(page.locator('.menu-row')).toContainText('Aged Pork Belly')
  await page.getByRole('button',{name:'Clear favorites'}).click()
  await expect(page.locator('.menu-row')).toHaveCount(0)
})

test('calculates, validates and submits a reservation demo locally', async ({page}) => {
  await page.goto(path)
  const estimate = page.locator('#estimate')
  for (const id of ['belly','belly','eggs','soda','soda']) {
    await estimate.locator('select').selectOption(id)
    await estimate.getByRole('button',{name:'추가',exact:true}).click()
  }
  await expect(page.locator('#order-total')).toContainText('49,000원')
  await expect(page.locator('#order-total')).toContainText('24,500원')
  await estimate.getByRole('button',{name:'탄산음료 수량 감소'}).click()
  await expect(page.locator('#order-total')).toContainText('46,000원')
  await estimate.getByRole('button',{name:'탄산음료 수량 증가'}).click()
  await estimate.getByRole('button',{name:/예약 체험에 담기/}).click()
  await expect(page).toHaveURL(/#reservation$/)
  const form = page.locator('#reservation-form')
  await expect(form.locator('#reservation-selection')).toContainText('49,000원')
  await form.locator('[name="date"]').fill('2020-01-01')
  await form.locator('[name="time"]').selectOption('19:00')
  await form.locator('[name="guests"]').fill('13')
  await form.getByRole('button',{name:/예약 체험 완료/}).click()
  await expect(page.getByRole('dialog')).not.toBeVisible()
  const requests: string[] = []
  page.on('request',request => { if (request.method() !== 'GET') requests.push(request.url()) })
  await form.locator('[name="date"]').fill(localDate())
  await form.locator('[name="guests"]').fill('2')
  await form.locator('[name="notes"]').fill('<b>테스트</b>')
  await form.getByRole('button',{name:/예약 체험 완료/}).click()
  await expect(page.getByRole('dialog')).toContainText('실제 매장에 예약되지 않습니다.')
  await expect(page.getByRole('dialog')).toContainText('<b>테스트</b>')
  expect(requests).toEqual([])
  await page.keyboard.press('Escape')
  await estimate.getByRole('button',{name:'전체 초기화'}).click()
  await expect(page.locator('#order-total')).toContainText('0원')
  await estimate.getByRole('button',{name:'추천 메뉴 추가'}).click()
  await expect(page.locator('.order-row')).not.toHaveCount(0)
})

test('explores cuts, sauces, co-founders, FAQ and gallery with keyboard', async ({page}) => {
  await page.goto(path)
  await page.getByRole('button',{name:'소고기',exact:true}).click()
  await page.getByRole('button',{name:'등심',exact:true}).click()
  await expect(page.locator('#cut-details')).toContainText('등 쪽 지방층')
  await page.locator('#sauce-select').selectOption('1')
  await expect(page.locator('#sauce-result')).toContainText('청양 유자장')
  await page.locator('#team').getByRole('button',{name:/문원위 CIO/}).click()
  await expect(page.getByRole('dialog')).toContainText('고객 경험 시스템')
  await page.keyboard.press('Escape')
  await page.locator('#organization').getByRole('button',{name:/CCO · 안재호/}).click()
  await expect(page.getByRole('dialog')).toContainText('공간 경험')
  await page.keyboard.press('Escape')
  await page.locator('#gallery').getByRole('button',{name:'SPACE',exact:true}).click()
  await expect(page.locator('.gallery-tile')).toHaveCount(6)
  await page.locator('.gallery-tile').first().click()
  await expect(page.getByRole('dialog')).toContainText('1 / 6')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toContainText('2 / 6')
  await page.keyboard.press('Escape')
  await expect(page.locator('.gallery-tile').first()).toBeFocused()
  await page.getByText('예약은 어떻게 하나요?',{exact:true}).click()
  await expect(page.getByText(/브라우저에서만 실행되며/)).toBeVisible()
})

test('loads production assets at all six requested viewport widths', async ({page,baseURL}) => {
  const errors: string[] = []
  page.on('pageerror',error => errors.push(error.message))
  page.on('console',message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('response',response => { if (response.status() >= 400) errors.push(response.url()) })
  page.on('request',request => { if (new URL(request.url()).origin !== new URL(baseURL!).origin) errors.push(request.url()) })
  for (const width of [360,390,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:900})
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.locator('a[href^="#"]').evaluateAll(links => links.every(link => document.getElementById(link.getAttribute('href')!.slice(1))))).toBe(true)
    if ([390,1440].includes(width)) {
      await page.locator('.hero img').evaluate((image: HTMLImageElement) => image.decode())
      await page.screenshot({path:`screenshots/hero-${width}.png`})
    }
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto(path)
  const menuToggle = page.locator('#nav-toggle')
  await menuToggle.click()
  await expect(menuToggle).toHaveAttribute('aria-expanded','true')
  await page.locator('#navigation').getByRole('link',{name:'갤러리'}).click()
  await expect(menuToggle).toHaveAttribute('aria-expanded','false')
  await menuToggle.click()
  await page.keyboard.press('Escape')
  await expect(menuToggle).toBeFocused()
  await page.locator('img[loading="lazy"]').evaluateAll(images => images.forEach(image => image.removeAttribute('loading')))
  const broken = await page.locator('img').evaluateAll(async images => (await Promise.all(images.map(async image => {
    const src = (image as HTMLImageElement).currentSrc
    try { await (image as HTMLImageElement).decode(); return null } catch { return src }
  }))).filter(Boolean))
  expect(broken).toEqual([])
  expect(errors).toEqual([])
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  await page.addStyleTag({content: '.top { visibility: hidden; }'})
  await page.locator('#reservation').screenshot({path:'screenshots/reservation-mobile.png'})
  await page.setViewportSize({width:1440,height:960})
  await page.evaluate(() => scrollTo(0,0))
  await page.screenshot({path:'screenshots/homepage-desktop.png',fullPage:true,style:'.top { visibility: visible; }'})
  for (const id of ['menu','signature','team','organization','estimate','reservation']) {
    await page.locator('#'+id).screenshot({path:`screenshots/${id}-desktop.png`})
  }
})

test('handles touch lightbox navigation and missing images', async ({browser}) => {
  const context = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, reducedMotion:'reduce'})
  try {
    const page = await context.newPage()
    await page.route('**/images/hero-mobile.webp',route => route.abort())
    await page.goto(path)
    await expect(page.locator('#intro')).toHaveCount(0)
    await expect(page.locator('.hero img')).toHaveAttribute('src',/placeholder\.svg$/)
    await page.locator('#gallery .gallery-tile').first().tap()
    const box = page.getByRole('dialog')
    await expect(box).toContainText('1 / 16')
    await box.evaluate(element => {
      const target = element.querySelector('figure img')!
      const start = new Touch({identifier:1,target,clientX:200,clientY:200})
      const end = new Touch({identifier:1,target,clientX:80,clientY:200})
      target.dispatchEvent(new TouchEvent('touchstart',{changedTouches:[start],bubbles:true}))
      target.dispatchEvent(new TouchEvent('touchend',{changedTouches:[end],bubbles:true}))
    })
    await expect(box).toContainText('2 / 16')
    await box.getByRole('button',{name:'닫기'}).tap()
    await expect(box).not.toBeVisible()
  } finally {
    await context.close()
  }
})
