import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import AssessmentAttempt from '@/models/AssessmentAttempt';
import AtsScan from '@/models/AtsScan';
import Course from '@/models/Course';
import College from '@/models/College';
import { getSessionStudent } from '@/lib/studentAuth';
import { buildDegreeRecommendations } from '@/lib/degreeRecommender';
import { generateAssistantReply } from '@/lib/careerAi';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const question = String(body.question || '').trim();
    if (!question) {
      return NextResponse.json({ error: 'Please enter a question.' }, { status: 400 });
    }

    await dbConnect();
    const [student, latestAssessment, latestAts, courses, colleges] = await Promise.all([
      Student.findById(session.studentId).select('-passwordHash').lean(),
      AssessmentAttempt.findOne({ studentId: session.studentId }).sort({ createdAt: -1 }).lean(),
      AtsScan.findOne({ studentId: session.studentId }).sort({ createdAt: -1 }).lean(),
      Course.find({}).lean(),
      College.find({}).sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    const recommendations = buildDegreeRecommendations({
      student,
      latestAssessment,
      courses,
      colleges,
      limit: 6,
    });

    const result = await generateAssistantReply({
      question,
      student,
      latestAssessment,
      latestAts,
      recommendations,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Assistant error:', error);
    return NextResponse.json({ error: 'Assistant unavailable. Please try again.' }, { status: 500 });
  }
}
