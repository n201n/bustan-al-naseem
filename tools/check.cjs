// Fast checks for a complete build. No browser or GPU required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('The Grand Conservatory.html', 'utf8')
const start = html.indexOf('<script>')
const end = html.indexOf('</script>', start)
assert.ok(start > 0 && end > start + 8, 'Missing inline game bundle')
for (const token of ['RUQAADATA', 'AMIRIDATA', '/*BUNDLE*/']) {
  assert.ok(!html.includes(token), 'Unresolved placeholder ' + token)
}
const template = html.slice(0, start)
assert.equal((template.match(/data:font\/woff2;base64,d09GMg/g) || []).length, 2, 'Expected both Arabic WOFF2 fonts')
assert.ok(!/<(?:script|link|iframe|img|audio|video|source)\b[^>]*?\b(?:href|src)\s*=\s*["'](?!data:)/i.test(template), 'Found an external resource in the template')
new vm.Script(html.slice(start + 8, end), { filename: 'garden.js' })
assert.equal(fs.statSync('canopy.pcm').size, 7 * 3 * 16000 * 2, 'Unexpected leaf sample bank size')
assert.equal(fs.statSync('stone.pcm').size, 18 * 10320 * 2, 'Unexpected footstep bank size')
console.log('Inline game, fonts and audio banks passed.')

async function checkTours() {
  const routes = await import('data:text/javascript;base64,' + fs.readFileSync('route.js').toString('base64'))
  for (const name of ['mainRoute', 'oliveRoute', 'galleryRoute']) {
    const { trace, end } = routes[name]
    assert.ok(Number.isFinite(end) && end > 0, name + ' needs a duration')
    for (let frame = 0; frame <= Math.ceil(end * 30); frame++) {
      const time = Math.min(frame / 30, end)
      const pose = trace(time)
      assert.ok(pose.length === 6 && pose.every(Number.isFinite), name + ' has an invalid pose at ' + time)
      assert.ok(pose[5] > 0 && pose[5] < 180, name + ' has an invalid field of view at ' + time)
    }
  }
  console.log('Camera poses on all three guided walks passed.')
}
checkTours().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
