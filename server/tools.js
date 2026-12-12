const ROLE_KEYWORDS = {
  "software engineer": [
    "python", "java", "typescript", "react", "node", "aws", "docker",
    "kubernetes", "microservices", "ci/cd", "sql", "rest", "system design", "git",
  ],
  "data engineer": [
    "python", "sql", "spark", "airflow", "snowflake", "databricks", "aws",
    "kafka", "dbt", "etl", "redshift", "terraform", "bigquery", "data modeling",
  ],
  "cloud": [
    "aws", "azure", "gcp", "terraform", "kubernetes", "docker", "iam",
    "networking", "ci/cd", "ansible", "linux", "serverless", "finops", "security",
  ],
  "devops": [
    "kubernetes", "docker", "terraform", "jenkins", "github actions", "aws",
    "prometheus", "grafana", "linux", "python", "bash", "helm", "argocd", "sre",
  ],
  "ai": [
    "python", "pytorch", "tensorflow", "llm", "rag", "transformers", "mlops",
    "scikit-learn", "aws", "docker", "vector", "fine-tuning", "nlp", "sql",
  ],
  "cybersecurity": [
    "siem", "splunk", "crowdstrike", "zero trust", "soc", "iam", "cloud security",
    "nist", "iso 27001", "penetration testing", "firewall", "palo alto", "incident response",
  ],
  "sap": [
    "s/4hana", "abap", "fico", "mm", "sd", "bw/4hana", "fiori", "btp",
    "integration", "idoc", "sap basis", "migration", "erp",
  ],
  "salesforce": [
    "apex", "lwc", "visualforce", "soql", "sales cloud", "service cloud",
    "flows", "integration", "rest", "mulesoft", "cpq", "admin",
  ],
};

function getKeywordsForRole(role = "") {
  const lower = role.toLowerCase();
  for (const [key, list] of Object.entries(ROLE_KEYWORDS)) {
    if (lower.includes(key)) return list;
  }
  return ROLE_KEYWORDS["software engineer"];
}

export function analyzeAtsScore(resumeText = "", targetRole = "Senior Software Engineer") {
  const text = resumeText.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const keywords = getKeywordsForRole(targetRole);

  const matched = keywords.filter((kw) => lower.includes(kw));
  const missing = keywords.filter((kw) => !lower.includes(kw)).slice(0, 6);

  const hasMetrics = /(\d+%|\$\d+|\d+x|\d+\+|\b\d{2,}\b)/.test(text);
  const hasActionVerbs = /(architected|built|led|designed|engineered|scaled|optimized|reduced|delivered|migrated|implemented|automated)/i.test(text);
  const hasSections = /(experience|skills|education|projects|summary)/i.test(text);

  let score = 46;
  score += Math.min(26, Math.round((matched.length / Math.max(1, keywords.length)) * 34));
  if (hasMetrics) score += 10;
  if (hasActionVerbs) score += 8;
  if (hasSections) score += 5;
  if (words.length >= 120) score += 5;
  score = Math.max(38, Math.min(96, score));

  const verdict =
    score >= 82
      ? "Strong ATS Alignment — Ready for High-Tier US Tech Pipelines"
      : score >= 68
        ? "Solid Foundation — Targeted Keyword & Metric Tuning Recommended"
        : "Needs Structural Optimization — High Risk of Early ATS Filtering";

  const strengths = [];
  if (matched.length >= 4) {
    strengths.push(`Strong domain keyword signal (${matched.slice(0, 5).join(", ")}) for ${targetRole}.`);
  } else {
    strengths.push("Readable plain-text structure that modern ATS parsers can index cleanly.");
  }
  if (hasMetrics) {
    strengths.push("Includes quantified impact figures that improve recruiter shortlist velocity.");
  }
  if (hasActionVerbs) {
    strengths.push("Uses ownership-oriented engineering verbs aligned with US hiring bar.");
  }
  if (strengths.length < 2) {
    strengths.push("Clear baseline career narrative ready to be expanded with role-specific deliverables.");
  }

  const improvements = [];
  if (!hasMetrics) {
    improvements.push("Add quantified metrics to 70%+ of bullets (latency reduced, $ saved, throughput scaled).");
  }
  if (!hasActionVerbs) {
    improvements.push("Lead every bullet with strong impact verbs (Architected, Scaled, Automated, Reduced).");
  }
  if (missing.length > 0) {
    improvements.push(`Weave high-priority ${targetRole} keywords naturally into recent role bullets.`);
  }
  if (words.length < 150) {
    improvements.push("Expand technical scope, production scale, and cross-functional impact per role.");
  }

  const recruiter_tips = [
    "Place a concise 3-line executive positioning summary directly under your header matching the target JD title.",
    "Mirror the exact skill taxonomy in your core competencies block (Cloud, Languages, Data, Architecture).",
    "Keep formatting single-column with standard section headers so Workday, Greenhouse, and Lever parse 100% accurately.",
  ];

  return {
    score,
    verdict,
    strengths,
    improvements,
    missing_keywords: missing,
    recruiter_tips,
  };
}

