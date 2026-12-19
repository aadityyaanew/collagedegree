import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Resume from '@/models/Resume';
import Student from '@/models/Student';
import { getSessionStudent } from '@/lib/studentAuth';
import { generateResumeSummary } from '@/lib/careerAi';
import { notifyAdmin } from '@/lib/adminNotify';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getSessionStudent();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const resumes = await Resume.find({ studentId: session.studentId }).sort({ updatedAt: -1 }).lean();
  return NextResponse.json(resumes.map((r) => ({ ...r, _id: r._id.toString() })));
}

export async function POST(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await dbConnect();
    const body = await request.json();

    if (body.action === 'generate-summary') {
      const student = await Student.findById(session.studentId).select('-passwordHash').lean();
      const summary = await generateResumeSummary({
        profile: student,
        targetRole: body.targetRole || student?.targetRole,
        skills: body.skills || [],
        experience: body.experience || [],
      });
      return NextResponse.json({
        summary,
        engine: process.env.GEMINI_API_KEY ? 'gemini' : 'built-in',
      });
    }

    const resume = await Resume.create({
      studentId: session.studentId,
      title: body.title || `${body.targetRole || 'Career'} Resume`,
      targetRole: body.targetRole || 'Data Analyst',
      template: body.template || 'executive',
      personalInfo: body.personalInfo || {},
      summary: body.summary || '',
      skills: Array.isArray(body.skills) ? body.skills : [],
      education: Array.isArray(body.education) ? body.education : [],
      experience: Array.isArray(body.experience) ? body.experience : [],
      projects: Array.isArray(body.projects) ? body.projects : [],
      certifications: Array.isArray(body.certifications) ? body.certifications : [],
      achievements: Array.isArray(body.achievements) ? body.achievements : [],
    });

    await notifyAdmin({
      subject: `[Career Studio Resume] ${session.name || session.email}`,
      title: 'New Resume Created',
      source: 'Career Studio Resume Builder',
      details: {
        Student: session.name,
        Email: session.email,
        'Resume Title': resume.title,
        'Target Role': resume.targetRole,
        Template: resume.template,
      },
    });

    return NextResponse.json({ ...resume.toObject(), _id: resume._id.toString() }, { status: 201 });
  } catch (error) {
    console.error('Resume POST error:', error);
    return NextResponse.json({ error: 'Failed to save resume' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await dbConnect();
    const body = await request.json();
    const { id, ...updateData } = body;
    if (!id) return NextResponse.json({ error: 'Missing resume id' }, { status: 400 });

    const updated = await Resume.findOneAndUpdate(
      { _id: id, studentId: session.studentId },
      { $set: updateData },
      { new: true }
    ).lean();

    if (!updated) return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    return NextResponse.json({ ...updated, _id: updated._id.toString() });
  } catch (error) {
    console.error('Resume PUT error:', error);
    return NextResponse.json({ error: 'Failed to update resume' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const session = await getSessionStudent();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    await Resume.deleteOne({ _id: id, studentId: session.studentId });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete resume' }, { status: 500 });
  }
}
