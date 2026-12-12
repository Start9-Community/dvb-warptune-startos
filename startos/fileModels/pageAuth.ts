import { FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { pageAuthSubpath } from '../utils'

// One line: `sha256:<hex>` of the page password, made by the image's own
// `dvb-warppool-tune hash-page-password`. WarpTune reads the file on every
// request, so a new password needs no restart.
export const pageAuth = FileHelper.string({
  base: sdk.volumes.main,
  subpath: pageAuthSubpath,
})
