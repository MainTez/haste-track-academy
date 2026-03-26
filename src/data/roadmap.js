export const roadmap = [
  {
    id: 'phase-1',
    label: 'Phase 1',
    title: 'C# Foundation Bootcamp',
    duration: '4 weeks',
    goal: 'Get good enough to build the exam version yourself.',
    modules: [
      {
        id: 'phase-1-week-1',
        label: 'Week 1',
        title: 'Control Flow Kickoff',
        xp: 160,
        focus: [
          'Variables',
          'Input and output',
          'If statements',
          'Switch',
          'Basic methods',
        ],
        build: ['Calculator', 'Menu based app', 'Grade checker'],
        target: 'Write a small menu app without copying everything.',
      },
      {
        id: 'phase-1-week-2',
        label: 'Week 2',
        title: 'Loop and List Mechanics',
        xp: 180,
        focus: ['Loops', 'Lists', 'Methods', 'Basic validation'],
        build: [
          'To do list in console',
          'Number guessing game',
          'Simple subscription list in console',
        ],
        target:
          'Understand how to store many items in a List and loop through them.',
      },
      {
        id: 'phase-1-week-3',
        label: 'Week 3',
        title: 'Objects and App Data',
        xp: 220,
        focus: ['Classes and objects', 'Constructors', 'Properties', 'More validation'],
        build: [
          'Subscription class',
          'App with Add, List, Delete',
          'Search by name',
        ],
        target: 'Understand how real app data is structured.',
      },
      {
        id: 'phase-1-week-4',
        label: 'Week 4',
        title: 'Persistence and Time',
        xp: 260,
        focus: [
          'JSON',
          'Saving and loading',
          'DateTime',
          'Basic async understanding',
        ],
        build: [
          'Save subscriptions to JSON',
          'Load them back',
          'Calculate next renewal date',
        ],
        target: 'Build a small data app with persistence.',
      },
    ],
  },
  {
    id: 'phase-2',
    label: 'Phase 2',
    title: 'Lock the Exam Scope',
    duration: '1 week',
    goal: 'Know exactly what version 1 is.',
    modules: [
      {
        id: 'phase-2-week-1',
        label: 'Week 1',
        title: 'Scope Firewall',
        xp: 180,
        focus: [
          'Lock version 1 to add, edit, delete, view, search, next renewal, monthly total, Supabase, and one missing live feature',
          'Refuse idea drift for notifications, dashboards, mobile, and advanced analytics',
        ],
        deliverables: [
          'Feature list',
          'App screens',
          'Database table',
          'Folder structure',
          'Simple UI sketch',
        ],
        target: 'Stop changing the idea every day.',
      },
    ],
  },
  {
    id: 'phase-3',
    label: 'Phase 3',
    title: 'Build the Foundation',
    duration: '2 weeks',
    goal: 'Make the app exist without the database first.',
    modules: [
      {
        id: 'phase-3-week-1',
        label: 'Week 1',
        title: 'Make It Feel Real',
        xp: 220,
        focus: [
          'Create the app project',
          'Build the main window',
          'Add a table or grid',
          'Add buttons',
          'Add fake test data in code',
        ],
        build: [
          'Show subscriptions in list',
          'Add form opens',
          'Edit form opens',
          'Delete works in memory',
        ],
        target: 'The app looks real even without the database.',
      },
      {
        id: 'phase-3-week-2',
        label: 'Week 2',
        title: 'Teach the App Logic',
        xp: 240,
        focus: [
          'Add business logic',
          'Subscription model',
          'Monthly cost calculation',
          'Next renewal date logic',
          'Search by name',
        ],
        target: 'The app works locally with fake data.',
      },
    ],
  },
  {
    id: 'phase-4',
    label: 'Phase 4',
    title: 'Connect Supabase',
    duration: '2 weeks',
    goal: 'Get real data working.',
    modules: [
      {
        id: 'phase-4-week-1',
        label: 'Week 1',
        title: 'Read Real Data',
        xp: 260,
        focus: [
          'Create Supabase table',
          'Prepare project URL and anon key',
          'Learn basic REST calls or client library',
          'Fetch all subscriptions',
          'Show them in the app',
        ],
        target: 'The app reads real records from Supabase.',
      },
      {
        id: 'phase-4-week-2',
        label: 'Week 2',
        title: 'Full CRUD Linkup',
        xp: 280,
        focus: [
          'Add create, update, delete',
          'Refresh grid after actions',
          'Handle simple errors',
        ],
        target: 'Full CRUD works with Supabase.',
      },
    ],
  },
  {
    id: 'phase-5',
    label: 'Phase 5',
    title: 'Polish the Exam Version',
    duration: '2 weeks',
    goal: 'Make it stable and presentable.',
    modules: [
      {
        id: 'phase-5-week-1',
        label: 'Week 1',
        title: 'Stability Pass',
        xp: 240,
        focus: [
          'Validation',
          'Clear error messages',
          'Better layout',
          'Sorting',
          'Active or inactive status',
          'Category field',
          'Payment method field',
        ],
        target: 'The app feels complete.',
      },
    ],
  },
  {
    id: 'phase-6',
    label: 'Phase 6',
    title: 'Prepare the Live Coding Feature',
    duration: '1 week',
    goal: 'Leave one feature missing on purpose.',
    modules: [
      {
        id: 'phase-6-week-1',
        label: 'Week 1',
        title: 'Export CSV Trapdoor',
        xp: 200,
        focus: [
          'Add the Export button now',
          'Connect it to ExportCsv()',
          'For now show Not implemented',
        ],
        deliverables: [
          'Prepare SaveFileDialog steps',
          'Prepare CSV header',
          'Prepare row loop',
          'Prepare success message',
        ],
        target: 'Have one clean live task ready for the exam.',
      },
    ],
  },
  {
    id: 'phase-7',
    label: 'Phase 7',
    title: 'Testing and Exam Prep',
    duration: '1 week',
    goal: 'Be ready to show and explain everything.',
    modules: [
      {
        id: 'phase-7-week-1',
        label: 'Week 1',
        title: 'Demo Like You Built It',
        xp: 320,
        focus: [
          'Add 10 fake subscriptions',
          'Test all add, edit, delete flows',
          'Test wrong input',
          'Test renewals',
          'Test total monthly cost',
          'Practice the demo 3 to 5 times',
          'Practice live coding 3 to 5 times',
        ],
        deliverables: [
          'Prepare why you chose the app',
          'Prepare how the database works',
          'Prepare how renewal logic works',
          'Prepare why one feature is missing for live coding',
          'Prepare what you would improve later',
        ],
        target: 'Be ready to show and explain everything without guessing.',
      },
    ],
  },
]

