import { getRoleMeta } from './careerRoles';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'your',
  'about', 'into', 'over', 'more', 'than', 'such', 'also', 'been', 'were',
  'what', 'when', 'where', 'which', 'while', 'using', 'used', 'work', 'working',
  'role', 'team', 'years', 'experience', 'strong', 'good', 'able', 'skills',
  'looking', 'seeking', 'must', 'should', 'would', 'their', 'they', 'them',
]);

async function callGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch {
    return null;
  }
}

function extractKeywords(text = '') {
  const words = String(text)
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  const freq = {};
  for (const w of words) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25)
    .map(([w]) => w);
}

export async function generateResumeSummary({ profile, targetRole, skills = [], experience = [] }) {
  const roleMeta = getRoleMeta(targetRole || profile?.targetRole);
  const actualSkills = (skills.length ? skills : profile?.skills || []).slice(0, 8);
  const expYears = Number(profile?.experienceYears) || 0;
  const qual = profile?.currentQualification || 'Graduate';
  const bg = profile?.graduationBackground ? ` in ${profile.graduationBackground}` : '';

  const prompt = `Write a concise, ATS-friendly 3-sentence professional resume summary for a student targeting the role of "${roleMeta.name}".
Use ONLY these factual details (do NOT fabricate companies, degrees, or metrics):
- Qualification: ${qual}${bg}
- Years of Experience: ${expYears}
- Skills: ${actualSkills.join(', ') || roleMeta.skills.slice(0, 4).join(', ')}
- Career Objective: ${profile?.careerObjective || 'Contribute effectively and grow in the role.'}
- Experience entries count: ${experience.length}
Return plain text only (no markdown, no bullets).`;

  const aiText = await callGemini(prompt);
  if (aiText) return aiText.trim();

  const skillLine = actualSkills.length
    ? `bringing hands-on foundations in ${actualSkills.slice(0, 5).join(', ')}`
    : `building core competencies across ${roleMeta.skills.slice(0, 4).join(', ')}`;

  const expPhrase =
    expYears > 0
      ? `with ${expYears}+ year${expYears > 1 ? 's' : ''} of practical experience`
      : `ready to apply academic learning and structured problem-solving`;

  return `${qual}${bg} targeting a ${roleMeta.name} role, ${expPhrase} and ${skillLine}. Committed to data-driven execution, continuous upskilling, and clear stakeholder communication. ${
    profile?.careerObjective
      ? profile.careerObjective
      : `Focused on delivering measurable value while advancing long-term career growth in ${roleMeta.category}.`
  }`;
}

