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
  page: { story: 'What it is about', can: 'What the app does', values: 'What matters to me', info: 'At a glance', next: 'Next app',
    shots: 'Pictures from Google Play', shot: '{name}, picture {n} of {all} from Google Play',
    free: 'Free', android: 'Android {n} or later' },
  info: { state: 'Status', device: 'Device', price: 'Price', version: 'Version', released: 'Released', updated: 'Updated', languages: 'Languages', account: 'Account' },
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
      story: ['It started with our honeymoon: 6 weeks on the road, together with my best friend and his partner. Our plans were spread across chats, emails, notes and calendar entries.',
        'Whenever something moved, we had to piece it all together again. Nobody really knew what had already been paid. Sometimes one of us had covered the deposit for everyone, and then it was unclear whose turn it was.',
        'In the end, the trip was more paperwork than trip. That is why I built TravelFlow.'],
      can: {
        plan: { title: 'Timeline', text: 'Places, nights and connections are listed day by day.' },
        open: { title: 'What is missing', text: 'You can see which stays and which connections are not booked yet.' },
        booking: { title: 'Adding bookings', text: 'Share a confirmation with the app as a PDF or email, and it adds the booking.' },
        money: { title: 'Splitting costs', text: 'You enter who paid for what. The app works out who still owes whom.' },
        together: { title: 'Planning together', text: 'Invite others by link or QR code and choose who can make changes.' } },
      values: {
        account: { title: 'No account', text: 'You can start right away. Your trip is stored encrypted on your phone.' },
        offline: { title: 'Works offline', text: 'You have your plan on the plane, or when you have no signal abroad.' },
        ai: { title: 'No AI in the app', text: 'You can plan with the AI you already use and paste its reply.' } },
      info: { languages: 'English and German', account: 'Not needed' } },
    saldo: { kind: 'App · Finance', desc: 'Your own finances, on your own server.',
      story: ['A list of transactions shows me what I have already spent. What I want to know is how much is left this month. That is why I am building Saldo.',
        'The app has not been released yet. Right now I am the only one using it.'],
      can: {
        month: { title: 'What is left', text: 'Saldo works out how much you can still spend this month.' },
        bank: { title: 'Bank sync', text: 'If you like, new transactions come straight from your bank.' },
        file: { title: 'File import', text: 'Without bank sync, you import a file with your transactions.' } },
      values: {
        server: { title: 'Your own server', text: 'Saldo runs on your side. I never get to see your data.' },
        read: { title: 'Read-only', text: 'Saldo can see your transactions, but it cannot transfer money.' },
        passkey: { title: 'No password', text: 'You sign in with a passkey, for example with your fingerprint.' } },
      info: { state: 'Not released yet', device: 'Runs in the browser', languages: 'English and German' } },
    '1000days': { kind: 'App · Habits', desc: 'Habits turn into your own universe.',
      story: ['When you complete a habit, all you usually get is a check mark on a list. In 1000 Days, every habit is a planet that orbits your own sun.',
        'Keep going, and the planet glows and your sun grows. Pause for too long, and it cools down.',
        'You reach the last stage after 1000 days. Hence the name.'],
      can: {
        today: { title: 'Today', text: 'All habits for the day are on one page. Tap one, and it is done.' },
        levels: { title: 'Stages', text: 'After 7 days, the spark becomes a flame. From there it goes on until day 1000.' },
        week: { title: 'Looking back', text: 'The week view and the calendar show you which days worked out.' },
        reminder: { title: 'Reminders', text: 'The app reminds you at the time you choose. You can check off a habit right in the notification.' },
        widget: { title: 'Widget', text: 'You can also put your universe on your home screen.' } },
      values: {
        pause: { title: 'Breaks are fine', text: 'If you skip a day, your streak still goes on.' },
        account: { title: 'No account', text: 'Your data stays on your phone. You can make a backup yourself at any time.' } },
      info: { languages: 'English and German', account: 'Not needed' } }
  },
  serien: {
    meer: { name: 'Sea', shots: { surf: 'Surf', cliff: 'Cliffs', jelly: 'Jellyfish', palm: 'Evening light' } },
    wueste: { name: 'Desert', shots: { desert: 'Red rock', road: 'Empty road', ram: 'Bighorn sheep', cactus: 'Cacti' } },
    unterwegs: { name: 'On the road', shots: { lantern: 'Lanterns', shrine: 'Shrine', neon: 'Neon', window: 'Window seat' } }
  }
};
