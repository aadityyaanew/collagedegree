import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import Resume from '@/models/Resume';
import AtsScan from '@/models/AtsScan';
import AssessmentAttempt from '@/models/AssessmentAttempt';
import Course from '@/models/Course';
import College from '@/models/College';
import Lead from '@/models/Lead';
import { getSessionStudent } from '@/lib/studentAuth';
import { buildDegreeRecommendations } from '@/lib/degreeRecommender';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const session = await getSessionStudent();
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    await dbConnect();
    const student = await Student.findById(session.studentId).select('-passwordHash').lean();
    if (!student) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    const [resumes, atsScans, attempts, courses, colleges, leads] = await Promise.all([
      Resume.find({ studentId: student._id }).sort({ updatedAt: -1 }).lean(),
      AtsScan.find({ studentId: student._id }).sort({ createdAt: -1 }).limit(15).lean(),
      AssessmentAttempt.find({ studentId: student._id }).sort({ createdAt: -1 }).limit(20).lean(),
      Course.find({}).lean(),
      College.find({}).sort({ order: 1, createdAt: -1 }).lean(),
      student.email
        ? Lead.find({ email: student.email }).sort({ createdAt: -1 }).limit(10).lean()
        : Promise.resolve([]),
    ]);

    const latestAssessment = attempts[0] || null;
    const recommendations = buildDegreeRecommendations({
      student,
      latestAssessment,
      courses,
      colleges,
      limit: 8,
    });

    return NextResponse.json({
      authenticated: true,
      aiEngine: process.env.GEMINI_API_KEY ? 'gemini' : 'built-in',
      student: { ...student, _id: student._id.toString() },
      resumes: resumes.map((r) => ({ ...r, _id: r._id.toString() })),
      atsScans: atsScans.map((s) => ({ ...s, _id: s._id.toString() })),
      attempts: attempts.map((a) => ({ ...a, _id: a._id.toString() })),
      recommendations,
      leads: leads.map((l) => ({
        _id: l._id.toString(),
        preferredCourse: l.preferredCourse,
        source: l.source,
        status: l.status || 'New',
        createdAt: l.createdAt,
      })),
    });
  } catch (error) {
    console.error('Dashboard load error:', error);
    return NextResponse.json({ error: 'Failed to load Career Studio dashboard' }, { status: 500 });
  }
}
