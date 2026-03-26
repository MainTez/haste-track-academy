export const navItems = [
  { id: 'dashboard', label: 'Command Deck', short: 'Deck' },
  { id: 'academy', label: 'Learning OS', short: 'Learn' },
  { id: 'reference', label: 'Reference Vault', short: 'Vault' },
  { id: 'project', label: 'Project Studio', short: 'Studio' },
  { id: 'exam', label: 'Exam Arena', short: 'Arena' },
]

export const sessionModes = [
  {
    minutes: 45,
    label: 'Warm start',
    detail: 'One concept pass, one small build, one cleanup.',
  },
  {
    minutes: 60,
    label: 'Core sprint',
    detail: 'Best balance for school days: build while learning.',
  },
  {
    minutes: 90,
    label: 'Deep run',
    detail: 'Use for project integration, debugging, and demo rehearsals.',
  },
]

export const sprintCalendar = [
  {
    id: 'day-1',
    day: 'Day 1',
    title: 'Variables and Console IO',
    deliverable: 'Calculator with clear prompts and reusable methods.',
    focus: [
      'Variables, string interpolation, parsing input',
      'Write and call small methods instead of one giant Main',
      'Explain every line out loud while typing',
    ],
  },
  {
    id: 'day-2',
    day: 'Day 2',
    title: 'Conditionals and Menus',
    deliverable: 'Menu app with if and switch without copying from a tutorial.',
    focus: [
      'If statements, switch, validation for wrong choices',
      'Loop back to the menu until user exits',
      'Keep method names obvious and small',
    ],
  },
  {
    id: 'day-3',
    day: 'Day 3',
    title: 'Loops and Lists',
    deliverable: 'Subscription list console app with add and list features.',
    focus: [
      'for, foreach, while, List<T>',
      'Number guessing game for loop repetition',
      'Input validation without crashing the app',
    ],
  },
  {
    id: 'day-4',
    day: 'Day 4',
    title: 'Classes and Objects',
    deliverable: 'Subscription class with constructor and properties.',
    focus: [
      'Model real data using a class',
      'Separate app logic from object data',
      'Start naming things like the exam project',
    ],
  },
  {
    id: 'day-5',
    day: 'Day 5',
    title: 'Object CRUD in Memory',
    deliverable: 'Add, list, delete, and search subscriptions locally.',
    focus: [
      'Use List<Subscription> as your in-memory source',
      'Search by name with case-insensitive matching',
      'Keep UI flow simple and reliable',
    ],
  },
  {
    id: 'day-6',
    day: 'Day 6',
    title: 'Validation Pass',
    deliverable: 'Wrong input handling for cost, name, and date fields.',
    focus: [
      'Guard against empty names and invalid cost values',
      'Never trust user input',
      'Make the app fail softly with clear messages',
    ],
  },
  {
    id: 'day-7',
    day: 'Day 7',
    title: 'JSON Save and Load',
    deliverable: 'Save subscriptions to JSON and load them back.',
    focus: [
      'Serialize and deserialize cleanly',
      'Use file paths predictably',
      'Keep save and load in dedicated methods',
    ],
  },
  {
    id: 'day-8',
    day: 'Day 8',
    title: 'Renewal and DateTime Logic',
    deliverable: 'Next renewal date and monthly total calculation.',
    focus: [
      'DateTime parsing and AddMonths',
      'Sum monthly cost clearly',
      'Explain the business logic in plain language',
    ],
  },
  {
    id: 'day-9',
    day: 'Day 9',
    title: 'UI Foundation',
    deliverable: 'Main app window with table, fake data, add/edit/delete actions.',
    focus: [
      'Make the app look real before database work',
      'Use fake data to unblock UI and logic',
      'Keep screen flow close to the exam demo',
    ],
  },
  {
    id: 'day-10',
    day: 'Day 10',
    title: 'Supabase Read',
    deliverable: 'Fetch all subscriptions from Supabase and show them.',
    focus: [
      'Create the table and confirm field names',
      'Set project URL and anon key correctly',
      'Read data first before adding write operations',
    ],
  },
  {
    id: 'day-11',
    day: 'Day 11',
    title: 'Supabase Write',
    deliverable: 'Create, update, and delete with refresh and basic errors.',
    focus: [
      'Full CRUD only',
      'Keep refresh logic obvious',
      'Do not add extra features under pressure',
    ],
  },
  {
    id: 'day-12',
    day: 'Day 12',
    title: 'Polish and Scope Lock',
    deliverable: 'Sorting, category, payment method, active state, validation.',
    focus: [
      'Only polish what supports the demo',
      'Scope freeze after this session',
      'Keep Export CSV unfinished for live coding',
    ],
  },
  {
    id: 'day-13',
    day: 'Day 13',
    title: 'Demo Rehearsal',
    deliverable: 'Full demo run with 10 fake subscriptions and spoken explanations.',
    focus: [
      'Practice why you chose the app',
      'Practice how the database works',
      'Practice renewal logic and total cost explanation',
    ],
  },
  {
    id: 'day-14',
    day: 'Day 14',
    title: 'Live Coding Lockdown',
    deliverable: 'Export CSV explanation and final confidence pass.',
    focus: [
      'Talk through SaveFileDialog and CSV header from memory',
      'Rehearse writing rows and showing success message',
      'Do not make random late changes',
    ],
  },
]

