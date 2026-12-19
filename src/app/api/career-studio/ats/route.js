import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import AtsScan from '@/models/AtsScan';
import { getSessionStudent } from '@/lib/studentAuth';
import { analyzeAtsMatch } from '@/lib/careerAi';
import { notifyAdmin } from '@/lib/adminNotify';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await dbConnect();
    const body = await request.json();

    const resumeText = String(body.resumeText || '').trim();
    const jobDescription = String(body.jobDescription || '').trim();
    const targetRole = String(body.targetRole || 'Data Analyst').trim();
    const resumeTitle = String(body.resumeTitle || `${targetRole} Resume Scan`).trim();

    if (resumeText.length < 30) {
      return NextResponse.json(
        { error: 'Please paste or upload at least 30 characters of resume text to analyze.' },
        { status: 400 }
      );
    }

    const analysis = await analyzeAtsMatch({ resumeText, jobDescription, targetRole });

    const scan = await AtsScan.create({
      studentId: session.studentId,
      resumeTitle,
      targetRole,
      jobDescription: jobDescription.slice(0, 4000),
      ...analysis,
    });

    await notifyAdmin({
      subject: `[Career Studio ATS] ${session.name || session.email} — ${scan.overallScore}/100`,
      title: 'New ATS Score Scan',
      source: 'Career Studio ATS Checker',
      details: {
        Student: session.name,
        Email: session.email,
        Resume: resumeTitle,
        'Target Role': targetRole,
        'ATS Score': `${scan.overallScore}/100`,
        'Missing Skills': scan.missingSkills,
      },
    });

    return NextResponse.json({ ...scan.toObject(), _id: scan._id.toString() }, { status: 201 });
  } catch (error) {
    console.error('ATS scan error:', error);
    return NextResponse.json({ error: 'ATS analysis failed' }, { status: 500 });
  }
}
