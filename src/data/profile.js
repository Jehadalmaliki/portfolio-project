// All text shown on the About page lives here, so it can be edited in one place.

export const stats = [
  { value: "90%", label: "less regression time at Fastn" },
  { value: "10", label: "QA engineers trained and mentored" },
  { value: "1234", label: "bugs filed" },
  { value: "1st", label: "QA hire at HIGHBASE" },
];

export const services = [
  {
    stage: "automate", // name shown on the pipeline stage
    title: "Test automation",
    text: "I design end-to-end frameworks from scratch and wire them into CI/CD so every release runs the regression suite.",
    tags: ["Playwright", "Karate", "CI/CD"],
  },
  {
    stage: "api", // name shown on the pipeline stage
    title: "API testing",
    text: "I validate REST endpoints, auth flows and edge cases, and test MCP servers used by AI agents.",
    tags: ["Karate", "Postman", "MCP"],
  },
  {
    stage: "load", // name shown on the pipeline stage
    title: "Performance testing",
    text: "I write load and stress tests that find bottlenecks before users do.",
    tags: ["k6", "Load testing"],
  },
  {
    stage: "ai-eval", // name shown on the pipeline stage
    title: "AI quality",
    text: "I evaluate non-deterministic LLM output with automated test suites.",
    tags: ["Promptfoo", "LLM evaluation"],
  },
  {
    stage: "release", // name shown on the pipeline stage
    title: "QA leadership",
    text: "I own quality strategy, release gates and defect management, and I train the team.",
    tags: ["Test planning", "Release readiness", "Mentoring"],
  },
];

export const work = [
  {
    title: "E2E automation framework",
    where: "HIGHBASE",
    caseStudy: "highbase",
    text: "Built the automation framework for a bilingual (Arabic/English) B2B marketplace, adding automated regression coverage where none existed.",
  },
  {
    title: "One-click bug reporter",
    where: "HIGHBASE",
    caseStudy: "highbase",
    text: "A browser extension that captures a screenshot, network logs and console output, then creates and assigns a Jira ticket in one action.",
  },
  {
    title: "Playwright layer over Karate",
    where: "Fastn",
    caseStudy: "fastn",
    text: "Added a Playwright E2E layer on top of the existing Karate API suite, cutting regression testing time by 90%.",
  },
  {
    title: "Automated LLM evaluation",
    where: "Fastn",
    caseStudy: "fastn",
    text: "Introduced Promptfoo to test non-deterministic AI output as part of the release process.",
  },
  {
    title: "Internal training platform",
    where: "HIGHBASE",
    caseStudy: "highbase",
    text: "Built with Next.js and Supabase to onboard new hires and roll out new feature releases across the team.",
  },
];

// Experience as a git history, newest first. `lane` is the path the job
// belongs to (qa or dev); `shape` tells the graph how to draw its line:
// "start" = newest commit of a lane, "end" = oldest, "branch" = the first QA
// job, where the QA lane leaves the dev lane. The hashes are decoration.
export const career = [
  {
    hash: "f4a91c2",
    lane: "qa",
    shape: "start",
    refs: ["HEAD -> qa", "highbase"],
    role: "Quality Assurance Engineer",
    company: "HIGHBASE",
    dates: "Nov 2025 – Present",
    text: "First QA hire. I set up the company's quality function from zero: test planning, automation, defect management and release readiness.",
  },
  {
    hash: "c07e5b8",
    lane: "qa",
    shape: "middle",
    refs: ["fastn/lead"],
    role: "Lead Quality Assurance Engineer",
    company: "Fastn",
    dates: "Jan 2025 – May 2026",
    text: "Led QA for a composable integration platform. Defined the testing methodology, approved or blocked releases on quality gates, and was the QA contact for Dev, Product and Design.",
  },
  {
    hash: "9d3b6aa",
    lane: "qa",
    shape: "branch",
    refs: ["branch: qa"],
    role: "Software QA Engineer",
    company: "Fastn",
    dates: "Jul 2024 – Dec 2024",
    text: "Moved from development into QA. Ran end-to-end tests with Karate across production and QA environments and filed 127 tickets.",
  },
  {
    hash: "5e1f0d4",
    lane: "dev",
    shape: "middle",
    refs: [],
    role: "Software Engineer Intern",
    company: "Fastn",
    dates: "Jan 2024 – Jun 2024",
    text: "Built and shipped the company website UI with the UX/UI team.",
  },
  {
    hash: "2b8c7e1",
    lane: "dev",
    shape: "middle",
    refs: [],
    role: "Student Teaching Assistant",
    company: "Taiz University",
    dates: "Oct 2023 – Oct 2024",
    text: "Mentored junior computer science students and helped with curriculum development.",
  },
  {
    hash: "0a6d3f9",
    lane: "dev",
    shape: "end",
    refs: ["init"],
    role: "Full-stack developer training",
    company: "Manara, Re:Coded, ROWAD",
    dates: "Jan 2022 – Jan 2024",
    text: "Three competitive programs covering React, Node.js and Laravel. I read the code I test.",
  },
];
