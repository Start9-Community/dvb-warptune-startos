import { FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { dryMarkerSubpath, pageAuthSubpath } from '../utils'

// One line: `sha256:<hex>` of the page password, made by the image's own
// `dvb-warppool-tune hash-page-password`. WarpTune reads the file on every
// request, so a new password needs no restart.
export const pageAuth = FileHelper.string({
  base: sdk.volumes.main,
  subpath: pageAuthSubpath,
})

// Written after a restore. WarpTune, at its next start, switches the
// process and every miner to dry run and deletes the file; if it cannot,
// it does not start.
export const dryMarker = FileHelper.string({
  base: sdk.volumes.main,
  subpath: dryMarkerSubpath,
})