export const academyStations = [
  {
    id: 'console-core',
    badge: 'Track 01',
    title: 'Console Core',
    phase: 'Days 1 to 2',
    mission: 'Build the muscle memory to write small C# apps without tutorial dependence.',
    why: 'If menus, input, and decisions feel shaky, the whole exam project gets slower.',
    checkpoints: [
      'Variables and parsing input',
      'String interpolation and output formatting',
      'If statements and switch menus',
      'Methods for isolated logic',
    ],
    builds: [
      'Calculator',
      'Grade checker',
      'Menu app with repeat loop',
    ],
    traps: [
      'Putting everything in Main',
      'Using copied code you cannot explain',
      'Skipping validation for menu choices',
    ],
    snippet: {
      title: 'Menu loop template',
      code:
        "bool running = true;\n\nwhile (running)\n{\n    Console.WriteLine(\"1. Add subscription\");\n    Console.WriteLine(\"2. View subscriptions\");\n    Console.WriteLine(\"0. Exit\");\n\n    string choice = Console.ReadLine() ?? string.Empty;\n\n    switch (choice)\n    {\n        case \"1\":\n            AddSubscription();\n            break;\n        case \"2\":\n            ViewSubscriptions();\n            break;\n        case \"0\":\n            running = false;\n            break;\n        default:\n            Console.WriteLine(\"Invalid choice. Try again.\");\n            break;\n    }\n}",
    },
  },
  {
    id: 'lists-loops',
    badge: 'Track 02',
    title: 'Lists and Validation',
    phase: 'Days 3 and 6',
    mission: 'Store many items, loop through them, and stop bad input from breaking flow.',
    why: 'Most real app work is data plus repetition. This is where console practice starts to feel like app development.',
    checkpoints: [
      'List<Subscription> usage',
      'for, foreach, and while in the right place',
      'TryParse for numbers and dates',
      'Clear error messages and repeat prompts',
    ],
    builds: [
      'Number guessing game',
      'Subscription list app',
      'Validated add flow',
    ],
    traps: [
      'Using exceptions for normal user mistakes',
      'Index errors when deleting items',
      'Repeating the same validation code everywhere',
    ],
    snippet: {
      title: 'Safe decimal input',
      code:
        "decimal monthlyCost;\n\nwhile (true)\n{\n    Console.Write(\"Monthly cost: \");\n    string input = Console.ReadLine() ?? string.Empty;\n\n    if (decimal.TryParse(input, out monthlyCost) && monthlyCost >= 0)\n    {\n        break;\n    }\n\n    Console.WriteLine(\"Please enter a valid non-negative number.\");\n}",
    },
  },
  {
    id: 'object-model',
    badge: 'Track 03',
    title: 'Objects and CRUD Shape',
    phase: 'Days 4 to 5',
    mission: 'Model subscriptions like a real app and wire local CRUD around them.',
    why: 'Your exam app becomes believable when the data model is clean and the actions fit it.',
    checkpoints: [
      'Subscription class with constructor and properties',
      'Add, List, Delete, Search by name',
      'Separation between UI input and model data',
      'Case-insensitive search',
    ],
    builds: [
      'Subscription class',
      'In-memory CRUD app',
      'Search by name feature',
    ],
    traps: [
      'Making every property public without thinking',
      'Mixing UI prompts into the model class',
      'Deleting by wrong index or missing search result',
    ],
    snippet: {
      title: 'Simple Subscription model',
      code:
        "public class Subscription\n{\n    public string Name { get; set; }\n    public decimal MonthlyCost { get; set; }\n    public DateTime RenewalDate { get; set; }\n    public string Category { get; set; }\n    public string PaymentMethod { get; set; }\n    public bool IsActive { get; set; }\n\n    public Subscription(string name, decimal monthlyCost, DateTime renewalDate)\n    {\n        Name = name;\n        MonthlyCost = monthlyCost;\n        RenewalDate = renewalDate;\n        Category = \"General\";\n        PaymentMethod = \"Card\";\n        IsActive = true;\n    }\n}",
    },
  },
  {
    id: 'persistence-time',
    badge: 'Track 04',
    title: 'Persistence and Time Logic',
    phase: 'Days 7 to 8',
    mission: 'Persist data and calculate renewal behavior without guessing.',
    why: 'Saving, loading, and renewal dates make the project feel like a real utility app instead of a classroom demo.',
    checkpoints: [
      'JSON save and load',
      'DateTime parsing and formatting',
      'Next renewal calculation',
      'Monthly total calculation',
    ],
    builds: [
      'Save to JSON',
      'Load from JSON',
      'Renewal date helper',
    ],
    traps: [
      'Hardcoded file paths you cannot explain',
      'Wrong date parsing because of format mismatch',
      'Not handling missing files gracefully',
    ],
    snippet: {
      title: 'Save and load pattern',
      code:
        "string json = JsonSerializer.Serialize(subscriptions, new JsonSerializerOptions\n{\n    WriteIndented = true\n});\nFile.WriteAllText(filePath, json);\n\nif (File.Exists(filePath))\n{\n    string savedJson = File.ReadAllText(filePath);\n    subscriptions = JsonSerializer.Deserialize<List<Subscription>>(savedJson) ?? new List<Subscription>();\n}",
    },
  },
  {
    id: 'foundation-ui',
    badge: 'Track 05',
    title: 'Foundation App Build',
    phase: 'Day 9',
    mission: 'Make the app feel real before the database gets involved.',
    why: 'A believable interface lowers risk. You can test flows with fake data instead of blocking on backend setup.',
    checkpoints: [
      'Main window with a clear subscription list',
      'Buttons or actions for add, edit, delete',
      'Fake test data in code',
      'Search and total cost visible in the UI',
    ],
    builds: [
      'Main screen',
      'Add or edit form',
      'Delete flow in memory',
    ],
    traps: [
      'Starting with the database before the UI works',
      'Trying to over-design the interface',
      'Building extra pages you do not need for the exam',
    ],
    snippet: {
      title: 'Fake data seed',
      code:
        "var subscriptions = new List<Subscription>\n{\n    new(\"Spotify\", 129, new DateTime(2026, 4, 12)),\n    new(\"Netflix\", 169, new DateTime(2026, 4, 20)),\n    new(\"GitHub\", 99, new DateTime(2026, 5, 1))\n};",
    },
  },
  {
    id: 'supabase-crud',
    badge: 'Track 06',
    title: 'Supabase CRUD',
    phase: 'Days 10 to 11',
    mission: 'Connect the app to real data with the smallest stable set of operations.',
    why: 'This is the highest-risk phase under time pressure, so the target is boring, stable CRUD, nothing more.',
    checkpoints: [
      'Create subscriptions table',
      'Read all subscriptions',
      'Create, update, delete records',
      'Refresh after each operation',
    ],
    builds: [
      'Fetch all subscriptions',
      'Create and update flow',
      'Delete with refresh',
    ],
    traps: [
      'Trying to add authentication before CRUD works',
      'Field names not matching between C# and Supabase',
      'Silent failures without user feedback',
    ],
    snippet: {
      title: 'Minimal table idea',
      code:
        "create table subscriptions (\n    id bigint generated always as identity primary key,\n    name text not null,\n    monthly_cost numeric(10,2) not null,\n    renewal_date date not null,\n    category text,\n    payment_method text,\n    is_active boolean default true\n);",
    },
  },
  {
    id: 'exam-lockdown',
    badge: 'Track 07',
    title: 'Polish and Exam Lockdown',
    phase: 'Days 12 to 14',
    mission: 'Freeze scope, rehearse the demo, and save one safe feature for live coding.',
    why: 'Finishing cleanly beats endless idea drift. This phase is about confidence and explanation, not invention.',
    checkpoints: [
      'Validation and clearer layout',
      'Sorting, category, payment method, active state',
      '10 fake subscriptions for the demo',
      'Export CSV left unfinished on purpose',
    ],
    builds: [
      'Demo rehearsal',
      'Spoken answers prep',
      'CSV live coding plan',
    ],
    traps: [
      'Random last-minute features',
      'Practicing only coding and not the explanation',
      'Forgetting why CSV was left unfinished',
    ],
    snippet: {
      title: 'CSV live coding skeleton',
      code:
        "using SaveFileDialog saveDialog = new();\nsaveDialog.Filter = \"CSV files (*.csv)|*.csv\";\n\nif (saveDialog.ShowDialog() == DialogResult.OK)\n{\n    using StreamWriter writer = new(saveDialog.FileName);\n    writer.WriteLine(\"Name,MonthlyCost,RenewalDate,Category,PaymentMethod,IsActive\");\n\n    foreach (var subscription in subscriptions)\n    {\n        writer.WriteLine($\"{subscription.Name},{subscription.MonthlyCost},{subscription.RenewalDate:yyyy-MM-dd},{subscription.Category},{subscription.PaymentMethod},{subscription.IsActive}\");\n    }\n\n    MessageBox.Show(\"Export completed.\");\n}",
    },
  },
]

