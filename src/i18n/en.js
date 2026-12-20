// Every piece of interface text, in English. The Arabic file (ar.js) has
// the same keys. The longer content (services, work, career, case studies)
// is in src/data.
export default {
  hero: {
    kicker: "QA Lead · SDET",
    name: "Jehad Almuliki",
    title: { pre: "I", word: "break", post: "software", line2: "before users do." },
    sentence:
      "I build test automation, lead QA teams and decide when a release is ready to ship.",
    subtitleLead: "I make sure your product is…",
    adjectives: ["tested", "reliable", "shippable"],
  },
  nav: {
    works: "Works",
    about: "About",
    backToTop: "Back to top",
    home: "← Home",
    whatIDo: "What I do",
    work: "Work",
    experience: "Experience",
  },
  bugs: {
    caughtWith: (skill) => `✓ caught with ${skill}`,
    all: "✓ all bugs caught. ready to ship",
    start: "catch the bugs: click one",
    count: (caught, total) => `bugs caught: ${caught}/${total}`,
  },
  // The project cards in the hero, in the same order as in ProjectStack.
  projects: [
    {
      role: "Lead QA Engineer · 2024 – 2026",
      text: "Led QA for an integration platform. A Playwright layer over the Karate API suite cut regression time by 90%.",
      links: ["Inspect case", "Website"],
    },
    {
      role: "QA Engineer · 2025 – Present",
      text: "First QA hire for a bilingual B2B marketplace. Built the E2E automation framework from scratch.",
      links: ["Inspect case", "Website"],
    },
    {
      role: "Full-stack team project",
      text: "An online therapy booking platform, built with a team of developers.",
      links: ["Demo", "GitHub"],
    },
  ],
  projectAlt: (name) => `${name} website`,
  about: {
    heading: "About me",
    headline: "I break software before users do.",
    now: "now",
    ex: "ex",
    path: ["QA Lead @HIGHBASE", "Lead QA @Fastn", "Full-stack developer"],
    lead1: "I'm a QA Lead & SDET based in Taiz, Yemen.",
    lead2:
      "I came to QA from development, and that is my strength: I read the code I test, I build the automation myself, and I lead the team that ships it.",
    running: "running…",
    passed: (n) => `${n} passed`,
    failed: "0 failed",
    progress: (passed, total) => `${passed} of ${total} passed`,
    scrollHint: "scroll to run the next test ↓",
  },
  headings: {
    whatIDo: "What I do",
    work: "Selected QA work",
    cases: "Case files",
    experience: "Experience",
  },
  stage: "stage",
  inspect: (where) => `Inspect ${where} case file ↓`,
  cases: {
    count: "case",
    preview: (company) => `Preview · visit ${company} ↗`,
    merged: "⑂ Merged",
    mergedInto: (n) => `merged ${n} commits into`,
    whereStarted: "@@ where it started @@",
    whatAdded: "@@ what I added @@",
    result: "Result",
    previous: "Previous case",
    next: "Next case",
  },
  contact: {
    open: "Open",
    assigned: "Assigned",
    nobody: "assignee: nobody yet",
    assignee: "assignee: Jehad Almuliki",
    title: "Bugs on your radar?",
    title2: "Let’s talk.",
    assign: "Assign to Jehad",
    assignDone: "Assigned. Email opened",
    note: (n) => `${n} bugs detected. No QA lead assigned.`,
    noteDone: "QA lead found. Bugs cleared.",
    cv: "Download CV",
    notGmail: "Not on Gmail?",
    mailApp: "Open your mail app",
    orWrite: "or write to",
    copy: "copy",
    copied: "✓ copied",
    subject: "QA-1235: we need a QA lead",
    body: "Hi Jehad,\n\nI saw your portfolio and would like to talk about ",
  },
  switcher: {
    theme: "Colour theme",
    themes: { dark: "Dark theme", light: "Light theme", pink: "Pink theme" },
    // The button shows the language you would switch TO.
    other: "AR",
    otherLabel: "Switch to Arabic",
  },
};