export const mustHave = [
  'Add subscription',
  'Edit subscription',
  'Delete subscription',
  'List subscriptions',
  'Search by name',
  'Next renewal date',
  'Monthly cost calculation',
  'Supabase storage',
  'Export CSV as the missing live feature',
]

export const niceToHave = ['Category', 'Payment method', 'Active or paused']

export const avoidForNow = [
  'Notifications',
  'Login',
  'Multi user support',
  'Advanced dashboard',
  'Business billing',
  'AI features',
  'Mobile sync',
]

export const expansionStages = [
  {
    title: 'Stage 1',
    summary: 'Better design and clearer business value.',
    items: [
      'Dashboard cards',
      'Upcoming renewals panel',
      'Category breakdown',
    ],
  },
  {
    title: 'Stage 2',
    summary: 'Authentication and per-user data.',
    items: ['Per user accounts', 'Secure user data'],
  },
  {
    title: 'Stage 3',
    summary: 'Business-grade recurring subscription features.',
    items: [
      'Recurring reminders',
      'Email notifications',
      'Multi currency support',
      'Reports',
      'Subscription insights',
    ],
  },
  {
    title: 'Stage 4',
    summary: 'Commercial version and launch layer.',
    items: ['Branding', 'Landing page', 'Pricing', 'Cloud deployment'],
  },
]

