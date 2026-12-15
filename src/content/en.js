// All interface copy in English. A French file (fr.js) can mirror this shape later.
// Keep sentences short and in sentence case. Uppercase only in mono labels and screens.
// Facts about objects (names, years, stories) come from docs/relik-seed-data.json.

export const en = {
  site: {
    name: 'RELIK',
    tagline: 'Technology never truly disappears.',
    skipLink: 'Skip to content',
    titleSuffix: 'RELIK',
  },

  nav: {
    label: 'Main',
    homeSuffix: ', home',
    links: [
      { to: '/archive', label: 'Archive' },
      { to: '/lab', label: 'Decision Lab' },
      { to: '/collection', label: 'My collection' },
    ],
    signIn: 'Sign in',
    signOut: 'Sign out',
    signedInAs: 'Signed in as',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  footer: {
    label: 'Site footer',
    tagline: 'Technology never truly disappears.',
    credits: 'Photo credits',
    sampleNote: 'Sample data for a student prototype. Photographs from Wikimedia Commons.',
    links: [
      { to: '/archive', label: 'Archive' },
      { to: '/lab', label: 'Decision Lab' },
      { to: '/collection', label: 'My collection' },
      { to: '/credits', label: 'Photo credits' },
    ],
  },

  crt: {
    label: 'CRT effects',
    on: 'on',
    off: 'off',
    hint: 'Scanlines and screen glow. Off by default when your system asks for reduced motion.',
  },

  common: {
    sample: 'Sample',
    sampleData: 'Sample data',
    loading: 'Loading',
    loadingObject: 'Loading object',
    photoUnavailable: 'Photograph unavailable',
    error: 'Error',
    results: 'Results',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    saved: 'Saved',
    remove: 'Remove',
    edit: 'Edit',
    back: 'Back',
    photoBy: 'Photo',
  },

  home: {
    pageTitle: 'Technology never truly disappears',
    hero: {
      headline: ['Technology fades.', 'Its stories shouldn’t.'],
      lead: 'An interactive archive of forgotten devices, physical media, and the memories they carry.',
      // Typed during the first start-up of the session, then folded into the status line.
      searchLabel: 'Search the archive',
      ctaArchive: 'Explore the Archive',
      ctaLab: 'Enter the Decision Lab',
      counterLabel: 'Objects on file',
      searchSubmit: 'Search',
      commandPlaceholder: 'search',
      osdChannel: '# {n}',
      osdFound: '{count} found',
      noSignal: 'No signal',
      noMatch: 'Nothing on file for “{query}”',
      vuLeft: 'L',
      vuRight: 'R',
      screenLabel: 'Archive terminal screen',
      consolePlate: 'RLK-100 Archive console',
    },
    shaped: {
      title: 'Objects that shaped us',
      intro: 'Six things that changed how people listened, played, worked and kept their memories.',
      openLogbook: 'Open Logbook',
    },
    story: {
      title: 'A story worth preserving',
      sideA: 'Side A',
      sideB: 'Side B',
      tracksLabel: 'Chapters',
      trackShort: ['A1', 'A2', 'B1', 'B2'],
      playTrack: 'Play {track}: {phase}',
      phaseLabel: 'Phase',
      counterLabel: 'Tape counter',
      // Short notes beside the photo, taken from the chapter text in the seed data.
      annotations: [
        ['Recording circuit removed', 'Speaker removed', 'Second jack kept for sharing'],
        ['Soundabout in the USA', 'Stowaway in the UK', 'Freestyle in Sweden'],
        ['1984: Discman D-50', '1998: Rio PMP300', '2010: production ends in Japan'],
        ['Belts soften', 'Heads gather oxide', 'Batteries leak'],
      ],
      // Which photographs each chapter shows (paths under /images).
      photos: [
        ['objects/walkman.webp'],
        ['objects/walkman-side.webp'],
        ['objects/discman.webp', 'objects/rio.webp'],
        ['photographs/walkman-teardown.webp'],
      ],
    },
    LogbookTeaser: {
      title: 'Every object gets a Logbook',
      text: 'A Logbook records what an object is, how it was used, what state it is in and what was repaired, so its history travels with it.',
      cta: 'Open the Walkman Logbook',
      fields: ['Specifications', 'Historical context', 'Original uses', 'Condition', 'Repair log', 'Timeline'],
      sheetTitle: 'Specification sheet',
      sectionsTitle: 'What the Logbook records',
      specRows: ['Model', 'Released', 'Format', 'Outputs'],
    },
    labTeaser: {
      title: 'Decide before you discard',
      text: 'Tell the Decision Lab how the device works, how easy it is to repair, how useful it still is and how much it matters. Six possible futures light up.',
      cta: 'Try the Decision Lab',
      presetLabel: 'Preset: Walkman TPS-L2, plays unevenly, belt worn',
      futuresLabel: 'Six futures for this Walkman',
    },
    museumTeaser: {
      title: 'Your personal museum',
      text: 'Save objects from the archive, add the ones in your drawer, and keep their stories in one rack.',
      cta: 'Start your collection',
      rackLabel: 'A sample collection',
    },
    mission: {
      title: 'Why RELIK exists',
    },
    closing: {
      line: 'Everything here was almost thrown away.',
      cta: 'Explore the Archive',
    },
  },

  archive: {
    pageTitle: 'The Archive',
    title: 'The Archive',
    intro: 'Every object on file, with its accession number. Search by name, maker or story.',
    searchLabel: 'Search the archive',
    searchPrompt: '> SEARCH ARCHIVE',
    searchPlaceholder: 'Walkman, Sony, floppy…',
    categories: 'Category',
    period: 'Period',
    allPeriods: 'All periods',
    sort: 'Sort by',
    sortOptions: [
      { id: 'year-asc', label: 'Oldest first' },
      { id: 'year-desc', label: 'Newest first' },
      { id: 'name', label: 'Name, A to Z' },
    ],
    view: 'Display',
    gallery: 'Gallery',
    index: 'Index',
    resultsLabel: 'Objects found',
    resultsAnnounce: { one: '{count} object found', other: '{count} objects found' },
    clearFilters: 'Clear filters',
    filtersButton: 'Filters',
    showResults: { one: 'Show {count} object', other: 'Show {count} objects' },
    featuredTitle: 'Before the web',
    quickLook: 'Quick look',
    openLogbook: 'Open Logbook',
    emptyTitle: 'Nothing on file matches',
    emptyText: 'Try a shorter word, another category, or one of these:',
    emptySuggestions: ['Walkman', 'Floppy', 'Camera', 'Nokia'],
    // Shown when the catalogue cannot be read from the RELIK server.
    loadErrorTitle: 'NO SIGNAL: the catalogue did not load.',
    loadErrorText: {
      network: 'The RELIK server is not answering. Start it with npm run dev:all, then try again.',
      other: 'The server could not send the catalogue. Try again in a moment.',
    },
    retry: 'Try again',
    loadingCatalogue: 'Loading the catalogue…',
    indexHeaders: {
      photo: 'Photo',
      accession: 'Accession',
      name: 'Object',
      maker: 'Maker',
      year: 'Year',
      category: 'Category',
      look: 'Quick look',
    },
    indexCaption: { one: 'Index of the archive, {count} object', other: 'Index of the archive, {count} objects' },
    quickLookFor: 'Quick look: {name}',
    filtersTitle: 'Filters',
    activeCount: '{count} on',
    conditionLabel: 'Condition',
    makerLabel: 'Maker',
    featuredLabel: 'Featured selection',
    searchHint: 'Name, maker, year or a word from the story.',
    viewLabel: 'Display',
  },

  Logbook: {
    pageTitleSuffix: 'Device Logbook',
    plate: 'Device Logbook',
    specifications: 'Specifications',
    context: 'Historical context',
    originalUses: 'Original uses',
    condition: 'Condition',
    preservation: 'Preservation advice',
    repairLog: 'Repair log',
    timeline: 'Archival timeline',
    modelTimeline: 'The model',
    objectTimeline: 'This object',
    memory: 'A memory',
    related: 'Related objects',
    save: 'Save to collection',
    saved: 'In your collection',
    savedGuest: 'Saved for your collection',
    savedToast: 'Saved to your collection.',
    savedGuestToast: 'Saved. Sign in to see it in your collection.',
    contents: 'Contents',
    nextTitle: 'What could happen to it?',
    nextText: 'Try its futures in the Decision Lab: repair, reuse, donation, preservation, parts or recycling.',
    nextTextNoPreset:
      'The Decision Lab compares six possible futures for an old device. Start from the closest example and set the faders to match yours.',
    openLab: 'Open the Decision Lab',
    story: 'On file',
    backToArchive: 'Back to the Archive',
    conditionLevel: 'Overall',
    repairHeaders: { date: 'Date', work: 'Work done', by: 'By' },
    photoCredit: 'Photo: {author}, {licence}',
    fig: 'Fig. {n}',
    removedToast: 'Removed from your collection.',
    notFoundTitle: 'No object with that accession',
    notFoundText: 'It may have been moved. Search the archive instead.',
    partialNote:
      'This Logbook shows what the archive has so far. The Walkman TPS-L2, the PlayStation 2, the Nintendo DS and the iPod classic have a complete sample Logbook.',
    maker: 'Maker',
    year: 'Year',
    category: 'Category',
    accession: 'Accession',
  },

  lab: {
    pageTitle: 'Decision Lab',
    title: 'Decision Lab',
    intro: 'What could happen to an old device? Choose one, describe its state, and compare six futures.',
    disclaimer: 'Illustrative, sample assumptions.',
    steps: {
      device: 'Pick a device',
      condition: 'Describe its condition',
      futures: 'Explore six futures',
      priorities: 'Compare priorities',
    },
    inputs: [
      { id: 'f', label: 'Does it work?', words: ['Dead', 'Barely', 'Partly', 'Mostly', 'Fully'] },
      { id: 'R', label: 'Repairability', words: ['Sealed', 'Hard', 'Possible', 'Easy', 'Trivial'] },
      { id: 'U', label: 'Usefulness today', words: ['Never', 'Rarely', 'Sometimes', 'Often', 'Daily'] },
      { id: 'C', label: 'Cultural interest', words: ['Common', 'Modest', 'Notable', 'Significant', 'Landmark'] },
    ],
    fit: { strong: 'Strong fit', possible: 'Possible', unlikely: 'Unlikely' },
    priorities: [
      { id: 'balanced', label: 'Balanced' },
      { id: 'working', label: 'Keep it working' },
      { id: 'history', label: 'Keep its history' },
      { id: 'materials', label: 'Recover materials' },
    ],
    reset: 'Reset',
    resetDone: 'Lab reset.',
    howTitle: 'How this works',
    announce: '{label} set to {word}. Top future: {future}, {fit}.',
    compareTitle: 'Compare priorities',
    rankHeader: 'Rank',
    deviceRack: 'Device',
    presetNote: 'Sample condition',
    outJack: 'Out',
    channelsLabel: 'Six possible futures, ranked',
    topFuture: 'Top future',
    futureHeader: 'Future',
    priorityLabel: 'Priority',
    priorityHint: 'A priority gives some futures more weight.',
    tableCaption: 'How each future ranks under each priority',
    currentPriority: 'current',
    next: 'Next',
    back: 'Back',
    stepOf: 'Step {n} of 4',
    deviceAnnounce: 'Device: {name}. Top future: {future}, {fit}.',
    priorityAnnounce: 'Priority: {priority}. Top future: {future}, {fit}.',
    resetAnnounce: 'Lab reset to {name}. Top future: {future}, {fit}.',
    whyTitle: 'Why it fits',
    inputsSummary: 'Works: {f}. Repairability: {R}. Useful today: {U}. Cultural interest: {C}.',
    how: [
      'Each answer runs from 1 to 5. The Lab turns it into a share between 0 and 1.',
      'Repair rises when the device is broken but repairable, and still useful or interesting. A device that fully works hardly needs repair.',
      'Reuse follows how well it works and how useful it is today.',
      'Donate weighs a little of everything, with extra weight on cultural interest.',
      'Preserve follows cultural interest, and suits devices that are no longer used every day.',
      'Recover parts and Recycle grow when the device is dead, hard to repair and unused. Both shrink for objects of high cultural interest.',
      'A score of at least 65 out of 100 is a strong fit; at least 45 is possible; anything lower is unlikely.',
      'Priorities multiply some futures: Keep it working favours repair, reuse and donation; Keep its history favours preservation, donation and repair; Recover materials favours parts and recycling. No score goes above 100.',
    ],
  },

  collection: {
    pageTitle: 'My collection',
    title: 'My collection',
    intro: 'Your rack of objects and their Logbooks, kept on the RELIK server under your account.',
    gateTitle: 'Sign in to open your collection',
    gateText: 'Sign in to keep a collection on the RELIK server and find it again from any browser.',
    gateCta: 'Sign in',
    gateRegister: 'Create an account',
    overview: 'Overview',
    timeline: 'Timeline',
    search: 'Search your collection',
    statusFilter: 'Status',
    allStatuses: 'All',
    statuses: ['In use', 'Stored', 'Needs repair', 'Preserved'],
    add: 'Add a device',
    edit: 'Edit Logbook',
    remove: 'Remove',
    removeConfirm: 'Remove {name} from your collection?',
    removeConfirmYes: 'Remove it',
    emptyTitle: 'Your rack is empty',
    emptyText: 'Save an object from the archive or add a device you own.',
    emptyArchive: 'Browse the Archive',
    noMatch: 'No objects match. Clear the search or choose another status.',
    added: 'Added to your collection.',
    updated: 'Logbook updated.',
    removed: 'Removed from your collection.',
    total: 'Objects',
    timelineEmpty: 'Add a year to an object to place it on the timeline.',
    openLogbook: 'Archive record',
    addTitle: 'Add a device',
    editTitle: 'Edit Logbook: {name}',
    removeTitle: 'Remove this object?',
    saveNew: 'Add to collection',
    saveEdit: 'Save changes',
    clearSearch: 'Clear search',
    noStorage:
      'This browser is not letting RELIK keep data (private mode or blocked storage). You will be signed out when you close the tab.',
    signInNext: 'Sign in',
    rackLabel: 'Your objects',
    fields: {
      name: 'Object name',
      nameHint: 'As written on the device, for example Walkman WM-2.',
      maker: 'Maker',
      year: 'Year',
      yearHint: 'Four digits. Leave empty if you do not know.',
      category: 'Category',
      status: 'Status',
      condition: 'Condition',
      conditionHint: 'What works, what does not.',
      story: 'Story',
      storyHint: 'Where it came from, who used it.',
    },
    errors: {
      summary: 'There is a problem',
      nameRequired: 'Give the object a name.',
      yearInvalid: 'Enter a year between 1850 and this year, or leave it empty.',
      statusRequired: 'Choose a status.',
      network: 'The RELIK server is not answering. Start it with npm run dev:all, then try again.',
      serverError: 'Something went wrong on the server. Try again.',
      unauthorised: 'Your session has ended. Sign in again to see your collection.',
      notFound: 'This Logbook is no longer in your collection.',
    },
    loading: 'Loading your collection…',
    actionFailed: 'That did not work: the RELIK server did not answer. Try again.',
  },

  auth: {
    simulated: 'Course prototype',
    simulatedNote: 'Accounts are kept on the RELIK course server. Do not reuse a real password.',
    screenTitle: 'RELIK archive terminal',
    signedInToast: 'Signed in as {name}.',
    registeredToast: 'Account created. Welcome, {name}.',
    signedOutToast: 'Signed out.',
    working: 'Checking',
    signIn: {
      pageTitle: 'Sign in',
      title: 'Sign in',
      submit: 'Sign in',
      demo: 'Use the demo account',
      demoHint: 'The demo account comes with a sample collection.',
      prompt: '> LOG ON',
      noAccount: 'No account yet?',
      register: 'Create one',
      forgot: 'Forgotten password?',
    },
    register: {
      pageTitle: 'Create an account',
      title: 'Create an account',
      submit: 'Create account',
      haveAccount: 'Already registered?',
      prompt: '> NEW ACCOUNT',
      signIn: 'Sign in',
    },
    reset: {
      pageTitle: 'Reset your password',
      title: 'Reset your password',
      text: 'Enter the email you registered with. No email is sent: the next step appears here.',
      submit: 'Send reset link',
      sentTitle: 'Check your inbox',
      sentText: 'If {email} has an account, a reset link would arrive now. This is a simulation: no email was sent.',
      back: 'Back to sign in',
      prompt: '> RESET PASSWORD',
    },
    fields: {
      name: 'Your name',
      email: 'Email',
      password: 'Password',
      passwordHint: 'At least 8 characters.',
    },
    errors: {
      nameRequired: 'Enter your name.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter an email address like name@example.com.',
      passwordRequired: 'Enter your password.',
      passwordShort: 'Use at least 8 characters.',
      wrongCredentials:
        'That email and password do not match an account. Check them, create an account, or use the demo account.',
      emailTaken: 'An account with this email already exists. Sign in instead.',
      network: 'The RELIK server is not answering. Start it with npm run dev:all, then try again.',
      serverError: 'Something went wrong on the server. Try again.',
      summary: 'There is a problem',
    },
  },

  credits: {
    pageTitle: 'Photo credits',
    title: 'Photo credits',
    intro:
      'Every photograph on RELIK comes from Wikimedia Commons. Backgrounds were removed from the object photographs; CC BY-SA files stay under CC BY-SA.',
    headers: { photo: 'Photograph', subject: 'Subject', author: 'Author', licence: 'Licence', source: 'Source' },
    viewSource: 'View on Wikimedia Commons',
  },

  notFound: {
    pageTitle: 'Page not found',
    title: 'No signal on this channel',
    text: 'The page you asked for is not in the archive.',
    cta: 'Back to the home page',
  },

  // Alt text for every photograph, keyed by image path.
  objectAlt: {
    'objects/walkman.webp':
      'Sony Walkman TPS-L2 seen from the front: a blue and brushed-silver cassette player with an orange Hotline button, two headphone jacks and a window onto the tape.',
    'objects/walkman-side.webp':
      'Sony Walkman TPS-L2 lying on its side, showing the blue body, the silver controls and the orange Hotline button.',
    'objects/mac-classic.webp':
      'Apple Macintosh Classic: a beige all-in-one computer with a small black-and-white screen, its keyboard and a one-button mouse.',
    'objects/gameboy.webp':
      'Nintendo Game Boy DMG-01: a grey handheld console with a green-tinted screen, a cross-shaped pad and two magenta buttons.',
    'objects/mavica.webp':
      'Sony Digital Mavica MVC-FD85: a black and silver digital camera with a large round lens and printed labels about its storage.',
    'objects/qv10.webp': 'Casio QV-10: a compact silver digital camera with a lens unit that swivels at one end.',
    'objects/polaroid-sx70.webp': 'Polaroid SX-70 Land Camera unfolded: brushed chrome with tan leather panels.',
    'objects/handycam.webp': 'Sony Handycam Vision: a black Video8 camcorder with printed feature badges on its side.',
    'objects/vhs.webp':
      'A black VHS videocassette seen from the front, with its two tape reels visible through the windows.',
    'objects/floppy-disk.webp': 'A black 3.5-inch floppy disk, a Samsung MF-2HD, with a blank white label area.',
    'objects/cassette.webp': 'A clear TDK D90 audio cassette with its two reels and the brown tape visible inside.',
    'objects/minidisc.webp':
      'A red Sony MiniDisc in its square plastic shell, printed with the words shock absorbing mechanism.',
    'objects/rio.webp': 'Diamond Rio PMP300: a dark grey MP3 player with a small LCD screen and a round control pad.',
    'objects/discman.webp':
      'Sony Discman D-50 with its lid open, the compact disc inside a body barely larger than the disc.',
    'objects/c64.webp':
      'Commodore 64: a beige home computer built into its keyboard, with brown keys and grey function keys.',
    'objects/atari-2600.webp':
      'Atari 2600: a black console with a wood-grain front and four switches, with a joystick beside it.',
    'objects/minitel.webp': 'Minitel 1: a beige terminal with a small screen above a fold-down keyboard.',
    'objects/nokia-3310.webp':
      'Nokia 3310: a dark blue mobile phone with a small monochrome screen and a rounded keypad.',
    'objects/pager.webp': 'Motorola LX2 plus pager: a small black device with a wide screen and four buttons.',
    'objects/ps2.webp':
      'PlayStation 2: a tall black ribbed console standing on a blue base, with a black DualShock 2 controller in front of it.',
    'objects/xbox.webp':
      'Xbox: a large black console with a green round badge in the middle of an X, and a black controller.',
    'objects/gamecube.webp':
      'Nintendo GameCube: a small purple cube-shaped console with a purple controller plugged into its front.',
    'objects/roomba.webp':
      'First-generation iRobot Roomba seen from above: a round silver robot vacuum with a black bumper and three buttons marked S, M and L.',
    'objects/ds.webp':
      'Original Nintendo DS unfolded: a bright blue handheld console with two screens, a cross-shaped pad and four buttons.',
    'objects/psp.webp':
      'Sony PSP-1000: a black handheld console with a wide screen between a cross-shaped pad and four shape buttons.',
    'objects/razr.webp':
      'Motorola RAZR V3 unfolded: a thin silver flip phone with a dark screen and a flat metal keypad.',
    'objects/xbox-360.webp':
      'Xbox 360: a white upright console with a grey hard drive on top and a white wireless controller.',
    'objects/guitar-hero.webp':
      'Guitar Hero controller: a small black and white plastic guitar with five coloured buttons on its neck.',
    'objects/ipod-shuffle.webp':
      'First-generation iPod shuffle: a narrow white plastic music player with a round control pad and no screen.',
    'objects/palm-tx.webp':
      'Palm TX: a dark blue pocket organiser lying at an angle, with a colour touchscreen showing a web page and a round navigation button.',
    'objects/nabaztag.webp':
      'Nabaztag: a smooth white plastic rabbit shaped like a cone, with one ear up and one ear pointing sideways.',
    'objects/wii.webp':
      'Nintendo Wii: a slim white console standing in a grey base, with a white remote and its wrist strap leaning against it.',
    'objects/ps3.webp':
      'PlayStation 3: a wide, curved glossy black console lying flat, with a silver strip and a front disc slot.',
    'objects/ipod-classic.webp':
      'iPod classic: a dark grey metal music player lying at an angle, with a small screen above a black click wheel.',
    'objects/kinect.webp':
      'Kinect for Xbox 360: a long glossy black sensor bar with three round lenses, on a small stand.',
    'objects/ipad.webp':
      'First-generation iPad seen from the front: a large dark screen with a wide black border and one round button.',
    'objects/3ds.webp':
      'Nintendo 3DS unfolded: a turquoise handheld console with two screens, a round pad, a cross-shaped pad and four buttons.',
    'objects/ps-vita.webp':
      'PlayStation Vita: a black oval handheld console with a wide screen between two small sticks, a cross-shaped pad and four buttons.',
    'objects/wii-u.webp':
      'Nintendo Wii U: a white tablet-shaped controller with a large screen, in front of a small white console.',
    'objects/ouya.webp':
      'OUYA: a small dark grey cube-shaped console with a rounded base, beside a silver and black controller.',
    'objects/chromecast.webp':
      'Second-generation Chromecast: a glossy black disc with a short flat cable ending in an HDMI plug.',
    'objects/ps2-front.webp':
      'PlayStation 2 lying flat: a black ribbed console with a blue PS2 logo on its lid and two blue USB ports.',
    'objects/ds-closed.webp':
      'Original Nintendo DS closed: a metallic blue case with scratches on the lid and a green cartridge showing at the front edge.',
    'objects/ipod-classic-worn.webp':
      'A worn black iPod classic, with scratches on its click wheel and dust on its screen.',
    'photographs/ps2-board.webp':
      'The green main board of a PlayStation 2 on weathered wooden planks, with a large silver chip marked EE and a round battery.',
    'photographs/ds-board.webp':
      'The green main board of an original Nintendo DS, with four round button contacts on each side and a small microphone at the bottom.',
    'photographs/ipod-classic-open.webp':
      'An opened iPod classic: a small hard drive in the front half, a yellow battery and an orange ribbon cable in the back half.',
    'photographs/walkman-teardown.webp':
      'Inside a 1979 Walkman TPS-L2 during a teardown: the circuit board, the two green headphone jacks and the orange Hotline button.',
    'photographs/minitels-installation.webp': 'Several Minitel terminals in a dark room, their screens glowing white.',
    'photographs/mac-museum.webp':
      'A Macintosh Classic on display in a museum, lit in pink and blue, with its keyboard and mouse.',
    'photographs/cd-stack.webp': 'Compact discs stacked on spindles, seen from the side as rows of silver edges.',
    'photographs/floppy-shutter.webp':
      'Close-up of a 3.5-inch floppy disk with its metal shutter and an Imation label.',
    'photographs/discman-open.webp': 'A Sony Discman D-50 with its lid open, on a green surface.',
  },

  // Development-only page at /styleguide.
  styleguide: {
    title: 'Service manual',
    intro:
      'Every token and component of the RELIK interface, in each of its states. This page exists only in development builds.',
    plate: 'RLK-SM · Rev. 1',
    sections: {
      colour: 'Colour',
      type: 'Type',
      depth: 'Space, radius, depth',
      components: 'Components',
    },
    swatchNote: 'Contrast ratio against the surface it is used on.',
    typeSample: 'Technology fades. Its stories shouldn’t.',
    bodySample:
      'An object can lose its commercial value without losing its historical, practical, cultural or emotional value.',
    states: {
      default: 'Default',
      hover: 'Hover',
      focus: 'Focus',
      active: 'Active',
      disabled: 'Disabled',
      error: 'Error',
      loading: 'Loading',
      off: 'Off',
      on: 'On',
      empty: 'Empty',
    },
    demo: {
      explore: 'Explore the Archive',
      enterLab: 'Enter the Decision Lab',
      stop: 'Stop',
      saving: 'Saving',
      filterAudio: 'Audio',
      filterComputing: 'Computing',
      filterGaming: 'Gaming',
      periodLabel: 'Period',
      fieldLabel: 'Object name',
      fieldHint: 'As written on the device, for example Walkman TPS-L2.',
      fieldError: 'Enter the object name so the Logbook has a title.',
      screenBoot: 'RELIK ARCHIVE TERMINAL',
      screenReady: '> 40 OBJECTS ON FILE',
      screenError: '> NO SIGNAL. CHECK THE CABLE',
      counterLabel: 'Objects found',
      minus: 'Fewer',
      plus: 'More',
      sampleTag: 'Sample',
      typeRoom: 'Objects that shaped us',
      typePanel: 'A story worth preserving',
      typeCard: 'Macintosh Classic',
      typeLead: 'An interactive archive of forgotten devices, physical media, and the memories they carry.',
      typeLabel: 'Accession RLK·1990·002',
      typeScreen: '> SEARCH ARCHIVE_',
      meters: [
        { label: 'Preserve', fit: 'Strong fit', lit: 9, rank: 1 },
        { label: 'Donate', fit: 'Possible', lit: 6, rank: 2 },
        { label: 'Recycle', fit: 'Unlikely', lit: 2, rank: 6 },
      ],
      signedInUser: { name: 'Amine' },
      signedOutNote:
        'The header at the top of this page is the signed-out state. Below, the signed-in state (simulated).',
      putty: 'On putty',
      dark: 'On graphite',
      raised: 'Raised',
      inset: 'Inset',
      keyTravel: 'Key travel',
    },
    periods: [
      { id: '70s', label: '1960s–70s' },
      { id: '80s', label: '1980s' },
      { id: '90s', label: '1990s' },
      { id: '00s', label: '2000s' },
      { id: '10s', label: '2010s' },
    ],
    notes: {
      Panel: 'Section container. Four screws, an optional engraved model plate, putty or graphite casing.',
      SpecimenBay: 'Object card. Recessed bay lit from above; hover or focus lifts the object off its floor shadow.',
      DymoLabel: 'Accession numbers and short tags. Real text on embossed tape.',
      Screen: 'Readouts. VT323 at 20px or more. Scanlines (8%) and glow only with CRT effects on.',
      TransportKey: 'Primary actions. A key with travel, an engraved legend and an LED. One signal key per view.',
      Switch: 'Filters and settings. A real checkbox or radio; position, LED and weight carry the state.',
      Fader: 'Decision Lab inputs. A native range input; arrow keys work and the word is announced.',
      LedMeter: 'Fit of each future. The word and rank carry the meaning; segments repeat it.',
      TapeCounter: 'Counts and years. Digit wheels roll to the new value; screen readers hear the number.',
      Nav: 'Site header as a rack unit. LED, weight and an underline mark the current page. Full-screen menu under 820px.',
      Field: 'Form inputs. Visible label, hint, and an error that starts with the word Error.',
    },
  },
}

// ---- Development check for longer translations ----
// Open any page with ?pseudo in the address (development only) to make every
// string about 30% longer, roughly how much longer French usually is.
// Layouts should still hold. Placeholders like {count} are kept intact.
const NOT_COPY = new Set(['id', 'to', 'photos']) // ids, link paths and image paths

function stretch(node) {
  for (const key of Object.keys(node)) {
    const value = node[key]
    if (NOT_COPY.has(key)) continue
    if (typeof value === 'string') {
      const extra = Math.max(2, Math.round(value.length * 0.3))
      node[key] = `${value} ${'ø'.repeat(extra)}`
    } else if (value && typeof value === 'object') {
      stretch(value)
    }
  }
}

if (
  import.meta.env?.DEV &&
  typeof window !== 'undefined' &&
  window.location &&
  new URLSearchParams(window.location.search).has('pseudo')
) {
  stretch(en)
}
