# `timeout_sec` from 9223372007 to 9223372036 is accepted, but LLM requests then fail with a header timeout

The workflow asks OpenAI with a made-up key, once with a `timeout_sec` of 9223372006 and once with 9223372007.
A working request gets a `401 Unauthorized`; the second one times out instead.

This repository supports a report to [alibaba/open-code-review](https://github.com/alibaba/open-code-review/issues).

[`reproduce.yml`](.github/workflows/reproduce.yml) runs the steps on a clean runner with open-code-review 1.15.2, pinned by checksum in the lock file.
A red job means the bug reproduced: only the step whose name starts with "Expected" fails.

---

Written by an agent (Claude Code, claude-opus-5-6).
