/**
 * One notebook entry per project. Each entry is written as an experiment: the question,
 * what was built to answer it, the result, and what broke. Figures come from real runs
 * exported to demo-data/<slug>/ (see each FACTS.md) or, for entries without a demo, from
 * Mann's résumé. Nothing here is rounded up or invented.
 */
export type Area = "Markets" | "Quantum" | "Data" | "AI agents";
export type Verdict = "kept" | "rejected" | "mixed" | "open";

export type Project = {
  slug: string;
  title: string;
  /** Year-month the work happened, e.g. "2026-08". */
  date: string;
  area: Area;
  question: string;
  verdict: Verdict;
  /** The answer, in one or two sentences, with the number that settles it. */
  answer: string;
  setup: string[];
  findings: string[];
  /** What failed, what the data can't support, what's synthetic. */
  broke: string[];
  stack: string[];
  /** Listed on the home page's notebook sheet. */
  onSheet?: boolean;
  /** Has a full write-up page (most do; résumé-only entries don't). */
  page?: boolean;
  repo?: string;
  /** Three numbers for the running-watch readout on the entry page: [label, value]. */
  readout?: [string, string][];
};

/** Race words for the project pages, each with its plain meaning. */
export const RACE: Record<Verdict, { word: string; meaning: string }> = {
  kept: { word: "PR", meaning: "Personal record: the idea held up." },
  rejected: { word: "DNF", meaning: "Did not finish: the idea didn't hold up, and the entry says why." },
  mixed: { word: "Hit the wall", meaning: "Partly held up: it worked until a hard test." },
  open: { word: "On course", meaning: "Still running: results are being recorded." },
};

export const VERDICT_LABEL: Record<Verdict, string> = {
  kept: "Held up",
  rejected: "Didn't hold up",
  mixed: "Partly held up",
  open: "Still running",
};

