import { getRoleMeta } from './careerRoles';

/**
 * Recommends ONLY real UG and PG degree programs stored in Compare Degree's
 * MongoDB Course & College collections. Never invents programs, universities,
 * fees, or accreditation claims.
 */
export function buildDegreeRecommendations({
  student = {},
  latestAssessment = null,
  courses = [],
  colleges = [],
  limit = 6,
}) {
  const targetRole = latestAssessment?.jobRole || student?.targetRole || 'Data Analyst';
  const roleMeta = getRoleMeta(targetRole);
  const weakSkills = latestAssessment?.weakSkills || [];
  const readinessScore = latestAssessment?.readinessScore ?? null;
  const preferredLevel = (student?.preferredDegreeLevel || 'Any').toUpperCase();
  const preferredMode = String(student?.preferredMode || 'Online').toLowerCase();
  const budgetMax = Number(student?.budgetMax) || 0;
  const qual = String(student?.currentQualification || '').toLowerCase();

  // Strictly UG and PG degree programs only
  const eligibleCourses = courses.filter((c) => {
    const lvl = String(c.level || '').toUpperCase();
    return lvl === 'UG' || lvl === 'PG';
  });

  const results = [];

  for (const course of eligibleCourses) {
    const lvl = String(course.level || '').toUpperCase();
    const courseMode = String(course.modeOfEducation || 'Online');
    const normCourseKey = String(course.slug || course.shortName || course.name || '').toLowerCase();

    // Filter by preferred degree level if specified
    if ((preferredLevel === 'UG' || preferredLevel === 'PG') && lvl !== preferredLevel) {
      continue;
    }

    // Check qualification alignment
    const is12th = qual.includes('12th') || qual.includes('high school') || qual.includes('undergraduate');
    if (is12th && lvl === 'PG' && preferredLevel === 'ANY') {
      continue;
    }

    // Match colleges in DB that actually offer this course
    const courseIdentifiers = [
      course.slug,
      course.shortName,
      course.name,
      course.shortName?.replace(/[^a-zA-Z0-9]/g, ''),
      course.slug?.replace(/[^a-zA-Z0-9]/g, ''),
    ]
      .filter(Boolean)
      .map((k) => String(k).toLowerCase().trim());

    const matchingColleges = colleges.filter((col) => {
      const inTop = (course.topColleges || []).some(
        (id) => String(id).toLowerCase() === String(col.id || col._id).toLowerCase()
      );
      const inOffered = (col.coursesOffered || []).some((co) => {
        const norm = String(co).toLowerCase().trim();
        const stripped = norm.replace(/[^a-zA-Z0-9]/g, '');
        return courseIdentifiers.includes(norm) || courseIdentifiers.includes(stripped);
      });
      const inFees = col.fees
        ? Object.keys(col.fees instanceof Map ? Object.fromEntries(col.fees) : col.fees).some((fk) => {
            const norm = String(fk).toLowerCase().trim();
            const stripped = norm.replace(/[^a-zA-Z0-9]/g, '');
            return courseIdentifiers.includes(norm) || courseIdentifiers.includes(stripped);
          })
        : false;
      return inTop || inOffered || inFees;
    });

    // Calculate relevance score
    let score = 40;
    const textBlob = `${course.name || ''} ${course.shortName || ''} ${course.category || ''} ${(course.specializations || []).join(' ')} ${(course.careers || []).join(' ')}`.toLowerCase();

    for (const kw of roleMeta.degreeKeywords) {
      if (textBlob.includes(kw)) score += 12;
    }
    if (roleMeta.preferredLevel[0] === lvl) score += 10;
    if (courseMode.toLowerCase().includes(preferredMode)) score += 8;

    // Pick best matching college (or fallback to course-level card with no fake university)
    const rankedColleges = matchingColleges.length > 0 ? matchingColleges.slice(0, 2) : [null];

    for (const col of rankedColleges) {
      const feeObj = col?.fees instanceof Map ? Object.fromEntries(col.fees) : col?.fees || {};
      const matchedFeeKey = Object.keys(feeObj).find((fk) => {
        const norm = fk.toLowerCase().trim();
        const stripped = norm.replace(/[^a-zA-Z0-9]/g, '');
        return courseIdentifiers.includes(norm) || courseIdentifiers.includes(stripped);
      });
      const totalFees = Number(matchedFeeKey ? feeObj[matchedFeeKey] : course.avgFees) || 0;

      let cardScore = score;
      if (budgetMax > 0 && totalFees > 0) {
        if (totalFees <= budgetMax) cardScore += 10;
        else if (totalFees > budgetMax * 1.35) cardScore -= 12;
      }

      const accreditation = [
        col?.naacGrade ? `NAAC ${col.naacGrade}` : null,
        col?.nirfRanking ? `NIRF #${col.nirfRanking}` : null,
      ].filter(Boolean);

      const gapNote = weakSkills.length
        ? `It provides structured coursework aligned to areas you can strengthen (${weakSkills.slice(0, 3).join(', ')}).`
        : `It builds structured academic foundations aligned with ${targetRole}.`;

      results.push({
        id: `${course.slug}-${col?.id || 'general'}`,
        courseSlug: course.slug,
        collegeId: col?.id || null,
        degreeName: course.name,
        shortName: course.shortName || course.name,
        level: lvl,
        mode: courseMode,
        universityName: col?.name || 'Available at Partner Universities on Compare Degree',
        universityShortName: col?.shortName || '',
        duration: course.duration || 'As per university norms',
        totalFees,
        feesLabel: totalFees > 0 ? `₹${totalFees.toLocaleString('en-IN')}` : 'Check university page',
        eligibility:
          lvl === 'PG'
            ? 'Graduation degree from a recognized university (check specific criteria)'
            : '10+2 (Higher Secondary) from a recognized board',
        specializations: (course.specializations || []).slice(0, 4),
        accreditation: accreditation.length > 0 ? accreditation.join(' · ') : 'Verified details on program page',
        matchScore: Math.max(45, Math.min(98, cardScore)),
        whyRecommended: `Recommended for your target role as ${targetRole}${
          readinessScore !== null ? ` (current readiness: ${readinessScore}/100)` : ''
        }. ${gapNote}`,
        careerRelevance: `Supports long-term progression toward ${targetRole} and related ${roleMeta.category} roles. A degree strengthens academic credentials without guaranteeing a specific job.`,
        programUrl: `/courses/${course.slug}`,
        collegeUrl: col?.id ? `/colleges/${col.id}` : `/courses/${course.slug}`,
        courseKey: normCourseKey,
      });
    }
  }

  return results.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
}
