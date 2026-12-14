// All text shown on the About page lives here, so it can be edited in one place.

export const stats = [
  { value: "90%", label: "less regression time at Fastn" },
  { value: "10", label: "QA engineers trained and mentored" },
  { value: "127", label: "bugs filed in my first six months" },
  { value: "1st", label: "QA hire at HIGHBASE" },
];

export const services = [
  {
    title: "Test automation",
    text: "I design end-to-end frameworks from scratch and wire them into CI/CD so every release runs the regression suite.",
    tags: ["Playwright", "Karate", "CI/CD"],
  },
  {
    title: "API testing",
    text: "I validate REST endpoints, auth flows and edge cases, and test MCP servers used by AI agents.",
    tags: ["Karate", "Postman", "MCP"],
  },
  {
    title: "Performance testing",
    text: "I write load and stress tests that find bottlenecks before users do.",
    tags: ["k6", "Load testing"],
  },
  {
    title: "AI quality",
    text: "I evaluate non-deterministic LLM output with automated test suites.",
    tags: ["Promptfoo", "LLM evaluation"],
  },
  {
    title: "QA leadership",
    text: "I own quality strategy, release gates and defect management, and I train the team.",
    tags: ["Test planning", "Release readiness", "Mentoring"],
  },
];

export const work = [
  {
    title: "E2E automation framework",
    where: "HIGHBASE",
    text: "Built the automation framework for a bilingual (Arabic/English) B2B marketplace, adding automated regression coverage where none existed.",
  },
  {
    title: "One-click bug reporter",
    where: "HIGHBASE",
    text: "A browser extension that captures a screenshot, network logs and console output, then creates and assigns a Jira ticket in one action.",
  },
  {
    title: "Playwright layer over Karate",
    where: "Fastn",
    text: "Added a Playwright E2E layer on top of the existing Karate API suite, cutting regression testing time by 90%.",
  },
  {
    title: "Automated LLM evaluation",
    where: "Fastn",
    text: "Introduced Promptfoo to test non-deterministic AI output as part of the release process.",
  },
  {
    title: "Internal training platform",
    where: "HIGHBASE",
    text: "Built with Next.js and Supabase to onboard new hires and roll out new feature releases across the team.",
  },
];

export const experience = [
  {
    company: "HIGHBASE",
    place: "Bahrain · Remote",
    roles: [
      {
        title: "Quality Assurance Engineer",
        dates: "Nov 2025 – Present",
        text: "First QA hire. I set up the company's quality function from zero: test planning, automation, defect management and release readiness.",
      },
    ],
  },
  {
    company: "Fastn",
    place: "Austin, Texas · Remote",
    roles: [
      {
        title: "Lead Quality Assurance Engineer",
        dates: "Jan 2025 – May 2026",
        text: "Led QA for a composable integration platform. Defined the testing methodology, approved or blocked releases on quality gates, and was the QA contact for Dev, Product and Design.",
      },
      {
        title: "Software QA Engineer",
        dates: "Jul 2024 – Dec 2024",
        text: "Ran end-to-end tests with Karate across production and QA environments and filed 127 tickets.",
      },
      {
        title: "Software Engineer Intern",
        dates: "Jan 2024 – Jun 2024",
        text: "Built and shipped the company website UI with the UX/UI team.",
      },
    ],
  },
  {
    company: "Taiz University",
    place: "Taiz, Yemen",
    roles: [
      {
        title: "Student Teaching Assistant",
        dates: "Oct 2023 – Oct 2024",
        text: "Mentored junior computer science students and helped with curriculum development.",
      },
    ],
  },
  {
    company: "Manara, Re:Coded, ROWAD Coding Academy",
    place: "Remote and Sana'a, Yemen",
    roles: [
      {
        title: "Full-stack developer training",
        dates: "Jan 2022 – Jan 2024",
        text: "Three competitive programs covering React, Node.js and Laravel. I read the code I test.",
      },
    ],
  },
];