export async function analyzeAtsMatch({ resumeText = '', jobDescription = '', targetRole = '' }) {
  const roleMeta = getRoleMeta(targetRole);
  const normResume = resumeText.toLowerCase();
  const jdKeywords = extractKeywords(jobDescription || roleMeta.skills.join(' '));
  const roleSkills = roleMeta.skills;

  const matchedKeywords = jdKeywords.filter((kw) => normResume.includes(kw));
  const missingKeywords = jdKeywords.filter((kw) => !normResume.includes(kw)).slice(0, 12);
  const keywordMatch = jdKeywords.length
    ? Math.round((matchedKeywords.length / jdKeywords.length) * 100)
    : 55;

  const matchedSkills = roleSkills.filter((sk) =>
    sk
      .toLowerCase()
      .split(/[\s/&]+/)
      .some((part) => part.length > 1 && normResume.includes(part))
  );
  const missingSkills = roleSkills.filter((sk) => !matchedSkills.includes(sk));
  const skillsMatch = roleSkills.length
    ? Math.round((matchedSkills.length / roleSkills.length) * 100)
    : 50;

  const hasEdu = /(b\.?tech|b\.?sc|bca|bba|b\.?com|ba\b|mba|mca|m\.?sc|m\.?com|ma\b|graduate|university|college|degree)/.test(normResume);
  const hasExp = /(experience|intern|project|analyst|developer|executive|manager|worked|achieved|built|led)/.test(normResume);
  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const hasContact = /(@|\+?\d{10})/.test(resumeText);
  const hasBullets = /(-|\*|•|\n)/.test(resumeText);

  const educationRelevance = hasEdu ? 82 : 45;
  const experienceRelevance = hasExp ? Math.min(92, 55 + Math.round(keywordMatch * 0.35)) : 42;
  const formattingScore = Math.min(
    95,
    (hasContact ? 30 : 10) +
      (hasBullets ? 25 : 10) +
      (wordCount >= 120 && wordCount <= 900 ? 40 : wordCount > 40 ? 25 : 10)
  );

  const overallScore = Math.round(
    keywordMatch * 0.3 +
      skillsMatch * 0.25 +
      experienceRelevance * 0.2 +
      educationRelevance * 0.1 +
      formattingScore * 0.15
  );

  const suggestions = [];
  if (missingSkills.length > 0) {
    suggestions.push(`Add genuine projects or coursework demonstrating: ${missingSkills.slice(0, 4).join(', ')}.`);
  }
  if (missingKeywords.length > 0) {
    suggestions.push(`Align your resume wording naturally with job description terms such as: ${missingKeywords.slice(0, 5).join(', ')}.`);
  }
  if (!hasContact) {
    suggestions.push('Include a clear email address and 10-digit phone number in your header.');
  }
  if (!hasEdu) {
    suggestions.push('Add an Education section listing your current degree, university, and graduation year.');
  }
  if (wordCount < 120) {
    suggestions.push('Expand your experience or project bullet points with tools used and outcomes achieved.');
  }
  suggestions.push('Keep layout single-column with standard section headings (Summary, Skills, Experience, Education) for cleaner ATS parsing.');

  const improvedSummary = await generateResumeSummary({
    profile: { targetRole: roleMeta.name },
    targetRole: roleMeta.name,
    skills: matchedSkills.length ? matchedSkills : roleMeta.skills.slice(0, 4),
  });

  return {
    overallScore: Math.max(15, Math.min(98, overallScore)),
    keywordMatch,
    skillsMatch,
    experienceRelevance,
    educationRelevance,
    formattingScore,
    missingKeywords,
    missingSkills,
    suggestions,
    improvedSummary,
    sourceEngine: process.env.GEMINI_API_KEY ? 'gemini' : 'built-in',
  };
}

