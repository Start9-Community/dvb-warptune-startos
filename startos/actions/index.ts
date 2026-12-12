import { sdk } from '../sdk'
import { pagePassword } from './pagePassword'
import { poolCoupling } from './poolCoupling'
import { timeZone } from './timeZone'

export const actions = sdk.Actions.of()
  .addAction(pagePassword)
  .addAction(poolCoupling)
  .addAction(timeZone)
