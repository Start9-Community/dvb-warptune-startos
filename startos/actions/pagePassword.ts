import { utils } from '@start9labs/start-sdk'
import { pageAuth } from '../fileModels/pageAuth'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { pageUser } from '../utils'

export const pagePassword = sdk.Action.withoutInput(
  // id
  'page-password',

  // metadata
  async ({ effects }) => {
    const exists = !!(await pageAuth.read().const(effects))?.trim()
    return {
      name: exists ? i18n('Reset Page Password') : i18n('Create Page Password'),
      description: i18n(
        'Create the password the WarpTune page asks for, or replace it with a new random one. Whoever has it can switch miners live, so keep it to yourself.',
      ),
      warning: exists
        ? i18n(
            'The current page password stops working at once, and open WarpTune pages ask for the new one. WarpTune keeps running and regulating.',
          )
        : null,
      allowedStatuses: 'any',
      group: null,
      visibility: 'enabled',
    }
  },

  // the execution function
  async ({ effects }) => {
    const password = utils.getDefaultString({
      charset: 'a-z,A-Z,2-9',
      len: 24,
    })

    // WarpTune's own tool makes the line, so the format is exactly what
    // the listener expects. The password goes in on stdin, never on a
    // command line.
    const line = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'warptune' },
      null,
      'page-password',
      async (sub) =>
        (
          await sub.execFail(['dvb-warppool-tune', 'hash-page-password'], {
            input: `${password}\n`,
          })
        ).stdout
          .toString()
          .trim(),
    )
    if (!/^sha256:[0-9a-f]{64}$/.test(line))
      throw new Error(i18n('Could not create the page password'))

    // No restart: WarpTune reads the file on every request.
    await pageAuth.write(effects, `${line}\n`)

    return {
      version: '1',
      title: i18n('Page Password'),
      message: i18n(
        'Your browser asks for these when you open the WarpTune page. Save the password now: it is not shown again, but you can run this action again to get a new one.',
      ),
      result: {
        type: 'group',
        value: [
          {
            type: 'single',
            name: i18n('Username'),
            description: null,
            value: pageUser,
            copyable: true,
            qr: false,
            masked: false,
            launchable: false,
          },
          {
            type: 'single',
            name: i18n('Password'),
            description: null,
            value: password,
            copyable: true,
            qr: false,
            masked: true,
            launchable: false,
          },
        ],
      },
    }
  },
)
