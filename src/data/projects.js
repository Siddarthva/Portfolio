const projectsData = [
  {
    id: 1,
    title: 'CipherVault – Password Manager',
    description:
      'A local-first, AES-encrypted desktop password manager built with Python and PyQt6. No cloud. No subscriptions. Fully offline.',
    longDescription:
      'CipherVault is a production-grade desktop password manager that keeps everything on your machine. Passwords are encrypted using AES-128 via Fernet with keys derived through PBKDF2-SHA256 at 480,000 iterations — meaning your master password is never stored anywhere. The app ships a clean monochrome UI built entirely in PyQt6 with a modular file structure across screens, dialogs, and widgets. Features include a built-in password generator, a Don\'t Forget notepad for recovery codes and reminders, auto-lock on idle, clipboard auto-clear, and one-click URL launching from any vault entry. Packaged as a standalone Windows .exe via PyInstaller — no Python installation required on the target machine.',
    techStack: ['Python', 'PyQt6', 'SQLite', 'Cryptography', 'PyInstaller'],
    features: [
      'AES-128 encryption with PBKDF2-SHA256 key derivation (480k iterations)',
      'Built-in password generator with length slider and character controls',
      'Don\'t Forget notepad — pin recovery codes, keys, and reminders',
      'Auto-lock after 5 minutes idle, clipboard clears after 30 seconds',
      'One-click URL launch from any vault entry avatar',
      'Packaged as standalone Windows .exe — no Python required',
    ],
    image: '/projects/Ciphervault.png',
    github: 'https://github.com/Siddarthva/CipherVault',
    status: 'Stable',
    creator: 'Siddarth V A',
  },
  {
    id: 2,
    title: 'CodeAtlas – LeetCode Tracker',
    description:
      'A fully client-side LeetCode progression tracker with analytics, streaks, heatmaps, and PDF export. No backend. No signup. Just solve.',
    longDescription:
      'CodeAtlas is a production-grade, zero-backend LeetCode tracker that lives entirely in your browser. Log problems by pasting a LeetCode URL — the name auto-fills from the slug. Every entry is tagged with difficulty and one or more topics, and all charts, streaks, and goal rings update instantly. The dashboard surfaces a daily goal ring, a 90-day consistency heatmap, a streak counter, topic index, and 50 data-driven motivational messages. The Analytics page packs 8 Chart.js visualisations — cumulative growth, daily stacked bars, topic mastery scores, a difficulty trend moving average, weekday productivity, and a topic neglect radar. A "Spread My Data" utility distributes bulk-imported historical problems evenly across past days. Everything is persisted in localStorage — no server, no account, no telemetry — and exportable as a full PDF report via the browser print API.',
    techStack: ['React', 'Tailwind CSS', 'Chart.js', 'localStorage', 'Browser Print API'],
    features: [
      'Paste a LeetCode URL to auto-fill problem name from slug',
      'Daily goal ring, 90-day heatmap, and streak counter on the dashboard',
      '8 Chart.js analytics — growth curve, topic mastery, difficulty trend, weekday productivity',
      'Spread My Data — distributes historical problems 5-per-day across past dates',
      'Full PDF report export via browser print API with @media print CSS',
      'Zero backend — all data in localStorage, works fully offline after first load',
    ],
    image: '/projects/Codeatlas.png',
    github: 'https://github.com/Siddarthva/CodeAtlas',
    status: 'Beta',
    creator: 'Siddarth V A',
  },
];

export default projectsData;
