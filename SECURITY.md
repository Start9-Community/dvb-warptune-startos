# Security Policy — dvb-WarpTune on StartOS

This package wraps dvb-WarpTune, the auto-clock sidecar of the
dvb-WarpPool project, for StartOS. The project's threat model and its
supported versions are described in the main repository's
[`SECURITY.md`](https://git.warppool.org/dvb-projekt/dvb-WarpPool/src/branch/main/SECURITY.md)
and, in detail, in [`docs/SECURITY.md`](https://git.warppool.org/dvb-projekt/dvb-WarpPool/src/branch/main/docs/SECURITY.md).

## Reporting a vulnerability

Please do NOT open a public issue for a security problem.

Email: **dvbprojekt@gmx.de** with the subject
`[security] dvb-WarpTune StartOS: ...`

The same address handles reports for every platform (Desktop, Umbrel,
StartOS, Docker), so it does not matter where you found the problem.
Please include your StartOS version and the package version.

Expected response times:
- First reply: 72 hours
- Triage and severity: 7 days
- Fix plan: 14 days
- Disclosure: 90 days after the fix is released

## What this package adds

Besides WarpTune itself, reports may cover what this package adds:
- the page password: how it is created, stored and checked, and anything
  that serves the page or its API without it;
- the actions (page password, pool coupling, time zone) and what they
  write to the service's volume;
- the dry run after a restore: a way to make a restored service write
  to a miner before its owner switches that miner live again;
- the service interfaces and which ports StartOS exposes;
- how the package reaches the dvb-WarpPool service;
- what a backup holds and what a restore brings back.

WarpTune writes clock, core voltage and work modes to miners. A way to
make it write to a miner without the page password or the control
token, or outside the limits the page states, is in scope.

## Supported versions

The latest released package version is supported. Fixes ship with the
next release; please update to the latest version before reporting.

## Out of scope

- Problems in StartOS itself or in the dvb-WarpPool package (the latter
  has its own policy; reports go to the same email address).
- The miners' own firmware: their APIs take commands from anyone on the
  LAN, with or without WarpTune.
- Bugs in third-party dependencies — please report them upstream.
- Attacks that need access to the server's own filesystem: whoever has
  that access controls WarpTune's data anyway.

## Known limitations

The README describes these; they are by design, not vulnerabilities:
- The snapshot port is plain HTTP without login. Reading it needs no login; the
  calibration commands it also accepts need the control token, which travels unencrypted on
  the LAN when a pool on another machine sends it.
- The page password is checked with HTTP Basic authentication, and the
  volume stores a plain SHA-256 of it. That is sound only because the
  password is generated (24 random characters); the package offers no
  way to choose one.
- There is no throttle on wrong passwords, for the same reason.
- Other services on the same server reach WarpTune's ports directly,
  past the StartOS proxy. The page still asks them for the password,
  and the snapshot port serves no page at all.
