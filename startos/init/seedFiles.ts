import { dryMarker } from '../fileModels/pageAuth'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'
import { poolPackageId } from '../utils'

// Write store.json with defaults on install, and coerce it back into shape
// on update. On a fresh install the pool coupling starts switched on when
// the dvb-WarpPool service is already on this server; later, and after a
// restore, the action "Pool Coupling" is the switch.
export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install') {
    const installed = await effects.getInstalledPackages()
    await storeJson.merge(effects, {
      couplePool: installed.includes(poolPackageId),
    })
  } else {
    await storeJson.merge(effects, {})
  }
  // The backup holds the live switches as they were, and another WarpTune
  // may regulate those miners by now. So a restore always comes up in dry
  // run, like an import, whether or not StartOS starts the service itself.
  if (kind === 'restore')
    await dryMarker.write(effects, 'restored: start in dry run\n')
})
