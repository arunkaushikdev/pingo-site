/*
 * The only file you need to edit to run the site.
 * A value left as "" simply hides that button or link. Nothing here is a secret, it is all public.
 */
const CONFIG = {
  siteUrl: "https://arunkaushikdev.github.io/pingo-site/",

  // Is the closed test open for volunteers right now? true shows "Closed test is open".
  testOpen: true,
  testersNeeded: 12,
  // Optional: people who joined but are not on the wall. The wall counts max(this, number of names below).
  testersJoined: 0,

  // STEP 1. A Google Group's join page. Add the group's email as the tester list in Play Console and everyone who joins gets access with no manual adding.
  groupUrl: "https://groups.google.com/g/pingo-closed-testers",
  // STEP 2. A Google Form asking: name, role (student or professional), organisation or college, LinkedIn (optional), and a tick-box "You may show my name on the Wall of Thanks".
  formUrl: "",
  // STEP 3. The "Join on the web" link from Play Console, Testing, Closed testing, Testers. Exists once your closed test is live.
  optInUrl: "https://play.google.com/apps/testing/com.adk.pingo",
  // Where testers report bugs and ideas: a Google Form or a WhatsApp group invite.
  feedbackUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfgLP28_GL95z0B8EOAUnal7x_v35h6gtQnEAOq82mA5hxCmw/viewform",

  contactEmail: "",
  // Digits only with country code, no plus sign, for example 919876543210. Empty hides the WhatsApp button.
  whatsappNumber: "",
  linkedinUrl: "https://www.linkedin.com/in/arundattkaushik",
  facebookUrl: "",
  instagramUrl: "https://www.instagram.com/happylearninghq/",
  xUrl: "https://x.com/CodeNCoffe",


  // Shown on certificates. When the 14 days are done, set the real end date.
  testStart: "",
  testEnd: "",
};

/*
 * The Wall of Thanks. Add a person ONLY after they agreed in the form that their name may be shown.
 * id: short lowercase word with no spaces, used in their certificate link.
 */
const TESTERS = [
  // { id: "riya-s", name: "Riya Sharma", role: "Student", org: "Delhi University", link: "https://www.linkedin.com/in/..." },
];

/*
 * The Updates section. Edit these lists whenever something changes.
 * title: a short line. note: one or two sentences. tag: optional small label, for example "Next build" or "Fixed in 1.0.2".
 */
