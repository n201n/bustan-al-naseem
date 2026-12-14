// Pair with node tools/clouds.cjs 6400. Only change the inline panorama.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const sky = fs.readFileSync('sky.webp')
assert.ok(sky.length >= 30 && sky.toString('ascii', 0, 4) === 'RIFF' &&
  sky.toString('ascii', 8, 16) === 'WEBPVP8 ' && sky.readUInt32LE(4) + 8 === sky.length,
  'Expected the single lossy WebP frame produced by tools/clouds.cjs')
const w = sky.readUInt16LE(26) & 0x3fff
const h = sky.readUInt16LE(28) & 0x3fff
assert.ok(h > 0 && w === 4 * h, 'Expected a 4:1 panorama')
const file = 'horizon.js'
const input = fs.readFileSync(file, 'utf8')
const marker = "const cumulus='data:image/webp;base64,"
const at = input.indexOf(marker)
const end = input.indexOf("'", at + marker.length)
assert.ok(at >= 0 && at === input.lastIndexOf(marker) && end > at, 'Cannot locate a unique cloud panorama')
const output = input.slice(0, at + marker.length) + sky.toString('base64') + input.slice(end)
if (output !== input) fs.writeFileSync(file, output)
console.log('Panorama in horizon.js:', w, 'x', h)
