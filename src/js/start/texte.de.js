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
  // der gemeinsame Aufbau aller Projektseiten; was dort je App steht, kommt aus apps.<id>
  page: { without: 'Fehlt mit Absicht', info: 'Auf einen Blick', next: 'Nächste App',
    shots: 'Bilder aus dem Play Store', shot: '{name}, Bild {n} von {all} aus dem Play Store',
    free: 'Kostenlos', android: 'Android ab Version {n}', version: '{n} vom {date}' },
  info: { state: 'Stand', device: 'Gerät', price: 'Preis', version: 'Version' },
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
      ask: 'Wer hat eigentlich das Hotel bezahlt?',
      answer: ['Beim Planen unserer Flitterwochen kam diese Frage öfter, als mir lieb war. Wir waren zu viert, 6 Wochen unterwegs, und der Plan steckte überall: in Chats, in Mails, auf Zetteln.', 'Noch einmal wollte ich das so nicht. Also habe ich TravelFlow gebaut.'],
      // die Zettel: erst durcheinander (from, raw), dann als Plan (day, title, state)
      demo: {
        flight: { from: 'Kalender', raw: 'Flug!! Freitag, glaube ich', day: 'Fr 2. April', title: 'Flug nach Tokio', state: 'Gebucht' },
        hotel: { from: 'Mail', raw: 'Fwd: Fwd: Ihre Buchung', day: 'Sa 3. April', title: 'Hotel, 4 Nächte', state: 'Bezahlt von Ben' },
        train: { from: 'Chat', raw: 'Hat jemand den Zug gebucht?', day: 'Mi 7. April', title: 'Zug nach Kyoto', state: 'Noch offen' },
        room: { from: 'Zettel', raw: 'Kyoto: Adresse steht im Chat', day: 'Mi 7. April', title: 'Gästehaus, 3 Nächte', state: 'Gebucht' },
        reply: { from: 'Chat', raw: 'Ich dachte, du machst das' } },
      without: ['Konto', 'Werbung', 'Tracking', 'KI'] },
    saldo: { kind: 'App · Finanzen', desc: 'Die eigenen Finanzen, auf dem eigenen Server.',
      ask: 'Was ist diesen Monat noch drin?',
      answer: ['Meine Bank zeigt mir, was ich ausgegeben habe. Wie viel noch übrig ist, muss ich selbst ausrechnen. Darauf habe ich keine Lust, also baue ich Saldo.', 'Im Moment nutze nur ich die App, veröffentlicht ist sie noch nicht.'],
      demo: { income: 'Gehalt', rent: 'Miete', food: 'Einkaufen', save: 'Sparen', train: 'Bahnticket', out: 'Essen gehen', left: 'Noch übrig', note: 'Beispielzahlen' },
      without: ['Abo', 'Werbung', 'Tracking'],
      info: { state: 'Noch nicht veröffentlicht', device: 'Läuft im Browser', price: 'Kostenlos' } },
    '1000days': { kind: 'App · Gewohnheiten', desc: 'Aus Gewohnheiten wird dein eigenes Universum.',
      ask: 'Haken dran. Und jetzt?',
      answer: ['Jeden Abend Zahnseide benutzen, so schwer kann das nicht sein. Zur Gewohnheit wurde es bei mir trotzdem nicht. Apps dafür gibt es genug, aber ein Haken auf einer Liste hat mich bei keiner motiviert.', 'Also habe ich meine eigene gebaut. In 1000 Days wird aus jeder Gewohnheit ein Planet. Er glüht, solange du dranbleibst, und kühlt ab, wenn du zu lange Pause machst.'],
      // die Stufen der App, in dieser Reihenfolge
      demo: { label: 'Tage drangeblieben', day: 'Tag {n}', stages: ['Funke', 'Flamme', 'Orbit', 'Frequenz', 'Sonne', 'Galaxie', 'Legende'] },
      without: ['Konto', 'Werbung', 'Tracking'] }
  },
  serien: {
    meer: { name: 'Meer', shots: { surf: 'Brandung', cliff: 'Steilküste', jelly: 'Quallen', palm: 'Abendlicht' } },
    wueste: { name: 'Wüste', shots: { desert: 'Roter Fels', road: 'Leere Straße', ram: 'Dickhornschaf', cactus: 'Kakteen' } },
    unterwegs: { name: 'Unterwegs', shots: { lantern: 'Laternen', shrine: 'Schrein', neon: 'Neon', window: 'Fensterplatz' } }
  }
};
