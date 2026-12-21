/**
 * Facts about Mann, from the December 2026 CV and his own answers.
 * Phone number intentionally left out of everything public.
 */
export const ME = {
  name: "Mann Patel",
  email: "mhpatel1836@gmail.com",
  linkedin: "https://www.linkedin.com/in/mannpatel1836/",
  linkedinLabel: "linkedin.com/in/mannpatel1836",
  github: "https://github.com/moneyworksmann",
  githubLabel: "github.com/moneyworksmann",
  headline: "I test finance ideas in code.",
  sub: "Then I write down the result, especially when it loses.",
  description:
    "Mann Patel studies finance and accounting at Rutgers and starts an M.S. in Quantitative Finance in January 2027. A notebook of experiments in markets, data, AI and quantum computing, each with what held up and what didn't.",
};

export const EDUCATION = [
  { school: "Rutgers University", degree: "M.S., Quantitative Finance", when: "Jan 2027 – Dec 2027", where: "Newark, NJ" },
  { school: "Rutgers University", degree: "B.S., Finance and Accounting", when: "Aug 2023 – Dec 2026", where: "New Brunswick, NJ", note: "GPA 3.7" },
];

export const COURSEWORK = ["Portfolio Theory", "Investment Analysis", "Corporate Finance", "Quantitative Methods for Financial Engineering", "Audit Analytics"];

export const EXPERIENCE = [
  {
    org: "Rutgers Business School", role: "Teaching Assistant, Intermediate Accounting 2", when: "Jan 2026 – present", where: "Piscataway, NJ",
    points: [
      "Design exams with the professor and support day-to-day class operations.",
      "Lead tutoring sessions for groups of up to 10 students and support the class during lectures.",
    ],
  },
  {
    org: "Rutgers Student Affairs", role: "Business Office Assistant", when: "May – Aug 2026", where: "New Brunswick, NJ",
    points: [
      "Extracted and maintained financial records in Oracle, reconciled them in Excel and visualized spending, budget variances and transaction patterns in Tableau.",
      "Moved daily financial reporting from manual work to Tableau dashboards fed from Oracle and Excel.",
    ],
  },
];

/** Earlier teaching and service, kept because explaining things is part of the work. */
export const TEACHING = [
  { what: "Teaching Assistant, Intermediate Accounting 2", where: "Rutgers Business School", when: "2026 – present", text: "Exam design with the professor; group tutoring for up to 10 students." },
  { what: "Peer tutor, Calculus and Economics", where: "Rutgers Learning Center", when: "2024 – 2025", text: "Group sessions built around problems, quizzes and exam prep." },
  { what: "VITA tax volunteer", where: "Beta Alpha Psi", when: "2025", text: "Prepared and e-filed returns for 50+ households and explained the credits they qualified for." },
];

export const SKILLS = {
  Languages: ["Python", "SQL (SQLite, DuckDB, MySQL, Postgres)", "TypeScript", "R", "HTML/CSS"],
  "Data and ML": ["pandas", "NumPy", "SciPy", "scikit-learn", "XGBoost", "SHAP", "Qiskit"],
  Tools: ["Git and GitHub", "Tableau", "Oracle EPBCS", "Bloomberg Terminal", "Excel", "IDEA", "UiPath"],
};

/** What's next in the notebook. Plans, labeled as plans. */
export const NEXT = [
  { q: "Run the QAOA portfolio study on a real IBM quantum processor", note: "Simulator and noisy-model results are done; the hardware run needs an IBM Quantum account." },
  { q: "Fix the optimizer's position cap so it scales with the number of holdings", note: "The bug behind the portfolio optimizer's worse-than-nothing result." },
  { q: "Replace QuantFlow's sleeves with something that isn't index replication", note: "A beta-hedged CAGR of −1.96% says the current signals add no edge." },
  { q: "Start the M.S. in Quantitative Finance", note: "January 2027, Rutgers Newark." },
];
