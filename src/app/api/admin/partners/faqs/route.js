import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/mongodb';
import PartnerFaq from '@/models/PartnerFaq';
import { DEFAULT_PARTNER_FAQS } from '@/lib/partnerDefaults';
import { verifyAdminRequest } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  let faqs = await PartnerFaq.find({}).sort({ order: 1, createdAt: 1 }).lean();
  if (faqs.length === 0) {
    // Seed default FAQs so admin can immediately edit them
    const seeded = await PartnerFaq.insertMany(
      DEFAULT_PARTNER_FAQS.map((f, i) => ({ ...f, order: i, active: true }))
    );
    faqs = seeded.map((d) => d.toObject());
  }
  return NextResponse.json(faqs.map((f) => ({ ...f, _id: f._id.toString() })));
}

export async function POST(request) {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const body = await request.json();
  if (!body.question || !body.answer) {
    return NextResponse.json({ error: 'Question and answer are required.' }, { status: 400 });
  }
  const faq = await PartnerFaq.create({
    question: String(body.question).trim(),
    answer: String(body.answer).trim(),
    order: Number(body.order) || 0,
    active: body.active !== false,
  });
  revalidatePath('/partner-with-us');
  return NextResponse.json({ ...faq.toObject(), _id: faq._id.toString() }, { status: 201 });
}

export async function PUT(request) {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const updated = await PartnerFaq.findByIdAndUpdate(
    body.id,
    {
      $set: {
        question: String(body.question || '').trim(),
        answer: String(body.answer || '').trim(),
        order: Number(body.order) || 0,
        active: body.active !== false,
      },
    },
    { new: true }
  ).lean();
  revalidatePath('/partner-with-us');
  return NextResponse.json({ ...updated, _id: updated._id.toString() });
}

export async function DELETE(request) {
  const admin = await verifyAdminRequest();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await PartnerFaq.findByIdAndDelete(id);
  revalidatePath('/partner-with-us');
  return NextResponse.json({ success: true });
}
