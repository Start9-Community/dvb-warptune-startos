# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**This repository is where the package is developed.** Changes land here by pull request
against `main`; a copy of the package elsewhere (such as `packaging/startos-warptune/` in the
main dvb-WarpPool repository) follows this one, never the reverse.

- Never pass `--live` in `startos/main.ts`: live is the owner's switch on the page, one miner at a time.
- Keep the page password in WarpTune rather than `proxy.auth` on the `ui` binding: other services on the server reach the container directly, past the StartOS proxy.
- Don't add a file model for `warptune.toml`: WarpTune edits it itself and keeps its comments, which a model would drop.
- Don't make the pool a `running` dependency: a stopped pool must not stop a regulator that holds miners at a temperature target.
