import { pagePassword } from '../actions/pagePassword'
import { pageAuth } from '../fileModels/pageAuth'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// Critical, so WarpTune does not start before it is done: the page can
// switch miners live and StartOS puts no login in front of it. A restored
// backup or an update already has the password and gets no task.
export const setupTasks = sdk.setupOnInit(async (effects) => {
  if (!(await pageAuth.read().const(effects))?.trim())
    await sdk.action.createOwnTask(effects, pagePassword, 'critical', {
      reason: i18n('Create the password for the WarpTune page'),
    })
})