export const commandDeck = [
  {
    label: 'Must ship',
    title: 'Stable CRUD over fancy extras',
    detail: 'Add, edit, delete, list, search, renewal, monthly total, Supabase, CSV placeholder.',
  },
  {
    label: 'Do not touch',
    title: 'Notifications, auth, dashboards, AI, mobile',
    detail: 'Every hour spent here lowers the chance you arrive with a finished exam app.',
  },
  {
    label: 'Always explain',
    title: 'What the app does, how the DB works, why CSV is unfinished',
    detail: 'The oral explanation is part of the product. Rehearse while building.',
  },
]

export const referenceVault = [
  {
    id: 'switch-menu',
    category: 'Console',
    title: 'Switch menu template',
    summary: 'Use this whenever you need a repeatable console menu.',
    bullets: [
      'Keep a running bool',
      'Read input as string',
      'Use switch for top-level menu branches',
      'Loop back after every action',
    ],
    code:
      "bool running = true;\n\nwhile (running)\n{\n    Console.WriteLine(\"1. Add\");\n    Console.WriteLine(\"2. Search\");\n    Console.WriteLine(\"0. Exit\");\n\n    string choice = Console.ReadLine() ?? string.Empty;\n\n    switch (choice)\n    {\n        case \"1\":\n            Add();\n            break;\n        case \"2\":\n            Search();\n            break;\n        case \"0\":\n            running = false;\n            break;\n        default:\n            Console.WriteLine(\"Invalid choice.\");\n            break;\n    }\n}",
  },
  {
    id: 'list-search',
    category: 'Collections',
    title: 'Search subscriptions by name',
    summary: 'Simple and explainable search logic for the exam.',
    bullets: [
      'Normalize casing',
      'Use Contains for partial search',
      'Return filtered list or show no-results message',
    ],
    code:
      "string searchTerm = Console.ReadLine() ?? string.Empty;\n\nvar results = subscriptions\n    .Where(s => s.Name.Contains(searchTerm, StringComparison.OrdinalIgnoreCase))\n    .ToList();",
  },
  {
    id: 'monthly-total',
    category: 'Business logic',
    title: 'Monthly total calculation',
    summary: 'Keep the calculation obvious enough to explain in one sentence.',
    bullets: [
      'Filter inactive subscriptions if needed',
      'Sum only the monthly cost field',
      'Format output clearly',
    ],
    code:
      "decimal totalMonthlyCost = subscriptions\n    .Where(s => s.IsActive)\n    .Sum(s => s.MonthlyCost);",
  },
  {
    id: 'renewal-date',
    category: 'DateTime',
    title: 'Next renewal date helper',
    summary: 'Renewal logic should read like business language, not magic.',
    bullets: [
      'Store the current renewal date',
      'Add one month to get next cycle',
      'Format with yyyy-MM-dd when saving or debugging',
    ],
    code:
      "DateTime nextRenewal = subscription.RenewalDate.AddMonths(1);\nConsole.WriteLine($\"Next renewal: {nextRenewal:yyyy-MM-dd}\");",
  },
  {
    id: 'json-io',
    category: 'Persistence',
    title: 'JSON save and load',
    summary: 'Enough to persist the exam version cleanly.',
    bullets: [
      'Serialize list to JSON',
      'Write to file with File.WriteAllText',
      'Deserialize safely with fallback to empty list',
    ],
    code:
      "string json = JsonSerializer.Serialize(subscriptions, new JsonSerializerOptions\n{\n    WriteIndented = true\n});\nFile.WriteAllText(filePath, json);\n\nsubscriptions = JsonSerializer.Deserialize<List<Subscription>>(File.ReadAllText(filePath))\n    ?? new List<Subscription>();",
  },
  {
    id: 'supabase-fields',
    category: 'Supabase',
    title: 'Field mapping cheat sheet',
    summary: 'Keep your C# model and database columns aligned.',
    bullets: [
      'name -> text',
      'monthly_cost -> numeric(10,2)',
      'renewal_date -> date',
      'is_active -> boolean',
    ],
    code:
      "{\n  \"name\": \"Spotify\",\n  \"monthly_cost\": 129,\n  \"renewal_date\": \"2026-04-12\",\n  \"category\": \"Music\",\n  \"payment_method\": \"Card\",\n  \"is_active\": true\n}",
  },
  {
    id: 'folder-tree',
    category: 'Structure',
    title: 'Simple exam folder structure',
    summary: 'Keep the project organized enough to explain quickly.',
    bullets: [
      'Models for data classes',
      'Services for DB or persistence logic',
      'Forms or Views for UI',
      'Helpers for validation and calculations',
    ],
    code:
      "HasteTrack/\n  Models/\n    Subscription.cs\n  Services/\n    SubscriptionService.cs\n    SupabaseService.cs\n  Helpers/\n    ValidationHelper.cs\n    RenewalHelper.cs\n  Forms/\n    MainForm.cs\n    AddEditSubscriptionForm.cs\n  Program.cs",
  },
  {
    id: 'demo-script',
    category: 'Presentation',
    title: 'Demo order',
    summary: 'Use the same order every time so the exam flow feels controlled.',
    bullets: [
      'Open app and explain the purpose',
      'Show list and search',
      'Add subscription and explain validation',
      'Edit and delete',
      'Show next renewal and monthly total',
      'Explain Supabase storage',
      'Mention Export CSV as live coding feature',
    ],
    code:
      "1. Show existing subscriptions\n2. Search by name\n3. Add new subscription\n4. Edit one record\n5. Delete one record\n6. Show total monthly cost\n7. Explain renewal logic\n8. Explain database connection\n9. Mention CSV is prepared for live coding",
  },
]

