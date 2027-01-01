// Publica dist/ en la rama gh-pages (GitHub Pages). Uso: npm run deploy
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
const remote = git(['remote', 'get-url', 'origin'])
const name = git(['config', 'user.name'])
const email = git(['config', 'user.email'])

const dir = mkdtempSync(join(tmpdir(), 'amberlingo-pages-'))
try {
  cpSync('dist', dir, { recursive: true })
  writeFileSync(join(dir, '.nojekyll'), '')
  git(['init', '-q', '-b', 'gh-pages'], dir)
  git(['add', '-A'], dir)
  git(['-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', 'Publicar versión'], dir)
  git(['push', '-q', '-f', remote, 'gh-pages'], dir)
  console.log('Publicado. GitHub Pages tarda un minuto en actualizarse.')
} finally {
  rmSync(dir, { recursive: true, force: true })
}
