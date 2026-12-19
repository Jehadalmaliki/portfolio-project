import fastnImage from "../assets/images/fastn.jpg";
import highbaseImage from "../assets/images/highbase.jpg";

export const caseStudies = [
  {
    slug: "fastn",
    company: "Fastn",
    title: "Adding browser coverage to an API test suite",
    role: "QA Engineer → Lead Quality Assurance Engineer",
    period: "Jul 2024–May 2026",
    image: fastnImage,
    imageAlt: "Fastn website screenshot",
    site: "https://fastn.ai",
    summary:
      "I added a Playwright end-to-end layer to Fastn’s existing Karate API suite. The work reduced regression testing time by 90%.",
    context:
      "Fastn is a composable integration platform. I had an existing Karate API suite to build on and had run Karate end-to-end tests across QA and production environments.",
    contributions: [
      "Added Playwright browser tests alongside the existing Karate API tests.",
      "Defined the testing methodology and used quality gates to approve or block releases while leading QA.",
      "Introduced Promptfoo to evaluate non-deterministic AI output in the release process.",
    ],
    result:
      "Adding Playwright browser coverage to the Karate suite cut regression testing time by 90%.",
    resultLabel: "Less regression testing time",
    resultValue: "90%",
    tools: ["Playwright", "Karate", "Promptfoo"],
  },
  {
    slug: "highbase",
    company: "HIGHBASE",
    title: "Building a QA function from the first hire",
    role: "Quality Assurance Engineer",
    period: "Nov 2025–present",
    image: highbaseImage,
    imageAlt: "HIGHBASE website screenshot",
    site: "https://highbasemarket.com",
    summary:
      "As HIGHBASE’s first QA hire, I set up test planning, automation, defect management and release readiness for its bilingual B2B marketplace.",
    context:
      "The marketplace serves Arabic and English users. When I joined, it had no automated regression coverage, so QA needed both a working process and an end-to-end framework.",
    contributions: [
      "Built the end-to-end automation framework and added automated regression coverage.",
      "Created a browser extension that captures a screenshot, network logs and console output, then creates and assigns a Jira ticket in one action.",
      "Built an internal training platform with Next.js and Supabase for onboarding and feature releases.",
    ],
    result:
      "HIGHBASE gained automated regression coverage where none existed, alongside test planning, defect management and release readiness practices.",
    resultValue: "1st",
    resultLabel: "QA hire at HIGHBASE",
    tools: ["End-to-end automation", "Jira", "Next.js", "Supabase"],
  },
];
