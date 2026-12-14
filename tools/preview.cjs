// Only the compiled offline garden is served. Rebuild and refresh after editing.
const { createServer } = require('node:http')
const { readFile } = require('node:fs')
const path = require('node:path')
const game = path.join(__dirname, '..', 'The Grand Conservatory.html')
const server = createServer((request, response) => {
  const url = request.url.split('?')[0]
  if (!['GET', 'HEAD'].includes(request.method) || !['/', '/index.html'].includes(url)) {
    response.writeHead(404).end()
    return
  }
  readFile(game, (error, file) => {
    if (error) {
      response.writeHead(503).end('Run npm run build and refresh the page.')
      return
    }
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': file.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }).end(request.method === 'HEAD' ? undefined : file)
  })
})
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'Port 4173 is busy. Close the other preview or open The Grand Conservatory.html directly.' : error.message)
  process.exitCode = 1
})
server.listen(4173, '127.0.0.1', () => console.log('Garden ready at http://127.0.0.1:4173/'))
