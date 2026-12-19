export const SCHOLARSHIP_STATUSES = [
  "New Application",
  "Under Review",
  "Documents Required",
  "Eligible",
  "Approved",
  "Rejected",
  "Admission Completed",
  "Benefit Processed",
];

export const DEFAULT_SCHOLARSHIP_CATEGORIES = [
  {
    slug: "merit",
    title: "Academic Excellence Scholarship",
    shortLabel: "Merit-Based",
    maxPercent: 10,
    summary:
      "Rewarding high-performing students pursuing eligible UG and PG online degree programs.",
    eligibilityBullets: [
      "Students scoring above 80% in their qualifying examination.",
      "Scholarship support of up to 10%.",
      "Applicable to eligible UG and PG programs.",
    ],
    iconKey: "award",
    accent: "blue",
    active: true,
  },
  {
    slug: "defence",
    title: "Defence Heroes Scholarship",
    shortLabel: "Defence Personnel",
    maxPercent: 20,
    summary:
      "Dedicated educational support honoring those who serve the nation and their families.",
    eligibilityBullets: [
      "Serving defence personnel.",
      "Retired defence personnel.",
      "Students from eligible defence personnel families or defence backgrounds.",
    ],
    iconKey: "shield",
    accent: "crimson",
    active: true,
  },
  {
    slug: "differently-abled",
    title: "Inclusive Education Scholarship",
    shortLabel: "Differently-Abled",
    maxPercent: 20,
    summary:
      "Making accredited higher education accessible and inclusive for every capable learner.",
    eligibilityBullets: [
      "Students with eligible physical disabilities or disabilities recognized under the applicable scholarship policy.",
      "Subject to valid supporting documentation.",
      "Applicable across eligible online UG & PG programs.",
    ],
    iconKey: "heart",
    accent: "purple",
    active: true,
  },
  {
    slug: "sports",
    title: "Sports Achievement Scholarship",
    shortLabel: "Sports",
    maxPercent: 20,
    summary:
      "Supporting athletes balancing competitive sports alongside their academic degrees.",
    eligibilityBullets: [
      "Students with recognized sports achievements.",
      "State, national, or other eligible competitive sports participation.",
      "Subject to verified participation or merit certificates.",
    ],
    iconKey: "trophy",
    accent: "blue",
    active: true,
  },
  {
    slug: "single-girl-child",
    title: "Single Girl Child Scholarship",
    shortLabel: "Single Girl Child",
    maxPercent: 10,
    summary:
      "Empowering education for single girl children building independent, future-ready careers.",
    eligibilityBullets: [
      "Students who are the only girl child in their family, subject to verification.",
      "Scholarship support of up to 10%.",
      "Applicable to eligible UG and PG online degree programs.",
    ],
    iconKey: "sparkles",
    accent: "purple",
    active: true,
  },
  {
    slug: "single-mother",
    title: "Single Mother Support Scholarship",
    shortLabel: "Single Mother Family",
    maxPercent: 10,
    summary:
      "Standing beside resilient single-mother households investing in higher education.",
    eligibilityBullets: [
      "Eligible students from single-mother-led families.",
      "Special consideration for girl students raised by a single mother.",
      "Subject to eligibility verification and program terms.",
    ],
    iconKey: "users",
    accent: "crimson",
    active: true,
  },
];

export const DEFAULT_SCHOLARSHIP_CONFIG = {
  key: "default",
  programName: "Compare Degree Scholarship & Financial Assistance Program",
  maxScholarshipAmount: 50000,
  referralRewardAmount: 7000,
  emiCashbackEnabled: true,
  categories: DEFAULT_SCHOLARSHIP_CATEGORIES,
};

export const SCHOLARSHIP_FAQS = [
  {
    q: "What is the maximum scholarship support I can receive?",
    a: "Under the Compare Degree Scholarship & Financial Assistance Program, eligible students may receive support of up to ₹50,000. Please note that ₹50,000 is the maximum possible assistance, not a guaranteed amount—actual approval depends on verification, eligibility, chosen university, and course terms.",
  },
  {
    q: "Can I combine two or more scholarship categories?",
    a: "Scholarship amounts and percentages are not automatically cumulative. Our counselling team reviews your profile and recommends the single best eligible scholarship benefit or need-based assistance option for your chosen program.",
  },
  {
    q: "Is the ₹7,000 referral reward the same as a tuition scholarship?",
    a: "No. The referral reward of ₹7,000 is completely separate from tuition scholarship benefits. It is payable to the referrer for every successful and verified UG/PG admission referred to Compare Degree, subject to referral program terms and conditions.",
  },
  {
    q: "How does the First EMI Cashback Offer work?",
    a: "Eligible students who enroll in a qualifying full-course EMI payment plan through Compare Degree may receive a cashback equivalent to their first EMI directly into their bank account, subject to verification, payment completion, and applicable offer conditions.",
  },
  {
    q: "What documents are needed for scholarship verification?",
    a: "Depending on your category, you may need qualifying exam mark sheets, defence service/dependent proof, disability certificate, state/national sports certificates, single girl child declaration, or family income proof. You can upload them during application or share them later during counselling.",
  },
  {
    q: "Does the Eligibility Checker guarantee scholarship approval?",
    a: "No. The Eligibility Checker gives preliminary eligibility based on the details you enter. Final approval, exact percentage, and benefit amounts are subject to document verification, counselling team review, and university-specific policies.",
  },
];

export const SCHOLARSHIP_TERMS = [
  "Scholarships are subject to eligibility verification.",
  "Scholarship percentages represent maximum advertised benefits.",
  "Benefits are applicable only to eligible courses and universities.",
  "Scholarship categories may require supporting documentation.",
  "Scholarship amounts and percentages are not automatically cumulative.",
  "Need-based financial assistance is subject to counselling team evaluation.",
  "Referral rewards are payable only for successful, verified referrals under the referral policy.",
  "EMI cashback is subject to qualifying EMI plans and applicable offer conditions.",
  "Compare Degree does not guarantee admission, scholarship approval, employment, or placement.",
  "University-specific scholarship policies and fee structures may apply.",
];

export function generateReferenceNumber(type = "scholarship") {
  const prefix =
    type === "referral"
      ? "CD-REF"
      : type === "emi-cashback"
      ? "CD-EMI"
      : "CD-SCH";
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${year}-${rand}`;
}
