import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  couplePool: Value.toggle({
    name: i18n('Use dvb-WarpPool on this server'),
    description: i18n(
      "WarpTune reads the pool's read-only API over the server's internal network: share and reject counts per miner, and the electricity price and solar surplus that energy mode needs. With this switched off, WarpTune judges by the miners' own share counters, or by a pool whose address you enter on the page under \"Add miners\".",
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
      'Choose whether WarpTune works together with the dvb-WarpPool service on this server. Before you switch this off, switch energy mode off on the WarpTune page: while energy mode is on, WarpTune keeps the pool address and goes on reading the pool.',
    ),
    warning: i18n(
      'WarpTune restarts. Miners that are live are set back to their hand point for the duration of the restart and regulated again afterwards.',
    ),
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
