import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.59.0:0',
  releaseNotes: {
    en_US: `Updated dvb-WarpTune to 1.59.0. The release also contains security fixes; updating is recommended.

- Energy mode: choosing Energy on a miner's card is enough, nothing has to be switched on in a file any more. It needs the coupling with dvb-WarpPool.
- Schedules can have their own time zone, one for all miners. While the service's clock is in UTC, the page takes it from your browser the next time you save a schedule. Until then, or until you set a zone under a schedule, existing schedules keep running on the service's clock. If you entered their times in UTC, change them to local time when the zone changes.
- WarpTune learns what each board delivers of its calculated hashrate and judges a low hashrate against that. The card shows the learned value.
- A step down in clock that does not help a low hashrate is taken back.
- After the firmware has stepped a miner down for overheating, WarpTune sets no clock above that lower one until the miner restarts or you press "Lift clock latch" on its card.
- The card shows the clocks WarpTune can set, as a ladder.

Upstream release notes: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    de_DE: `dvb-WarpTune wurde auf 1.59.0 aktualisiert. Die Version enthält auch Sicherheitskorrekturen; das Update wird empfohlen.

- Energiemodus: Es genügt, auf der Karte eines Miners „Energie“ zu wählen, in einer Datei muss nichts mehr eingeschaltet werden. Nötig ist die Kopplung mit dvb-WarpPool.
- Zeitpläne können eine eigene Zeitzone haben, eine für alle Miner. Läuft die Uhr des Dienstes in UTC, übernimmt die Seite sie beim nächsten Speichern eines Zeitplans aus deinem Browser. Bis dahin oder bis du unter einem Zeitplan eine Zeitzone setzt, laufen vorhandene Zeitpläne weiter nach der Uhr des Dienstes. Hast du ihre Zeiten in UTC eingetragen, stelle sie auf Ortszeit um, sobald die Zeitzone wechselt.
- WarpTune lernt, wie viel der berechneten Hashrate jedes Board erreicht, und beurteilt eine niedrige Hashrate danach. Die Karte zeigt den gelernten Wert.
- Eine Taktsenkung, die bei niedriger Hashrate nicht hilft, wird zurückgenommen.
- Hat die Firmware einen Miner wegen Überhitzung heruntergetaktet, stellt WarpTune keinen höheren Takt als diesen ein, bis der Miner neu startet oder du auf seiner Karte „Takt-Sperre aufheben“ drückst.
- Die Karte zeigt die Takte, die WarpTune einstellen kann, als Leiter.

Upstream-Versionshinweise: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    es_ES: `dvb-WarpTune se ha actualizado a la versión 1.59.0. Incluye también correcciones de seguridad; se recomienda actualizar.

- Modo energía: basta con elegir «Energía» en la tarjeta del minero; ya no hay que activar nada en un archivo. Requiere el acoplamiento con dvb-WarpPool.
- Los horarios pueden tener su propia zona horaria, una para todos los mineros. Mientras el reloj del servicio esté en UTC, la página la toma del navegador la próxima vez que guardes un horario. Hasta entonces, o hasta que fijes una zona debajo de un horario, los horarios existentes siguen el reloj del servicio. Si introdujiste sus horas en UTC, cámbialas a la hora local cuando cambie la zona.
- WarpTune aprende qué parte del hashrate calculado entrega cada placa y juzga un hashrate bajo según ese valor. La tarjeta muestra el valor aprendido.
- Una bajada de frecuencia que no mejora un hashrate bajo se deshace.
- Si el firmware ha bajado la frecuencia de un minero por sobrecalentamiento, WarpTune no ajusta ninguna frecuencia superior a esa hasta que el minero se reinicie o pulses «Levantar el bloqueo de frecuencia» en su tarjeta.
- La tarjeta muestra como una escalera las frecuencias que WarpTune puede ajustar.

Notas de la versión original: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    fr_FR: `dvb-WarpTune a été mis à jour vers la version 1.59.0. Elle contient aussi des correctifs de sécurité ; la mise à jour est recommandée.

- Mode énergie : il suffit de choisir « Énergie » sur la carte d'un mineur, plus rien n'est à activer dans un fichier. Le couplage avec dvb-WarpPool est nécessaire.
- Les programmes peuvent avoir leur propre fuseau horaire, commun à tous les mineurs. Tant que l'horloge du service est en UTC, la page le reprend de votre navigateur au prochain enregistrement d'un programme. D'ici là, ou jusqu'à ce que vous définissiez un fuseau sous un programme, les programmes existants suivent l'horloge du service. Si vous avez saisi leurs heures en UTC, passez-les en heure locale quand le fuseau change.
- WarpTune apprend quelle part du hashrate calculé chaque carte fournit et juge un hashrate faible d'après cette valeur. La carte du mineur affiche la valeur apprise.
- Une baisse de fréquence qui n'améliore pas un hashrate faible est annulée.
- Quand le firmware a baissé la fréquence d'un mineur pour surchauffe, WarpTune ne règle aucune fréquence supérieure à celle-ci jusqu'au redémarrage du mineur ou jusqu'à ce que vous cliquiez sur « Lever le verrou de fréquence » sur sa carte.
- La carte du mineur montre sous forme d'échelle les fréquences que WarpTune peut régler.

Notes de publication du projet : [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
    pl_PL: `Zaktualizowano dvb-WarpTune do wersji 1.59.0. Wydanie zawiera też poprawki bezpieczeństwa; aktualizacja jest zalecana.

- Tryb energetyczny: wystarczy wybrać tryb Energy na karcie koparki, niczego nie trzeba już włączać w pliku. Wymagane jest połączenie z dvb-WarpPool.
- Harmonogramy mogą mieć własną strefę czasową, wspólną dla wszystkich koparek. Dopóki zegar usługi działa w UTC, strona pobiera ją z przeglądarki przy najbliższym zapisie harmonogramu. Do tego czasu lub do chwili ustawienia strefy pod harmonogramem istniejące harmonogramy działają według zegara usługi. Jeśli ich godziny były wpisane w UTC, po zmianie strefy zmień je na czas lokalny.
- WarpTune uczy się, jaką część obliczonego hashrate'u osiąga każda płyta, i według tego ocenia niski hashrate. Karta pokazuje wyuczoną wartość.
- Obniżenie taktowania, które nie poprawia niskiego hashrate'u, jest cofane.
- Jeśli firmware obniżył taktowanie koparki z powodu przegrzania, WarpTune nie ustawia taktowania wyższego niż to obniżone do restartu koparki lub do naciśnięcia „Lift clock latch” na jej karcie.
- Karta pokazuje w formie drabinki taktowania, które WarpTune może ustawić.

Informacje o wydaniach projektu: [1.59.0](https://git.warppool.org/dvb-projekt/dvb-WarpPool/releases/tag/v1.59.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
