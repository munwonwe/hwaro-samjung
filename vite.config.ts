import {defineConfig} from 'vite'
import {views} from './src/ui'
import {siteBase} from './src/site'

export default defineConfig({
  base: siteBase,
  plugins: [{
    name: 'prerender-korean-page',
    transformIndexHtml(html) {
      return html.replace('<div id="app"></div>', () => `<div id="app">${views(0).page()}</div>`)
    },
  }],
})
