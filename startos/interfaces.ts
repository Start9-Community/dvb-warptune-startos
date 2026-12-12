import { i18n } from './i18n'
import { sdk } from './sdk'
import { snapshotPort, uiPort } from './utils'

export const mainHostId = 'main'
export const uiInterfaceId = 'ui'
export const snapshotInterfaceId = 'snapshot'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const multiHost = sdk.MultiHost.of(effects, mainHostId)

  // The page and its API. StartOS adds HTTPS and puts no login in front, so
  // WarpTune asks for its own page password on this listener (main.ts).
  const uiOrigin = await multiHost.bindPort(uiPort, { protocol: 'http' })
  const ui = sdk.createInterface(effects, {
    name: i18n('WarpTune Page'),
    id: uiInterfaceId,
    description: i18n(
      'Miner cards, journal, settings and the pages "Add miners" and "Move". Asks for the page password.',
    ),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  const uiReceipt = await uiOrigin.export([ui])

  // The read-only snapshot, as plain HTTP on its own port like on every
  // other WarpTune install: a dvb-WarpPool reads it without having to trust
  // the server's Root CA. The page is never served on this port to anyone
  // outside the container, and POST /calib/… needs the control token.
  const snapshotOrigin = await multiHost.bindPort(snapshotPort, {
    protocol: null,
    transport: 'tcp',
    addSsl: null,
    preferredExternalPort: snapshotPort,
    secure: { ssl: false },
  })
  const snapshot = sdk.createInterface(effects, {
    name: i18n('Snapshot (read-only)'),
    id: snapshotInterfaceId,
    description: i18n(
      "What WarpTune sees and decides, as JSON over plain HTTP and without login, for the Devices page of a dvb-WarpPool. Commands on this port need WarpTune's control token.",
    ),
    type: 'api',
    masked: false,
    schemeOverride: { ssl: null, noSsl: 'http' },
    username: null,
    path: '/snapshot',
    query: {},
  })
  const snapshotReceipt = await snapshotOrigin.export([snapshot])

  return [uiReceipt, snapshotReceipt]
})
