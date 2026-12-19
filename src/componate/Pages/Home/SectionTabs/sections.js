import { useEffect, useState } from "react";

// The sections of the home page, in page order. `code` is what the
// console panel "types" when you reach that section.
export const sections = [
  {
    id: "top",
    label: "index.page",
    code: ["const qa = {", '  name: "Jehad",', '  role: "QA Lead",', "};"],
  },
  {
    id: "about",
    label: "about.section",
    code: ["qa.mentored = 10;", 'qa.regression -= "90%";', "qa.bugsFiled += 1234;"],
  },
  {
    id: "what-i-do",
    label: "skills.section",
    code: ["qa.use([", '  "playwright",', '  "karate",', '  "k6",', '  "promptfoo",', "]);"],
  },
  {
    id: "work",
    label: "work.section",
    code: ["while (bugs.exist()) {", "  qa.find();", "  qa.report();", "  qa.retest();", "}"],
  },
  {
    id: "case-files",
    label: "cases.section",
    code: [
      'cases.open("fastn");',
      'regression.time -= "90%";',
      'cases.open("highbase");',
      "qa.firstHire = true;",
    ],
  },
  {
    id: "experience",
    label: "experience.section",
    code: ["release.ship({", "  tested: true,", "  by: qa.name,", "});"],
  },
  {
    id: "contact",
    label: "contact.section",
    code: ['ticket.open("QA-1235");', "ticket.assign(qa);", "// say hello"],
  },
];

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    return;
  }
  // The section is not on the page yet (Contact waits until the Experience
  // history has been shown). Go to the end of the page, which completes
  // Experience, then carry on to the section once it appears.
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  let tries = 0;
  const wait = setInterval(() => {
    const late = document.getElementById(id);
    if (late) late.scrollIntoView({ behavior: "smooth" });
    if (late || ++tries > 40) clearInterval(wait);
  }, 150);
}

// Index of the section currently on screen (the last one whose top has
// passed 40% of the window height).
export function useActiveSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((section, i) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}