const UPDATES = {
  // Newest first. date is YYYY-MM-DD. Times are IST. These were fixed while we built and tried the app, before the closed test began.
  fixed: [
    { date: "2026-11-28T21:51:19+05:30", title: "Read aloud looked on when voice reading was off", note: "On a new reminder the Read aloud switch said on even though Voice reading was off in Settings. It now shows the real state, and turning it on there switches voice on for that priority.", tag: "Next build" },
    { date: "2026-11-28T21:48:38+05:30", title: "Save button sat too close to the navigation bar", note: "The Save button on the task sheet now has room above the Android buttons, and the gap between Delete and Save is smaller.", tag: "Next build" },
    { date: "2026-11-28T21:24:00+05:30", title: "Could not pick an exact minute, like 10:02", note: "Time pickers only offered 5 minute steps, so 10:02 became 10:00. You can now type any minute, in Every few hours and everywhere else.", tag: "Next build" },
    { date: "2026-11-19T22:58:41+05:30", title: "Tab labels disappeared on the selected tab", note: "The Upcoming and Done toggle on Home hid the text of the tab you had chosen." },
    { date: "2026-11-19T23:14:58+05:30", title: "Keyboard covered the name and birthday fields", note: "On the welcome tour, the fields now slide up and stay visible above the keyboard." },
    { date: "2026-11-19T23:09:42+05:30", title: "Name and birthday did not show on Home", note: "What you entered in the tour was saved but not shown. The greeting and the birthday reminder now work." },
    { date: "2026-11-19T23:05:38+05:30", title: "Focus timer started one minute late", note: "A 30 minute focus session showed 31 minutes right after you started it." },
    { date: "2026-11-19T23:25:54+05:30", title: "The birthday reminder could not be deleted", note: "Deleting it now turns the yearly reminder off instead of bringing it back. It also stays out of your lists until the day before." },
    { date: "2026-11-19T23:28:30+05:30", title: "The Up next card could not be deleted", note: "Press and hold it, or tap the more button, to open delete and undo." },
    { date: "2026-11-19T23:23:16+05:30", title: "Task cards were too big", note: "Smaller cards, and the priority bar now sits on the left edge, following the curve of the card." },
    { date: "2026-11-19T22:49:29+05:30", title: "Empty Done tab showed nothing", note: "The friendly empty message was being hidden. It shows again." },
    { date: "2026-11-19T16:43:30+05:30", title: "Easier setup on Xiaomi and Poco phones", note: "Pingo asks once to allow Autostart and has shortcuts to the right permission screens." },
    { date: "2026-11-18T10:43:54+05:30", title: "Add task screen did not appear properly", note: "The screen for a new reminder is visible again." },
  ],
  open: [
    { date: "2026-11-28", title: "Lock-screen popup on some Xiaomi (MIUI) phones", note: "We are checking that the full-screen popup shows up reliably. If it does not, open Settings in Pingo, then Make sure reminders arrive, and allow everything listed there.", tag: "Looking into it" },
  ],
  coming: [
    { date: "2026-11-28", title: "Update card inside the app", note: "When a new version is ready, Pingo shows a small card to update and restart, and Settings has a Check for updates button.", tag: "Next build" },
    { date: "2026-11-28", title: "Work days only", note: "Pick the days a daily reminder should come, for example Mon to Fri. Suggested by a tester.", tag: "Next build" },
  ],
};

// Free vs Premium roadmap, shown on the page. free / premium: true = included, false = not included, or a short text.
// Free is supported by small ads. Premium removes the ads and adds power tools. Reminders themselves are always free.
const ROADMAP = [
  { stage: "Available now", rows: [
    { name: "Unlimited reminders, priorities and snooze", free: true, premium: true },
    { name: "Daily and weekly repeat", free: true, premium: true },
    { name: "Voice reading, Pingo speaks the reminder", free: true, premium: true },
    { name: "Templates and adding a task by voice", free: true, premium: true },
    { name: "Home widget, Focus timer and quiet hours", free: true, premium: true },
    { name: "Backup and restore to a file", free: true, premium: true },
    { name: "Progress and streaks", free: true, premium: true },
    { name: "Custom repeat, every N days", free: false, premium: true },
  ] },
  { stage: "Next build", rows: [
    { name: "Work days only, for example Mon to Fri", free: true, premium: true },
    { name: "Update card inside the app", free: true, premium: true },
  ] },
  { stage: "Before public launch", rows: [
    { name: "Ads", free: "Small banner", premium: "No ads" },
  ] },
  { stage: "In 2 to 3 months", rows: [
    { name: "Vacation mode, pause all reminders", free: true, premium: true },
    { name: "Search, tags and lists", free: true, premium: true },
    { name: "Subtasks and checklists", free: true, premium: true },
    { name: "Week and calendar view", free: true, premium: true },
    { name: "Hindi and Hinglish app", free: true, premium: true },
    { name: "Automatic backup to Google Drive", free: false, premium: true },
  ] },
  { stage: "In 4 to 6 months", rows: [
    { name: "Sync across your devices", free: false, premium: true },
    { name: "Location reminders, at home or at work", free: false, premium: true },
    { name: "Advanced repeat, like every 2nd Monday", free: false, premium: true },
    { name: "More voices and voice styles", free: false, premium: true },
    { name: "Themes and custom sounds", free: false, premium: true },
    { name: "Detailed stats and streak history", free: false, premium: true },
    { name: "Shared lists with family", free: false, premium: true },
  ] },
];
