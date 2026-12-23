<p align="center">
  <img src="icon.webp" alt="dvb-WarpTune logo" width="21%">
</p>

# dvb-WarpTune on StartOS

> Everything not listed in this document should behave the same as upstream
> dvb-WarpTune. If a feature, setting or behaviour is not mentioned here, the
> upstream documentation is accurate and fully applicable; see the
> Documentation section of `instructions.md` for links.

dvb-WarpTune is the open-source auto-clock of the [dvb-WarpPool](https://git.warppool.org/dvb-projekt/dvb-WarpPool) project: a sidecar that regulates Bitaxe-family miners (AxeOS, NerdOS, WarpAxe) and the Avalon Q over their own API.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The package runs the unmodified release image of dvb-WarpPool, which ships the `dvb-warppool-tune` binary with the WarpTune page embedded. It is the same image that the pool's StartOS package and both Umbrel apps use.

| Property      | Value                                       |
| ------------- | ------------------------------------------- |
| Image         | `git.warppool.org/dvb-projekt/dvb-warppool` |
| Architectures | x86_64, aarch64                             |
| Subcontainer  | `warptune-sub` (one)                        |
| Command       | `dvb-warppool-tune desktop`                 |

Daemons in `main.ts`:

| ID        | Kind    | Purpose                                               |
| --------- | ------- | ----------------------------------------------------- |
| `prepare` | oneshot | Creates `config/` on the volume and removes the lock file of an earlier run (StartOS runs one instance; after a power loss the old lock could block the start) |
| `primary` | daemon  | WarpTune: the regulator, the snapshot and the page    |

The daemon gets 60 seconds to stop: on a stop it writes every live miner back to its hand point first.

The command never carries `--live`. `desktop` creates an empty configuration when there is none (no miners, the process-wide live switch off), so a fresh install writes to no miner. A miner is switched live on the page, one miner at a time.

Environment the package sets:

| Variable                       | Value                             | Purpose                                                                        |
| ------------------------------ | --------------------------------- | ------------------------------------------------------------------------------ |
| `DVB_WARPTUNE_CONFIG`          | `/warptune/config/warptune.toml`  | The configuration; everything WarpTune writes lies beside it                   |
| `DVB_WARPTUNE_BIND`            | `[::]:8766`                       | The snapshot listener, whatever an imported file's `[sidecar] bind` says; no page there |
| `DVB_WARPTUNE_PROXY_LISTEN`    | `0.0.0.0:8767`                    | The page and its API for browsers on the LAN                                   |
| `DVB_WARPTUNE_PROXY_AUTH_FILE` | `/warptune/page-auth`             | Makes that listener ask for the page password (see below)                          |
| `DVB_WARPTUNE_DRY_MARKER`      | `/warptune/dry-after-restore`     | If the file exists at start: every live switch is switched off first, then the file is deleted |
| `DVB_WARPTUNE_POOL_API`        | `http://startos.internal:<port>`  | Only with the pool coupling on and the pool reachable: written as `[sidecar] pool_api` |
| `DVB_WARPTUNE_DROP_POOL_API`   | the address last written          | Only with the pool coupling off: removes that address from `[sidecar] pool_api` |
| `DVB_WARPTUNE_LOG`             | `info`                            | Log level                                                                      |
| `TZ`                           | `UTC` or the chosen zone          | The service's own clock; schedule windows follow `[sidecar] timezone` when set |

## Volume and Data Layout

The package keeps all of WarpTune's state on one volume and mounts nothing from other services.

| Volume | Mount Point | Purpose                                                        |
| ------ | ----------- | -------------------------------------------------------------- |
| `main` | `/warptune` | `config/` (WarpTune's own files), `page-auth`, `store.json` and, after a restore, `dry-after-restore` |

In `config/`: `warptune.toml` (settings and miners), `warptune.env` (tokens, mode 0600), `warptune-journal.jsonl` with its monthly archives `warptune-journal-YYYY-MM.jsonl.gz`, `warptune-hand-points.json`, `warptune-savings-held.json`, `warptune-core-groups.json` (WarpTune's state for core groups that went silent), `warptune-clock-latch.json` (the clock latch: the ceiling WarpTune keeps after the firmware stepped the clock down for overheating), `warptune-hash-reference.json` (what each board delivers of its expected hashrate, as WarpTune has learned it), and `warptune-before-import-<date>/` folders with what an import replaced.

## File Models

The package has three files of its own. It has no file model for `warptune.toml`: WarpTune edits that file itself and keeps its comments, and a file model would rewrite the whole file.

| File         | Written by | Content                                                                    |
| ------------ | ---------- | -------------------------------------------------------------------------- |
| `page-auth`  | package    | One line, `sha256:<hex>` of the page password                              |
| `store.json` | package    | `couplePool`, `lastPoolApi`, `timeZone`                                    |
| `dry-after-restore` | package (restore), deleted by WarpTune | A marker, see [Backups and Restore](#backups-and-restore) |

The one key of `warptune.toml` the package manages, `[sidecar] pool_api`, is set by WarpTune itself when it starts, from the two `POOL_API` variables above.

## Dependencies

WarpTune needs no other service. It can work together with dvb-WarpPool on the same server.

| Dependency     | Required                        | Kind   | Health checks | Why                                                                     |
| -------------- | ------------------------------- | ------ | ------------- | ----------------------------------------------------------------------- |
| `dvb-warppool` | no; only with the pool coupling | exists | none          | Share and reject counts per miner; electricity price and solar surplus  |

- **Pool coupling on**: `main.ts` asks StartOS for the bridge address of the pool's GET-only API (host `main`, port 18339, plain HTTP) and hands it to WarpTune as `DVB_WARPTUNE_POOL_API`. WarpTune writes it into `[sidecar] pool_api` when the file says something else, so the page shows it and offers energy mode. The traffic stays on the server's internal bridge: nothing is sent over the LAN and there is no certificate to trust. StartOS may assign the pool a different bridge port; `main.ts` watches the address and restarts WarpTune when it changes.
- **Pool coupling on, pool missing or not started yet**: WarpTune starts without the variable and logs a warning; when the address appears, `main.ts` runs again (so after a server boot in which WarpTune starts before the pool, live miners take one extra round trip over their hand point). An address already in `warptune.toml` stays there, and WarpTune reports the pool as unreachable until it answers.
- **Pool coupling off**: the dependency is not declared. `main.ts` hands WarpTune the address it wrote last as `DVB_WARPTUNE_DROP_POOL_API`, and WarpTune removes `[sidecar] pool_api` if it is exactly that address. An address the user typed on the page (a pool on another machine) is left alone. While `warptune.toml` still needs a pool (energy mode on, or the push to the pool), WarpTune does not remove the address, because the file would no longer be valid; it logs a warning at every start and keeps reading the pool. The action's description tells the user to switch energy mode off first.
- **Default**: on a fresh install the coupling is on when the `dvb-warppool` service is already installed, off otherwise. Updates and restores keep the stored choice.
- The dependency is `exists`, not `running`, and `main.ts` never checks it: a stopped or updating pool must not stop a regulator that holds miners at a temperature target. Without the pool's data WarpTune falls back to the miners' own share counters.

## Network Access and Interfaces

The package declares one host (`main`) with two bindings.

| Interface ID | Internal port | Preferred external | Protocol                 | Notes                                                    |
| ------------ | ------------- | ------------------ | ------------------------ | -------------------------------------------------------- |
| `ui`         | 8767          | (assigned)         | HTTP, StartOS adds HTTPS | The page and its API; WarpTune's own page password       |
| `snapshot`   | 8766          | 8766               | raw TCP, `http://`       | `GET /snapshot`, `/healthz`, `/version`; `POST /calib/…` |

**The page password.** A StartOS interface has no login in front of it, and other services on the same server reach a container port directly, past the StartOS proxy. A page that can switch miners live must not be open to anyone on the LAN or to another service, so the password check is in WarpTune itself: with `--proxy-auth-file` the listener on 8767 serves nothing (page, files, API) without HTTP Basic credentials whose password hashes to the line in `page-auth`. The file is read on every request, so a reset takes effect at once and needs no restart. If the file is missing or malformed the listener answers 503 to everyone. The checks WarpTune makes behind an authenticating proxy still apply in addition: a per-process session token and same-origin checks on every API call.

The password is 24 random characters from the action; the user cannot choose one. That is why a plain SHA-256 in the file and no throttle on wrong passwords are sound. Only the password is checked; the username `warptune` is what the action shows for the browser's prompt.

**The snapshot port** is the read-only view the Devices page of a dvb-WarpPool shows, and it takes the pool's calibration commands (`POST /calib/…`), which WarpTune refuses without its control key. It is bound as raw TCP, so it is plain HTTP on the LAN as on every other WarpTune install: a pool on another machine reads it without having to trust the server's Root CA. With a page-password file WarpTune serves the page and its API on port 8767 only; on the snapshot port the page's paths answer 404, even to loopback peers.

**Outbound.** WarpTune reaches the miners on the LAN from its container (HTTP, and TCP 4028 for an Avalon Q).

## Installation and First-Run Flow

1. Install → one critical task: **Create Page Password**. On a server that already has dvb-WarpPool installed, the pool coupling is switched on.
2. **Create Page Password** makes a random password, has the image's own `dvb-warppool-tune hash-page-password` hash it (the password goes in on stdin) and writes the line to `page-auth`. The password is shown once.
3. Start. `main.ts` refuses to start without `page-auth`. WarpTune creates an empty configuration: no miners, dry run.
4. The user opens the page, adds miners by sweeping a network range they enter, or by IP address, and switches a miner live on its card when they want it regulated.

**Moving from another WarpTune.** The page "Move" imports the export file of a WarpTune Desktop or Umbrel install: settings, miners, journal, calibrations and hand points. Tokens are not in the file. After an import the process-wide live switch and every miner's live switch are off. Only one WarpTune may regulate a miner; `instructions.md` tells the user to switch the other one off first.

## Actions

Three actions, all available whether or not WarpTune is running. A restart stops WarpTune cleanly, which writes every live miner back to its hand point, and regulation resumes after the start.

- **Create Page Password** (`page-password`; named **Reset Page Password** once a password exists). Run it at install (required), when the password is lost, or when someone should lose access. It replaces the line in `page-auth` and returns the username `warptune` with a new random password, which is not stored and cannot be shown again. Takes a few seconds and does not interrupt regulation. Destructive on repeat: each run invalidates the previous password at once.
- **Pool Coupling** (`pool-coupling`). Run it when dvb-WarpPool is installed or removed after WarpTune, or to judge miners by their own counters instead. Writes `couplePool` in `store.json`, which adds or drops the dependency. Changing the setting restarts WarpTune; submitting the same setting again does nothing.
- **Set Time Zone** (`time-zone`). It sets the service's own clock. Schedules follow that clock only while no time zone is set on the WarpTune page. The name is checked against the image's zone database. Writes `timeZone` in `store.json`; a change restarts WarpTune, and submitting the same zone again does nothing.

## Tasks

One task.

- **Create Page Password**, `critical`. A missing or blank `page-auth` raises this task. StartOS stops WarpTune if it is running and blocks startup until the action succeeds.

## Health Checks

Both checks probe listening ports. Check each miner's card to see whether it is being regulated.

- **Regulator** (`primary`): port 8766, with a 30-second grace period. If it fails, check the service log for startup or listener errors. After a restore, check whether applying dry run blocked startup.
- **WarpTune Page** (`ui`): port 8767, checked once the snapshot port is ready. WarpTune must bind both ports before it starts regulating. A passing check does not verify that the page answers requests.

## Backups and Restore

The `main` volume is backed up as a whole: configuration and miners, tokens, the journal with its archives, hand points, calibrations and kept measurements, import backups, the page-password hash and the package's own settings. A restore brings back the password from the backup if one was set. Otherwise, **Create Page Password** appears before WarpTune can start.

**A restore comes up in dry run.** The backup holds the live switches as they were, while another WarpTune may have taken those miners over since, and the package does not rely on StartOS leaving a restored service stopped. So on a restore the package writes the marker file `dry-after-restore`, and WarpTune (`--dry-marker`), before anything else at its next start, switches `[sidecar] live` and every miner's `live` off in `warptune.toml` and deletes the marker. If `warptune.toml` cannot be changed, WarpTune does not start and the marker stays; the same holds if the marker cannot be deleted. Everything else is as in the backup; the user switches each miner live again on its card.

## Limitations and Differences

What works differently from WarpTune on a computer or an Umbrel.

1. **No automatic search of the LAN.** mDNS does not cross the container bridge. The page asks for the network to sweep (the HTTP sweep reaches the LAN from the container) or a miner's IP address. Miners' `.local` names do not resolve.
2. **The page is reachable from the whole LAN**, behind the page password, instead of only from the machine WarpTune runs on.
3. **HTTP Basic authentication**: the browser's own prompt, no sign-out button; the browser forgets the password when it is closed. Programs that call the page's API need the same credentials.
4. **WarpTune runs as root inside its subcontainer** (the image's `warppool` user is not used): the package's file models write as root. The service's container itself is unprivileged.
5. **Time zone**: the container runs in UTC until the action **Set Time Zone** is used. WarpTune's page shows the zone under a schedule and writes the browser's zone as `[sidecar] timezone` with the next saved schedule while that key is unset and the container's clock is in UTC; the key wins over the action's `TZ` and needs no restart. The package sets no zone itself.
6. **Showing WarpTune on the pool's Devices page** is not set up by the package. The pool's `[mining.tune] url` has to name the snapshot interface (plain HTTP, port 8766 unless reassigned), and the pool's calibration buttons need the control key on both sides. A pool on the same server reaches it at the server's LAN address.
7. **The snapshot is plain HTTP**: read-only and without secrets, but anyone on the LAN can read which miners there are and how they run. The control key travels unencrypted when a pool on another machine sends a command.
8. **Other services on the same server** reach both ports directly. They can read the snapshot too; commands still need the control key, and the page asks for the password.
9. **Updates, start and stop** are done by StartOS. "Switch regulation off here" on the page "Move" works as on every other install; the service keeps running in dry run.
10. **Wording on the page**: the page was written for a computer or an Umbrel and says "this computer" in places.

---

## Quick Reference for AI Consumers

```yaml
package_id: dvb-warptune
image: git.warppool.org/dvb-projekt/dvb-warppool # tag not stated here; see the manifest
architectures: [x86_64, aarch64]
subcontainers: [warptune-sub]
volumes:
  main: /warptune
file_models: [page-auth, store.json, dry-after-restore]
startos_managed_env_vars:
  - DVB_WARPTUNE_CONFIG
  - DVB_WARPTUNE_BIND
  - DVB_WARPTUNE_PROXY_LISTEN
  - DVB_WARPTUNE_PROXY_AUTH_FILE
  - DVB_WARPTUNE_DRY_MARKER
  - DVB_WARPTUNE_POOL_API
  - DVB_WARPTUNE_DROP_POOL_API
  - DVB_WARPTUNE_LOG
  - TZ
dependencies:
  dvb-warppool: { required: false, kind: exists, enabled_by: pool-coupling }
interfaces:
  ui: { type: ui, port: 8767, auth: page password (HTTP Basic) }
  snapshot: { type: api, port: 8766, scheme: http }
actions: [page-password, pool-coupling, time-zone]
tasks:
  - { action: page-password, severity: critical }
health_checks: [primary, ui]
```
