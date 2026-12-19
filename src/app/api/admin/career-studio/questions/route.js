import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CareerQuestion from '@/models/CareerQuestion';
import { verifyAdminRequest } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const questions = await CareerQuestion.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json(questions.map((q) => ({ ...q, _id: q._id.toString() })));
}

export async function POST(request) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await dbConnect();
    const body = await request.json();

    if (!body.question || !body.jobRole || !Array.isArray(body.options) || body.options.length < 2) {
      return NextResponse.json({ error: 'Invalid question payload' }, { status: 400 });
    }

    const q = await CareerQuestion.create({
      category: body.category || 'Technology',
      jobRole: body.jobRole,
      skill: body.skill || 'General',
      difficulty: body.difficulty || 'intermediate',
      format: body.format || 'MCQ',
      question: body.question.trim(),
      options: body.options.map((o) => String(o).trim()),
      correctOption: Number(body.correctOption) || 0,
      explanation: String(body.explanation || '').trim(),
      active: body.active !== false,
    });

    return NextResponse.json({ ...q.toObject(), _id: q._id.toString() }, { status: 201 });
  } catch (error) {
    console.error('Admin question create error:', error);
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await CareerQuestion.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
