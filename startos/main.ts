import { mainHostId as poolHostId } from 'dvb-warppool-startos/startos/interfaces'
import { apiPort as poolApiPort } from 'dvb-warppool-startos/startos/utils'
import { pageAuth } from './fileModels/pageAuth'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  configDir,
  configPath,
  dryMarkerPath,
  pageAuthPath,
  poolPackageId,
  snapshotPort,
  uiPort,
  volumeMountpoint,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting dvb-WarpTune!'))

  // Without a page password WarpTune answers nobody on the page's port; the
  // service is not started at all, so the reason shows in StartOS. Read
  // once: a new password must not restart the regulator, and WarpTune reads
  // the file on every request anyway.
  if (!(await pageAuth.read().once())?.trim())
    throw new Error(
      i18n('No page password yet. Run the action "Create Page Password".'),
    )

  // restart WarpTune when the pool coupling or the time zone is changed
  const couplePool =
    (await storeJson.read((s) => s.couplePool).const(effects)) ?? false
  const timeZone =
    (await storeJson.read((s) => s.timeZone).const(effects)) ?? 'UTC'

  // The pool's GET-only API over the bridge, plain HTTP: nothing leaves the
  // server and there is no certificate to trust. StartOS may assign the
  // pool another bridge port; a change restarts WarpTune, which then writes
  // the new address into warptune.toml. null while the pool is not
  // installed or has not bound its port yet.
  const poolApi = couplePool
    ? await sdk.host
        .getBridgeAddress(effects, {
          packageId: poolPackageId,
          hostId: poolHostId,
          internalPort: poolApiPort,
          ssl: false,
        })
        .const()
    : null
  const lastPoolApi = await storeJson.read((s) => s.lastPoolApi).once()

  const env: Record<string, string> = {
    DVB_WARPTUNE_CONFIG: configPath,
    // Whatever an imported file's [sidecar] bind says, the container
    // listens here, on IPv4 and IPv6. Snapshot only: with a page-password file WarpTune
    // serves the page on the listener below and nowhere else.
    DVB_WARPTUNE_BIND: `[::]:${snapshotPort}`,
    // The page for browsers. Other services on this server reach this port
    // directly, past the StartOS proxy, so the password is WarpTune's own.
    DVB_WARPTUNE_PROXY_LISTEN: `0.0.0.0:${uiPort}`,
    DVB_WARPTUNE_PROXY_AUTH_FILE: pageAuthPath,
    // after a restore (init/seedFiles.ts): everything to dry run first
    DVB_WARPTUNE_DRY_MARKER: dryMarkerPath,
    DVB_WARPTUNE_LOG: 'info',
    // WarpTune's schedule time zone takes precedence over TZ.
    TZ: timeZone,
  }
  if (couplePool && poolApi) {
    const url = `http://${poolApi}`
    env.DVB_WARPTUNE_POOL_API = url
    if (lastPoolApi !== url)
      await storeJson.merge(
        effects,
        { lastPoolApi: url },
        { allowWriteAfterConst: true },
      )
  } else if (couplePool) {
    console.warn(
      i18n(
        'Pool coupling is on, but dvb-WarpPool is not reachable on the internal network. WarpTune starts without it and restarts by itself once the pool is reachable.',
      ),
    )
  } else if (lastPoolApi) {
    // coupling switched off: take the address the package put there out of
    // warptune.toml again (an address typed on the page stays)
    env.DVB_WARPTUNE_DROP_POOL_API = lastPoolApi
  }

  const sub = await sdk.SubContainer.of(
    effects,
    { imageId: 'warptune' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: volumeMountpoint,
      readonly: false,
    }),
    'warptune-sub',
  )

  return sdk.Daemons.of(effects)
    .addOneshot('prepare', {
      subcontainer: sub,
      exec: {
        // WarpTune's lock file holds a process id and outlives a power
        // loss; in a fresh container that id can belong to another
        // process, and WarpTune would refuse to start. StartOS runs one
        // instance of this service, so the lock of an earlier run is
        // always stale here.
        command: [
          'sh',
          '-c',
          `mkdir -p ${configDir} && rm -f ${configDir}/warptune.lock`,
        ],
        user: 'root',
      },
      requires: [],
    })
    .addDaemon('primary', {
      subcontainer: sub,
      exec: {
        // `desktop` creates an empty config when there is none: no miners,
        // no live switch. A fresh install regulates nothing, and every
        // miner added on the page starts in dry run. Never `--live` here:
        // live is the owner's switch on the page.
        command: ['dvb-warppool-tune', 'desktop'],
        env,
        // Not the image's `warppool` user: the package's file models write
        // as root. The service's container is unprivileged, so this root is
        // not the server's.
        user: 'root',
        // Shutdown restores respect the miner's overheat clock latch.
        sigtermTimeout: 60_000,
      },
      ready: {
        display: i18n('Regulator'),
        gracePeriod: 30_000,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, snapshotPort, {
            successMessage: i18n('WarpTune is running'),
            errorMessage: i18n('WarpTune is not ready'),
          }),
      },
      requires: ['prepare'],
    })
    .addHealthCheck('ui', {
      ready: {
        display: i18n('WarpTune Page'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('The page is ready'),
            errorMessage: i18n('The page is not ready'),
          }),
      },
      requires: ['primary'],
    })
})
