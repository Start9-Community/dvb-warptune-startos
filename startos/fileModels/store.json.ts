import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Package-level settings that are not part of WarpTune's own config.
const shape = z.looseObject({
  // keep [sidecar] pool_api on the dvb-WarpPool service of this server
  couplePool: z.boolean().catch(false),
  // the pool address the package last handed to WarpTune; taken out of
  // warptune.toml again when the coupling is switched off
  lastPoolApi: z.string().nullable().catch(null),
  // IANA name for the container's TZ: WarpTune's schedules are local times
  timeZone: z.string().catch('UTC'),
})

export const storeJson = FileHelper.json(
  {
    base: sdk.volumes.main,
    subpath: 'store.json',
  },
  shape,
)
