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
- `--proxy-auth-file`, `hash-page-password`, `--pool-api`, `--drop-pool-api` and `--dry-marker` (added with this package).

With an older image the package builds, but the action **Create Page Password** fails and the page's port never opens. Before the package is published or installed outside a test server: set the tag to the first release (or a `test-<sha>` image) that has both, and the version to match. For every later WarpPool release: change the tag, the version and the release notes, and build.

## What the package relies on in WarpTune

| In `main.ts` | In `dvb-warppool-tune desktop` |
| --- | --- |
| `DVB_WARPTUNE_BIND` | `--bind`: the snapshot listener, whatever the config file says |
| `DVB_WARPTUNE_PROXY_LISTEN` | `--proxy-listen`: the page for browsers that are not on the same machine |
| `DVB_WARPTUNE_PROXY_AUTH_FILE` | `--proxy-auth-file`: HTTP Basic on that listener; the file is read on every request; missing or malformed file → 503 for everyone; the snapshot listener then serves no page and no `/ui/…` |
| `DVB_WARPTUNE_DRY_MARKER` | `--dry-marker`: if the file exists at start, WarpTune switches `[sidecar] live` and every miner's `live` off, then deletes the file; it does not start if either step fails |
| `DVB_WARPTUNE_POOL_API` | `--pool-api`: written as `[sidecar] pool_api` at every start when the file differs |
| `DVB_WARPTUNE_DROP_POOL_API` | `--drop-pool-api`: removes `[sidecar] pool_api` at start when it is exactly this address, unless the file still needs a pool (energy mode, pool push) |

The pool's package id (`dvb-warppool`), host id (`main`) and API port (18339) are constants in `startos/utils.ts`; keep them in step with `packaging/startos/`.

## Tested on a server

Commit 6f6ccf1c was installed on a test server (StartOS 0.4.3, aarch64, an image built from the branch) and passed:

- no start without the page password; 401 without a password or with a wrong one, 200 with the right one; the page works behind the StartOS proxy (the proxy passes the browser's `Host` on, so the same-origin check holds);
- export, import check and a 20 MB upload through the proxy;
- from the LAN: `:8766/snapshot` 200, `/` and `/ui/session` on that port 404; from another service's container, port 8767 without a password 401;
- pool coupling: `pool_api = "http://startos.internal:<port>"`, reachable from the container;
- the sweep over a network range found miners, and an added miner stayed in dry run;
- **Set Time Zone**: an unknown name is refused, a known one restarts WarpTune;
- backup, uninstall, restore: page password, miners and pool coupling are back. Whether StartOS starts a restored service on its own was not established; a restore comes up in dry run either way (`--dry-marker`, added after this test and tested below).

Commit 5eee0f7c (the first with `--dry-marker`) was installed on the same server and passed:

- the dry run after a restore: a backup taken with one miner at `live = true` in `warptune.toml` (edited by hand; `[sidecar] live` off), then uninstall, restore and start. The log had the line "dry run after a restore" naming that miner, the miner was back at `live = false`, `dry-after-restore` was gone, and page password and pool coupling were back;
- the same restore with `[sidecar] live` on and no miner live: the log named the main switch, `[sidecar] live` was `false` afterwards, the marker was gone;
- **Pool Coupling** off (energy mode off): WarpTune restarted, the log had "`[sidecar] pool_api` removed", and `pool_api` was gone from `warptune.toml`; switched on again, the address was back;
- a hard stop: after `kill -9` StartOS restarted WarpTune at once, and WarpTune took over the lock of the dead process itself. For the power-loss case a live process id was written into `warptune.lock` before a restart of the service: the `prepare` step removed the lock and WarpTune started;
- **Set Time Zone**: with the zone set to Europe/Berlin and an Avalon Q added in dry run with a schedule window from 05:00 to 05:30, `/snapshot` showed the window active from 04:00 to 04:30 UTC, which is 05:00 to 05:30 in Berlin, and not active after that. Nothing was written to the miner.

Nothing from the list of things to show is left. None of these tests needed a miner switched live.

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
