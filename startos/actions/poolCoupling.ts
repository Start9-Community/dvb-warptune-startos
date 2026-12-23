import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { restartWarning } from '../utils'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  couplePool: Value.toggle({
    name: i18n('Use dvb-WarpPool on this server'),
    description: i18n(
      "Reads share and reject counts, electricity prices and solar surplus from the pool over the server's internal network.",
    ),
    default: false,
  }),
})

export const poolCoupling = sdk.Action.withInput(
  // id
  'pool-coupling',

  // metadata
  async ({ effects }) => ({
    name: i18n('Pool Coupling'),
    description: i18n(
      'Choose whether to use dvb-WarpPool on this server. WarpTune keeps the pool address while any active miner is in Energy mode or snapshot push is on.',
    ),
    warning: restartWarning(),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // pre-fill the form
  async ({ effects }) => ({
    couplePool: (await storeJson.read((s) => s.couplePool).once()) ?? false,
  }),

  // the execution function
  async ({ effects, input }) => {
    // main.ts and dependencies.ts watch the key: WarpTune restarts and the
    // dependency on the pool appears or goes
    await storeJson.merge(effects, { couplePool: input.couplePool })
  },
)