export function calculateSalary({
  role = "Data Engineer",
  years_experience = 5,
  location = "New York, NY",
  skills = "",
}) {
  const r = String(role).toLowerCase();
  const loc = String(location).toLowerCase();
  const yrs = Math.max(0, Math.min(25, Number(years_experience) || 0));

  let base = 115000;
  if (r.includes("ai") || r.includes("ml") || r.includes("machine learning")) base = 148000;
  else if (r.includes("architect") || r.includes("principal") || r.includes("staff")) base = 160000;
  else if (r.includes("data engineer") || r.includes("data scientist")) base = 132000;
  else if (r.includes("devops") || r.includes("sre") || r.includes("cloud")) base = 135000;
  else if (r.includes("cyber") || r.includes("security")) base = 134000;
  else if (r.includes("sap") || r.includes("workday") || r.includes("salesforce")) base = 128000;
  else if (r.includes("software") || r.includes("full stack") || r.includes("backend")) base = 130000;

  // Experience adjustment
  base += Math.min(yrs, 12) * 6500;

  // Location multiplier
  let locMult = 1.0;
  if (/(san francisco|bay area|silicon valley|palo alto|seattle|new york|nyc|manhattan)/i.test(loc)) {
    locMult = 1.18;
  } else if (/(boston|austin|washington|dc|los angeles|chicago|new jersey|nj)/i.test(loc)) {
    locMult = 1.07;
  } else if (/(dallas|atlanta|denver|charlotte|remote)/i.test(loc)) {
    locMult = 1.0;
  }

  // Premium skills boost
  const skillCount = String(skills)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean).length;
  const skillBoost = Math.min(skillCount, 6) * 2500;

  const base_median = Math.round((base * locMult + skillBoost) / 1000) * 1000;
  const base_min = Math.round((base_median * 0.87) / 1000) * 1000;
  const base_max = Math.round((base_median * 1.16) / 1000) * 1000;
  const total_comp_min = Math.round((base_min * 1.12) / 1000) * 1000;
  const total_comp_max = Math.round((base_max * 1.32) / 1000) * 1000;

  return {
    base_min,
    base_max,
    base_median,
    total_comp_min,
    total_comp_max,
    market_insight: `Demand for ${role} professionals with ${yrs}+ years of experience in ${location} remains resilient across Fortune 500 financial services, enterprise SaaS, and hyperscale cloud teams. Candidates with verified production architecture and direct hiring-manager positioning consistently clear the upper quartile.`,
    top_paying_companies: [
      "Amazon / AWS",
      "Microsoft",
      "JPMorgan Chase",
      "Goldman Sachs",
      "Databricks",
      "Stripe",
      "Snowflake",
      "Capital One",
    ],
    negotiation_tips: [
      "Anchor discussions on Total Compensation (Base + Annual Bonus + Sign-on + RSU), not base salary alone.",
      "Always build 2+ competing final-round loops to unlock $18K–$35K in sign-on and band flexibility.",
      "For H1B/OPT candidates, verify prevailing wage level (Level II/III) early so compensation aligns cleanly with LCA filings.",
    ],
  };
}

