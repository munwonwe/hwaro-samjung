import {readFileSync} from 'node:fs'
import {relative, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {defineConfig} from 'vite'
import {asset, html, views} from './src/ui'
import {navigation, pages, pageTitle, pageUrl, siteBase, siteOrigin, type Page} from './src/site'

const root = fileURLToPath(new URL('.', import.meta.url))
const template = resolve(root, 'index.html')

export default defineConfig({
  base: siteBase,
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: [template, ...navigation.map(page => resolve(root, pages[page].slug, 'index.html'))],
    },
  },
  plugins: [{
    name: 'prerender-korean-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(source, ctx) {
        const directory = relative(root, ctx.filename).split(sep)[0]
        const page: Page = navigation.find(id => pages[id].slug === directory) ?? 'home'
        const {image, description} = pages[page]
        const location = siteOrigin + pageUrl(page)
        const title = html(pageTitle(page, 0))
        const preloads = page === 'home'
          ? ['<link rel="preload" as="image" fetchpriority="high" href="%BASE_URL%images/hero.webp" media="(min-width: 701px)">',
            '<link rel="preload" as="image" fetchpriority="high" href="%BASE_URL%images/hero-mobile.webp" media="(max-width: 700px)">'].join('\n  ')
          : ''
        const body = views(0).page(page)
        const markup = ctx.server ? body.replaceAll(`src="${siteBase}`, 'src="/').replaceAll(`srcset="${siteBase}`, 'srcset="/') : body
        return (page === 'home' ? source : readFileSync(template, 'utf8'))
          .replaceAll('__PAGE_TITLE__', title)
          .replaceAll('__PAGE_DESCRIPTION__', html(description[0]))
          .replaceAll('__PAGE_URL__', location)
          .replace('__PAGE_IMAGE__', siteOrigin + asset('images/' + image + '.webp'))
          .replace('<!-- page-preloads -->', preloads)
          .replace('<div id="app"></div>', () => `<div id="app" data-page="${page}">${markup}</div>`)
      },
    },
  }],
})