export const projectStudio = {
  scope: {
    must: [
      'Add subscription',
      'Edit subscription',
      'Delete subscription',
      'View all subscriptions',
      'Search by name',
      'Next renewal date',
      'Total monthly cost',
      'Supabase storage',
      'Export CSV as live coding feature',
    ],
    nice: ['Category', 'Payment method', 'Active or paused'],
    cut: [
      'Notifications',
      'Login',
      'Multi-user support',
      'Advanced dashboards',
      'Business billing',
      'AI features',
    ],
  },
  screens: [
    {
      title: 'Main screen',
      details: [
        'Subscription table or grid',
        'Search box',
        'Total monthly cost label',
        'Add, Edit, Delete, Export buttons',
      ],
    },
    {
      title: 'Add or Edit form',
      details: [
        'Name',
        'Monthly cost',
        'Renewal date',
        'Category',
        'Payment method',
        'Active status',
      ],
    },
    {
      title: 'Error and feedback layer',
      details: [
        'Validation message for wrong input',
        'Success confirmation after save',
        'Friendly message when fetch fails',
      ],
    },
  ],
  databaseFields: [
    { name: 'id', type: 'bigint identity', note: 'Primary key' },
    { name: 'name', type: 'text', note: 'Required' },
    { name: 'monthly_cost', type: 'numeric(10,2)', note: 'Required' },
    { name: 'renewal_date', type: 'date', note: 'Required' },
    { name: 'category', type: 'text', note: 'Optional but useful' },
    { name: 'payment_method', type: 'text', note: 'Optional but useful' },
    { name: 'is_active', type: 'boolean', note: 'Default true' },
  ],
  demoFlow: [
    'Say what problem the app solves: tracking personal subscriptions.',
    'Show all subscriptions in the grid.',
    'Search for a name to prove the filtering works.',
    'Add a new subscription and explain validation.',
    'Edit one subscription and show the updated data.',
    'Delete one subscription and show the refresh.',
    'Explain next renewal date and monthly total logic.',
    'Explain Supabase as the storage layer.',
    'Mention Export CSV is intentionally prepared for live coding.',
  ],
  liveCoding: [
    'Button already exists and calls ExportCsv()',
    'Open SaveFileDialog',
    'Write CSV header',
    'Loop through subscriptions and write rows',
    'Show success message',
  ],
}

