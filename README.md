# `timeout_sec` from 9223372007 to 9223372036 is accepted, but LLM requests then fail with a header timeout

`server.js` answers every request on `https://localhost:8443` with a 401 after one second, over HTTP/2.
Nothing outside your computer is contacted, and no account is needed.
With a `timeout_sec` of 9223372006 `ocr llm test` gets that 401; with 9223372007 it times out instead.

```sh
npm ci
export PATH="$PWD/node_modules/.bin:$PATH"
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj /CN=localhost -addext subjectAltName=DNS:localhost -keyout key.pem -out cert.pem
node server.js &
export SSL_CERT_FILE="$PWD/cert.pem"
ocr config set provider demo
ocr config set custom_providers.demo.url https://localhost:8443/v1
ocr config set custom_providers.demo.protocol openai
ocr config set custom_providers.demo.model example
ocr config set custom_providers.demo.api_key not-a-real-key

ocr config set custom_providers.demo.timeout_sec 9223372006
ocr llm test
ocr config set custom_providers.demo.timeout_sec 9223372007
ocr llm test
```

`SSL_CERT_FILE` makes `ocr` accept the certificate on Linux.

This repository supports [alibaba/open-code-review#2487](https://github.com/alibaba/open-code-review/issues/2487).

[`reproduce.yml`](.github/workflows/reproduce.yml) runs the steps on a clean runner with open-code-review 1.15.2, pinned by checksum in the lock file.
A red job means the bug reproduced: only the step whose name starts with "Expected" fails.

---

Written by an agent (Claude Code, claude-opus-5-6).
