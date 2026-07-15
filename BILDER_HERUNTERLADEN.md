# Anleitung: Bilder von der Website herunterladen

## Welche Bilder werden benötigt?

Basierend auf dem Code benötigst du folgende Bilder:

### 1. **Logo** (WICHTIG!)
- `images/logo.png` - Das Eisfavorite Agnello Logo für die Navigation

### 2. **Hero-Bild** (SEHR WICHTIG!)
- `images/hero-eiswagen.jpg` - Das große Hintergrundbild mit dem Eiswagen und Menschen

### 3. **Catering-Bilder**
- `images/hochzeit.jpg` - Eiswagen bei Hochzeit
- `images/firmen.jpg` - Eiswagen bei Firmenevent
- `images/schule.jpg` - Eiswagen bei Schulfest
- `images/verein.jpg` - Eiswagen bei Vereinsfest

### 4. **Detailbild**
- `images/eiswagen-detail.jpg` - Nahaufnahme vom Eiswagen

### 5. **Optional**
- `og-image.png` - Open Graph Bild für Social Media (kann im Root-Verzeichnis sein)

---

## Methode 1: Von deinem anderen Computer kopieren

Wenn du auf dem anderen Computer Zugriff auf die Dateien hast:

1. Öffne auf dem anderen Computer den Ordner mit der Website
2. Kopiere den gesamten `images/` Ordner
3. Füge ihn hier ein: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

---

## Methode 2: Von der Live-Website herunterladen

Falls die Website bereits online ist:

### Schritt 1: Browser Developer Tools nutzen

1. Öffne **https://eisfavorite.de** im Browser (Chrome/Firefox)
2. Drücke `F12` um die Developer Tools zu öffnen
3. Gehe zum Tab **"Network"** oder **"Netzwerkanalyse"**
4. Aktualisiere die Seite mit `F5`
5. Filtere nach **"Img"** oder **"Images"**
6. Du siehst jetzt alle Bilder, die geladen werden
7. Rechtsklick auf ein Bild → **"Open in new tab"**
8. Rechtsklick auf das Bild → **"Bild speichern unter..."**
9. Speichere es in: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

### Schritt 2: Automatisch mit Browser-Extension

Verwende eine Extension wie:
- **"Image Downloader"** (Chrome)
- **"Download All Images"** (Firefox)

1. Installiere die Extension
2. Öffne eisfavorite.de
3. Klicke auf die Extension
4. Wähle alle Bilder aus
5. Lade sie herunter in den `images/` Ordner

### Schritt 3: Mit wget/curl (Fortgeschritten)

```bash
# Alle Bilder von der Website herunterladen
wget -r -A.jpg,.png,.gif,.webp https://eisfavorite.de/images/
```

---

## Methode 3: Vom Hosting-Provider herunterladen

Falls du FTP/SFTP-Zugang hast:

1. Öffne deinen FTP-Client (FileZilla, WinSCP, etc.)
2. Verbinde dich mit deinem Server
3. Navigiere zum `images/` Ordner
4. Lade alle Bilder herunter
5. Speichere sie in: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

---

## Wichtige Bildnamen (exakt so benennen!)

```
images/
├── logo.png                    # Logo für Navigation
├── hero-eiswagen.jpg          # Hauptbild Hero-Section
├── hochzeit.jpg               # Hochzeit Catering
├── firmen.jpg                 # Firmen Catering
├── schule.jpg                 # Schule/KiTa Catering
├── verein.jpg                 # Vereinsfest Catering
└── eiswagen-detail.jpg        # Detail-Aufnahme
```

---

## Tipp: Platzhalter-Bilder erstellen

Falls du die Bilder noch nicht hast, kannst du Platzhalter verwenden:

1. Gehe zu https://placeholder.com/
2. Erstelle Platzhalter in diesen Größen:
   - Logo: 200x60px
   - Hero: 1920x1080px
   - Catering-Bilder: 800x600px

Oder verwende kostenlose Stock-Fotos von:
- https://unsplash.com/ (Suche: "ice cream truck")
- https://pexels.com/

---

## Nach dem Herunterladen

1. Überprüfe, dass alle Bilder im `images/` Ordner sind
2. Öffne `index.html` im Browser
3. Alle Bilder sollten jetzt korrekt angezeigt werden

---

## Fehlerbehebung

**Bilder werden nicht angezeigt?**
- Überprüfe die Dateinamen (Groß-/Kleinschreibung!)
- Überprüfe den Dateipfad: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`
- Öffne Browser-Konsole (`F12`) und schaue nach Fehler-Meldungen

**Falsche Bildnamen?**
- Benenne die Dateien exakt so wie oben angegeben
- Keine Leerzeichen in Dateinamen!
- Verwende die richtigen Dateiendungen (.jpg, .png)