export const examQuestions = [
  {
    q: 'Why did you choose this app?',
    a: 'I chose HasteTrack because it solves a real problem, fits the exam scope, and lets me show CRUD, search, calculations, and database work without overcomplicating the project.',
  },
  {
    q: 'Why did you use Supabase?',
    a: 'Supabase gave me a fast cloud database setup so I could focus on CRUD logic and application structure instead of building my own backend infrastructure under time pressure.',
  },
  {
    q: 'How does the renewal logic work?',
    a: 'Each subscription stores a renewal date. I use DateTime operations, typically AddMonths, to calculate the next cycle and display upcoming renewals clearly.',
  },
  {
    q: 'Why is Export CSV missing?',
    a: 'I left one low-risk but useful feature for live coding. Export CSV is easy to explain, valuable to the app, and safe to implement in front of the examiners.',
  },
  {
    q: 'How is the monthly cost calculated?',
    a: 'I sum the MonthlyCost field across the active subscriptions. The logic is simple on purpose so it stays reliable and easy to explain.',
  },
  {
    q: 'What would you improve after the exam?',
    a: 'I would add authentication, reminders, better dashboard views, and more business features, but I cut those from version one to keep the exam app stable.',
  },
]

export const debuggingScenarios = [
  {
    title: 'Delete removes the wrong item',
    symptom: 'The app deletes a different subscription than the one you expected.',
    likelyCause: 'You are using a displayed index that no longer matches the filtered or sorted list.',
    fix: 'Delete by stable ID or selected object, not by temporary UI position.',
  },
  {
    title: 'Supabase save works but UI does not update',
    symptom: 'The record is in the database but still missing in the app.',
    likelyCause: 'You did not refresh the list after create or update.',
    fix: 'Call the fetch method again or update the local collection immediately after the operation succeeds.',
  },
  {
    title: 'Renewal date is wrong by one month',
    symptom: 'The next renewal looks too early or too late.',
    likelyCause: 'The stored date is already the next cycle and you add a month again during display.',
    fix: 'Be clear whether the field stores current renewal date or next renewal date and calculate only once.',
  },
  {
    title: 'JSON load crashes on first app start',
    symptom: 'The app throws an error before any data exists.',
    likelyCause: 'You read a file before checking if it exists.',
    fix: 'Use File.Exists and fall back to an empty list.',
  },
]
