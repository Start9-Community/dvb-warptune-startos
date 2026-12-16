import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.57.0:0',
  releaseNotes: {
    en_US:
      "dvb-WarpTune 1.57.0: a field for the control key on Add miners → Pool coupling, so the pool's calibration buttons work without editing files; the import names the tokens this computer does not have yet; a pause holds from the first reading, and lifting it no longer writes the hand point back to a miner that was regulated live before and after the pause.",
    de_DE:
      'dvb-WarpTune 1.57.0: Ein Feld für den Steuer-Schlüssel auf der Seite „Miner hinzufügen“ unter „Pool-Kopplung“, damit die Einmess-Knöpfe des Pools funktionieren, ohne eine Datei zu bearbeiten; der Import nennt die Token, die auf diesem Rechner noch fehlen; eine Pause gilt ab dem ersten Messwert, und das Aufheben einer Pause schreibt den Handpunkt nicht mehr zurück, wenn der Miner davor und danach live geregelt war.',
  },
  migrations: {
    // 1.57.0 changes neither the database nor the settings file.
    up: async () => {},
    down: async () => {},
  },
})
