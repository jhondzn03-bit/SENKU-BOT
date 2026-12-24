// ✦ Núcleo de Cuervo Géminis.
// El código real se guarda comprimido en partes (lib/simple.code.partN.b64).
// Al iniciar se reconstruye en lib/simple.runtime.mjs y se carga normalmente.
import fs from 'fs'
import zlib from 'zlib'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const __dir = path.dirname(fileURLToPath(import.meta.url))
const parts = []
for (let i = 1; i <= 4; i++) {
  parts.push(fs.readFileSync(path.join(__dir, `simple.code.part${i}.b64`), 'utf8').replace(/\s+/g, ''))
}
const code = zlib.brotliDecompressSync(Buffer.from(parts.join(''), 'base64')).toString('utf8')
const runtimeFile = path.join(__dir, 'simple.runtime.mjs')
fs.writeFileSync(runtimeFile, code)
const mod = await import(pathToFileURL(runtimeFile).href + '?v=' + Date.now())

export const makeWASocket = mod.makeWASocket
export const smsg = mod.smsg
export const serialize = mod.serialize
export const protoType = mod.protoType
