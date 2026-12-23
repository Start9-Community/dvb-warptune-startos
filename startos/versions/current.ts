import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.59.0:0',
  releaseNotes: {
    en_US: `Updated dvb-WarpTune to 1.59.0. The release also contains security fixes; updating is recommended.

- Energy mode: choose Energy on a miner's card and apply the change. It needs a connection to dvb-WarpPool but no file edits.
- Schedules share one time zone. Existing schedules follow the service's clock until a schedule zone is set. With a UTC service clock and no schedule zone set, saving one schedule can adopt your browser's zone for all schedules. If you entered times in UTC, adjust all schedules to local time when switching zones.
- WarpTune learns what each board delivers of its calculated hashrate and judges a low hashrate against that. The card shows the learned value.
- A step down in clock that does not help a low hashrate is taken back.
- WarpTune keeps the firmware's lower clock as a ceiling after overheating. Restarting WarpTune does not clear the latch, and stopping it does not restore a hand clock above the ceiling. To lift the latch, restart the miner or press "Lift clock latch" on its card.
- The card shows the clocks WarpTune can set, as a ladder.

Upstream release notes: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    de_DE: `dvb-WarpTune wurde auf 1.59.0 aktualisiert. Die Version enthält auch Sicherheitskorrekturen; das Update wird empfohlen.

- Energiemodus: Wähle auf der Karte eines Miners „Energie“ und übernimm die Änderung. Nötig ist eine Verbindung zu dvb-WarpPool, aber keine Änderung an einer Datei.
- Alle Zeitpläne teilen sich eine Zeitzone. Vorhandene Zeitpläne folgen der Uhr des Dienstes, solange keine Zeitzone für Zeitpläne gesetzt ist. Läuft die Uhr des Dienstes dann in UTC, kann das Speichern eines Zeitplans die Browser-Zeitzone für alle übernehmen. Wenn du Zeiten in UTC eingetragen hast, passe beim Wechsel alle Zeitpläne an die Ortszeit an.
- WarpTune lernt, wie viel der berechneten Hashrate jedes Board erreicht, und beurteilt eine niedrige Hashrate danach. Die Karte zeigt den gelernten Wert.
- Eine Taktsenkung, die bei niedriger Hashrate nicht hilft, wird zurückgenommen.
- Nach einer Überhitzung behält WarpTune den niedrigeren Takt der Firmware als Obergrenze. Ein Neustart von WarpTune hebt die Sperre nicht auf. Beim Stoppen wird kein Handtakt über dieser Grenze wiederhergestellt. Zum Aufheben starte den Miner neu oder drücke auf seiner Karte „Takt-Sperre aufheben“.
- Die Karte zeigt die Takte, die WarpTune einstellen kann, als Leiter.

Upstream-Versionshinweise: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    es_ES: `dvb-WarpTune se ha actualizado a la versión 1.59.0. Incluye también correcciones de seguridad; se recomienda actualizar.

- Modo energía: elige «Energía» en la tarjeta del minero y aplica el cambio. Hace falta una conexión con dvb-WarpPool, pero no editar archivos.
- Los horarios comparten una zona horaria. Los horarios existentes siguen el reloj del servicio hasta que fijes una zona para ellos. Si el servicio está en UTC y no has fijado esa zona, guardar un horario puede adoptar la zona del navegador para todos. Si introdujiste las horas en UTC, ajusta todos los horarios a la hora local al cambiar de zona.
- WarpTune aprende qué parte del hashrate calculado entrega cada placa y juzga un hashrate bajo según ese valor. La tarjeta muestra el valor aprendido.
- Una bajada de frecuencia que no mejora un hashrate bajo se deshace.
- Tras un sobrecalentamiento, WarpTune conserva la frecuencia reducida por el firmware como límite. Reiniciar WarpTune no quita el bloqueo. Al detenerse, no restaura una frecuencia manual por encima de ese límite. Para quitar el bloqueo, reinicia el minero o pulsa «Levantar el bloqueo de frecuencia» en su tarjeta.
- La tarjeta muestra como una escalera las frecuencias que WarpTune puede ajustar.

Notas de la versión original: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    fr_FR: `dvb-WarpTune a été mis à jour vers la version 1.59.0. Elle contient aussi des correctifs de sécurité ; la mise à jour est recommandée.

- Mode énergie : choisissez « Énergie » sur la carte du mineur et appliquez le changement. Une connexion à dvb-WarpPool est nécessaire, mais aucun fichier n'est à modifier.
- Les programmes partagent un même fuseau horaire. Les programmes existants suivent l'horloge du service tant qu'aucun fuseau ne leur est attribué. Si le service est en UTC et qu'aucun fuseau n'est défini pour les programmes, en enregistrer un peut reprendre le fuseau de votre navigateur pour tous. Si vous avez saisi les heures en UTC, ajustez tous les programmes à l'heure locale en changeant de fuseau.
- WarpTune apprend quelle part du hashrate calculé chaque carte fournit et juge un hashrate faible d'après cette valeur. La carte du mineur affiche la valeur apprise.
- Une baisse de fréquence qui n'améliore pas un hashrate faible est annulée.
- Après une surchauffe, WarpTune garde comme plafond la fréquence réduite par le firmware. Redémarrer WarpTune ne lève pas ce verrou. À l'arrêt, le service ne rétablit pas de fréquence manuelle au-dessus de ce plafond. Pour lever le verrou, redémarrez le mineur ou cliquez sur « Lever le verrou de fréquence » sur sa carte.
- La carte du mineur montre sous forme d'échelle les fréquences que WarpTune peut régler.

Notes de publication du projet : [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    pl_PL: `Zaktualizowano dvb-WarpTune do wersji 1.59.0. Wydanie zawiera też poprawki bezpieczeństwa; aktualizacja jest zalecana.

- Tryb energetyczny: wybierz Energy na karcie koparki i zastosuj zmianę. Potrzebne jest połączenie z dvb-WarpPool, ale nie trzeba zmieniać plików.
- Harmonogramy mają wspólną strefę czasową. Istniejące harmonogramy działają według zegara usługi, dopóki nie ustawisz dla nich strefy. Jeśli zegar usługi działa w UTC i strefa harmonogramów nie jest ustawiona, zapis jednego harmonogramu może ustawić strefę przeglądarki dla wszystkich. Jeśli czasy wpisano w UTC, przy zmianie strefy dostosuj wszystkie harmonogramy do czasu lokalnego.
- WarpTune uczy się, jaką część obliczonego hashrate'u osiąga każda płyta, i według tego ocenia niski hashrate. Karta pokazuje wyuczoną wartość.
- Obniżenie taktowania, które nie poprawia niskiego hashrate'u, jest cofane.
- Po przegrzaniu WarpTune zachowuje niższe taktowanie ustawione przez firmware jako limit. Ponowne uruchomienie WarpTune nie znosi blokady. Przy zatrzymaniu usługa nie przywraca ręcznie ustawionego taktowania powyżej tego limitu. Aby znieść blokadę, uruchom ponownie koparkę lub naciśnij „Lift clock latch” na jej karcie.
- Karta pokazuje w formie drabinki taktowania, które WarpTune może ustawić.

Informacje o wydaniach projektu: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