export const weeklyRhythm = [
  {
    title: 'Monday to Friday',
    time: '45 to 90 min',
    detail: 'Learn or build one focused slice without multitasking.',
  },
  {
    title: 'Saturday',
    time: 'Review',
    detail: 'Read old code and clean one messy part.',
  },
  {
    title: 'Sunday',
    time: 'Ship or rest',
    detail: 'Build one small improvement or recover for the next streak day.',
  },
]

export const examSprint = [
  {
    range: 'Days 1 to 3',
    title: 'Console Survival',
    focus: [
      'Variables, input and output, if, switch, and methods',
      'Loops, Lists, and basic validation',
      'Calculator, menu app, and list-driven console practice',
    ],
    win: 'You can write a menu-based console app mostly from memory.',
  },
  {
    range: 'Days 4 to 6',
    title: 'Model HasteTrack',
    focus: [
      'Classes, constructors, properties, and validation',
      'Build Subscription with Add, List, Delete, and Search locally',
      'Use fake data and keep everything working in memory first',
    ],
    win: 'Your app structure starts looking like the real exam project.',
  },
  {
    range: 'Days 7 to 9',
    title: 'Persistence and Logic',
    focus: [
      'JSON save and load',
      'DateTime-based renewal logic',
      'Monthly total calculation and local polishing',
    ],
    win: 'The app works locally with persistence before any database risk.',
  },
  {
    range: 'Days 10 to 11',
    title: 'Supabase Only',
    focus: [
      'Create the subscriptions table',
      'Fetch all rows and show them in the app',
      'Add create, update, delete, and simple error handling',
    ],
    win: 'You have real CRUD working and can prove the database integration.',
  },
  {
    range: 'Days 12 to 14',
    title: 'Exam Lockdown',
    focus: [
      'Validation, sorting, category, payment method, active or paused',
      'Add 10 fake subscriptions and rehearse the whole demo',
      'Leave Export CSV as the live coding feature and practice it separately',
    ],
    win: 'You can demo confidently without inventing answers on the spot.',
  },
]

export const sprintRules = [
  'Build while learning. Do not spend days only watching tutorials.',
  'Finish local logic before Supabase. Database bugs are expensive under time pressure.',
  'If a feature does not help the exam demo, cut it immediately.',
  'Explain your code out loud as you build so the exam presentation gets rehearsed too.',
]

export const arenaChallenges = [
  {
    title: 'Switchboard Drill',
    type: 'Concept',
    brief: 'Write a console menu using switch and explain why each case exists.',
  },
  {
    title: 'List Lab',
    type: 'Build',
    brief: 'Store a group of subscriptions in a List and loop through them cleanly.',
  },
  {
    title: 'Object Forge',
    type: 'Model',
    brief: 'Design a Subscription class with constructor, properties, and validation.',
  },
  {
    title: 'Persistence Run',
    type: 'Data',
    brief: 'Serialize subscriptions to JSON and load them back without losing structure.',
  },
  {
    title: 'Renewal Boss',
    type: 'Logic',
    brief: 'Calculate the next renewal date and explain how DateTime drives it.',
  },
  {
    title: 'CRUD Gauntlet',
    type: 'App',
    brief: 'Talk through Add, Edit, Delete, Search, and Monthly Total as one clean flow.',
  },
  {
    title: 'Supabase Relay',
    type: 'Integration',
    brief: 'Explain how fetching, refreshing, and error handling should work in the real app.',
  },
  {
    title: 'CSV Final Form',
    type: 'Live coding',
    brief: 'Narrate the exact export-to-CSV feature you will finish during the exam.',
  },
]

export const rankLadder = [
  { min: 0, title: 'Console Cadet' },
  { min: 250, title: 'Branch Runner' },
  { min: 550, title: 'Loop Technician' },
  { min: 950, title: 'Object Engineer' },
  { min: 1400, title: 'Persistence Pilot' },
  { min: 1850, title: 'Supabase Operator' },
  { min: 2400, title: 'Exam Commander' },
]
