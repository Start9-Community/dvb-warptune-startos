import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_1_56_0_0 = VersionInfo.of({
  version: '1.56.0:0',
  releaseNotes: {
    en_US:
      'First StartOS package of dvb-WarpTune. Dry run after the install; an export from WarpTune Desktop or the Umbrel app can be imported on the page "Move".',
    de_DE:
      'Erstes StartOS-Paket von dvb-WarpTune. Nach der Installation läuft WarpTune im Simulationsmodus; einen Export aus WarpTune Desktop oder der Umbrel-App importierst du auf der Seite „Umziehen“.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
