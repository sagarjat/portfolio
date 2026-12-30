import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'

// GitHub Pages serves static files, so include the policy in the built HTML.
// The local Vite server needs its own development scripts and live reload.
const policy = [
  "default-src 'none'",
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'none'",
  "connect-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
].join('; ')

export default defineConfig({
  base: './',
  plugins: [{
    name: 'protect-static-portfolio',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const secured = html.replace(
          /<(?:script|link)\b[^>]*?(?:href|src)="\.\/(assets\/[^"]+\.(?:js|css))"[^>]*>/g,
          (tag, name) => {
            const entry = bundle[name]
            const data = entry.type === 'chunk' ? entry.code : entry.source
            const hash = createHash('sha384').update(data).digest('base64')
            return tag.replace(/\s*\/?>$/, ' integrity="sha384-' + hash + '">')
          }
        )
        if (!secured.includes('<script ') || !/<script [^>]*integrity=/.test(secured)
          || !/<link [^>]*rel="stylesheet"[^>]*integrity=/.test(secured)) {
          throw new Error('Missing integrity attributes on the portfolio entry files')
        }
        return secured.replace('<head>', '<head>\n    <meta http-equiv="Content-Security-Policy" content="' + policy + '" />')
      }
    }
  }]
})