export async function generateAssistantReply({
  question,
  student,
  latestAssessment,
  latestAts,
  recommendations = [],
}) {
  const recSummary = recommendations
    .slice(0, 4)
    .map(
      (r) =>
        `${r.degreeName} at ${r.universityName} (Fees: ${r.feesLabel}, Duration: ${r.duration}, Mode: ${r.mode})`
    )
    .join('\n- ');

  const prompt = `You are the "AI Career Studio Assistant" for Compare Degree (India).
Answer the student's question accurately, concisely, and helpfully using ONLY the real data below.
Never fabricate universities, fees, or job guarantees. Recommend ONLY UG/PG online degrees listed below.

Student Profile:
- Name: ${student?.name || 'Student'}
- Qualification: ${student?.currentQualification || 'Not specified'}
- Background: ${student?.graduationBackground || 'Not specified'}
- Target Role: ${student?.targetRole || 'Not specified'}
- Budget: ₹${Number(student?.budgetMax || 300000).toLocaleString('en-IN')}
- Skills: ${(student?.skills || []).join(', ') || 'Not specified'}

Latest Assessment: ${
    latestAssessment
      ? `${latestAssessment.jobRole} — Readiness ${latestAssessment.readinessScore}/100. Strong: ${latestAssessment.strongSkills?.join(', ') || 'None'}. Weak: ${latestAssessment.weakSkills?.join(', ') || 'None'}.`
      : 'No assessment completed yet.'
  }

Latest ATS Score: ${latestAts ? `${latestAts.overallScore}/100 (Missing skills: ${latestAts.missingSkills?.join(', ') || 'None'})` : 'No ATS scan yet.'}

Verified Compare Degree UG/PG Programs in Database:
${recSummary ? `- ${recSummary}` : 'No matched programs available right now.'}

Student Question: ${question}`;

  const aiReply = await callGemini(prompt);
  if (aiReply) return { reply: aiReply.trim(), engine: 'gemini' };

  // Smart built-in deterministic response using real DB context
  const q = String(question || '').toLowerCase();
  const topRec = recommendations[0];

  if (q.includes('ats') || q.includes('resume')) {
    if (latestAts) {
      return {
        engine: 'built-in',
        reply: `Your latest estimated ATS score is **${latestAts.overallScore}/100** (Keywords: ${latestAts.keywordMatch}%, Skills: ${latestAts.skillsMatch}%). To improve it:\n• Strengthen missing skills: ${latestAts.missingSkills?.slice(0, 4).join(', ') || 'tailor bullets to the JD'}\n• Add relevant terms: ${latestAts.missingKeywords?.slice(0, 4).join(', ') || 'quantify real project outcomes'}\n• Use a clean single-column template inside the AI Resume Builder and re-scan.`,
      };
    }
    return {
      engine: 'built-in',
      reply: `To improve your ATS score, first open the **ATS Score Checker** tab, paste your resume text and a target job description, and run a scan. I'll pinpoint missing keywords, skills, and formatting improvements specific to ${student?.targetRole || 'your target role'}.`,
    };
  }

  if (q.includes('mba') && q.includes('mca')) {
    return {
      engine: 'built-in',
      reply: `Choosing between an **Online MBA** and an **Online MCA** depends on your career direction:\n• **Online MBA** fits roles like Business Analyst, Marketing Manager, Financial Analyst, HR Executive, and Operations—ideal if you want leadership, strategy, and business decision-making.\n• **Online MCA** fits Software Developer, Data Scientist, AI/ML Engineer, Cloud Engineer, and Cybersecurity Analyst—ideal if you enjoy coding, systems, and technical problem-solving.\nBased on your target role (**${student?.targetRole || 'not set yet'}**), ${
        topRec
          ? `our database currently ranks **${topRec.degreeName}** at **${topRec.universityName}** (${topRec.feesLabel}) as your strongest match.`
          : 'update your Target Role in Profile and take a Skill Assessment for a tailored match.'
      }`,
    };
  }

  if (q.includes('skill') || q.includes('missing') || q.includes('gap')) {
    if (latestAssessment) {
      return {
        engine: 'built-in',
        reply: `From your **${latestAssessment.jobRole}** assessment (Readiness: **${latestAssessment.readinessScore}/100**):\n• **Strong skills:** ${latestAssessment.strongSkills?.join(', ') || 'Building momentum'}\n• **Needs improvement:** ${latestAssessment.weakSkills?.join(', ') || 'None identified'}\n${
          latestAssessment.roadmap?.length
            ? `\nRecommended next step: ${latestAssessment.roadmap[0]}`
            : ''
        }`,
      };
    }
    const roleMeta = getRoleMeta(student?.targetRole);
    return {
      engine: 'built-in',
      reply: `For **${roleMeta.name}**, key skills evaluated include: **${roleMeta.skills.join(', ')}**. Take the **Skill Assessment** in your dashboard to measure your current score and get a personalized skill gap report.`,
    };
  }

  if (q.includes('degree') || q.includes('university') || q.includes('eligib') || q.includes('course') || q.includes('pursue') || q.includes('program')) {
    if (recommendations.length > 0) {
      const lines = recommendations
        .slice(0, 3)
        .map(
          (r, i) =>
            `${i + 1}. **${r.degreeName}** — ${r.universityName} (${r.duration} · ${r.feesLabel} · Mode: ${r.mode})`
        )
        .join('\n');
      return {
        engine: 'built-in',
        reply: `Based on your profile (**${student?.currentQualification || 'Graduate'}**, target role **${student?.targetRole || 'Data Analyst'}**), here are real UG/PG degree programs from the Compare Degree database:\n${lines}\n\nOpen the **Degree Recommendations** tab to view eligibility, accreditation, and request admission counselling. *(Degrees support long-term readiness and do not guarantee specific jobs.)*`,
      };
    }
  }

  return {
    engine: 'built-in',
    reply: `I'm your **AI Career Studio Assistant** for Compare Degree. I can help you with:\n• Choosing between roles or **Online MBA vs MCA**\n• Interpreting your **ATS score** and missing skills\n• Explaining your **Skill Assessment** gaps\n• Comparing verified **UG & PG online degrees** from Compare Degree's database\n\nTry asking: *"Which online degree should I pursue for ${student?.targetRole || 'Data Analyst'}?"*`,
  };
}
