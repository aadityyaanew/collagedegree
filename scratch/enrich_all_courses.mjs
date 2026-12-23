import fs from "fs";
import path from "path";
import mongoose from "mongoose";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

const DEFAULT_ADMISSION = [
  "Check eligibility criteria and compare entitled universities offering this online programme.",
  "Register online and fill out the application form with accurate academic details.",
  "Upload required documents (marksheets, government ID, and recent photograph).",
  "Complete fee payment via semester-wise, annual, or available EMI options.",
  "Receive LMS login credentials after university verification and begin classes.",
];

const ENRICHMENT = {
  bba: {
    name: "Bachelor of Business Administration",
    modeOfEducation: "Online",
    duration: "3 Years",
    semesters: "6 Semesters",
    description:
      "An Online Bachelor of Business Administration (BBA) is a 3-year undergraduate degree designed to build core foundations in management, marketing, finance, human resources, and entrepreneurship. Ideal for Class 12 graduates, 3-year diploma holders from a State Technical University, aspiring entrepreneurs, and students preparing for professional exams or early corporate careers through flexible digital learning.",
    eligibility:
      "10+2 (Class 12) pass in any stream (Commerce, Science, or Humanities) from a recognised board, OR a 3-year Diploma passed from a State Technical University / Board of Technical Education. Minimum percentage criteria vary by university.",
    learningFormat:
      "Live interactive weekend/evening classes combined with recorded video lectures, digital e-books, case studies, and LMS-based assignments.",
    accreditation:
      "UGC-DEB entitled online degree programmes offered by recognised Indian universities (verify individual university entitlement before applying).",
    examMode:
      "Online proctored semester-end examinations with continuous internal assessments and project submissions.",
    emiInfo:
      "Semester-wise payment and no-cost EMI plans available at participating universities.",
    avgSalary: "Varies by role, location & experience (entry-level business, sales, HR & operations roles)",
    specializations: [
      "Digital Marketing",
      "Finance & Accounting",
      "Human Resource Management",
      "Marketing Management",
      "Retail & E-Commerce",
      "Entrepreneurship & Family Business",
      "International Business",
      "Business Analytics",
    ],
    subjects: [
      "Principles of Management",
      "Business Economics",
      "Financial Accounting",
      "Marketing Management",
      "Organisational Behaviour",
      "Business Statistics",
      "Human Resource Management",
      "Corporate Law & Business Ethics",
      "Digital Marketing Fundamentals",
      "Financial Management",
      "Operations Management",
      "Research Methodology & Capstone Project",
    ],
    careers: [
      "Business Development Executive",
      "Marketing Coordinator",
      "HR Executive",
      "Operations Associate",
      "Financial Analyst Trainee",
      "Sales Executive",
      "E-Commerce Executive",
      "Management Trainee",
    ],
    highlights: [
      "100% online delivery compatible with internships or exam prep",
      "Industry-oriented management curriculum across 6 semesters",
      "Continuous LMS-based learning with recorded lecture replay",
      "Strong academic stepping stone for MBA, CAT, CFA, or entrepreneurship",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  mba: {
    name: "Master of Business Administration",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online Master of Business Administration (MBA) is a 2-year postgraduate management degree built for working professionals and graduates seeking leadership readiness across strategy, finance, marketing, analytics, HR, and operations—without taking a career break.",
    eligibility:
      "Bachelor's degree in any discipline from a recognised university. Some universities accept final-year students or specify minimum aggregate marks.",
    learningFormat:
      "Live faculty sessions, recorded lectures, Harvard/industry-style case studies, peer discussion forums, and applied capstone projects.",
    accreditation:
      "UGC-DEB entitled online degree programmes offered by accredited Indian universities (AICTE approval where applicable).",
    examMode:
      "Online remote-proctored semester examinations alongside internal assignments, quizzes, and a final dissertation or project.",
    emiInfo:
      "Flexible semester-wise fee payment and monthly EMI options available at most participating universities.",
    avgSalary: "Varies by specialisation, prior work experience & employer",
    specializations: [
      "Finance",
      "Marketing",
      "Human Resource Management",
      "Business Analytics",
      "Operations & Supply Chain",
      "Information Technology Management",
      "Healthcare Management",
      "International Business",
      "Digital Marketing",
      "Project Management",
    ],
    subjects: [
      "Management Process & Organisational Behaviour",
      "Business Communication",
      "Managerial Economics",
      "Financial & Management Accounting",
      "Marketing Management",
      "Research Methodology",
      "Corporate Finance",
      "Human Resource Management",
      "Operations & Supply Chain Strategy",
      "Strategic Management",
      "Business Analytics & Decision Modelling",
      "Capstone Research Project",
    ],
    careers: [
      "Business Manager",
      "Product Manager",
      "Financial Analyst",
      "Marketing Manager",
      "HR Business Partner",
      "Operations Manager",
      "Management Consultant",
      "Business Analytics Lead",
    ],
    highlights: [
      "Designed for working professionals to study without leaving a job",
      "Wide choice of functional and emerging management specialisations",
      "Capstone project applying concepts to real workplace challenges",
      "UGC-DEB entitled framework recognized for equivalence in India",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "bachelor-of-arts": {
    name: "Bachelor of Arts",
    modeOfEducation: "Online",
    duration: "3 Years",
    semesters: "6 Semesters",
    description:
      "An Online Bachelor of Arts (BA) is a flexible 3-year undergraduate degree spanning humanities, social sciences, languages, and communication. It is ideal for learners preparing for civil services (UPSC/State PSC), teaching, media, public policy, or further postgraduate studies.",
    eligibility:
      "10+2 (Class 12) pass in any stream from a recognised board, OR a 3-year Diploma passed from a State Technical University / Board of Technical Education.",
    learningFormat:
      "Digital self-learning materials, live doubt-clearing classes, recorded lectures, and structured LMS assessments.",
    accreditation:
      "UGC-DEB entitled online degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored semester examinations with continuous internal assignments.",
    emiInfo: "Annual/semester fee payment and EMI options available at select universities.",
    avgSalary: "Varies widely by specialisation, competitive exam path & postgraduate study",
    specializations: [
      "English Literature",
      "Political Science",
      "Sociology",
      "Economics",
      "History",
      "Psychology",
      "Journalism & Mass Communication",
    ],
    highlights: [
      "Ideal undergraduate foundation for UPSC, State PSC & competitive exams",
      "Develops critical thinking, analytical writing, and research skills",
      "Flexible pacing from anywhere in India",
      "Affordable structure without relocation or hostel costs",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "master-of-arts": {
    name: "Master of Arts",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online Master of Arts (MA) is a 2-year postgraduate degree offering deeper academic expertise in humanities, social sciences, languages, and public affairs. Suitable for educators, researchers, civil service aspirants, writers, and policy professionals.",
    eligibility:
      "Bachelor's degree in any discipline from a recognised university (some electives may prefer relevant background).",
    learningFormat:
      "Live seminars, recorded expert lectures, curated e-libraries, term papers, and dissertation guidance.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes from recognised universities.",
    examMode:
      "Online proctored semester exams plus assignments, term papers, and research project/viva.",
    emiInfo: "Semester-wise payment and low-cost EMI options available at participating institutions.",
    avgSalary: "Varies by domain, teaching/research eligibility & experience",
    specializations: [
      "English",
      "Political Science",
      "Sociology",
      "Economics",
      "History",
      "Public Policy & Administration",
    ],
    highlights: [
      "Prepares graduates for UGC-NET, PhD research, and teaching careers",
      "Strengthens policy analysis, writing, and academic research ability",
      "Flexible study schedule for working professionals and exam aspirants",
      "Multiple discipline tracks across recognised Indian universities",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "bachelor-of-computer-applications": {
    name: "Bachelor of Computer Applications",
    modeOfEducation: "Online",
    duration: "3 Years",
    semesters: "6 Semesters",
    description:
      "An Online Bachelor of Computer Applications (BCA) is a 3-year undergraduate IT degree covering programming, data structures, databases, web development, networking, and emerging tech fundamentals—preparing students for software careers or an Online MCA.",
    eligibility:
      "10+2 (Class 12) pass from a recognised board (some universities prefer Mathematics/Computer Science), OR a 3-year Diploma passed from a State Technical University / Board of Technical Education.",
    learningFormat:
      "Interactive coding labs, live mentor sessions, recorded walkthroughs, LMS quizzes, and real-world software mini-projects.",
    accreditation:
      "UGC-DEB entitled online degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored theory exams combined with practical coding assignments and final-year project evaluation.",
    emiInfo: "Semester-wise tuition and EMI options available across participating universities.",
    avgSalary: "Varies by coding portfolio, internships, role & hiring company",
    specializations: [
      "Cloud Computing & Security",
      "Data Science & Analytics",
      "Web & Mobile App Development",
      "Cybersecurity",
      "Artificial Intelligence & ML",
      "Database Management",
    ],
    highlights: [
      "Hands-on programming, DBMS, web dev, and software engineering fundamentals",
      "Strong entry pathway into software roles or Online MCA",
      "Study alongside internships, freelancing, or coding bootcamps",
      "Project-based final semester to build a practical portfolio",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "master-of-computer-applications": {
    name: "Master of Computer Applications",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online Master of Computer Applications (MCA) is a 2-year postgraduate degree advancing software engineering, algorithms, cloud computing, cybersecurity, and AI/ML capabilities for IT professionals and computer-science graduates.",
    eligibility:
      "BCA / B.Sc (CS/IT) / B.E. / B.Tech or any bachelor's degree with Mathematics at 10+2 or graduation (bridge courses available at select universities).",
    learningFormat:
      "Live technical lectures, virtual lab environments, Git-based projects, code reviews, and recorded sessions.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes (AICTE-aligned where applicable).",
    examMode:
      "Online proctored semester exams plus practical lab assessments and capstone dissertation.",
    emiInfo: "Flexible semester-wise fee schedules and EMI financing options available.",
    avgSalary: "Varies by technical stack, project portfolio & prior IT experience",
    specializations: [
      "Artificial Intelligence & Machine Learning",
      "Cloud Computing",
      "Data Science",
      "Cybersecurity",
      "Full-Stack Web Development",
      "Blockchain Technology",
    ],
    highlights: [
      "Advanced postgraduate curriculum in software architecture & emerging tech",
      "Hands-on cloud, AI/ML, and full-stack elective options",
      "Designed for working developers and graduates upskilling into tech",
      "Final-semester industry capstone project",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "bachelor-of-commerce": {
    name: "Bachelor of Commerce",
    modeOfEducation: "Online",
    duration: "3 Years",
    semesters: "6 Semesters",
    description:
      "An Online Bachelor of Commerce (B.Com) is a 3-year undergraduate commerce degree focused on financial accounting, corporate law, taxation, banking, and auditing. Widely preferred by students pursuing CA, CS, CMA, ACCA, or corporate finance roles.",
    eligibility:
      "10+2 (Class 12) pass from a recognised board in Commerce or any eligible stream, OR a 3-year Diploma passed from a State Technical University / Board of Technical Education.",
    learningFormat:
      "Recorded accounting lectures, live faculty problem-solving sessions, digital study modules, and practice tests.",
    accreditation:
      "UGC-DEB entitled online degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored semester examinations with internal assignments and quizzes.",
    emiInfo: "Affordable semester-wise and annual payment plans with EMI options.",
    avgSalary: "Varies by certifications (CA/CS/CMA/ACCA), location & experience",
    specializations: [
      "Accounting & Finance",
      "Banking & Insurance",
      "Taxation & GST",
      "Corporate Accounting",
      "FinTech & E-Commerce",
      "International Finance",
    ],
    highlights: [
      "Flexible timetable ideal for CA, CS, CMA, or ACCA aspirants",
      "No attendance conflicts during articleship or exam prep",
      "Comprehensive coverage of accounting, taxation, and corporate law",
      "Direct foundation for Online M.Com or MBA Finance",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "master-of-commerce": {
    name: "Master of Commerce",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online Master of Commerce (M.Com) is a 2-year postgraduate degree strengthening advanced expertise in accounting standards, corporate finance, direct/indirect taxation, financial markets, and business research.",
    eligibility:
      "B.Com / BBA / BMS or equivalent bachelor's degree in commerce/management from a recognised university.",
    learningFormat:
      "Live classes, recorded lectures, downloadable e-books, case analyses, and research project guidance.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes from recognised universities.",
    examMode:
      "Online proctored semester examinations with continuous internal evaluation.",
    emiInfo: "Semester-wise payment and EMI options available at select universities.",
    avgSalary: "Varies by role, location, certifications & corporate experience",
    specializations: [
      "Accounting & Finance",
      "Banking & Financial Services",
      "Taxation",
      "Corporate Governance",
      "International Trade & Finance",
    ],
    highlights: [
      "Deepens accounting, GST, corporate finance, and auditing capability",
      "Supports progression toward UGC-NET, PhD, and teaching roles",
      "Study seamlessly alongside full-time finance or practice roles",
      "Strong pairing with Excel modelling, ERP, and Power BI skills",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "executive-mba": {
    name: "Executive MBA",
    modeOfEducation: "Online / Hybrid",
    duration: "12–15 Months",
    semesters: "3–4 Terms",
    description:
      "An Executive MBA (EMBA) is an accelerated postgraduate management programme crafted for experienced professionals and mid-career managers seeking strategic leadership, P&L thinking, and peer networking without leaving their full-time role.",
    eligibility:
      "Bachelor's degree from a recognised university plus relevant work experience (typically 2–5+ years depending on the institution).",
    learningFormat:
      "Weekend live faculty sessions, peer case discussions, executive simulations, and optional on-campus immersion modules.",
    accreditation:
      "Check carefully whether the chosen programme awards a UGC-entitled degree or an institute executive diploma/certificate.",
    examMode:
      "Term-end projects, case submissions, presentations, and online/hybrid assessments.",
    emiInfo: "Flexible corporate/self-funded installment plans and EMI financing available.",
    avgSalary: "Varies by pre-EMBA seniority, industry & leadership transition",
    specializations: [
      "Strategic Leadership",
      "Finance & Strategy",
      "Operations & Supply Chain",
      "Digital Transformation & AI",
      "Product & Growth Strategy",
      "General Management",
    ],
    highlights: [
      "Fast-track leadership curriculum built around experienced cohorts",
      "Applied business strategy cases relevant to real workplace problems",
      "High-value peer network across industries and functions",
      "Zero career break required",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "msc-data-science": {
    name: "MSc Data Science",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online MSc in Data Science is a 2-year postgraduate degree blending statistics, programming, machine learning, big data engineering, and business analytics to prepare learners for data-driven roles across industries.",
    eligibility:
      "Bachelor's degree in Science, Engineering, BCA, Mathematics, Statistics, Economics, or related quantitative field (requirements vary by university).",
    learningFormat:
      "Live coding/statistics lectures, hands-on Python/SQL notebooks, real datasets, mentorship, and capstone project.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored semester exams combined with practical coding labs and capstone dissertation.",
    emiInfo: "Semester-wise payment and no-cost EMI options available at select universities.",
    avgSalary: "Varies by portfolio strength, statistical depth & prior experience",
    specializations: [
      "Machine Learning & AI",
      "Business Analytics",
      "Big Data Engineering",
      "Natural Language Processing",
      "Data Visualisation & BI",
    ],
    highlights: [
      "Structured blend of probability, statistics, Python, SQL, and ML",
      "Hands-on portfolio building using real-world business datasets",
      "Designed for working professionals transitioning into data roles",
      "Capstone dissertation demonstrating end-to-end problem solving",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "msc-mathematics": {
    name: "MSc Mathematics",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online MSc in Mathematics is a 2-year postgraduate programme advancing pure and applied mathematics including algebra, real/complex analysis, differential equations, probability, and computational methods.",
    eligibility:
      "Bachelor's degree with Mathematics as a core/major subject from a recognised university.",
    learningFormat:
      "Structured faculty lectures, problem-solving tutorials, digital study notes, and mathematical modelling assignments.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored semester examinations with continuous internal assignments and dissertation/project.",
    emiInfo: "Semester-wise fee payment and EMI plans available at participating institutions.",
    avgSalary: "Varies by academic, analytics, actuarial & quantitative career track",
    specializations: [
      "Pure Mathematics",
      "Applied Mathematics",
      "Probability & Statistics",
      "Computational Mathematics",
      "Operations Research",
    ],
    highlights: [
      "Strong quantitative foundation for analytics, research, and actuarial exams",
      "Supports eligibility for UGC-NET, CSIR-NET, PhD, and teaching roles",
      "Flexible online format for teachers and working professionals",
      "Rigorous coursework covering analysis, algebra, and optimisation",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
  "master-of-arts-in-journalism-mass-communication": {
    name: "Master of Arts in Journalism & Mass Communication",
    modeOfEducation: "Online",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "An Online MA in Journalism & Mass Communication (MA JMC) is a 2-year postgraduate degree covering digital journalism, media ethics, corporate communication, public relations, advertising, content strategy, and broadcast media.",
    eligibility:
      "Bachelor's degree in any discipline from a recognised university.",
    learningFormat:
      "Live newsroom-style workshops, recorded media lectures, portfolio assignments, editorial critiques, and project work.",
    accreditation:
      "UGC-DEB entitled online postgraduate degree programmes from recognised Indian universities.",
    examMode:
      "Online proctored semester examinations plus portfolio submissions, media projects, and viva.",
    emiInfo: "Semester-wise and EMI payment options available at participating universities.",
    avgSalary: "Varies by beat, portfolio quality, agency/media house & experience",
    specializations: [
      "Digital Journalism & Reporting",
      "Public Relations & Corporate Communication",
      "Advertising & Brand Strategy",
      "Content Strategy & New Media",
      "Broadcast & Audio-Visual Production",
    ],
    highlights: [
      "Balances traditional journalism ethics with modern digital storytelling",
      "Builds practical writing, PR, editing, and campaign portfolios",
      "Ideal for working writers, marketers, PR professionals & fresh graduates",
      "Strong pathway into media houses, digital agencies & corporate comms",
    ],
    admissionProcess: DEFAULT_ADMISSION,
  },
};

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  const col = mongoose.connection.db.collection("courses");

  let updated = 0;
  for (const [slug, data] of Object.entries(ENRICHMENT)) {
    const res = await col.updateOne(
      { slug },
      { $set: { ...data, updatedAt: new Date() } }
    );
    if (res.matchedCount > 0) {
      updated++;
      console.log(`Enriched: ${slug}`);
    } else {
      console.log(`Skipped (not found): ${slug}`);
    }
  }
  console.log(`\nDone! Updated ${updated} / ${Object.keys(ENRICHMENT).length} courses.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
