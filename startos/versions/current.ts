import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.57.0:0',
  releaseNotes: {
    en_US:
      'First StartOS package of dvb-WarpTune 1.57.0. After the install WarpTune is in dry run: it watches and keeps a journal, and writes to no miner until you switch that miner live on its card. An export from WarpTune Desktop or the Umbrel app can be imported on the page "Move". With dvb-WarpPool on the same server, WarpTune reads its share counts and, for energy mode, the electricity price and solar surplus.',
    de_DE:
      'Erstes StartOS-Paket von dvb-WarpTune 1.57.0. Nach der Installation läuft WarpTune im Simulationsmodus: Es beobachtet, führt ein Journal und schreibt auf keinen Miner, bis du diesen Miner auf seiner Karte live schaltest. Einen Export aus WarpTune Desktop oder der Umbrel-App importierst du auf der Seite „Umziehen“. Mit dvb-WarpPool auf demselben Server liest WarpTune dessen Share-Zahlen und für den Energiemodus Strompreis und Solarüberschuss.',
    es_ES:
      'Primer paquete de StartOS de dvb-WarpTune 1.57.0. Tras la instalación, WarpTune está en simulación: observa y lleva un registro, y no escribe en ningún minero hasta que, en su tarjeta, pongas ese minero en vivo. Una exportación de WarpTune Desktop o de la app de Umbrel se puede importar en la página "Trasladar". Con dvb-WarpPool en el mismo servidor, WarpTune lee sus recuentos de shares y, para el modo energía, el precio de la electricidad y el excedente solar.',
    fr_FR:
      "Premier paquet StartOS de dvb-WarpTune 1.57.0. Après l'installation, WarpTune est en simulation : il observe et tient un journal, et n'écrit sur aucun mineur tant que vous ne passez pas ce mineur en live sur sa carte. Un export de WarpTune Desktop ou de l'app Umbrel peut être importé sur la page « Déplacer ». Avec dvb-WarpPool sur le même serveur, WarpTune lit ses nombres de shares et, pour le mode énergie, le prix de l'électricité et le surplus solaire.",
    pl_PL:
      'Pierwszy pakiet StartOS z dvb-WarpTune 1.57.0. Po instalacji WarpTune działa w trybie symulacji: obserwuje, prowadzi dziennik i nie zmienia ustawień żadnej koparki, dopóki na karcie danej koparki nie przełączysz jej w tryb live. Eksport z WarpTune Desktop lub z aplikacji Umbrel możesz zaimportować na stronie „Przenieś”. Gdy dvb-WarpPool działa na tym samym serwerze, WarpTune odczytuje z niego liczbę udziałów, a na potrzeby trybu energetycznego także cenę prądu i nadwyżkę z fotowoltaiki.',
  },
  migrations: {
    // The first published version: nothing to migrate from.
    up: async () => {},
    down: async () => {},
  },
})
