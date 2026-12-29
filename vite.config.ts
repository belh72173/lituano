import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Genera sw.js con la lista de todos los archivos del build para funcionar sin conexión. */
function serviceWorker(): Plugin {
  let outDir = 'dist'
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
  return {
    name: 'gintaras-sw',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const files = walk(outDir).filter((f) => !/(sw\.js|\.(woff|eot|ttf|map))$/.test(f))
      const hash = createHash('sha256')
      for (const f of files) hash.update(f).update(readFileSync(f))
      const urls = ['./', ...files.map((f) => './' + relative(outDir, f).replaceAll('\\', '/'))]
      const template = readFileSync(resolve('scripts/sw-template.js'), 'utf8')
      writeFileSync(join(outDir, 'sw.js'), template.replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(urls)))
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), serviceWorker()],
})
