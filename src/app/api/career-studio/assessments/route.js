import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CareerQuestion from '@/models/CareerQuestion';
import AssessmentAttempt from '@/models/AssessmentAttempt';
import Student from '@/models/Student';
import { getSessionStudent } from '@/lib/studentAuth';
import { getQuestionsForRole, getRoleMeta } from '@/lib/careerRoles';
import { notifyAdmin } from '@/lib/adminNotify';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const jobRole = searchParams.get('role') || 'Data Analyst';
    const difficulty = searchParams.get('difficulty') || 'intermediate';

    await dbConnect();
    const dbQuestions = await CareerQuestion.find({ active: true }).lean();
    const questions = getQuestionsForRole(jobRole, difficulty, dbQuestions, 6);

    return NextResponse.json({
      jobRole: getRoleMeta(jobRole).name,
      category: getRoleMeta(jobRole).category,
      difficulty,
      timeLimitSeconds: difficulty === 'advanced' ? 480 : difficulty === 'beginner' ? 300 : 360,
      questions: questions.map(({ correctOption, explanation, ...pub }) => pub),
    });
  } catch (error) {
    console.error('Assessment GET error:', error);
    return NextResponse.json({ error: 'Failed to load assessment questions' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const jobRole = String(body.jobRole || 'Data Analyst');
    const difficulty = String(body.difficulty || 'intermediate');
    const responses = body.answers || {}; // { [questionId]: selectedOptionIndex }
    const durationSeconds = Number(body.durationSeconds) || 0;

    await dbConnect();
    const dbQuestions = await CareerQuestion.find({ active: true }).lean();
    const questions = getQuestionsForRole(jobRole, difficulty, dbQuestions, 6);
    const roleMeta = getRoleMeta(jobRole);

    const skillBuckets = {};
    let correctCount = 0;

    const evaluatedAnswers = questions.map((q) => {
      const selected = responses[q.id] !== undefined ? Number(responses[q.id]) : -1;
      const isCorrect = selected === Number(q.correctOption);
      if (isCorrect) correctCount++;

      if (!skillBuckets[q.skill]) {
        skillBuckets[q.skill] = { skill: q.skill, correct: 0, total: 0 };
      }
      skillBuckets[q.skill].total += 1;
      if (isCorrect) skillBuckets[q.skill].correct += 1;

      return {
        questionId: q.id,
        question: q.question,
        skill: q.skill,
        selectedOption: selected,
        correctOption: Number(q.correctOption),
        isCorrect,
        explanation: q.explanation,
      };
    });

    const skillScores = Object.values(skillBuckets).map((b) => ({
      skill: b.skill,
      correct: b.correct,
      total: b.total,
      score: Math.round((b.correct / Math.max(1, b.total)) * 100),
    }));

    const readinessScore = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const strongSkills = skillScores.filter((s) => s.score >= 70).map((s) => s.skill);
    const weakSkills = skillScores.filter((s) => s.score < 70).map((s) => s.skill);
    const missingCompetencies = roleMeta.skills.filter(
      (sk) => !skillScores.some((s) => s.skill.toLowerCase() === sk.toLowerCase() && s.score >= 70)
    );

    const roadmap = [
      weakSkills.length > 0
        ? `Prioritize focused practice in: ${weakSkills.join(', ')}.`
        : `Maintain strong momentum across ${roleMeta.name} fundamentals.`,
      `Build 1–2 portfolio projects applying ${roleMeta.skills.slice(0, 3).join(', ')} to real-world datasets or business scenarios.`,
      `Review your Resume Builder & ATS Score Checker to reflect your verified ${roleMeta.name} competencies.`,
      `Explore recommended UGC-approved UG/PG online degrees in your Degree Recommendations tab for structured long-term growth.`,
    ];

    const aiSummary = `You scored ${readinessScore}/100 for ${roleMeta.name} (${difficulty} level). ${
      strongSkills.length
        ? `Strong foundations in ${strongSkills.join(', ')}. `
        : ''
    }${
      weakSkills.length
        ? `Targeted improvement in ${weakSkills.join(', ')} will meaningfully boost your readiness.`
        : 'Excellent baseline readiness—consider attempting the next difficulty level.'
    }`;

    const attempt = await AssessmentAttempt.create({
      studentId: session.studentId,
      category: roleMeta.category,
      jobRole: roleMeta.name,
      difficulty,
      totalQuestions: questions.length,
      correctCount,
      readinessScore,
      durationSeconds,
      skillScores,
      strongSkills,
      weakSkills,
      missingCompetencies,
      roadmap,
      aiSummary,
      answers: evaluatedAnswers,
    });

    await Student.findByIdAndUpdate(session.studentId, {
      $set: { targetRole: roleMeta.name, lastActiveAt: new Date() },
    });

    await notifyAdmin({
      subject: `[Career Studio Test] ${session.name || session.email} — ${readinessScore}/100`,
      title: 'Skill Assessment Completed',
      source: 'Career Studio Skill Assessment',
      details: {
        Student: session.name,
        Email: session.email,
        Role: roleMeta.name,
        Difficulty: difficulty,
        Score: `${readinessScore}/100`,
        'Strong Skills': strongSkills,
        'Weak Skills': weakSkills,
      },
    });

    return NextResponse.json({ ...attempt.toObject(), _id: attempt._id.toString() }, { status: 201 });
  } catch (error) {
    console.error('Assessment submit error:', error);
    return NextResponse.json({ error: 'Failed to evaluate assessment' }, { status: 500 });
  }
}
