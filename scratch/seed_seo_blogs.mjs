import fs from "fs";
import path from "path";
import mongoose from "mongoose";

// Load MONGODB_URI from .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI not found in .env.local");
  process.exit(1);
}

const blogSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    excerpt: String,
    content: String,
    featuredImage: String,
    category: String,
    tags: [String],
    status: { type: String, default: "published" },
    author: {
      name: String,
      role: String,
      avatar: String,
    },
    seoTitle: String,
    seoDescription: String,
    readTime: String,
    views: { type: Number, default: 0 },
    publishedAt: Date,
  },
  { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

const now = Date.now();
const day = 24 * 60 * 60 * 1000;

const ARTICLES = [
  {
    title: "Online MBA in India: How to Choose the Right Specialisation",
    slug: "online-mba-india-choose-right-specialisation",
    category: "Online MBA",
    tags: ["Online MBA", "Management", "MBA Specialisations", "Career Guidance"],
    readTime: "6 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "Online MBA Specialisations Guide in India",
    seoDescription:
      "Compare popular Online MBA specialisations like Finance, Marketing, HR, Business Analytics, and Operations to pick the right fit for your career goals.",
    excerpt:
      "Choosing an Online MBA specialisation shapes the roles you qualify for. Here is a practical framework to evaluate Finance, Marketing, Analytics, HR, and Operations.",
    publishedAt: new Date(now - 1 * day),
    content: `
      <h2>Why Your MBA Specialisation Matters</h2>
      <p>An <a href="/courses/online-mba">Online MBA</a> builds core management fundamentals in accounting, strategy, economics, and leadership. Your specialisation, however, determines which functional roles, projects, and industry certifications align best with your career trajectory.</p>
      <h2>Top Online MBA Specialisations in Demand</h2>
      <ul>
        <li><strong>Finance &amp; FinTech:</strong> Ideal for learners targeting corporate finance, financial analysis, treasury, banking, or investment operations.</li>
        <li><strong>Business Analytics:</strong> Combines business strategy with data interpretation, dashboards, SQL, and forecasting tools.</li>
        <li><strong>Marketing Management:</strong> Covers brand strategy, digital acquisition, consumer behaviour, and product positioning.</li>
        <li><strong>Human Resource Management:</strong> Focuses on talent acquisition, performance systems, compensation, and organisational culture.</li>
        <li><strong>Operations &amp; Supply Chain:</strong> Well suited for professionals in logistics, manufacturing, e-commerce, and project delivery.</li>
      </ul>
      <h2>How to Decide Based on Your Background</h2>
      <p>If you are a working professional, pick a specialisation that either deepens your current domain or bridges directly into an adjacent role. Fresh graduates should look closely at curriculum depth, live project components, and assessment structure rather than programme labels alone.</p>
      <h2>Verify Recognition Before Enrolling</h2>
      <p>Always confirm that the university offers the programme with valid UGC-DEB entitlement and check the official syllabus and semester-wise fee breakdown. You can explore accredited options on our <a href="/colleges">universities directory</a> or compare shortlisted programmes side by side on <a href="/compare">Compare Degree</a>.</p>
    `,
  },
  {
    title: "Online BBA After 12th: Curriculum, Eligibility & Career Scope",
    slug: "online-bba-after-12th-curriculum-eligibility-career",
    category: "Online BBA",
    tags: ["Online BBA", "Management", "After 12th", "UG Degree"],
    readTime: "5 min read",
    featuredImage: "/courses/course-cse.jpg",
    seoTitle: "Online BBA After 12th: Fees, Eligibility & Scope",
    seoDescription:
      "Everything students need to know about pursuing an Online BBA after 12th in India — eligibility, subjects, skill building, and career pathways.",
    excerpt:
      "Thinking about starting a management degree right after Class 12? Learn how an Online BBA works, who it suits best, and what career paths open up.",
    publishedAt: new Date(now - 2 * day),
    content: `
      <h2>What Is an Online BBA?</h2>
      <p>A Bachelor of Business Administration (<a href="/courses/online-bba">Online BBA</a>) is a three-year undergraduate degree delivered through live and recorded lectures, digital study materials, assignments, and proctored semester examinations.</p>
      <h2>Eligibility Criteria</h2>
      <p>Most Indian universities require completion of Class 12 (10+2) from a recognised board in any stream—Commerce, Science, or Humanities. Specific minimum percentage requirements vary by university, so verify eligibility directly on each institution's profile.</p>
      <h2>Core Subjects You Typically Study</h2>
      <ul>
        <li>Principles of Management &amp; Organisational Behaviour</li>
        <li>Business Economics &amp; Financial Accounting</li>
        <li>Marketing Management &amp; Digital Commerce</li>
        <li>Business Statistics &amp; Research Methods</li>
        <li>Corporate Law, Ethics &amp; Entrepreneurship</li>
      </ul>
      <h2>Who Should Consider an Online BBA?</h2>
      <p>An Online BBA works particularly well for students who want to combine graduation with internships, freelance work, family business involvement, or competitive exam preparation such as CAT, CFA, or government exams.</p>
      <h2>Next Steps</h2>
      <p>Use our <a href="/course-finder">Course Advisor</a> to match your budget and goals with verified universities, or browse <a href="/colleges">top online universities</a> in India.</p>
    `,
  },
  {
    title: "Online B.Com vs Regular B.Com: Which Path Fits Commerce Students?",
    slug: "online-bcom-vs-regular-bcom-india",
    category: "Distance vs Online Education",
    tags: ["Online B.Com", "Commerce", "Regular B.Com", "Accounting"],
    readTime: "6 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "Online B.Com vs Regular B.Com in India",
    seoDescription:
      "Compare Online B.Com and Regular B.Com across flexibility, CA/CS preparation, learning format, fees, and career outcomes for Indian commerce students.",
    excerpt:
      "Many commerce students balance graduation with CA, CS, CMA, or work. Compare Online B.Com and Regular B.Com to decide which format matches your routine.",
    publishedAt: new Date(now - 3 * day),
    content: `
      <h2>Two Formats, One Core Commerce Foundation</h2>
      <p>Both <a href="/courses/online-bcom">Online B.Com</a> and Regular B.Com cover core subjects such as financial accounting, corporate law, taxation, auditing, economics, and banking. The main difference lies in delivery mode and day-to-day flexibility.</p>
      <h2>Side-by-Side Comparison</h2>
      <table>
        <thead>
          <tr><th>Factor</th><th>Online B.Com</th><th>Regular B.Com</th></tr>
        </thead>
        <tbody>
          <tr><td>Schedule</td><td>Flexible, self-paced + live sessions</td><td>Fixed daily campus timetable</td></tr>
          <tr><td>Best For</td><td>CA/CS/CMA aspirants &amp; working learners</td><td>Students seeking full campus life</td></tr>
          <tr><td>Location</td><td>Study from anywhere in India</td><td>Requires commuting or relocation</td></tr>
          <tr><td>Cost Structure</td><td>Generally lower total expenses (no hostel/travel)</td><td>Tuition plus hostel/commute costs</td></tr>
        </tbody>
      </table>
      <h2>Pairing Online B.Com With Professional Certifications</h2>
      <p>Students preparing for CA, CS, CMA, ACCA, or CPA often prefer the online route because recorded lectures eliminate attendance conflicts during articleship or exam preparation.</p>
      <p>Shortlist recognised universities and compare semester-wise fees on <a href="/compare">Compare Degree</a> before applying.</p>
    `,
  },
  {
    title: "Online M.Com Career Scope: Roles in Finance, Tax & Corporate Accounting",
    slug: "online-mcom-career-scope-finance-tax-accounting",
    category: "Career and Higher Education Guidance",
    tags: ["Online M.Com", "Commerce", "Finance Careers", "Taxation"],
    readTime: "5 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "Online M.Com Career Scope in India",
    seoDescription:
      "Explore career opportunities after an Online M.Com in India including financial reporting, GST & taxation, auditing, banking, and academic pathways.",
    excerpt:
      "Wondering what you can do after completing an Online M.Com? Discover the core roles, practical skill add-ons, and higher-study options for commerce graduates.",
    publishedAt: new Date(now - 4 * day),
    content: `
      <h2>Why Commerce Graduates Still Choose M.Com</h2>
      <p>An <a href="/courses/online-mcom">Online M.Com</a> deepens expertise in advanced accounting standards, corporate finance, direct and indirect taxation, financial markets, and research methodology—without pausing your career.</p>
      <h2>Common Career Pathways After M.Com</h2>
      <ul>
        <li><strong>Accounting &amp; Financial Reporting:</strong> Junior accountant, accounts executive, MIS analyst, and reconciliation specialist roles.</li>
        <li><strong>Taxation &amp; Compliance:</strong> Direct tax, GST filing, TDS compliance, and audit support roles in firms or corporate teams.</li>
        <li><strong>Banking &amp; Financial Services:</strong> Relationship management, credit analysis support, and operations roles.</li>
        <li><strong>Higher Education &amp; Teaching:</strong> Prepares graduates for UGC-NET, PhD programmes, and college-level teaching eligibility.</li>
      </ul>
      <h2>Skills That Multiply Your Degree's Value</h2>
      <p>Pair your Online M.Com with hands-on proficiency in Excel modelling, Tally/ERP workflows, GST portals, Power BI, and basic SQL to stand out to hiring teams.</p>
      <p>Explore current Online M.Com options on our <a href="/courses">courses directory</a>.</p>
    `,
  },
  {
    title: "AI & Data Science for Non-Tech Graduates: A Practical Roadmap",
    slug: "ai-data-science-roadmap-non-tech-graduates",
    category: "Career and Higher Education Guidance",
    tags: ["Artificial Intelligence", "Data Science", "Non-Tech Careers", "Upskilling"],
    readTime: "7 min read",
    featuredImage: "/courses/course-cse.jpg",
    seoTitle: "AI & Data Science Roadmap for Non-Tech Grads",
    seoDescription:
      "A step-by-step roadmap for commerce, arts, and management graduates to build practical AI, analytics, and data skills without a computer science degree.",
    excerpt:
      "You do not need a B.Tech to work effectively with AI and data. Here is a clear, beginner-friendly roadmap for commerce, management, and humanities graduates.",
    publishedAt: new Date(now - 5 * day),
    content: `
      <h2>AI Adoption Is Not Just for Engineers</h2>
      <p>Across marketing, finance, HR, operations, and sales, employers increasingly look for domain professionals who can frame business problems, interpret data, and use AI tools responsibly.</p>
      <h2>Step-by-Step Learning Roadmap</h2>
      <ol>
        <li><strong>Spreadsheet &amp; Data Fluency:</strong> Master pivot tables, lookups, data cleaning, and business KPI tracking.</li>
        <li><strong>Visualisation &amp; BI Tools:</strong> Build dashboards using Power BI, Looker Studio, or Tableau to communicate insights clearly.</li>
        <li><strong>SQL Fundamentals:</strong> Learn how to query structured business databases directly.</li>
        <li><strong>Applied AI &amp; Prompt Workflows:</strong> Practice using generative AI tools for research synthesis, reporting, drafting, and workflow automation—always verifying outputs.</li>
        <li><strong>Structured Degree or Certification:</strong> Consider an <a href="/courses/online-mba">Online MBA</a> with Business Analytics or a foundational <a href="/courses/online-bca">Online BCA</a> if you want formal academic depth.</li>
      </ol>
      <h2>Build a Portfolio That Shows Proof</h2>
      <p>Three concise case studies—such as a sales dashboard, customer churn analysis, or automated reporting workflow—often communicate your ability faster than listing tool names alone.</p>
    `,
  },
  {
    title: "Online MCA With AI, ML & Cloud: Syllabus & Career Opportunities",
    slug: "online-mca-ai-ml-cloud-syllabus-career",
    category: "Online MCA",
    tags: ["Online MCA", "AI", "Machine Learning", "Cloud Computing"],
    readTime: "6 min read",
    featuredImage: "/courses/course-cse.jpg",
    seoTitle: "Online MCA in AI, ML & Cloud Computing Guide",
    seoDescription:
      "Understand how modern Online MCA programmes integrate AI, machine learning, and cloud computing — eligibility, core modules, and career paths.",
    excerpt:
      "Modern Online MCA degrees go beyond traditional software basics to cover AI, machine learning, and cloud engineering. Here is what to check before enrolling.",
    publishedAt: new Date(now - 6 * day),
    content: `
      <h2>The Modern Online MCA Curriculum</h2>
      <p>A two-year <a href="/courses/online-mca">Online MCA</a> equips graduates with postgraduate depth in software engineering, algorithms, database architecture, and emerging technology tracks.</p>
      <h2>Key Elective Tracks to Look For</h2>
      <ul>
        <li><strong>Artificial Intelligence &amp; Machine Learning:</strong> Python, statistics, supervised/unsupervised models, NLP basics, and model evaluation.</li>
        <li><strong>Cloud Computing &amp; DevOps:</strong> Containerisation, CI/CD pipelines, distributed architecture, and cloud deployment concepts.</li>
        <li><strong>Full-Stack &amp; Web Engineering:</strong> APIs, modern frontend frameworks, backend services, and testing practices.</li>
        <li><strong>Cybersecurity &amp; Data Privacy:</strong> Network security, identity management, and secure coding standards.</li>
      </ul>
      <h2>Who Is Eligible?</h2>
      <p>Universities typically accept BCA, B.Sc (CS/IT), or equivalent graduates, and many also admit graduates from other streams who complete a bridge mathematics/computer science module. Check exact requirements on individual university pages inside our <a href="/colleges">universities directory</a>.</p>
    `,
  },
  {
    title: "How Indian Employers Evaluate UGC-DEB Approved Online Degrees",
    slug: "how-employers-evaluate-ugc-deb-online-degrees-india",
    category: "UGC-DEB and Recognition",
    tags: ["UGC-DEB", "Online Degrees", "Career Growth", "Accreditation"],
    readTime: "6 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "Do Employers Accept UGC-DEB Online Degrees?",
    seoDescription:
      "Understand how Indian recruiters evaluate UGC-DEB approved online degrees, what credentials matter most, and how to verify university entitlement.",
    excerpt:
      "Concerned about how recruiters view an online degree? Here is what actually matters in hiring—recognition, skills, projects, and how to verify approvals.",
    publishedAt: new Date(now - 7 * day),
    content: `
      <h2>The Regulatory Baseline: UGC-DEB Entitlement</h2>
      <p>Under India's University Grants Commission (Distance Education Bureau) regulations, degrees earned in online mode from entitled higher education institutions are recognised for equivalence with conventional degrees, subject to programme-specific regulatory rules.</p>
      <h2>What Hiring Managers Actually Check</h2>
      <ul>
        <li><strong>University Recognition:</strong> Is the awarding university legitimately entitled to offer that specific online programme?</li>
        <li><strong>Demonstrable Skills:</strong> Can you solve real problems in interviews, case studies, or technical assessments?</li>
        <li><strong>Relevant Experience &amp; Projects:</strong> Practical work completed alongside your degree often differentiates candidates strongly.</li>
        <li><strong>Clarity &amp; Honesty:</strong> Present your degree mode transparently and highlight how you managed work and study simultaneously.</li>
      </ul>
      <h2>How to Verify Before You Pay Fees</h2>
      <p>Always cross-check university entitlement directly on the official UGC-DEB portal and verify programme details on the university's official website. Browse structured comparisons on <a href="/compare">Compare Degree</a>.</p>
    `,
  },
  {
    title: "Online vs Distance vs Regular Degrees in India: Complete Comparison",
    slug: "online-vs-distance-vs-regular-degrees-india",
    category: "Distance vs Online Education",
    tags: ["Online Education", "Distance Learning", "Regular Degree", "UGC-DEB"],
    readTime: "7 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "Online vs Distance vs Regular Degree in India",
    seoDescription:
      "Clear comparison of Online, Distance (ODL), and Regular degrees in India covering classes, exams, LMS access, flexibility, and ideal student profiles.",
    excerpt:
      "Confused between Online, ODL (Distance), and Regular degrees? Compare delivery format, exams, interaction, and cost to choose confidently.",
    publishedAt: new Date(now - 8 * day),
    content: `
      <h2>Understanding the Three Modes of Education</h2>
      <p>India's higher education ecosystem offers three distinct delivery formats: <strong>Regular (on-campus)</strong>, <strong>Open &amp; Distance Learning (ODL)</strong>, and <strong>Online (OL)</strong>. Choosing the right one depends on your schedule, location, and learning style.</p>
      <table>
        <thead>
          <tr><th>Aspect</th><th>Online (OL)</th><th>Distance (ODL)</th><th>Regular (On-Campus)</th></tr>
        </thead>
        <tbody>
          <tr><td>Primary Delivery</td><td>LMS, live/recorded lectures</td><td>Printed/digital self-learning material</td><td>Daily in-person classes</td></tr>
          <tr><td>Flexibility</td><td>Very high</td><td>High</td><td>Low (fixed timetable)</td></tr>
          <tr><td>Peer Interaction</td><td>Virtual forums &amp; live sessions</td><td>Limited (occasional PCPs)</td><td>High (campus community)</td></tr>
          <tr><td>Ideal For</td><td>Working professionals &amp; remote learners</td><td>Self-directed learners on tight budgets</td><td>Full-time students seeking campus life</td></tr>
        </tbody>
      </table>
      <h2>Key Decision Checklist</h2>
      <p>Confirm the mode fits your target career, check whether practical labs or internships are required, and verify university approvals before applying. Need help narrowing down options? Try our <a href="/course-finder">free Course Advisor</a>.</p>
    `,
  },
  {
    title: "The Rise of IIMs in Online Management & Executive Education",
    slug: "rise-of-iims-online-management-executive-education",
    category: "Online Universities",
    tags: ["IIM", "Executive Education", "Management", "Online Learning"],
    readTime: "6 min read",
    featuredImage: "/heroimg.jpeg",
    seoTitle: "IIMs in Online & Executive Management Education",
    seoDescription:
      "How Indian Institutes of Management are expanding access through online executive programmes, blended learning, and working-professional tracks.",
    excerpt:
      "IIMs are increasingly reaching working professionals nationwide through live online and blended executive programmes. Here is how to evaluate them wisely.",
    publishedAt: new Date(now - 9 * day),
    content: `
      <h2>Why IIMs Are Expanding Into Online Delivery</h2>
      <p>Mid-career managers and domain specialists rarely have the option to step away from work for two years. To bridge that gap, several Indian Institutes of Management (IIMs) now offer live online executive education, blended PG programmes, and focused leadership certificates.</p>
      <h2>What Makes Executive &amp; Online IIM Programmes Distinct</h2>
      <ul>
        <li><strong>Faculty-Led Live Sessions:</strong> Interactive discussions focused on real Indian and global business cases.</li>
        <li><strong>Diverse Peer Cohorts:</strong> Learn alongside professionals across technology, banking, manufacturing, healthcare, and consulting.</li>
        <li><strong>Applied Capstone Projects:</strong> Solve strategy, finance, or operations problems linked directly to workplace contexts.</li>
        <li><strong>Optional Campus Immersions:</strong> Many blended programmes include short on-campus modules for networking.</li>
      </ul>
      <h2>Certificate vs Full Degree: Know the Difference</h2>
      <p>Always distinguish clearly between short-term <em>executive certificates</em> (skill-focused credentials) and <em>degree programmes</em> (UGC-recognised academic degrees). Verify programme credential type, alumni status rules, and total fees directly on the institute's official page before applying.</p>
    `,
  },
  {
    title: "How IITs Are Transforming Online Tech, AI & Degree Education in India",
    slug: "how-iits-transforming-online-tech-ai-education-india",
    category: "Online Universities",
    tags: ["IIT", "Online Degrees", "AI Education", "Tech Careers"],
    readTime: "6 min read",
    featuredImage: "/courses/course-cse.jpg",
    seoTitle: "IITs Rising in Online Tech & AI Education",
    seoDescription:
      "Explore how IITs are democratising access to Data Science, AI, and engineering education through structured online degrees and executive tech programmes.",
    excerpt:
      "From flexible online BS programmes to AI and engineering executive tracks, IITs are reshaping how learners across India access rigorous technical education.",
    publishedAt: new Date(now - 10 * day),
    content: `
      <h2>Opening Rigorous Tech Education Beyond Campus Walls</h2>
      <p>Historically, studying with IIT faculty meant clearing highly competitive campus-only entrance gates. Today, multiple IITs offer structured online degrees, hybrid postgraduate tracks, and executive programmes in Data Science, Artificial Intelligence, and software engineering.</p>
      <h2>Why Learners Are Drawn to IIT Online Programmes</h2>
      <ul>
        <li><strong>Rigorous Academic Foundations:</strong> Strong emphasis on mathematics, problem solving, and first-principles engineering.</li>
        <li><strong>Accessible Entry Pathways:</strong> Several online programmes use structured qualifier or aptitude stages so motivated learners nationwide can participate.</li>
        <li><strong>Continuous Assessment:</strong> Regular quizzes, coding assignments, proctored exams, and project evaluations maintain academic standards.</li>
        <li><strong>Flexible Pacing:</strong> Many tracks allow learners to adjust course load around college or full-time employment.</li>
      </ul>
      <h2>Before You Enrol</h2>
      <p>Review the weekly time commitment carefully—technical online programmes demand consistent practice. Compare alternatives across <a href="/courses">Explore Courses</a> and <a href="/colleges">Top Universities</a> on Compare Degree to pick a path you can finish strongly.</p>
    `,
  },
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
    console.log("Connected to MongoDB");

    let created = 0;
    let updated = 0;

    for (const article of ARTICLES) {
      const existing = await Blog.findOne({ slug: article.slug }).select("_id").lean();
      await Blog.findOneAndUpdate(
        { slug: article.slug },
        {
          $set: {
            ...article,
            status: "published",
            author: {
              name: "Compare Degree Editorial Team",
              role: "Higher Education Research Team",
              avatar: "",
            },
          },
        },
        { upsert: true, new: true }
      );
      if (existing) updated++;
      else created++;
    }

    console.log(`Done! Created: ${created}, Updated: ${updated}, Total: ${ARTICLES.length}`);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

run();
