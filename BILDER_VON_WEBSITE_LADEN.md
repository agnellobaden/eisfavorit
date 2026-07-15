# So lädst du ALLE Bilder von eisfavorite.de herunter

## Methode 1: Browser Developer Tools (EINFACHSTE METHODE)

### Schritt 1: Website öffnen und Developer Tools starten

1. Öffne **Chrome** oder **Firefox**
2. Gehe zu: **https://eisfavorite.de**
3. Drücke **F12** (öffnet Developer Tools)
4. Klicke auf den Tab **"Network"** (oder "Netzwerkanalyse")

### Schritt 2: Bilder finden

1. Drücke **F5** um die Seite neu zu laden
2. Klicke auf **"Img"** Filter (zeigt nur Bilder)
3. Du siehst jetzt ALLE geladenen Bilder

### Schritt 3: Bilder herunterladen

Für **jedes Bild**:
1. **Rechtsklick** auf das Bild in der Liste
2. Klicke **"Open in new tab"**
3. **Rechtsklick** auf das Bild → **"Bild speichern unter..."**
4. Speichere es in: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

### Wichtige Bildnamen:

```
Benötigte Dateien:
├── logo.png              (Das Eisfavorite Logo)
├── hero-eiswagen.jpg     (Das große Hauptbild mit dem Eiswagen)
├── hochzeit.jpg          (Hochzeits-Bild)
├── firmen.jpg            (Firmen-Event-Bild)
├── schule.jpg            (Schul-Bild)
├── verein.jpg            (Vereinsfest-Bild)
└── eiswagen-detail.jpg   (Detail-Aufnahme)
```

---

## Methode 2: Chrome Extension (AUTOMATISCH)

### Installation:

1. Öffne Chrome Web Store
2. Suche nach **"Image Downloader"** oder **"Download All Images"**
3. Installiere die Extension

### Verwendung:

1. Gehe zu **https://eisfavorite.de**
2. Klicke auf das **Extension-Icon** (oben rechts)
3. Wähle **"Select All Images"**
4. Klicke **"Download"**
5. Alle Bilder werden heruntergeladen
6. Verschiebe sie in: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

---

## Methode 3: Rechtsklick auf der Website

### Am schnellsten für einzelne Bilder:

1. Gehe zu **https://eisfavorite.de**
2. Scrolle zu dem Bild, das du brauchst
3. **Rechtsklick** auf das Bild
4. **"Bild speichern unter..."**
5. Speichere in den `images/` Ordner

### Besonders wichtig:

- **Hero-Bild**: Das große Bild ganz oben mit dem Eiswagen
- **Logo**: Das Logo in der Navigation
- **Event-Bilder**: Hochzeit, Firmen, Schule, Verein

---

## Methode 4: FTP-Zugang (falls vorhanden)

Falls du FTP-Zugang zu deinem Server hast:

1. Öffne **FileZilla** (oder anderen FTP-Client)
2. Verbinde dich mit deinem Server
3. Navigiere zu: `/public_html/images/` (oder ähnlich)
4. Lade den gesamten `images/` Ordner herunter
5. Kopiere ihn nach: `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

---

## Nach dem Herunterladen:

### Überprüfe die Dateien:

```
C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\
├── logo.png              ✅
├── hero-eiswagen.jpg     ✅
├── hochzeit.jpg          ✅
├── firmen.jpg            ✅
├── schule.jpg            ✅
├── verein.jpg            ✅
└── eiswagen-detail.jpg   ✅
```

### Teste die Website:

1. Öffne `index.html` im Browser
2. Alle Bilder sollten jetzt korrekt angezeigt werden
3. Das Hero-Bild sollte ganz oben groß zu sehen sein
4. Die Event-Bilder in der Catering-Sektion

---

## Bildgrößen optimieren (Optional):

Falls die Bilder zu groß sind:

1. Gehe zu **https://tinypng.com/**
2. Lade die Bilder hoch
3. Lade die komprimierten Versionen herunter
4. Ersetze die originalen Bilder

---

## Fehlerbehebung:

**Bilder werden nicht angezeigt?**
- Überprüfe, dass die Dateien im `images/` Ordner sind
- Überprüfe die Dateinamen (exakt wie oben!)
- Drücke **Strg+F5** um den Browser-Cache zu leeren

**Falsches Bild-Format?**
- Logo sollte `.png` sein (transparent)
- Fotos sollten `.jpg` sein
- Falls `.webp` → konvertiere zu `.jpg` mit https://convertio.co/

**Bild zu groß?**
- Öffne das Bild in Paint
- Größe ändern auf max. 1920px Breite
- Speichern als `.jpg` mit mittlerer Qualität
