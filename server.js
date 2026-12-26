import { readFileSync } from 'node:fs'
import { createSecureServer } from 'node:http2'

// Answers every request with a 401 after one second, over HTTP/2.
createSecureServer({ key: readFileSync('key.pem'), cert: readFileSync('cert.pem') }, (request, response) => {
  setTimeout(() => {
    response.writeHead(401, { 'content-type': 'application/json' })
    response.end('{"error":{"message":"this key is made up"}}')
  }, 1000)
}).listen(8443, 'localhost')
