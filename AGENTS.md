# Working on the dvb-WarpTune StartOS package

Notes for whoever builds or changes this package, human or agent. What the
package does for users is in `README.md`; what users read inside StartOS is
`instructions.md`.

## Source of truth

The package is developed in the main repository,
[dvb-WarpPool](https://git.warppool.org/dvb-projekt/dvb-WarpPool), under
`packaging/startos-warptune/`. Its sibling `packaging/startos/` is the
package of the pool; the two share the image and the layout. A repository
that holds only this folder is a copy of it; changes go to the main
repository first.

## Building

Requires Docker, Node ≥ 22, `jq`, and `start-cli` 3.0 or later (`curl -fsSL https://start9.com/start-cli/install.sh | sh`).

`start-cli` packs only inside a _packaging workspace_: some parent directory must contain a `.startos/` folder with the developer's build key. Either check this folder out inside a workspace made with `start-cli s9pk init-workspace`, or link an existing workspace's marker next to it:

```sh
start-cli s9pk init-workspace ~/code/startos-workspace
ln -s ~/code/startos-workspace/.startos ../.startos
```

Then:

```sh
npm ci
make            # dvb-warptune_x86_64.s9pk and dvb-warptune_aarch64.s9pk
make universal  # dvb-warptune.s9pk, both architectures in one file
make arm        # only aarch64
make install    # build and sideload to the server set in the workspace's config.yaml
```

Pinned on purpose in `package.json`: `@start9labs/start-sdk` 5.0.1, the same as the pool's package. SDK 5 sets the package's minimum OS version to StartOS 0.4.3 (`osVersion` in the built manifest). `assets/` is empty and only there because the packer needs the directory.

## The image tag is a placeholder

The package runs the pool's image, which ships `dvb-warppool-tune`. The tag in `startos/manifest/index.ts` and the version in `startos/versions/current.ts` are **placeholders**: the package needs an image built from a commit that contains

- the WarpTune page built into the image, and `--proxy-listen` (the "Move" and Umbrel-app change), and
- `--proxy-auth-file`, `hash-page-password`, `--pool-api` and `--drop-pool-api` (added with this package).

With an older image the package builds, but the action **Create Page Password** fails and the page's port never opens. Before the package is installed anywhere: set the tag to the first release (or a `test-<sha>` image) that has both, and the version to match. For every later WarpPool release: change the tag, the version and the release notes, and build.

## What the package relies on in WarpTune

| In `main.ts` | In `dvb-warppool-tune desktop` |
| --- | --- |
| `DVB_WARPTUNE_BIND` | `--bind`: the snapshot listener, whatever the config file says |
| `DVB_WARPTUNE_PROXY_LISTEN` | `--proxy-listen`: the page for browsers that are not on the same machine |
| `DVB_WARPTUNE_PROXY_AUTH_FILE` | `--proxy-auth-file`: HTTP Basic on that listener; the file is read on every request; missing or malformed file → 503 for everyone; the snapshot listener then serves no page and no `/ui/…` |
| `DVB_WARPTUNE_POOL_API` | `--pool-api`: written as `[sidecar] pool_api` at every start when the file differs |
| `DVB_WARPTUNE_DROP_POOL_API` | `--drop-pool-api`: removes `[sidecar] pool_api` at start when it is exactly this address, unless the file still needs a pool (energy mode, pool push) |

The pool's package id (`dvb-warppool`), host id (`main`) and API port (18339) are constants in `startos/utils.ts`; keep them in step with `packaging/startos/`.

## Not tested on a server yet

The package was built and type-checked, and the Rust side has unit tests, but it has not been installed on a StartOS server. The first install has to show:

1. The task **Create Page Password** runs, and the service does not start without it.
2. The page opens over the HTTPS address, the browser asks for the password, and the page **works** after that. The page's API checks that `Origin` names the host of the request (`Host` or `X-Forwarded-Host`); whether the StartOS proxy passes the browser's `Host` on is not known. If every API call is answered with 403 "cross-site request refused", that is the reason.
3. A file import on the page **Move** passes the StartOS proxy (an export with journal archives is 10 to 20 MB).
4. `curl http://<server>:8766/snapshot` answers from the LAN. `curl -H 'Host: localhost:8766' http://<server>:8766/ui/session` and the same for `/` get 404, from the LAN and from another service's container. The page's port without a password gets 401, from the LAN and from another service's container (`<container>:8767`).
5. With dvb-WarpPool installed first: the coupling is on after the install, `warptune.toml` has `pool_api = "http://startos.internal:<port>"`, and the page offers energy mode. Switched off by the action: the key is gone after the restart.
6. The search over a network range finds miners; a miner added there stays in dry run.
7. **Set Time Zone**: an unknown name is refused; the log's times and a schedule follow the zone.
8. Backup, uninstall, restore: the page password, miners, journal and hand points are back, and StartOS leaves the restored service **stopped** (the README and `instructions.md` rely on that: a restore brings the live switches back).
9. Stop the service's container hard (or cut the power) and start again: WarpTune starts; the `prepare` step has removed the old `warptune.lock`.

Nothing in this list needs a miner switched live.

## Version tags

A package version `X.Y.Z:R` (upstream version, then the package revision)
is tagged `vX.Y.Z_R`; push each tag on its own, not with `--tags`.

## Before a release

- `npx tsc --noEmit`, the pack step and the tests pass.
- `README.md` matches the code (every action, volume, port, dependency and
  limitation) and contains no version numbers.
- Tested on StartOS: the list above, plus uninstall and reinstall.
- Pull requests written with an AI agent state `harness:`, `model:` and
  `effort:` in their description, one line each.