export function analyzeJobMatch(resumeText = "", jobDescription = "") {
  const stopWords = new Set([
    "the", "and", "for", "with", "that", "this", "from", "your", "will", "have",
    "are", "our", "you", "work", "team", "role", "experience", "years", "using",
    "into", "across", "strong", "ability", "skills", "about", "their", "other",
  ]);

  const extractTerms = (str) =>
    [
      ...new Set(
        str
          .toLowerCase()
          .replace(/[^a-z0-9+#./\s-]/g, " ")
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !stopWords.has(w))
      ),
    ];

  const resumeTerms = new Set(extractTerms(resumeText));
  const jdTerms = extractTerms(jobDescription);

  const techDict = [
    "python", "java", "javascript", "typescript", "react", "node", "aws", "azure", "gcp",
    "sql", "spark", "airflow", "snowflake", "databricks", "kafka", "docker", "kubernetes",
    "terraform", "ci/cd", "microservices", "rest", "graphql", "linux", "git", "agile",
    "sap", "salesforce", "workday", "pytorch", "tensorflow", "llm", "cybersecurity", "splunk",
    "etl", "dbt", "redshift", "bigquery", "scala", "go", "c++", "angular", "nextjs", "postgres",
  ];

  const jdTech = techDict.filter((t) => jobDescription.toLowerCase().includes(t));
  const matching_skills = jdTech.filter((t) => resumeText.toLowerCase().includes(t));
  const gaps = jdTech.filter((t) => !resumeText.toLowerCase().includes(t));

  // Fallback general overlap if JD has few known tech terms
  const generalMatches = jdTerms.filter((t) => resumeTerms.has(t));
  const techRatio = jdTech.length > 0 ? matching_skills.length / jdTech.length : 0.65;
  const generalRatio = jdTerms.length > 0 ? generalMatches.length / Math.min(jdTerms.length, 40) : 0.5;

  const match_score = Math.max(
    42,
    Math.min(95, Math.round(techRatio * 65 + Math.min(1, generalRatio) * 30 + 5))
  );

  const verdict =
    match_score >= 80
      ? "High Compatibility — Prioritize Direct Hiring-Manager Outreach"
      : match_score >= 65
        ? "Competitive Match — Tailor Top 6 Bullets Before Applying"
        : "Moderate Match — Close Core Skill Gaps & Reframe Relevant Projects";

  return {
    match_score,
    verdict,
    matching_skills:
      matching_skills.length > 0
        ? matching_skills.map((s) => s.toUpperCase())
        : generalMatches.slice(0, 6),
    gaps:
      gaps.length > 0
        ? gaps.slice(0, 6).map((s) => s.toUpperCase())
        : ["Domain-specific metrics", "Target title alignment in summary"],
    recommended_actions: [
      "Mirror the job description's exact core stack and architectural terminology in your top two roles.",
      "Quantify scale (records/sec, cloud cost reduction, SLA uptime) for each matched capability.",
      "Pair your tailored application with a direct LinkedIn note to the hiring manager and technical recruiter.",
    ],
  };
}

export function generateAssistantReply(message = "") {
  const m = message.toLowerCase();

  if (m.includes("ats") || m.includes("resume")) {
    return `Here is Meridio's 4-step ATS & Recruiter Resume Framework for the US tech market:

1. **Single-Column Clean Architecture**: Avoid multi-column tables, text boxes, or icons that break Workday, Greenhouse, and Lever parsers.
2. **Executive Positioning Header**: Include your exact target title (e.g., *Senior Data Engineer | AWS · Snowflake · Python*) and a 3-line impact summary.
3. **Quantified Impact Bullets**: Aim for 70%+ of bullets to follow *Action Verb + Technical Scope + Measurable Business Outcome* (e.g., "Reduced ETL latency by 48% across 120M daily events").
4. **Keyword Taxonomy**: Group your technical stack cleanly under Cloud, Languages, Frameworks, and Data/DevOps matching the target JD.

You can also test your resume live in our **ATS Resume Checker** in the AI Tools section above, or book a free 1-on-1 review via WhatsApp at **+1 224 999 0939**.`;
  }

  if (m.includes("h1b") || m.includes("opt") || m.includes("visa") || m.includes("cities") || m.includes("stem")) {
    return `For **OPT, STEM OPT, H1B, H4 EAD, and TN** tech professionals in 2026, here is where hiring momentum and sponsorship density are strongest:

• **Top Metro Hubs**: Seattle (Cloud/AI), San Francisco Bay Area (AI/ML & SaaS), New York / New Jersey (FinTech & Fortune 100 Banks), Dallas & Austin (Enterprise Cloud & Cyber), and Chicago (SAP & Consulting).
• **High-Sponsorship Roles**: Data Engineering, Cloud Architecture (AWS/Azure), AI/ML Engineering, DevOps/SRE, Cybersecurity, and SAP S/4HANA.
• **Key Strategy**: Don't rely solely on public Easy Apply portals—over 65% of visa-friendly roles are filled through direct recruiter networks and hiring-manager referrals.

*Note: Meridio Talent provides career strategy and placement support (not legal immigration advice).* Want a personalized city & role roadmap? Reach out to us at **ali@meridiotalent.com** or WhatsApp **+1 224 999 0939**.`;
  }

  if (m.includes("salary") || m.includes("negotiat") || m.includes("comp") || m.includes("offer")) {
    return `Here is how our candidates consistently negotiate **$20K–$40K higher Total Compensation**—even on OPT or H1B:

1. **Never anchor early**: When asked for expectations on screen 1, share a researched band and focus on *Total Compensation* (Base + Bonus + Sign-on + Equity).
2. **Build Parallel Loops**: Having two final-round interviews is the single strongest lever for unlocking sign-on bonuses and upper-band base pay.
3. **Use Data, Not Emotion**: Reference current metro benchmarks (try our **Salary Calculator** in the AI Tools section above) and tie your ask to immediate production impact.
4. **Sign-on & Review Clause**: If base pay is capped by band, negotiate a $10K–$25K sign-on bonus or a 6-month compensation review.

Need help preparing for an active offer negotiation? Message our team on WhatsApp (**+1 224 999 0939**).`;
  }

  if (m.includes("linkedin") || m.includes("recruiter") || m.includes("profile")) {
    return `Meridio's **12-Point LinkedIn Magnet Framework** helps US recruiters find and DM you directly:

• **Headline Formula**: \`Target Role | Top 3 High-Demand Skills | Domain Impact\` (skip generic "Actively Looking" headlines).
• **About Section**: Open with a punchy 2-sentence value proposition, 4 quantified career highlights, and a clean keyword stack at the bottom.
• **Experience Alignment**: Match your LinkedIn titles and core stack directly to your ATS resume so recruiter Boolean searches rank you in the top 5%.
• **Inbound Activation**: Turn on *Open to Work (Recruiters Only)*, list 5 target titles and key US metro hubs, and send 15 concise hiring-manager connection notes per week.

Would you like a complimentary LinkedIn & Career Audit? Book a call in the **Contact** section below!`;
  }

  return `Thanks for reaching out to **Meridio Talent**! I can help you with:

• **ATS Resume Architecture** & keyword optimization for US tech roles
• **LinkedIn Positioning** to drive inbound US recruiter outreach
• **Mock Technical & System Design Interviews** (FAANG & Fortune 500 bars)
• **Salary Benchmarking & Offer Negotiation** for OPT, STEM OPT, H1B, H4 EAD, GC & Citizens
• **Direct Recruiter & Hiring-Manager Outreach** across 200+ US enterprise partners

Try our interactive **AI Tools** (ATS Checker, Salary Calculator, Job Match) right on this page, or message our Branchburg, NJ team directly on WhatsApp at **+1 224 999 0939** or **ali@meridiotalent.com**.`;
}
