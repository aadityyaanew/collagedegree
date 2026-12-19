export const CAREER_CATEGORIES = [
  {
    name: 'Technology',
    roles: [
      {
        name: 'Software Developer',
        skills: ['JavaScript', 'Data Structures', 'APIs & Backend', 'SQL', 'Git & Debugging', 'System Design'],
        degreeKeywords: ['bca', 'mca', 'computer', 'software', 'btech', 'msc', 'data'],
        preferredLevel: ['UG', 'PG'],
      },
      {
        name: 'Data Analyst',
        skills: ['Excel', 'SQL', 'Python', 'Power BI', 'Statistics', 'Data Visualization'],
        degreeKeywords: ['bca', 'mca', 'mba', 'data', 'analytics', 'bcom', 'bba', 'msc'],
        preferredLevel: ['UG', 'PG'],
      },
      {
        name: 'Data Scientist',
        skills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization', 'Feature Engineering'],
        degreeKeywords: ['mca', 'msc', 'data', 'bca', 'mba', 'computer'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'AI/ML Engineer',
        skills: ['Python', 'Machine Learning', 'Deep Learning', 'Mathematics', 'MLOps', 'SQL'],
        degreeKeywords: ['mca', 'msc', 'data', 'ai', 'bca', 'computer'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'Cybersecurity Analyst',
        skills: ['Network Security', 'Threat Analysis', 'Linux', 'Cryptography', 'Incident Response', 'Cloud Security'],
        degreeKeywords: ['bca', 'mca', 'computer', 'cyber', 'it'],
        preferredLevel: ['UG', 'PG'],
      },
      {
        name: 'Cloud Engineer',
        skills: ['AWS / Azure', 'Linux', 'Docker & Containers', 'Networking', 'CI/CD', 'Security'],
        degreeKeywords: ['bca', 'mca', 'computer', 'cloud', 'it'],
        preferredLevel: ['UG', 'PG'],
      },
    ],
  },
  {
    name: 'Management & Business',
    roles: [
      {
        name: 'Business Analyst',
        skills: ['Excel', 'SQL', 'Requirements Analysis', 'Process Mapping', 'Stakeholder Mgmt', 'Power BI'],
        degreeKeywords: ['mba', 'bba', 'analytics', 'business', 'mca', 'bca'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'HR Executive',
        skills: ['Talent Acquisition', 'Labor Laws', 'HR Analytics', 'Employee Relations', 'Onboarding', 'Communication'],
        degreeKeywords: ['mba', 'bba', 'hr', 'human', 'ba', 'ma'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'Marketing Manager',
        skills: ['Digital Marketing', 'SEO & Content', 'Market Research', 'Analytics', 'Brand Strategy', 'Campaign ROI'],
        degreeKeywords: ['mba', 'bba', 'marketing', 'ba', 'ma', 'bcom'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'Operations Executive',
        skills: ['Supply Chain', 'Process Optimization', 'Inventory Mgmt', 'Excel', 'Quality Control', 'Vendor Mgmt'],
        degreeKeywords: ['mba', 'bba', 'operations', 'logistics', 'bcom', 'mcom'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'Business Development Executive',
        skills: ['Lead Generation', 'Negotiation', 'CRM Tools', 'Market Research', 'Presentation', 'Client Retention'],
        degreeKeywords: ['mba', 'bba', 'sales', 'business', 'bcom', 'ba'],
        preferredLevel: ['UG', 'PG'],
      },
    ],
  },
  {
    name: 'Finance',
    roles: [
      {
        name: 'Financial Analyst',
        skills: ['Financial Modeling', 'Excel', 'Accounting', 'Valuation', 'Ratio Analysis', 'Statistics'],
        degreeKeywords: ['mba', 'mcom', 'bcom', 'finance', 'bba', 'economics'],
        preferredLevel: ['PG', 'UG'],
      },
      {
        name: 'Accounts Executive',
        skills: ['Accounting Principles', 'GST & Taxation', 'Tally / ERP', 'Reconciliation', 'Excel', 'Auditing'],
        degreeKeywords: ['bcom', 'mcom', 'mba', 'finance', 'accounting', 'bba'],
        preferredLevel: ['UG', 'PG'],
      },
      {
        name: 'Banking Professional',
        skills: ['Banking Operations', 'Credit Analysis', 'Risk Management', 'KYC & Compliance', 'Financial Products', 'Communication'],
        degreeKeywords: ['mba', 'bcom', 'mcom', 'bba', 'finance', 'banking', 'economics'],
        preferredLevel: ['UG', 'PG'],
      },
    ],
  },
];

export const ALL_ROLES = CAREER_CATEGORIES.flatMap((cat) =>
  cat.roles.map((r) => ({ ...r, category: cat.name }))
);

export function getRoleMeta(roleName) {
  return (
    ALL_ROLES.find((r) => r.name.toLowerCase() === String(roleName || '').toLowerCase()) ||
    ALL_ROLES[1] // Data Analyst default
  );
}

// Built-in verified question bank (used directly and merged with Admin-managed DB questions)
export const BUILTIN_QUESTIONS = [
  // Data Analyst
  {
    id: 'da-1',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'Excel',
    difficulty: 'beginner',
    format: 'Technical',
    question: 'Which Excel function looks up a value in the first column of a table and returns a corresponding value from another column?',
    options: ['SUMIF', 'VLOOKUP', 'COUNTBLANK', 'CONCATENATE'],
    correctOption: 1,
    explanation: 'VLOOKUP searches vertically down the first column of a range and returns a value from a specified column in the same row.',
  },
  {
    id: 'da-2',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'SQL',
    difficulty: 'beginner',
    format: 'Technical',
    question: 'Which SQL clause is used to filter grouped records after aggregation?',
    options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
    correctOption: 2,
    explanation: 'WHERE filters rows before grouping, whereas HAVING filters aggregated groups created by GROUP BY.',
  },
  {
    id: 'da-3',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'Python',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'In pandas, which method removes rows containing missing (NaN) values?',
    options: ['df.fillna()', 'df.dropna()', 'df.isnull()', 'df.replace()'],
    correctOption: 1,
    explanation: 'df.dropna() drops rows or columns that contain NaN/missing values; fillna() replaces them instead.',
  },
  {
    id: 'da-4',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'Power BI',
    difficulty: 'intermediate',
    format: 'Scenario',
    question: 'You want to create a reusable Year-over-Year revenue growth metric in Power BI. Which language should you use?',
    options: ['HTML', 'DAX', 'CSS', 'Bash'],
    correctOption: 1,
    explanation: 'DAX (Data Analysis Expressions) is used in Power BI to create calculated columns and measures such as YoY growth.',
  },
  {
    id: 'da-5',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'Statistics',
    difficulty: 'beginner',
    format: 'Logical',
    question: 'Which measure of central tendency is least affected by extreme outliers?',
    options: ['Mean', 'Median', 'Range', 'Variance'],
    correctOption: 1,
    explanation: 'The median depends only on the middle position of sorted values, so extreme outliers barely shift it.',
  },
  {
    id: 'da-6',
    category: 'Technology',
    jobRole: 'Data Analyst',
    skill: 'Data Visualization',
    difficulty: 'beginner',
    format: 'Scenario',
    question: 'Which chart type is most effective for displaying monthly revenue trends over two years?',
    options: ['Pie Chart', 'Line Chart', 'Scatter Plot', 'Radar Chart'],
    correctOption: 1,
    explanation: 'Line charts clearly show continuous change and trends over time.',
  },
  // Software Developer
  {
    id: 'sd-1',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'Data Structures',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'What is the average time complexity of searching for a key in a well-sized hash map?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctOption: 0,
    explanation: 'Hash maps compute the bucket index directly from the key hash, giving O(1) average-case lookup.',
  },
  {
    id: 'sd-2',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'JavaScript',
    difficulty: 'beginner',
    format: 'Technical',
    question: 'Which array method creates a new array containing only elements that pass a test function?',
    options: ['map()', 'filter()', 'forEach()', 'push()'],
    correctOption: 1,
    explanation: 'filter() returns a new array containing elements for which the callback returns true.',
  },
  {
    id: 'sd-3',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'APIs & Backend',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'Which HTTP status code indicates a resource was successfully created?',
    options: ['200', '201', '301', '404'],
    correctOption: 1,
    explanation: 'HTTP 201 Created confirms that a request succeeded and resulted in a new resource being created.',
  },
  {
    id: 'sd-4',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'SQL',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'Which JOIN returns all rows from the left table and matched rows from the right table?',
    options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'RIGHT JOIN'],
    correctOption: 1,
    explanation: 'LEFT JOIN keeps every record from the left table and fills unmatched right-table columns with NULL.',
  },
  {
    id: 'sd-5',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'Git & Debugging',
    difficulty: 'beginner',
    format: 'Scenario',
    question: 'Which Git command downloads commits from a remote repository without merging them into your branch?',
    options: ['git push', 'git fetch', 'git commit', 'git init'],
    correctOption: 1,
    explanation: 'git fetch updates remote-tracking branches without altering your current working branch.',
  },
  {
    id: 'sd-6',
    category: 'Technology',
    jobRole: 'Software Developer',
    skill: 'System Design',
    difficulty: 'advanced',
    format: 'Scenario',
    question: 'To reduce repeated read load on a relational database for hot profile data, which component is typically added?',
    options: ['In-memory Cache (e.g., Redis)', 'Larger HTML file', 'Extra CSS stylesheet', 'Cron email job'],
    correctOption: 0,
    explanation: 'An in-memory cache stores frequently accessed reads close to the app tier, drastically lowering DB load.',
  },
  // Business Analyst
  {
    id: 'ba-1',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'Requirements Analysis',
    difficulty: 'beginner',
    format: 'Scenario',
    question: 'Which document formally captures stakeholder needs, scope, and functional requirements for a project?',
    options: ['BRD / SRS', 'Payslip', 'Invoice', 'Press Release'],
    correctOption: 0,
    explanation: 'A Business Requirements Document (BRD) or Software Requirements Specification (SRS) defines project scope and needs.',
  },
  {
    id: 'ba-2',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'Process Mapping',
    difficulty: 'intermediate',
    format: 'MCQ',
    question: 'What is the primary purpose of comparing an "As-Is" process with a "To-Be" process?',
    options: ['To delete historical data', 'To identify bottlenecks and improvement opportunities', 'To reduce employee holidays', 'To skip testing'],
    correctOption: 1,
    explanation: 'Gap analysis between current (As-Is) and target (To-Be) workflows reveals inefficiencies and required changes.',
  },
  {
    id: 'ba-3',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'SQL',
    difficulty: 'beginner',
    format: 'Technical',
    question: 'Which SQL keyword removes duplicate rows from a query result set?',
    options: ['UNIQUE', 'DISTINCT', 'PRIMARY', 'REMOVE'],
    correctOption: 1,
    explanation: 'SELECT DISTINCT returns only unique combinations of the selected columns.',
  },
  {
    id: 'ba-4',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'Excel',
    difficulty: 'beginner',
    format: 'Technical',
    question: 'Which Excel tool quickly summarizes thousands of sales rows by region and product without writing formulas?',
    options: ['Pivot Table', 'Page Break', 'WordArt', 'Spell Check'],
    correctOption: 0,
    explanation: 'Pivot Tables dynamically aggregate and slice large tabular datasets.',
  },
  {
    id: 'ba-5',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'Stakeholder Mgmt',
    difficulty: 'intermediate',
    format: 'Scenario',
    question: 'Two departments request conflicting dashboard metrics. What is the best first step as a Business Analyst?',
    options: ['Pick one randomly', 'Facilitate a joint alignment meeting to clarify business objectives and definitions', 'Cancel the project', 'Ignore the smaller team'],
    correctOption: 1,
    explanation: 'Aligning stakeholders on shared KPI definitions prevents rework and ensures trust in reporting.',
  },
  {
    id: 'ba-6',
    category: 'Management & Business',
    jobRole: 'Business Analyst',
    skill: 'Power BI',
    difficulty: 'intermediate',
    format: 'MCQ',
    question: 'What is a KPI visual primarily used for on an executive dashboard?',
    options: ['Writing long paragraphs', 'Tracking current performance against a target goal', 'Editing source code', 'Uploading PDFs'],
    correctOption: 1,
    explanation: 'KPI cards communicate progress toward measurable business targets at a glance.',
  },
  // HR Executive
  {
    id: 'hr-1',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'Talent Acquisition',
    difficulty: 'beginner',
    format: 'MCQ',
    question: 'What does the recruiting metric "Time to Fill" measure?',
    options: ['Average interview duration', 'Days from job requisition approval to offer acceptance', 'Employee tenure', 'Notice period length'],
    correctOption: 1,
    explanation: 'Time to Fill tracks hiring speed from opening a role to a candidate accepting the offer.',
  },
  {
    id: 'hr-2',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'HR Analytics',
    difficulty: 'intermediate',
    format: 'Logical',
    question: 'If a company has 100 employees on average and 15 left in a year, what is the annual attrition rate?',
    options: ['10%', '15%', '20%', '85%'],
    correctOption: 1,
    explanation: 'Attrition Rate = (Departures / Average Headcount) × 100 = (15 / 100) × 100 = 15%.',
  },
  {
    id: 'hr-3',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'Onboarding',
    difficulty: 'beginner',
    format: 'Scenario',
    question: 'What is the most effective outcome of a structured 30-60-90 day onboarding plan?',
    options: ['Higher new-hire clarity, engagement, and faster productivity', 'Longer probation automatically', 'Fewer team meetings', 'Lower documentation'],
    correctOption: 0,
    explanation: 'Clear milestones help new hires ramp smoothly and improve early retention.',
  },
  {
    id: 'hr-4',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'Employee Relations',
    difficulty: 'intermediate',
    format: 'Scenario',
    question: 'An employee submits a formal workplace grievance. What should HR do first?',
    options: ['Share it publicly', 'Acknowledge it promptly, maintain confidentiality, and document facts neutrally', 'Dismiss it immediately', 'Wait six months'],
    correctOption: 1,
    explanation: 'Prompt, confidential, and impartial handling preserves fairness and legal compliance.',
  },
  {
    id: 'hr-5',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'Labor Laws',
    difficulty: 'beginner',
    format: 'MCQ',
    question: 'In India, which statutory benefit provides retirement savings with employer and employee contributions?',
    options: ['GST', 'EPF (Employees’ Provident Fund)', 'TDS', 'PAN'],
    correctOption: 1,
    explanation: 'EPF is a mandatory retirement savings scheme for eligible salaried employees in India.',
  },
  {
    id: 'hr-6',
    category: 'Management & Business',
    jobRole: 'HR Executive',
    skill: 'Communication',
    difficulty: 'beginner',
    format: 'Scenario',
    question: 'When sharing constructive performance feedback with an employee, which approach works best?',
    options: ['Specific behaviors and actionable next steps in private', 'Vague criticism in front of the team', 'Only via forwarded email', 'Waiting until exit interview'],
    correctOption: 0,
    explanation: 'Private, behavior-based feedback builds trust and encourages measurable improvement.',
  },
  // Financial Analyst
  {
    id: 'fa-1',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Ratio Analysis',
    difficulty: 'beginner',
    format: 'Logical',
    question: 'What is the Current Ratio formula?',
    options: ['Current Assets / Current Liabilities', 'Total Debt / Equity', 'Net Income / Revenue', 'Cash / Inventory'],
    correctOption: 0,
    explanation: 'Current Ratio measures short-term liquidity by comparing current assets to current liabilities.',
  },
  {
    id: 'fa-2',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Valuation',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'In a Discounted Cash Flow (DCF) model, future cash flows are discounted back to present value using:',
    options: ['Revenue growth rate', 'Discount rate / WACC', 'Dividend yield only', 'Tax rate'],
    correctOption: 1,
    explanation: 'WACC (Weighted Average Cost of Capital) reflects the risk-adjusted required return for discounting free cash flows.',
  },
  {
    id: 'fa-3',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Accounting',
    difficulty: 'beginner',
    format: 'MCQ',
    question: 'Which financial statement reports a company’s assets, liabilities, and equity at a specific point in time?',
    options: ['Income Statement', 'Balance Sheet', 'Cash Flow Statement', 'Audit Schedule'],
    correctOption: 1,
    explanation: 'The Balance Sheet is a snapshot of financial position as of a given date.',
  },
  {
    id: 'fa-4',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Financial Modeling',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'What does EBITDA stand for?',
    options: [
      'Earnings Before Interest, Taxes, Depreciation, and Amortization',
      'Equity Balance Including Total Debt Assets',
      'Estimated Business Income After Tax Deduction',
      'Earnings Before Investment and Total Assets',
    ],
    correctOption: 0,
    explanation: 'EBITDA measures core operating profitability before financing, tax, and non-cash depreciation/amortization.',
  },
  {
    id: 'fa-5',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Excel',
    difficulty: 'intermediate',
    format: 'Technical',
    question: 'Which Excel function calculates the Net Present Value of cash flows given a discount rate?',
    options: ['NPV', 'COUNTIF', 'LEFT', 'TRIM'],
    correctOption: 0,
    explanation: 'NPV(rate, value1, ...) discounts a series of future periodic cash flows to present value.',
  },
  {
    id: 'fa-6',
    category: 'Finance',
    jobRole: 'Financial Analyst',
    skill: 'Statistics',
    difficulty: 'intermediate',
    format: 'Logical',
    question: 'A higher standard deviation of portfolio returns generally indicates:',
    options: ['Lower volatility', 'Higher return volatility / risk', 'Guaranteed profit', 'Zero correlation'],
    correctOption: 1,
    explanation: 'Standard deviation measures dispersion of returns around the mean, serving as a common risk proxy.',
  },
];

export function getQuestionsForRole(roleName, difficulty = 'intermediate', dbQuestions = [], limit = 6) {
  const roleMeta = getRoleMeta(roleName);
  const normRole = roleMeta.name.toLowerCase();

  // Merge DB questions first (admin-managed take priority), then built-in fallback
  const merged = [
    ...dbQuestions.filter((q) => q.active !== false).map((q) => ({
      id: String(q._id || q.id),
      category: q.category,
      jobRole: q.jobRole,
      skill: q.skill,
      difficulty: q.difficulty || 'intermediate',
      format: q.format || 'MCQ',
      question: q.question,
      options: q.options,
      correctOption: q.correctOption,
      explanation: q.explanation || '',
    })),
    ...BUILTIN_QUESTIONS,
  ];

  // Exact role matches first
  let pool = merged.filter((q) => q.jobRole.toLowerCase() === normRole);

  // Fallback to same category + synthetic role-skill questions if a specific role has fewer than 6
  if (pool.length < limit) {
    const catMatches = merged.filter(
      (q) =>
        q.category === roleMeta.category &&
        !pool.some((p) => p.question === q.question)
    );
    pool = [...pool, ...catMatches];
  }

  // Prefer matching difficulty while keeping enough questions
  const exactDiff = pool.filter((q) => q.difficulty === difficulty);
  const otherDiff = pool.filter((q) => q.difficulty !== difficulty);
  const ordered = [...exactDiff, ...otherDiff];

  // If still fewer than limit, synthesize clean skill-check questions from roleMeta.skills
  let idx = 0;
  while (ordered.length < limit && roleMeta.skills.length > 0) {
    const skill = roleMeta.skills[idx % roleMeta.skills.length];
    ordered.push({
      id: `syn-${normRole}-${idx}`,
      category: roleMeta.category,
      jobRole: roleMeta.name,
      skill,
      difficulty,
      format: 'Scenario',
      question: `In a ${roleMeta.name} role, which practice demonstrates strong proficiency in ${skill}?`,
      options: [
        `Documenting workflows, measuring outcomes, and applying ${skill} consistently to solve real business problems`,
        `Skipping validation and relying on guesswork`,
        `Ignoring stakeholder feedback and metrics`,
        `Working without any structured framework`,
      ],
      correctOption: 0,
      explanation: `Strong ${skill} capability means applying structured methods, validating outputs, and tying work to measurable ${roleMeta.name} goals.`,
    });
    idx++;
  }

  return ordered.slice(0, limit);
}
