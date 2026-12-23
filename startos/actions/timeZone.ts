import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  timeZone: Value.text({
    name: i18n('Time Zone'),
    description: i18n(
      'The name of your time zone as in the IANA list, for example Europe/Berlin or America/New_York. The default is UTC.',
    ),
    required: true,
    default: 'UTC',
    placeholder: 'Europe/Berlin',
    patterns: [
      {
        regex: '^(UTC|[A-Z][A-Za-z]+(/[A-Za-z0-9_+-]+){1,2})$',
        description: i18n('Must be a time zone name such as Europe/Berlin'),
      },
    ],
  }),
})

export const timeZone = sdk.Action.withInput(
  // id
  'time-zone',

  // metadata
  async ({ effects }) => ({
    name: i18n('Set Time Zone'),
    description: i18n(
      'Sets the clock of the service, which is UTC by default. Schedules follow it only while no time zone is set on the WarpTune page; a zone set there takes precedence.',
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
    timeZone: (await storeJson.read((s) => s.timeZone).once()) ?? 'UTC',
  }),

  // the execution function
  async ({ effects, input }) => {
    // The image's own zone database decides whether the name exists; an
    // unknown name would silently run as UTC.
    const known = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'warptune' },
      null,
      'time-zone',
      async (sub) =>
        (
          await sub.exec([
            'test',
            '-f',
            `/usr/share/zoneinfo/${input.timeZone}`,
          ])
        ).exitCode === 0,
    )
    if (!known) throw new Error(i18n('Unknown time zone name'))
    // main.ts watches the key: WarpTune restarts
    await storeJson.merge(effects, { timeZone: input.timeZone })
  },
)
