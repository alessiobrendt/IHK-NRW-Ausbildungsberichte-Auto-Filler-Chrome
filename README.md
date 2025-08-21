# 📑 IHK NRW Ausbildungsberichte Auto-Filler (Chrome Extension)

Ein Chrome-Addon, das das Schreiben von Ausbildungsberichten für die **IHK NRW** automatisiert.  
Anstatt jeden Bericht mühsam manuell einzutragen, fügt die Extension per Knopfdruck automatisch vorbereitete Sätze hinzu – wahlweise aus einer **PocketBase-Instanz** oder direkt aus einem **Array im Code**.

---

## ✨ Features
- 🚀 Automatisches Einfügen von Ausbildungsbericht-Einträgen  
- 🔄 Auswahl der Datenquelle: PocketBase oder statisches Array  
- 🎲 Zufällige oder sequenzielle Auswahl von Sätzen möglich  
- 🖱️ Einfache Bedienung über einen Button  

---

## ⚙️ Installation

1. Repository klonen oder herunterladen:
   ```bash
   git clone https://github.com/alessiobrendt/IHK-NRW-Ausbildungsberichte-Auto-Filler-Chrome.git
	```
2. Chrome öffnen und chrome://extensions/ aufrufen
3. Oben rechts den Entwicklermodus aktivieren
4. Auf Entpackte Erweiterung laden klicken
5. Den Projektordner auswählen

👉 Die Extension erscheint nun in deiner Chrome-Toolbar.

## 🚀 Nutzung
1. Ausbildungsbericht im IHK-Portal öffnen
2. Auf den Button neben dem "Hilfe Button" klicken
3. Ein vorbereiteter Eintrag wird automatisch in das Berichtsfeld eingefügt
4. Mit erneutem Klick wird der nächste Satz hinzugefügt

## 🛠 Konfiguration
PocketBase nutzen
- In config.js die URL zu deiner PocketBase-Instanz eintragen
- Die API sollte Sätze im passenden Format zurückgeben

Statisches Array nutzen
- In ihk.js deine eigenen Berichts-Sätze hinterlegen, z. B.:
```
let list = [
  "Heute habe ich an einem Kundenprojekt mitgearbeitet.",
  "Ich habe Dokumentationen aktualisiert.",
  "Teilnahme an einer Teamsitzung."
];
```

Variablen anpassen
- Ihr müsst nur die Abteilung, E-Mail vom Ausbilder sowie den Header in der ihk.js anpassen


## 📂 Projektstatus

Der Code der Extension ist funktional und wird weiterhin ohne Probleme ausgeführt, basiert aber auf älteren Standards.
Er spiegelt nicht den aktuellen Stand meiner Entwicklungstechnik wider – funktioniert aber stabil und zuverlässig.

## ⚖️ Disclaimer
Dieses Addon dient nur zu Demonstrations- und Lernzwecken.
Bitte prüfe vor der Nutzung, ob der Einsatz im Ausbildungsbetrieb und gegenüber der IHK zulässig ist.