export const PROJECTS: Project[] = [
  {
    slug: "quantum-finance", title: "Quantum portfolio selection and option pricing", date: "2026-12", area: "Quantum", page: true, onSheet: true,
    readout: [["QAE price", "$19.71"], ["Exact price", "$19.70"], ["Error slope", "−0.83"]],
    question: "Can near-term quantum algorithms pick a portfolio and price an option, and what does hardware noise do to the answer?",
    verdict: "mixed",
    answer: "Amplitude estimation priced the option to within a cent of the exact value, with error falling faster than Monte Carlo on a perfect simulator. QAOA mostly learned the budget rule rather than the best portfolio. All runs are simulated; the real IBM hardware run is next.",
    setup: [
      "Portfolio: pick 4 of 8 large caps (AAPL, MSFT, NVDA, JPM, XOM, JNJ, PG, KO) on 2 years of daily returns, written as a QUBO with a penalty proven to keep the best answer within budget. Brute force is the answer key: JPM, XOM, JNJ, KO.",
      "QAOA at depth 1 to 3 on an ideal simulator, then on a noise model of an IBM Heron processor (FakeFez), with transpiler levels 0 to 3, dynamical decoupling, readout correction and zero-noise extrapolation.",
      "Option: a 3-month AAPL call (spot $337.76, strike $340) priced with amplitude estimation built from scratch: a 16-point price distribution, an exact payoff rotation, and a maximum-likelihood fit.",
      "32 automated tests, and a runner for real IBM hardware that is written but not yet run.",
    ],
    findings: [
      "QAOA raised the approximation ratio from 0.847 (random) to 0.938, 0.955 and 0.961 at depths 1 to 3, but among valid 4-stock picks it scored 0.548 to 0.564 against 0.536 for random. It mostly learned the budget, not the best portfolio.",
      "The formulation mattered more than depth: a smaller penalty reached a 0.118 chance of the optimal pick at depth 3 (30 times random), and a constraint-preserving XY mixer kept 100% of samples valid.",
      "Transpiler levels 2 to 3 cut two-qubit gates by 25 to 36% (depth 1: 143 to 92; depth 3: 420 to 315). On the noisy model, zero-noise extrapolation recovered 70% of the noise-induced error at 8 qubits and about 90% at 5 qubits.",
      "Amplitude estimation priced the call at $19.714 ± 0.039 against the exact discretised value of $19.704 (Black-Scholes $20.120; the $0.42 gap is discretisation, not the algorithm).",
      "On a noiseless simulator, error fell with slope −0.83 against −0.50 for Monte Carlo: about 4.7 times lower error at the same 26,200 queries.",
    ],
    broke: [
      "With noise, deeper QAOA did worse: approximation ratio 0.927 at depth 1 and 0.915 at depth 3.",
      "On the noisy model the amplitude-estimation signal was gone by 1,147 two-qubit gates, so the estimator was best at only 400 queries.",
      "Dynamical decoupling slightly hurt every noisy run, likely because the simulator has no crosstalk for it to cancel. That is a simulator limit, not a hardware finding.",
      "Toy sizes on simulators. Nothing here is a hardware result, a speedup in time, or a quantum advantage.",
    ],
    stack: ["Python", "Qiskit", "Qiskit Aer", "Qiskit IBM Runtime", "NumPy", "SciPy", "pytest"],
  },
  {
    slug: "quantflow", title: "QuantFlow", date: "2026-08", area: "Markets", page: true, onSheet: true,
    readout: [["CAGR", "7.02%"], ["SPY CAGR", "13.09%"], ["Sharpe", "0.52"]],
    question: "Does a blend of momentum and mean-reversion beat the S&P 500 once costs and delays are honest?",
    verdict: "rejected",
    answer: "No. 7.02% a year against SPY's 13.09%, 2015 to 2026, after 10 bps a side and a two-session lag. The engine stays; the claim doesn't.",
    setup: [
      "Point-in-time universe (S&P 500 and Nasdaq-100 as they were on each date), so delisted stocks stay in the history.",
      "Two independent sleeves, momentum and mean-reversion, blended through a risk layer into sized, timestamped signals.",
      "Costs on every trade, a two-session execution lag, and one code path shared by backtest and live.",
    ],
    findings: [
      "Blended book: CAGR 7.02%, Sharpe 0.52, max drawdown −31.4%, about 670 orders a year.",
      "SPY over the same window: CAGR 13.09%, Sharpe 0.79, max drawdown −33.7%.",
      "Beta 0.69 and a beta-hedged CAGR of −1.96%: the sleeves were mostly expensive index replication.",
      "The two sleeves' daily returns correlate at 0.66, so the blend diversified less than hoped.",
    ],
    broke: [
      "Price coverage of the historical universe is 77% in 2015, rising to 99.5%; the missing names are mostly delisted losers, so early returns lean optimiztic.",
      "Moving from a one-session to a two-session lag cost about 1.8 points of CAGR. The published README numbers used the easier setting.",
    ],
    stack: ["Python", "pandas", "NumPy", "DuckDB", "exchange_calendars", "pytest"],
  },
  {
    slug: "portfolio-optimizer", title: "Portfolio optimizer and PRISM score", date: "2026-06", area: "Markets", page: true, onSheet: true,
    readout: [["Sharpe before", "0.703"], ["Sharpe after", "0.638"], ["PRISM", "45.9"]],
    question: "Does a max-Sharpe optimizer actually improve a simple three-fund portfolio?",
    verdict: "rejected",
    answer: "Not here. With three funds, a 1/n position cap pinned every weight at a third, and Sharpe fell from 0.703 to 0.638.",
    setup: [
      "A Flask app that reads holdings from a CSV, Excel, PDF, Google Sheet, screenshot (OCR) or typed list and values them at live prices.",
      "Markowitz mean-variance optimization with SciPy (SLSQP): long-only, fully invested, capped per name.",
      "PRISM, a 0–100 risk score averaging diversification, correlation, volatility and concentration over five years.",
    ],
    findings: [
      "Sample 60/20/20 VTI/VXUS/BND: expected return 8.42%, risk 11.98%, Sharpe 0.703.",
      "The optimizer's output equalled equal weight (Sharpe 0.638), worse than doing nothing, because the cap left it no freedom.",
      "PRISM scored 45.9/100. Yahoo returns no sector for ETFs, which zeroes the diversification sub-score.",
      "One five-year download feeds valuation, optimizer and PRISM, so all three describe the same weights.",
    ],
    broke: [
      "The per-name cap is a guard that becomes the answer for small portfolios. It needs to scale with the number of holdings.",
      "ETF sector data is missing at the source, so PRISM under-rates diversified fund portfolios.",
    ],
    stack: ["Python", "Flask", "pandas", "NumPy", "SciPy", "Chart.js"],
  },
  {
    slug: "skyfuel-ai", title: "SkyFuel AI", date: "2026-12", area: "AI agents", page: true, onSheet: true,
    readout: [["MAPE", "4.7%"], ["R²", "0.982"], ["Unseen route", "6.1%"]],
    question: "Can a fast ML model stand in for a physics model of airliner fuel burn?",
    verdict: "mixed",
    answer: "On routes it has seen, 4.7% error. On a held-out route plain XGBoost missed by 64%, so I added a physics-shaped trend underneath it.",
    setup: [
      "930 synthetic A320 flights out of Heathrow, labeled by the OpenAP physics model, phase by phase.",
      "Five features known at dispatch time only. A leakage check raises an error if a later-known feature is requested.",
      "A linear trend plus an XGBoost residual, split by time and by route, explained per flight with SHAP.",
    ],
    findings: [
      "Time split: MAE 168 kg, MAPE 4.7%, R² 0.982. Whole route held out: MAE 211 kg, MAPE 6.1%.",
      "Payload +2 t moved fuel in the physically right direction on 40 of 40 re-flown flights.",
      "The full pipeline (ingest, label, train, audit) runs in about 34 seconds on a laptop.",
    ],
    broke: [
      "Plain XGBoost: 4.3% on the time split, 64.3% on an unseen route. A good test score was hiding a model that couldn't generalize.",
      "Flight-level changes agreed with physics only 69–89% of the time. The data is synthetic and the 'truth' is a physics model, not airline fuel records.",
    ],
    stack: ["Python", "XGBoost", "SHAP", "DuckDB", "OpenAP", "Streamlit"],
  },
  {
    slug: "credit-risk-sql", title: "Credit-risk SQL pipeline", date: "2026-08", area: "Data", page: true,
    readout: [["Clean loans", "40,000"], ["Parse failures", "0"], ["Default rate", "19.3%"]],
    question: "Can every cleaning and risk step on messy loan records live in SQL alone?",
    verdict: "kept",
    answer: "Yes. 41,200 raw rows to 40,000 clean loans, every rate, term and date parsed, defaults by grade from 6.0% (A) to 59.3% (G).",
    setup: [
      "Deduplication with ROW_NUMBER() window functions; string casting, case cleanup and mixed date formats in SQL.",
      "Median income computed in SQL to fill blanks; outliers capped at the 99th percentile.",
      "Python only loads the files and runs the .sql scripts in order; a Tableau workbook reads the result.",
    ],
    findings: [
      "1,200 duplicates removed; 1,576 blank incomes filled with the SQL median ($60,428); 0 parse failures.",
      "Default rate 19.30% overall. Grade G defaults at 9.9× grade A. Small-business loans are riskiest at 28.94%.",
      "60-month loans default at 20.80% against 17.78% for 36-month loans.",
    ],
    broke: [
      "The data is synthetic: the generator plants the grade, purpose and term effects, so the analysis recovers patterns put there on purpose.",
      "A generator bug mislabeled loan terms; found and fixed on 2026-11-20, with the numbers re-run.",
    ],
    stack: ["SQL", "SQLite", "Python", "Tableau", "matplotlib"],
  },
  {
    slug: "whale-tracker", title: "Whale Tracker", date: "2026-09", area: "Data", page: true,
    readout: [["Filings", "153"], ["Holdings", "141,170"], ["Funds", "8"]],
    question: "What do the biggest funds actually own, and where do they agree?",
    verdict: "kept",
    answer: "Built it from raw SEC 13F filings: 153 filings, 141,170 holdings, every quarter-over-quarter move and the overlap between funds.",
    setup: [
      "Ingests 13F filings from SEC EDGAR for any of about 9,400 filers, on demand.",
      "Maps CUSIPs to tickers (OpenFIGI), adds prices and SEC sector codes, all from free sources.",
      "Classifies each position as new, added, reduced, held or exited against the prior quarter.",
    ],
    findings: [
      "Berkshire's June 2026 13F: 29 positions, $299.3B, top 10 = 88.5% of the book.",
      "Bridgewater: 997 positions, 214 new and 210 exited in a single quarter.",
      "Most similar pair by weight: Appaloosa and Tiger Global (cosine 0.49, 9 shared names). No stock is held by all five funds compared.",
    ],
    broke: [
      "13F filings are 45 days late and long-only by design: no shorts, no cash, no non-US holdings.",
      "Free price sources throttle; Yahoo had to be replaced with Cboe for quotes.",
    ],
    stack: ["Next.js", "TypeScript", "SQLite", "SEC EDGAR", "OpenFIGI"],
  },
  {
    slug: "equity-desk", title: "Equity Desk", date: "2026-10", area: "Markets", page: true,
    readout: [["Fiscal years", "5"], ["Bridges passed", "4/4"], ["Tests", "90/90"]],
    question: "Can a research report be generated from free data without hiding where the data is weak?",
    verdict: "mixed",
    answer: "For Microsoft, yes: 5 fiscal years, 4 of 4 accounting bridges passed. For AMD, a calendar defect in SEC data broke the DCF, and the report says so.",
    setup: [
      "Deterministic Python agents gather SEC and market data and route each ticker to one of 30 industry frameworks.",
      "FCFF DCF with bear, base and bull cases, peer multiples, SWOT and ranked review priorities.",
      "Separates missing data from real economic concerns and audits SEC figures against market-data providers.",
    ],
    findings: [
      "MSFT DCF bear/base/bull: $195 / $322 / $542 a share at a 9.3% WACC, against a $503.64 quote.",
      "33 conflicts between SEC and the data provider, all resolved in favor of SEC, which flags the audit for review.",
      "90 of 90 Python tests pass offline. A full report takes about 6 seconds.",
    ],
    broke: [
      "AMD's 52/53-week fiscal periods duplicate against calendar quarter-ends, giving 0% growth and a $18–$30 DCF against a $480 quote. Not shown as a valuation.",
      "The SWOT's weaknesses quadrant came back empty, and it stays empty rather than being filled with guesses.",
    ],
    stack: ["Python", "pandas", "SEC EDGAR", "SQLite", "JavaScript"],
  },
  {
    slug: "stock-multi-agent", title: "Equity research agents", date: "2026-09", area: "AI agents", page: true,
    readout: [["Agents", "16"], ["Orchestrators", "1"], ["Paid APIs", "0"]],
    question: "Can sixteen narrow agents produce a thesis-led report that a person can check line by line?",
    verdict: "kept",
    answer: "Sixteen agents with typed contracts, one orchestrator, a research graph, and a report whose every thesis has a stated falsifier.",
    setup: [
      "Each agent owns one part: financials, valuation, industry, macro, filings, earnings, news, risk, thesis.",
      "DCF with scenarios and sensitivity, peer multiples, five fiscal years, a data-reliability audit.",
      "Runs on free public data with no paid model API.",
    ],
    findings: [
      "Output is a typed research graph, a Markdown report and machine-readable JSON from the same run.",
      "Thesis pillars, debates, catalysts and explicit falsifiers in every report.",
    ],
    broke: ["Free data sources fail quietly; the reliability audit exists because early reports trusted bad numbers."],
    stack: ["Python", "pandas", "yfinance", "SEC EDGAR"],
  },
  {
    slug: "smb-runtime", title: "Small-business agent runtime", date: "2026-11", area: "AI agents", page: true,
    readout: [["Agents", "8"], ["Tests passing", "322/323"], ["Audit rows", "22"]],
    question: "Can AI assistants for small businesses be safe by construction, not by promise?",
    verdict: "kept",
    answer: "Write tools are refused in code and any draft with an unsourced number is blocked before a person sees it. 322 of 323 tests pass.",
    setup: [
      "An event queue, per-tenant context, tool scoping, schema validation, a hash-chained audit log, spend caps and a kill switch.",
      "Eight agents: triage, urgency, slot proposals, reply drafts, reminders, reviews, recurrence, analysis.",
      "Replies are drafted, never sent, until a person approves.",
    ],
    findings: [
      "The number guard blocked \"We are open 10:00 to 19:00 tomorrow\" because the hours weren't in the source facts.",
      "Across four recorded flows the audit chain had 22 rows and verified intact.",
    ],
    broke: [
      "One test fails: a family booking from one phone on the website.",
      "The demo runs on keyword stubs, not a model, so it says nothing about real LLM quality.",
    ],
    stack: ["Python", "FastAPI", "pytest"],
  },
  {
    slug: "travel-advisor", title: "Multi-agent travel advisor", date: "2026-10", area: "AI agents", page: true,
    readout: [["Fixes", "5"], ["Issues left", "0"], ["Model calls", "5"]],
    question: "Can a plan written by language models be checked by code before anyone sees it?",
    verdict: "kept",
    answer: "A deterministic verifier checks every plan; in the recorded run, a repair step made 5 fixes and the verifier then found 0 issues.",
    setup: [
      "An orchestrator runs agents in dependency waves: flights, stays, places, food, conditions in parallel, then a synthesiser.",
      "Flights are scored in Python, not by the model.",
      "A local 7B model, cached search results and no paid API.",
    ],
    findings: ["Repair moved day-one activities after the 12:50 landing and trimmed the day to 6 stops.", "5 model calls, 14,928 tokens, 49 cache hits."],
    broke: ["On a laptop with a 7B model the run took 1,060 seconds. Fine for a demo, slow for a person."],
    stack: ["Python", "Streamlit", "Ollama"],
  },
  {
    slug: "retail-inventory", title: "Retail inventory copilot", date: "2026-10", area: "Data", page: true,
    readout: [["SKUs", "5"], ["Approval rule", "owner"], ["Money", "paise"]],
    question: "Can a small shop's purchasing follow accounting controls without slowing the owner down?",
    verdict: "kept",
    answer: "Separation of duties in code: a manager raises a purchase order, only the owner approves it, and never their own.",
    setup: ["Products, suppliers, purchase orders with approval and partial receiving.", "Money stored as integer paise, never floats.", "Rule-based reorder suggestions that say why."],
    findings: ["A manager's approval attempt returns 403; an over-receipt returns 409.", "Every stock change writes an append-only movement row with the resulting balance."],
    broke: ["The shop, products and suppliers are seed data, not a real store."],
    stack: ["Python", "FastAPI", "SQLite"],
  },
  {
    slug: "ma-strategy", title: "Moving-average crossover on SPY", date: "2026-07", area: "Markets",
    question: "Does a classic trend-following rule earn its keep on ten years of SPY?",
    verdict: "mixed",
    answer: "Measured against buy-and-hold on CAGR, Sharpe, max drawdown and win rate, with lookahead-bias prevention and transaction costs.",
    setup: ["pandas, NumPy and yfinance on 10 years of SPY.", "Signals shifted so a trade never uses the bar it trades on."],
    findings: ["The trade-off showed up in volatile regimes: less drawdown, missed rebounds."],
    broke: [],
    stack: ["Python", "pandas", "NumPy", "matplotlib"],
  },
  {
    slug: "argonaut", title: "Global multi-factor screen", date: "2026-04", area: "Markets",
    question: "Do factor screens hold up across the US, Japan and India?",
    verdict: "kept",
    answer: "Backtested over 9 years: up to 394% cumulative return and a Sharpe ratio of 0.96, built with Bloomberg PORT and Trendlyne.",
    setup: ["A course project for Argonaut Capital Management: screening, portfolio construction and benchmark analysis."],
    findings: [],
    broke: [],
    stack: ["Bloomberg PORT", "Trendlyne", "Excel"],
  },
  {
    slug: "college-finance-hq", title: "College Finance HQ", date: "2026-07", area: "Data",
    question: "Can a student's budget, investing and job search share one dashboard?",
    verdict: "kept",
    answer: "Risk-scored allocations across four investor tiers, recruiting-funnel rates and live market data with automatic fallback between sources.",
    setup: ["Yahoo Finance and Stooq with fallback and 60-second refresh; Chart.js time-series views."],
    findings: [],
    broke: [],
    stack: ["JavaScript", "Chart.js", "REST APIs"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const PAGED = PROJECTS.filter((p) => p.page);

export function fmtMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}
