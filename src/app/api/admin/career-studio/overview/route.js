import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import Resume from '@/models/Resume';
import AtsScan from '@/models/AtsScan';
import AssessmentAttempt from '@/models/AssessmentAttempt';
import CareerQuestion from '@/models/CareerQuestion';
import { verifyAdminRequest } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format');

    const [students, resumesCount, scans, attempts, dbQuestionsCount] = await Promise.all([
      Student.find({}).select('-passwordHash').sort({ createdAt: -1 }).lean(),
      Resume.countDocuments(),
      AtsScan.find({}).sort({ createdAt: -1 }).limit(50).lean(),
      AssessmentAttempt.find({}).sort({ createdAt: -1 }).limit(50).lean(),
      CareerQuestion.countDocuments({ active: true }),
    ]);

    if (format === 'csv') {
      const header = 'Name,Email,Phone,Qualification,Target Role,Budget Max,Created At\n';
      const rows = students
        .map((s) =>
          [
            s.name,
            s.email,
            s.phone || '',
            s.currentQualification || '',
            s.targetRole || '',
            s.budgetMax || '',
            new Date(s.createdAt).toISOString(),
          ]
            .map((v) => `"${String(v).replace(/"/g, '""')}"`)
            .join(',')
        )
        .join('\n');

      return new NextResponse(header + rows, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="career-studio-students.csv"',
        },
      });
    }

    const avgAts = scans.length
      ? Math.round(scans.reduce((sum, s) => sum + (s.overallScore || 0), 0) / scans.length)
      : 0;
    const avgReadiness = attempts.length
      ? Math.round(attempts.reduce((sum, a) => sum + (a.readinessScore || 0), 0) / attempts.length)
      : 0;

    return NextResponse.json({
      stats: {
        totalStudents: students.length,
        totalResumes: resumesCount,
        totalAtsScans: scans.length,
        totalAssessments: attempts.length,
        customQuestions: dbQuestionsCount,
        avgAtsScore: avgAts,
        avgReadinessScore: avgReadiness,
        aiEngine: process.env.GEMINI_API_KEY ? 'gemini' : 'built-in',
      },
      students: students.map((s) => ({ ...s, _id: s._id.toString() })),
      recentAttempts: attempts.slice(0, 15).map((a) => ({
        _id: a._id.toString(),
        jobRole: a.jobRole,
        category: a.category,
        difficulty: a.difficulty,
        readinessScore: a.readinessScore,
        weakSkills: a.weakSkills || [],
        createdAt: a.createdAt,
      })),
    });
  } catch (error) {
    console.error('Admin Career Studio overview error:', error);
    return NextResponse.json({ error: 'Failed to load admin overview' }, { status: 500 });
  }
}
