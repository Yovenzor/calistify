/** English is the source of truth: every locale must match this shape exactly. */
export const en = {
  nav: {
    features: "Features",
    skillTree: "Skill tree",
    progress: "Progress",
    faq: "FAQ",
    getTheApp: "Get the app",
    downloadTheApp: "Download the app",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    language: "Language",
    back: "Back",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  moves: {
    pullUp: "Pull-up",
    muscleUp: "Muscle-up",
    frontLever: "Front lever",
    pistolSquat: "Pistol squat",
    handstand: "Handstand",
    dragonFlag: "Dragon flag",
    plancheLean: "Planche lean",
    lSit: "L-sit",
    nordicCurl: "Nordic curl",
    archerPushUp: "Archer push-up",
    humanFlag: "Human flag",
    hollowBody: "Hollow body",
    pushUp: "Push-up",
    pikePushUp: "Pike push-up",
    hollowBodyHold: "Hollow body hold",
    dip: "Dip",
  },
  hero: {
    badge: "The calisthenics training log",
    titleLine1: "Every rep recorded.",
    titleLine2: "Every skill unlocked.",
    body: "Calistify turns bodyweight training into a record you can read. Log a session in under a minute, watch personal records fall on their own, and progress through a skill tree from first pull-up to front lever.",
    ctaPrimary: "Get the app",
    ctaSecondary: "See the skill tree",
    fact1: "120+ exercises",
    fact2: "Automatic PRs",
    fact3: "24-skill tree",
    today: "Today",
    sessionName: "Push + Core",
    inProgress: "In progress",
    duration: "Duration",
    minutesShort: "min",
    records: "Records",
    prsCount: "3 PRs",
    streak: "Streak",
    daysCount: "days",
    pullUpPr: "Pull-up PR",
    repsShort: "reps",
  },
  features: {
    eyebrow: "Features",
    title: "Made for how bodyweight athletes actually train",
    description:
      "Strength with no barbell means the numbers are easy to lose. Calistify keeps every rep, hold and progression in one place.",
    items: [
      {
        title: "Log a session in 60 seconds",
        body: "Pick the movement, tap the sets, done. Rep counts, holds and added weight live in one row — no spreadsheets, no guesswork.",
      },
      {
        title: "Records update themselves",
        body: "Every set is scored the moment you save. When a number beats your best, Calistify stamps the PR and keeps the old value for the delta.",
      },
      {
        title: "A skill tree, not a checklist",
        body: "Five tracks, twenty-four skills, each with a real standard. Mark what you are training and watch the tree fill in.",
      },
      {
        title: "Progress you can actually read",
        body: "Weekly volume, streaks and per-exercise bests on one calm dashboard — enough signal to adjust the next block.",
      },
      {
        title: "Built for the bar, not the desk",
        body: "Large tap targets, one-handed input and a layout that survives a phone propped against a water bottle.",
      },
      {
        title: "Your log stays yours",
        body: "No feed, no followers, no comparison game. Just your training history, saved to your account and easy to read back.",
      },
    ],
    steps: [
      {
        title: "Log the work",
        body: "Date, movements, sets. Calistify keeps the interface out of the way so the session is recorded before you cool down.",
      },
      {
        title: "Watch the numbers",
        body: "Volume, streaks and personal records recalculate on save. You always know whether the block is working.",
      },
      {
        title: "Unlock the skill",
        body: "When a standard is met, move the node to mastered and the next tier of the progression opens up in front of you.",
      },
    ],
  },
  skills: {
    eyebrow: "Skill tree",
    title: "Five tracks from first rep to full skill",
    description:
      "Every track is a ladder of standards you can actually test. Train the node in front of you — Calistify keeps the state of the whole tree.",
    progression: (name: string) => `${name} progression`,
    tierLadder: (n: number) => `Tier ${n} ladder`,
    mastered: "Mastered",
    inTraining: "In training",
    locked: "Locked",
    tracks: {
      push: {
        name: "Push",
        description: "From the floor to a full planche.",
        skills: {
          pushup: { name: "Push-up", cue: "3 × 20 clean reps" },
          "diamond-pushup": { name: "Diamond Push-up", cue: "3 × 15 triceps-dominant" },
          "archer-pushup": { name: "Archer Push-up", cue: "3 × 8 per side" },
          "pseudo-planche": { name: "Pseudo Planche Push-up", cue: "Lean forward, hips high" },
          planche: { name: "Full Planche", cue: "Straight body, floating" },
        },
      },
      pull: {
        name: "Pull",
        description: "Bar work up to a front lever.",
        skills: {
          "dead-hang": { name: "Dead Hang", cue: "60 s passive → active" },
          pullup: { name: "Pull-up", cue: "3 × 10 strict reps" },
          "chest-to-bar": { name: "Chest-to-Bar", cue: "Explosive to the sternum" },
          "muscle-up": { name: "Muscle-up", cue: "Transition without a kip" },
          "front-lever": { name: "Front Lever", cue: "Body horizontal, arms locked" },
        },
      },
      handstand: {
        name: "Handstand",
        description: "Balance, then press.",
        skills: {
          "wall-plank": { name: "Wall Plank", cue: "Shoulders stacked" },
          "wall-handstand": { name: "Wall Handstand", cue: "Chest to wall, 30 s" },
          "heel-pull": { name: "Heel Pull-offs", cue: "Find the balance point" },
          "free-handstand": { name: "Free Handstand", cue: "20 s unassisted hold" },
          hspu: { name: "Handstand Push-up", cue: "Full range against the wall" },
        },
      },
      core: {
        name: "Core",
        description: "Hollow positions that carry every skill.",
        skills: {
          "hollow-body": { name: "Hollow Body", cue: "30 s, back flat" },
          "l-sit": { name: "L-Sit", cue: "20 s off the bars" },
          "leg-raise": { name: "Hanging Leg Raise", cue: "Toes to bar, controlled" },
          "dragon-flag": { name: "Dragon Flag", cue: "8 slow negatives" },
          "v-sit": { name: "V-Sit", cue: "Feet above the head" },
        },
      },
      legs: {
        name: "Legs",
        description: "Single-leg strength, landing control.",
        skills: {
          squat: { name: "Squat", cue: "3 × 30 tempo reps" },
          "split-squat": { name: "Bulgarian Split Squat", cue: "3 × 12 per leg" },
          "shrimp-squat": { name: "Shrimp Squat", cue: "3 × 8 per leg" },
          "pistol-squat": { name: "Pistol Squat", cue: "3 × 5 each side" },
          "nordic-curl": { name: "Nordic Curl", cue: "5 strict reps, full range" },
        },
      },
    },
  },
  progress: {
    eyebrow: "Progress",
    title: "Strength you can watch compound",
    description:
      "Calistify scores every set the moment you save it, then rolls the work up into weekly volume, streaks and per-exercise bests.",
    stats: [
      { label: "Weekly volume", suffix: "reps" },
      { label: "Current streak", suffix: "days" },
      { label: "Sessions logged", suffix: "total" },
    ],
    chartTitle: "Weekly volume",
    chartSubtitle: "Total scored reps, last 12 weeks",
    units: { reps: "reps", sec: "sec", perLeg: "per leg" },
    when: { thisWeek: "This week", lastWeek: "Last week", twoWeeksAgo: "2 weeks ago" },
  },
  manifesto: {
    eyebrow: "The method",
    title: "Gravity is the only equipment you need.",
    subtitle:
      "Everything else is record-keeping — and that part should take less than a minute.",
    body: "Calisthenics rewards patience over months, not minutes. Calistify exists so the measuring never gets in the way of the training: write the set down, see the number move, go again.",
    principles: [
      {
        title: "Progressive, not random",
        body: "The same movement, a little harder each week. Calistify keeps the thread so you never restart from memory.",
      },
      {
        title: "Standards, not vibes",
        body: "A skill is either owned or it isn't. Every node in the tree carries a number you can test on any day.",
      },
      {
        title: "Consistency compounds",
        body: "One session is data, twenty is a trend. The streak and the volume curve exist to keep you honest.",
      },
    ],
  },
  compare: {
    eyebrow: "Why Calistify",
    title: "A notebook remembers. Calistify calculates.",
    description:
      "Paper is a fine place to write things down. It just can't tell you when a number is a personal best — or what your last eight weeks actually add up to.",
    notebookTitle: "A plain notebook",
    calistifyTitle: "Calistify",
    notebookItems: [
      "A PR only counts if you remember yesterday's number",
      "Volume and trends live nowhere",
      "Skill standards stay in your head",
      "Finding last month's session means flipping pages",
      "Nothing notices when you skip a week",
    ],
    calistifyItems: [
      "Every set scored against your stored best — automatically",
      "Weekly volume and streaks computed as you log",
      "24 skill standards you can actually test",
      "Your whole history, one scroll away",
      "The record stays honest, even when you don't",
    ],
  },
  anywhere: {
    eyebrow: "Anywhere",
    title: "Built for the bar, the ring and the living-room floor",
    description:
      "Calisthenics doesn't need a gym. Calistify scores whatever surface you train on — the only equipment is you.",
    places: [
      {
        title: "At the park",
        copy: "Bars, rings and parallel handles. Log pull-ups, dips and muscle-up attempts the moment you drop off the bar.",
      },
      {
        title: "At home",
        copy: "A mat and two metres of floor. Push-up ladders, hollow holds and pistol squats count just the same.",
      },
      {
        title: "Travelling",
        copy: "Hotel room, beach, mountain hut — bodyweight standards travel with you, and the streak keeps counting.",
      },
    ],
  },
  faq: {
    title: "Questions, answered",
    items: [
      {
        q: "Do I need equipment?",
        a: "No. Every exercise in Calistify is scored with bodyweight — reps, hold time or optional added weight if you use a vest or belt. A pull-up bar and a pair of rings open up the whole tree, but the floor alone is enough for a first month.",
      },
      {
        q: "How does the automatic PR detection work?",
        a: "Each exercise has a scoring metric: repetitions, hold seconds or added load. When you save a session, Calistify takes the best set of each exercise, compares it with your stored best and promotes it when it beats the number — keeping the old value so you can see the delta.",
      },
      {
        q: "What counts as unlocking a skill?",
        a: "You do. Each skill in the tree carries a concrete standard — a rep count, a hold time or a clean technical test — and you move the node from training to mastered when you hit it. Nothing is awarded for you, which is the point.",
      },
      {
        q: "Can I train with a coach or a program?",
        a: "Yes. Sessions are free-form: name the day, add the movements you were given and record exactly what you did. Calistify reports the outcome without trying to prescribe the input.",
      },
      {
        q: "Is there a feed or social layer?",
        a: "No feed, no followers, no leaderboard. Calistify is a log — the comparison is always against your own history.",
      },
    ],
  },
  footer: {
    badge: "Available now",
    title: "Start your first session today",
    body: "Download it, set up your log in under a minute, and let the PRs stack up on their own.",
    downloadCta: "Download the app",
    guideCta: "Check the user guide",
    tagline:
      "The calisthenics training log that keeps score. Log sessions, track PRs, unlock skills.",
    product: "Product",
    resources: "Resources",
    legal: "Legal",
    userGuide: "User guide",
    getTheApp: "Get the app",
    terms: "Terms of service",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
    copyright: (year: number) => `© ${year} Calistify.`,
  },
  seo: {
    home: {
      title: "Calistify — Calisthenics Training Log",
      description:
        "Calistify is the calisthenics training log: record a session in under a minute, let personal records update themselves and work through a 24-skill tree.",
    },
    guide: {
      title: "Calistify help center — user guide",
      description:
        "How to log sessions, read automatic personal records, use the skill tree and fix the common problems in Calistify.",
    },
    terms: {
      title: "Terms of service — Calistify",
      description:
        "The terms that apply when you use Calistify: what the app is, accounts, health and safety, acceptable use and changes.",
    },
    privacy: {
      title: "Privacy policy — Calistify",
      description:
        "What Calistify collects, how your training data is used, who processes it, and how to export or delete it.",
    },
  },
  help: {
    label: "Help center",
    title: "How can we help?",
    subtitle:
      "Short, practical answers about logging sessions, personal records, the skill tree and your data.",
    search: "Search the guide",
    searchEmpty: "No articles match that search.",
    topics: "Browse by topic",
    allArticles: "All articles",
    articles: (n: number) => `${n} articles`,
    minutes: (n: number) => `${n} min read`,
    onThisPage: "On this page",
    helpful: "Was this page helpful?",
    yes: "Yes",
    no: "No",
    thanks: "Thanks — noted.",
    related: "Related articles",
    previous: "Previous",
    next: "Next",
    openTopics: "Browse topics",
    menu: "Topics",
    closeTopics: "Hide topics",
    feedback: {
      yesTitle: "Great! What worked best for you?",
      noTitle: "Sorry about that — what got in the way?",
      yesOptions: [
        "The guide worked as expected",
        "It was easy to find the information I needed",
        "It was easy to understand the product and features",
        "The documentation is up to date",
      ],
      noOptions: [
        "The answer wasn't here",
        "It was hard to find",
        "The steps didn't work",
        "Something was missing or out of date",
      ],
      comment: "(Optional) Could you share more about your experience?",
      cancel: "Cancel",
      submit: "Submit feedback",
      thanksTitle: "Thanks for your feedback!",
      thanksBody: "It helps us keep the guide useful.",
    },
  },
  site: {
    backToSite: "Back to site",
    lastUpdated: "Last updated",
  },
};

export type Dict = typeof en;
