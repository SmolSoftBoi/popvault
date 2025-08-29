const { injectManifest } = require('workbox-build')
const path = require('path')

const swSrc = path.join(__dirname, '../lib/sw/workbox.ts')
const swDest = path.join(__dirname, '../public/sw.js')

injectManifest({
  swSrc,
  swDest,
  globDirectory: 'public',
  globPatterns: [
    '**/*.{js,css,html,png,jpg,jpeg,gif,svg,ico,webp,woff,woff2,ttf,eot}',
  ],
  maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5MB
}).then(({ count, size }) => {
  console.log(`Generated ${swDest}, which will precache ${count} files, totaling ${size} bytes.`)
}).catch((error) => {
  console.error('Error generating service worker:', error)
  process.exit(1)
})