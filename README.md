# Eisfavorite.de - Website Setup

Diese Website wurde für **eisfavorite.de** erstellt und ist bereit für die Verwendung mit der gleichen URL.

## Aktuelle Dateistruktur

```
EisFavorite/
├── index.html          # Hauptseite mit vollständigem Content
├── styles.css          # Responsive Design & Styling
├── script.js           # Interaktivität & Analytics
├── images/             # Bilder-Verzeichnis (siehe unten)
└── README.md           # Diese Datei
```

## Was du noch vom anderen Computer übernehmen musst:

### 1. **BILDER (WICHTIG!)** 📸
Kopiere alle Bilder aus dem `images/` Ordner deiner ursprünglichen Website:
- **eiswagen.jpg** - Das Hauptbild deines Eiswagens (wird im Schema.org Markup referenziert)
- Logo-Dateien
- Event-Bilder (Hochzeiten, Firmenfeiern, etc.)
- Eissorten-Bilder
- Hintergrundbilder

**Zielordner:** `C:\Users\aagne\OneDrive\Desktop\EisFavorite\images\`

### 2. **Microsoft Clarity ID** 🔍
In der `index.html` Datei (Zeile 24):
- Ersetze `YOUR_CLARITY_ID` mit deiner echten Clarity ID
- Die Clarity ID findest du in deinem Microsoft Clarity Dashboard
- Suche nach: `"https://www.clarity.ms/tag/"+i;`

### 3. **E-Mail Backend (Optional)** ✉️
Das Kontaktformular funktioniert aktuell nur client-seitig. Für echte E-Mail-Versendung benötigst du:

**Option A - PHP Backend:**
```php
// contact-handler.php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $to = "deine-email@eisfavorite.de";
    $subject = "Neue Anfrage von " . $name;
    $body = "Name: $name\nEmail: $email\n\nNachricht:\n$message";

    mail($to, $subject, $body);

    echo json_encode(['success' => true]);
}
?>
```

Dann in `script.js` (Zeile 92-94):
```javascript
// Ersetze die Console.log Zeile mit:
fetch('contact-handler.php', {
    method: 'POST',
    body: new FormData(contactForm)
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        alert('Vielen Dank! Wir melden uns bei Ihnen.');
        contactForm.reset();
    }
});
```

**Option B - E-Mail Service (EmailJS, Formspree, etc.):**
- Verwende einen Dienst wie EmailJS oder Formspree
- Folge deren Integrations-Anleitung

### 4. **Domain & Hosting Setup** 🌐

**Für eisfavorite.de:**

1. **FTP/SFTP Upload:**
   - Lade alle Dateien in das Root-Verzeichnis deines Webhosters
   - Die `index.html` muss im Hauptverzeichnis liegen

2. **DNS Einstellungen:**
   - Stelle sicher, dass deine Domain auf den richtigen Server zeigt
   - A-Record sollte auf die IP-Adresse deines Servers zeigen

3. **SSL Zertifikat:**
   - Aktiviere HTTPS für deine Domain
   - Die meisten Hoster bieten kostenloses Let's Encrypt SSL

### 5. **Zusätzliche Seiten (falls vorhanden)** 📄
Falls du auf dem anderen Computer zusätzliche Seiten hast:
- Impressum (impressum.html)
- Datenschutz (datenschutz.html)
- AGB (agb.html)

Diese müssen auch übertragen und im Footer verlinkt werden.

### 6. **Google Search Console & Analytics** 📊
Nach dem Upload:
1. Verifiziere deine Website in der Google Search Console
2. Reiche die Sitemap ein (du könntest eine sitemap.xml erstellen)
3. Überprüfe, ob Google Analytics korrekt trackt

## Implementierte Features ✅

- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ SEO-optimiert mit Schema.org Markup
- ✅ Google Analytics Integration (G-RZ6H3DFEK2)
- ✅ Microsoft Clarity Integration (ID noch einzutragen)
- ✅ Cookie Consent Banner (DSGVO-konform)
- ✅ FAQ Accordion mit 5 Fragen
- ✅ Kontaktformular (benötigt Backend)
- ✅ Smooth Scrolling
- ✅ Mobile Navigation
- ✅ Regionale Stadt-Links
- ✅ Event-Kategorien (Hochzeiten, Firmen, Schulen, Vereine)
- ✅ Sortiment mit 4 Kategorien
- ✅ Strukturierte Daten für Google

## Test vor dem Upload 🧪

1. Öffne `index.html` in verschiedenen Browsern
2. Teste die mobile Ansicht (Browser DevTools)
3. Überprüfe alle Links
4. Teste das Kontaktformular
5. Prüfe, ob alle Bilder korrekt angezeigt werden

## Performance Optimierung (Optional) ⚡

Nach dem Upload kannst du:
- Bilder komprimieren (TinyPNG, Squoosh)
- CSS & JS minifizieren
- Browser Caching aktivieren
- CDN verwenden für statische Assets

## Support & Updates 💬

Die Website ist komplett eigenständig und benötigt keine speziellen Frameworks oder Dependencies.

**Wichtige Kontaktdaten in der Website:**
- Adresse: Favoritstraße 11, 76456 Kuppenheim
- Telefon: +49 176 568 131 72
- Service-Radius: ca. 100 km

Falls diese Daten nicht mehr aktuell sind, ändere sie in der `index.html`.

## Checkliste für den Upload ☑️

- [ ] Alle Bilder vom anderen Computer kopiert
- [ ] Microsoft Clarity ID eingetragen
- [ ] E-Mail Backend eingerichtet (falls gewünscht)
- [ ] Zusätzliche Seiten übertragen (Impressum, Datenschutz, AGB)
- [ ] Domain DNS korrekt konfiguriert
- [ ] SSL Zertifikat aktiviert
- [ ] Website in Google Search Console verifiziert
- [ ] Google Analytics funktioniert
- [ ] Kontaktdaten überprüft und aktualisiert
- [ ] Mobile Ansicht getestet
- [ ] Alle Links funktionieren

## Viel Erfolg! 🎉

Die Website ist jetzt bereit für eisfavorite.de. Nach dem Upload der Bilder und der Backend-Integration ist sie voll funktionsfähig!