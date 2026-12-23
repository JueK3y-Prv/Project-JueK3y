/* Alle deutschen Texte der Startseite. Deutsch ist die Ausgangssprache.
   texte.en.js hat genau dieselben Schlüssel; `node tools/texte-pruefen.mjs` prüft das.
   {name}, {n}, {mode}, {mail} sind Platzhalter. Großbuchstaben setzt die Seite selbst, hier steht normale Schreibweise. */
export default {
  nav: { home: 'Zum Anfang', chapters: 'Kapitel', code: 'Code', photo: 'Fotografie', contact: 'Kontakt' },
  plain: { title: 'Code und Fotografie' },
  count: {
    apps: { one: '{n} App', other: '{n} Apps' },
    images: { one: '{n} Bild', other: '{n} Bilder' },
    series: { one: 'Fotoserie · {n} Bild', other: 'Fotoserie · {n} Bilder' }
  },
  scene: {
    route: { stops: ['Tag 1 · Abflug', 'Tag 2 · Stadt', 'Tag 4 · Küste', 'Tag 6 · Heim'] },
    balance: { note: 'Beispielzahlen' },
    orbit: { day: 'Tag {n}' }
  },
  detail: { open: '{name} ansehen', back: 'Zurück' },
  // der gemeinsame Aufbau aller Projektseiten; was dort je App steht, kommt aus apps.<id>
  page: { story: 'Worum es geht', can: 'Was die App kann', values: 'Was mir wichtig ist', info: 'Auf einen Blick', next: 'Nächste App',
    shots: 'Bilder aus dem Play Store', shot: '{name}, Bild {n} von {all} aus dem Play Store',
    free: 'Kostenlos', android: 'Android ab Version {n}' },
  info: { state: 'Stand', device: 'Gerät', price: 'Preis', version: 'Version', released: 'Erschienen', updated: 'Aktualisiert', languages: 'Sprachen', account: 'Konto' },
  status: { beta: 'Beta', live: 'Erhältlich' },
  store: { beta: 'Beta bei Google Play', live: 'Bei Google Play laden' },
  contact: { title: 'Schreib mir.' },
  form: {
    name: 'Name',
    email: 'E-Mail',
    emailError: 'Gib bitte eine gültige E-Mail-Adresse an.',
    message: 'Nachricht',
    error: 'Schreib bitte kurz, worum es geht.',
    send: 'Nachricht senden',
    note: 'Deine Angaben nutze ich nur, um dir zu antworten.',
    done: 'Danke, deine Nachricht ist angekommen.',
    doneHint: 'Ich melde mich per E-Mail bei dir.',
    failed: 'Das Senden hat nicht geklappt. Versuch es noch einmal oder schreib an {mail}.'
  },
  quick: { github: 'GitHub', instagram: 'Instagram', coffee: 'Kaffee ausgeben' },
  theme: {
    button: 'Farbe: {mode}',
    label: 'Farbschema, aktiv: {mode}. Antippen wechselt.',
    system: 'System', light: 'Hell', dark: 'Dunkel'
  },
  legal: {
    imprint: { label: 'Impressum', path: '/impressum' },
    site: { label: 'Datenschutz', path: '/datenschutz' },
    privacy: { label: 'Datenschutz', slug: 'datenschutz' },
    terms: { label: 'Nutzungsbedingungen', slug: 'nutzungsbedingungen' }
  },
  apps: {
    travelflow: { kind: 'App · Reisen', desc: 'Deine ganze Reise an einem Ort, auch offline.',
      story: ['Angefangen hat es mit unseren Flitterwochen: 6 Wochen unterwegs, zusammen mit meinem besten Freund und seiner Partnerin. Die Pläne dafür steckten in Chats, E-Mails, Notizen und Kalendereinträgen.',
        'Wenn sich etwas verschoben hat, mussten wir alles wieder zusammensuchen. Keiner wusste genau, was schon bezahlt war. Mal hatte einer die Anzahlung für alle übernommen, und danach war unklar, wer jetzt dran ist.',
        'Am Ende war die Reise mehr Bürokram als Reise. Deshalb habe ich TravelFlow gebaut.'],
      can: {
        plan: { title: 'Zeitleiste', text: 'Orte, Nächte und Verbindungen stehen Tag für Tag untereinander.' },
        open: { title: 'Was noch fehlt', text: 'Du siehst, welche Unterkünfte und Fahrten noch nicht gebucht sind.' },
        booking: { title: 'Buchungen übernehmen', text: 'Schick die Bestätigung als PDF oder Mail an die App, und sie trägt die Buchung ein.' },
        money: { title: 'Kosten teilen', text: 'Ihr tragt ein, wer was bezahlt hat. Die App rechnet aus, wer wem noch etwas schuldet.' },
        together: { title: 'Zusammen planen', text: 'Mitreisende lädst du per Link oder QR-Code ein und legst fest, wer etwas ändern darf.' } },
      values: {
        account: { title: 'Kein Konto', text: 'Du kannst sofort loslegen. Deine Reise liegt verschlüsselt auf deinem Telefon.' },
        offline: { title: 'Ohne Internet', text: 'Deinen Plan hast du auch im Flugzeug dabei oder wenn du im Ausland kein Netz hast.' },
        ai: { title: 'Keine KI in der App', text: 'Du kannst mit der KI planen, die du sowieso nutzt, und ihre Antwort einfügen.' } },
      info: { languages: 'Deutsch und Englisch', account: 'Nicht nötig' } },
    saldo: { kind: 'App · Finanzen', desc: 'Die eigenen Finanzen, auf dem eigenen Server.',
      story: ['Eine Liste mit Buchungen zeigt mir, was ich schon ausgegeben habe. Ich will aber wissen, was diesen Monat noch übrig ist. Deshalb baue ich Saldo.',
        'Veröffentlicht ist die App noch nicht. Im Moment nutze nur ich sie.'],
      can: {
        month: { title: 'Was noch übrig ist', text: 'Saldo rechnet aus, was du diesen Monat noch ausgeben kannst.' },
        bank: { title: 'Bankabruf', text: 'Wenn du willst, kommen neue Buchungen direkt von deiner Bank.' },
        file: { title: 'Dateien einlesen', text: 'Ohne Bankabruf liest du eine Datei mit deinen Buchungen ein.' } },
      values: {
        server: { title: 'Dein eigener Server', text: 'Saldo läuft bei dir. Ich bekomme von deinen Daten nichts zu sehen.' },
        read: { title: 'Nur lesen', text: 'Saldo sieht deine Buchungen, kann aber kein Geld überweisen.' },
        passkey: { title: 'Kein Passwort', text: 'Du meldest dich mit einem Passkey an, zum Beispiel per Fingerabdruck.' } },
      info: { state: 'Noch nicht veröffentlicht', device: 'Läuft im Browser', languages: 'Deutsch und Englisch' } },
    '1000days': { kind: 'App · Gewohnheiten', desc: 'Aus Gewohnheiten wird dein eigenes Universum.',
      story: ['Für eine erledigte Gewohnheit gibt es meistens nur einen Haken auf einer Liste. In 1000 Days ist jede Gewohnheit ein Planet, der um deine eigene Sonne kreist.',
        'Bleibst du dran, glüht der Planet und deine Sonne wächst. Machst du zu lange Pause, kühlt er ab.',
        'Die letzte Stufe erreichst du nach 1000 Tagen. Daher der Name.'],
      can: {
        today: { title: 'Heute', text: 'Alle Gewohnheiten für den Tag stehen auf einer Seite. Antippen, und sie sind erledigt.' },
        levels: { title: 'Stufen', text: 'Nach 7 Tagen wird aus dem Funken eine Flamme. Danach geht es bis Tag 1000 weiter.' },
        week: { title: 'Rückblick', text: 'In der Wochenansicht und im Kalender siehst du, an welchen Tagen es geklappt hat.' },
        reminder: { title: 'Erinnerungen', text: 'Die App erinnert dich zur gewünschten Zeit. Abhaken kannst du direkt in der Mitteilung.' },
        widget: { title: 'Widget', text: 'Dein Universum kannst du dir auch auf den Startbildschirm legen.' } },
      values: {
        pause: { title: 'Pausen sind erlaubt', text: 'Lässt du einen Tag aus, geht deine Serie trotzdem weiter.' },
        account: { title: 'Kein Konto', text: 'Deine Daten bleiben auf deinem Telefon. Eine Sicherung kannst du jederzeit selbst machen.' } },
      info: { languages: 'Deutsch und Englisch', account: 'Nicht nötig' } }
  },
  serien: {
    meer: { name: 'Meer', shots: { surf: 'Brandung', cliff: 'Steilküste', jelly: 'Quallen', palm: 'Abendlicht' } },
    wueste: { name: 'Wüste', shots: { desert: 'Roter Fels', road: 'Leere Straße', ram: 'Dickhornschaf', cactus: 'Kakteen' } },
    unterwegs: { name: 'Unterwegs', shots: { lantern: 'Laternen', shrine: 'Schrein', neon: 'Neon', window: 'Fensterplatz' } }
  }
};
