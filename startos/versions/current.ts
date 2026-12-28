import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.60.0:0',
  releaseNotes: {
    en_US: `Updated dvb-WarpTune to 1.60.0. WarpTune itself has not changed; it shares its version number with dvb-WarpPool. This time the changes are in the pool.

Upstream release notes: [1.60.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.60.0)`,
    de_DE: `dvb-WarpTune wurde auf 1.60.0 aktualisiert. An WarpTune selbst hat sich nichts geändert; es trägt immer die gleiche Versionsnummer wie dvb-WarpPool. Die Änderungen betreffen diesmal den Pool.

Upstream-Versionshinweise: [1.60.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.60.0)`,
    es_ES: `dvb-WarpTune se ha actualizado a la versión 1.60.0. WarpTune en sí no ha cambiado; siempre lleva el mismo número de versión que dvb-WarpPool. Esta vez los cambios están en el pool.

Notas de la versión original: [1.60.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.60.0)`,
    fr_FR: `dvb-WarpTune a été mis à jour vers la version 1.60.0. WarpTune lui-même n'a pas changé ; il porte toujours le même numéro de version que dvb-WarpPool. Cette fois, les changements concernent le pool.

Notes de publication du projet : [1.60.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.60.0)`,
    pl_PL: `Zaktualizowano dvb-WarpTune do wersji 1.60.0. Sam WarpTune się nie zmienił; zawsze ma ten sam numer wersji co dvb-WarpPool. Tym razem zmiany dotyczą puli.

Informacje o wydaniach projektu: [1.60.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.60.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
