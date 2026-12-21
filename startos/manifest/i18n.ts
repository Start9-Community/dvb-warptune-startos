export const short = {
  en_US: 'Auto-clock for Bitaxe-family miners and the Avalon Q',
  de_DE: 'Auto-Clock für Miner der Bitaxe-Familie und den Avalon Q',
  es_ES:
    'Ajuste automático de frecuencia para mineros de la familia Bitaxe y el Avalon Q',
  fr_FR:
    "Réglage automatique de fréquence pour les mineurs de la famille Bitaxe et l'Avalon Q",
  pl_PL: 'Automatyczne taktowanie koparek z rodziny Bitaxe i koparki Avalon Q',
}

export const long = {
  en_US:
    'dvb-WarpTune is the open-source auto-clock of the dvb-WarpPool project. It regulates the miners on your home network over their own API: Bitaxe-family miners (AxeOS, NerdOS, WarpAxe) hold a temperature target by clock and core voltage in the modes Eco, Balanced and Max; an Avalon Q switches its work mode, with an optional schedule and standby. After the install WarpTune is in dry run: it watches and keeps a journal, and writes to no miner until you switch that miner live on its card. With dvb-WarpPool on the same server it can also follow the electricity price and solar surplus.',
  de_DE:
    'dvb-WarpTune ist der quelloffene Auto-Clock-Regler des Projekts dvb-WarpPool. WarpTune regelt die Miner in deinem Heimnetz über deren eigene API: Miner der Bitaxe-Familie (AxeOS, NerdOS, WarpAxe) halten über Takt und Kernspannung eine Zieltemperatur in den Modi Eco, Ausgewogen und Max; ein Avalon Q wechselt seinen Arbeitsmodus, auf Wunsch nach Zeitplan und mit Standby. Nach der Installation läuft WarpTune im Simulationsmodus: Es beobachtet und führt ein Journal und schreibt auf keinen Miner, bis du diesen Miner auf seiner Karte live schaltest. Mit dvb-WarpPool auf demselben Server kann WarpTune außerdem dem Strompreis und dem Solarüberschuss folgen.',
  es_ES:
    'dvb-WarpTune es el regulador automático de frecuencia de código abierto del proyecto dvb-WarpPool. Regula los mineros de tu red doméstica a través de su propia API: los mineros de la familia Bitaxe (AxeOS, NerdOS, WarpAxe) mantienen una temperatura objetivo mediante la frecuencia y el voltaje del núcleo en los modos Eco, Equilibrado y Max; un Avalon Q cambia su modo de trabajo, con horario y modo de espera opcionales. Tras la instalación, WarpTune está en simulación: observa y lleva un registro, y no escribe en ningún minero hasta que, en su tarjeta, pongas ese minero en vivo. Con dvb-WarpPool en el mismo servidor, también puede seguir el precio de la electricidad y el excedente solar.',
  fr_FR:
    "dvb-WarpTune est le régulateur automatique de fréquence open source du projet dvb-WarpPool. Il régule les mineurs de votre réseau domestique via leur propre API : les mineurs de la famille Bitaxe (AxeOS, NerdOS, WarpAxe) maintiennent une température cible en agissant sur la fréquence et la tension du cœur, dans les modes Eco, Équilibré et Max ; un Avalon Q change de mode de travail, avec programme et veille en option. Après l'installation, WarpTune est en simulation : il observe et tient un journal, et n'écrit sur aucun mineur tant que vous ne passez pas ce mineur en live sur sa carte. Avec dvb-WarpPool sur le même serveur, il peut aussi suivre le prix de l'électricité et le surplus solaire.",
  pl_PL:
    'dvb-WarpTune to otwartoźródłowy automatyczny regulator taktowania z projektu dvb-WarpPool. Reguluje koparki w Twojej sieci domowej przez ich własne API: koparki z rodziny Bitaxe (AxeOS, NerdOS, WarpAxe) utrzymują temperaturę docelową, dobierając taktowanie i napięcie rdzenia w trybach Eco, Zrównoważony i Max; Avalon Q przełącza swój tryb pracy, opcjonalnie według harmonogramu i z trybem czuwania. Po instalacji WarpTune działa w trybie symulacji: obserwuje, prowadzi dziennik i nie zmienia ustawień żadnej koparki, dopóki na karcie danej koparki nie przełączysz jej w tryb live. Gdy dvb-WarpPool działa na tym samym serwerze, WarpTune może też uwzględniać cenę prądu i nadwyżkę z fotowoltaiki.',
}

export const poolDescription = {
  en_US:
    'Share and reject counts per miner, electricity price and solar surplus for energy mode',
  de_DE:
    'Share- und Reject-Zahlen je Miner, Strompreis und Solarüberschuss für den Energiemodus',
  es_ES:
    'Recuentos de shares y rechazos por minero, precio de la electricidad y excedente solar para el modo energía',
  fr_FR:
    "Nombres de shares et de rejets par mineur, prix de l'électricité et surplus solaire pour le mode énergie",
  pl_PL:
    'Liczba udziałów i odrzuceń dla każdej koparki, cena prądu i nadwyżka z fotowoltaiki dla trybu energetycznego',
}
