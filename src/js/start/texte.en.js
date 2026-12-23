/* All English texts of the home page, in American spelling and sentence case.
   Same keys as texte.de.js (German is the source language); `node tools/texte-pruefen.mjs` checks that.
   {name}, {n}, {mode}, {mail} are placeholders. The page sets capitals itself; write normal case here. */
export default {
  nav: { home: 'Back to top', chapters: 'Chapters', code: 'Code', photo: 'Photography', contact: 'Contact' },
  plain: { title: 'Code and photography' },
  count: {
    apps: { one: '{n} app', other: '{n} apps' },
    images: { one: '{n} image', other: '{n} images' },
    series: { one: 'Photo series · {n} image', other: 'Photo series · {n} images' }
  },
  scene: {
    route: { stops: ['Day 1 · Departure', 'Day 2 · City', 'Day 4 · Coast', 'Day 6 · Home'] },
    balance: { note: 'Sample figures' },
    orbit: { day: 'Day {n}' }
  },
  detail: { open: 'View {name}', back: 'Back' },
  // the shared structure of every project page; what it says per app comes from apps.<id>
  // the shared structure of every project page; what it says per app comes from apps.<id>
  page: { without: 'Left out on purpose', info: 'At a glance', next: 'Next app',
    shots: 'Pictures from Google Play', shot: '{name}, picture {n} of {all} from Google Play',
    free: 'Free', android: 'Android {n} or later', version: '{n}, {date}' },
  info: { state: 'Status', device: 'Device', price: 'Price', version: 'Version' },
  status: { beta: 'Beta', live: 'Available' },
  store: { beta: 'Beta on Google Play', live: 'Get it on Google Play' },
  contact: { title: 'Say hello.' },
  form: {
    name: 'Name',
    email: 'Email',
    emailError: 'Please enter a valid email address.',
    message: 'Message',
    error: 'Please write briefly what it is about.',
    send: 'Send message',
    note: 'I use your details only to answer you.',
    done: 'Thanks, your message has arrived.',
    doneHint: 'I will get back to you by email.',
    failed: 'Sending did not work. Try again or write to {mail}.'
  },
  quick: { github: 'GitHub', instagram: 'Instagram', coffee: 'Buy me a coffee' },
  theme: {
    button: 'Color: {mode}',
    label: 'Color scheme, active: {mode}. Tap to switch.',
    system: 'System', light: 'Light', dark: 'Dark'
  },
  legal: {
    imprint: { label: 'Legal notice', path: '/legal-notice' },
    site: { label: 'Privacy', path: '/privacy' },
    privacy: { label: 'Privacy', slug: 'privacy' },
    terms: { label: 'Terms', slug: 'terms' }
  },
  apps: {
    travelflow: { kind: 'App · Travel', desc: 'Your whole trip in one place, even offline.',
      ask: 'Wait, who paid for the hotel?',
      answer: ['While we planned our honeymoon, that question came up more often than I liked. There were four of us, 6 weeks of travel, and the plan was everywhere: in chats, in emails, on scraps of paper.', 'I did not want to go through that again. So I built TravelFlow.'],
      // the scraps: first a mess (from, raw), then a plan (day, title, state)
      demo: {
        flight: { from: 'Calendar', raw: 'Flight!! Friday, I think', day: 'Fri, April 2', title: 'Flight to Tokyo', state: 'Booked' },
        hotel: { from: 'Email', raw: 'Fwd: Fwd: Your booking', day: 'Sat, April 3', title: 'Hotel, 4 nights', state: 'Paid by Ben' },
        train: { from: 'Chat', raw: 'Did anyone book the train?', day: 'Wed, April 7', title: 'Train to Kyoto', state: 'Still open' },
        room: { from: 'Note', raw: 'Kyoto: address is in the chat', day: 'Wed, April 7', title: 'Guesthouse, 3 nights', state: 'Booked' },
        reply: { from: 'Chat', raw: 'I thought you did' } },
      without: ['Account', 'Ads', 'Tracking', 'AI'] },
    saldo: { kind: 'App · Finance', desc: 'Your own finances, on your own server.',
      ask: 'How much is left this month?',
      answer: ['My bank shows me what I have spent. How much is left, I have to work out myself. I do not feel like doing that, so I am building Saldo.', 'For now I am the only one using it. It has not been released yet.'],
      demo: { income: 'Salary', rent: 'Rent', food: 'Groceries', save: 'Savings', train: 'Train ticket', out: 'Eating out', left: 'Left this month', note: 'Example figures' },
      without: ['Subscription', 'Ads', 'Tracking'],
      info: { state: 'Not released yet', device: 'Runs in the browser', price: 'Free' } },
    '1000days': { kind: 'App · Habits', desc: 'Habits turn into your own universe.',
      ask: 'Checked off. Now what?',
      answer: ['Flossing every night, how hard can it be? It still never became a habit for me. There are plenty of apps for that, but a check mark on a list did not motivate me in any of them.', 'So I built my own. In 1000 Days, every habit becomes a planet. It glows as long as you keep going, and it cools down when you pause for too long.'],
      // the stages of the app, in this order
      demo: { label: 'Days you kept going', day: 'Day {n}', stages: ['Spark', 'Flame', 'Orbit', 'Frequency', 'Sun', 'Galaxy', 'Legend'] },
      without: ['Account', 'Ads', 'Tracking'] }
  },
  serien: {
    meer: { name: 'Sea', shots: { surf: 'Surf', cliff: 'Cliffs', jelly: 'Jellyfish', palm: 'Evening light' } },
    wueste: { name: 'Desert', shots: { desert: 'Red rock', road: 'Empty road', ram: 'Bighorn sheep', cactus: 'Cacti' } },
    unterwegs: { name: 'On the road', shots: { lantern: 'Lanterns', shrine: 'Shrine', neon: 'Neon', window: 'Window seat' } }
  }
};
