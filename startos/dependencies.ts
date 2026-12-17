import { storeJson } from './fileModels/store.json'
import { poolDescription } from './manifest/i18n'
import { sdk } from './sdk'
import { poolPackageId } from './utils'

// Optional, and only "exists": WarpTune reads the pool's GET-only API when
// it is there, and regulates on the miners' own counters when it is not. A
// stopped pool must never stop the regulator, so there is no `running`
// requirement and main.ts does not check this dependency.
const pool = sdk.Dependency.optional(poolPackageId, {
  description: poolDescription,
  metadata: {
    title: 'dvb-WarpPool',
    icon: 'https://raw.githubusercontent.com/Start9-Community/dvb-warppool-startos/main/icon.webp',
  },
  // the first package version of the pool
  versionRange: '>=1.56.0:0',
  kind: 'exists',
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.couplePool).const(effects)) ?? false,
})

export const dependencies = sdk.Dependencies.of().addDependency(pool)
