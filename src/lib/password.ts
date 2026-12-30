/** Contraseñas de perfiles locales: nunca se guarda el texto, solo una derivación con sal. */
export interface Secret {
  alg: 'pbkdf2' | 'basic'
  salt: string
  hash: string
}

const ITERATIONS = 150_000
const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
const randomBytes = (n: number) => crypto.getRandomValues(new Uint8Array(n))

/** `basic` solo se usa sin HTTPS (servidor en la red local), donde no existe crypto.subtle. */
async function derive(alg: Secret['alg'], text: string, salt: string): Promise<string> {
  if (alg === 'pbkdf2') {
    const enc = new TextEncoder()
    const key = await crypto.subtle.importKey('raw', enc.encode(text), 'PBKDF2', false, ['deriveBits'])
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITERATIONS }, key, 256)
    return hex(new Uint8Array(bits))
  }
  let a = 0x811c9dc5
  let b = 0x01000193
  for (let round = 0; round < 3000; round++) {
    for (const ch of salt + text) {
      a = Math.imul(a ^ ch.codePointAt(0)!, 0x01000193)
      b = Math.imul(b ^ a, 0x85ebca6b)
    }
  }
  return hex(new Uint8Array(new Uint32Array([a, b]).buffer))
}

export async function hashSecret(text: string): Promise<Secret> {
  const alg = globalThis.crypto.subtle ? 'pbkdf2' : 'basic'
  const salt = hex(randomBytes(16))
  return { alg, salt, hash: await derive(alg, text, salt) }
}

export const verifySecret = async (text: string, s: Secret) => (await derive(s.alg, text, s.salt)) === s.hash

/** Código de recuperación legible, sin caracteres que se confundan (0/O, 1/I). */
export function newRecoveryCode(): string {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const chars = Array.from(randomBytes(12), (b) => abc[b % abc.length]).join('')
  return chars.match(/.{4}/g)!.join('-')
}

export const normalizeCode = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '').match(/.{1,4}/g)?.join('-') ?? ''
